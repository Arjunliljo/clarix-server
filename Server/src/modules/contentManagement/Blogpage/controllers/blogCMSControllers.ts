import { Request, Response } from 'express';
import { asyncHandler, ApiResponse, ApiError } from '../../../../utils';
import { BlogPage } from '../model/blogCMSmodel';


const getBlogPage = asyncHandler(async (req: Request, res: Response) => {
    let blogPage = await BlogPage.findOne();

    if (!blogPage) {
        // Create a default one if it doesn't exist
        blogPage = await BlogPage.create({
            hero: { enabled: true, headline: 'Our Blogs' },
            searchFilters: { enabled: true, filters: [] },
            newsletter: { enabled: true, title: 'Subscribe to our Newsletter' }
        });
    }

    return ApiResponse.success(
        res,
        200,
        blogPage,
        'Blog page content fetched successfully'
    );
});


const createBlogPage = asyncHandler(async (req: Request, res: Response) => {
    const data = req.body;

    let blogPage = await BlogPage.findOne();

    if (blogPage) {
        throw new ApiError(400, 'Blog page content already exists. Use PATCH to update.');
    }

    blogPage = await BlogPage.create(data);

    return ApiResponse.created(
        res,
        blogPage,
        'Blog page content created successfully'
    );
});

/**
 * Update the blog page CMS content
 */
const updateBlogPage = asyncHandler(async (req: Request, res: Response) => {
    const updateData = req.body;

    let blogPage = await BlogPage.findOne();

    if (!blogPage) {
        blogPage = await BlogPage.create(updateData);
    } else {
        blogPage = await BlogPage.findOneAndUpdate(
            {},
            { $set: updateData },
            { new: true, runValidators: true }
        );
    }

    return ApiResponse.success(
        res,
        200,
        blogPage,
        'Blog page content updated successfully'
    );
});

export const blogCMSController = {
    getBlogPage,
    createBlogPage,
    updateBlogPage
};
