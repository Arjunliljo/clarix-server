import type { Request, Response } from 'express';
import { asyncHandler, ApiResponse, ApiError } from '../../../utils/index.js';
import { BlogModel } from '../model/blogModel.js';
import type { BlogStatus } from '../model/blogModel.js';

const listBlogs = asyncHandler(async (req: Request, res: Response) => {
    const {
        page = 1,
        limit = 10,
        search,
        status,
        sortBy = 'createdAt',
        order = 'desc',
    } = req.query;

    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    const filter: any = {};

    if (search) {
        filter.$or = [
            { title: { $regex: search as string, $options: 'i' } },
            { tags: { $regex: search as string, $options: 'i' } },
        ];
    }

    if (status && (status === 'Draft' || status === 'Published')) {
        filter.status = status;
    }

    const sortField = sortBy as string;
    const sortOrder = order === 'desc' ? -1 : 1;

    const [blogs, total] = await Promise.all([
        BlogModel.find(filter)
            .sort([[sortField, sortOrder]])
            .skip(skip)
            .limit(limitNum)
            .lean(),
        BlogModel.countDocuments(filter),
    ]);

    return ApiResponse.success(
        res,
        200,
        {
            blogs,
            pagination: {
                total,
                page: pageNum,
                limit: limitNum,
                totalPages: Math.ceil(total / limitNum),
            },
        },
        'Blogs fetched successfully',
    );
});

const createBlog = asyncHandler(async (req: Request, res: Response) => {
    const body = req.body;
    const files = req.files as { [fieldname: string]: Express.MulterS3.File[] } | undefined;

    const thumbnailUrl = files?.thumbnail?.[0]?.location;

    const title = String(body.title || '').trim();
    const slug = String(body.slug || '').trim()
        || title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)+/g, '');
    const excerpt = String(body.excerpt || '').trim() || undefined;
    const content = String(body.content || '').trim();
    const status: BlogStatus =
        body.status === 'Published' || body.status === 'Draft'
            ? body.status
            : 'Draft';

    if (!title || !content) {
        throw new ApiError(400, 'Title and content are required');
    }

    const tags =
        typeof body.tags === 'string'
            ? body.tags
                .split(',')
                .map((t: string) => t.trim())
                .filter(Boolean)
            : Array.isArray(body.tags)
                ? body.tags
                    .map((t: any) => String(t || '').trim())
                    .filter(Boolean)
                : [];

    const existing = await BlogModel.findOne({ slug });
    if (existing) {
        throw new ApiError(400, 'A blog with this slug already exists');
    }

    const blog = await BlogModel.create({
        title,
        slug,
        excerpt,
        content,
        thumbnail: thumbnailUrl || body.thumbnail || undefined,
        status,
        tags,
        views: 0
    } as any);

    return ApiResponse.created(res, blog, 'Blog created successfully');
});

const deleteBlog = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    if (!id) {
        throw new ApiError(400, 'Blog ID is required');
    }

    const blog = await BlogModel.findByIdAndDelete(id);

    if (!blog) {
        throw new ApiError(404, 'Blog not found');
    }

    return ApiResponse.success(res, 200, null, 'Blog deleted successfully');
});

export const blogController = {
    listBlogs,
    createBlog,
    deleteBlog,
};
