import type { Request, Response } from 'express';
import { asyncHandler, ApiResponse, ApiError } from '../../../utils/index.js';
import { Recruiters } from '../model/recruitersModel.js';

const listRecruiters = asyncHandler(async (req: Request, res: Response) => {
    const {
        page = 1,
        limit = 10,
        search,
        sortBy = 'createdAt',
        order = 'desc',
    } = req.query;

    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    const pipeline: any[] = [];

    const matchCriteria: any[] = [];

    if (search) {
        matchCriteria.push({
            $or: [
                { name: { $regex: search, $options: 'i' } },
                { jobTitle: { $regex: search, $options: 'i' } },
            ],
        });
    }

    if (matchCriteria.length > 0) {
        pipeline.push({ $match: { $and: matchCriteria } });
    }

    const sortField = sortBy as string;
    const sortOrder = order === 'desc' ? -1 : 1;
    pipeline.push({ $sort: { [sortField]: sortOrder } });
    pipeline.push({
        $facet: {
            metadata: [{ $count: 'total' }],
            data: [{ $skip: skip }, { $limit: limitNum }],
        },
    });

    const [result] = await Recruiters.aggregate(pipeline);

    const recruiters = result.data;
    const total = result.metadata[0]?.total || 0;

    return ApiResponse.success(
        res,
        200,
        {
            recruiters,
            pagination: {
                total,
                page: pageNum,
                limit: limitNum,
                totalPages: Math.ceil(total / limitNum),
            },
        },
        'Recruiters fetched successfully'
    );
});

const createRecruiter = asyncHandler(async (req: Request, res: Response) => {
    const recruiterData = req.body;

    const newRecruiter = new Recruiters({
        ...recruiterData,
    });

    await newRecruiter.save();

    return ApiResponse.created(
        res,
        newRecruiter,
        'Recruiter created successfully'
    );
});

const updateRecruiter = asyncHandler(async (req: Request, res: Response) => {
    const { ...updateData } = req.body;
    const { id } = req.params;

    if (!id) {
        throw new ApiError(400, 'Recruiter ID is required');
    }

    const updatedRecruiter = await Recruiters.findByIdAndUpdate(
        id,
        {
            ...updateData,
        },
        { new: true, runValidators: true }
    );

    if (!updatedRecruiter) {
        throw new ApiError(404, 'Recruiter not found');
    }

    return ApiResponse.success(
        res,
        200,
        updatedRecruiter,
        'Recruiter updated successfully'
    );
});

const getRecruiterById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const recruiter = await Recruiters.findById(id);

    if (!recruiter) {
        throw new ApiError(404, 'Recruiter not found');
    }

    return ApiResponse.success(
        res,
        200,
        recruiter,
        'Recruiter fetched successfully'
    );
});

const deleteRecruiter = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const deletedRecruiter = await Recruiters.findByIdAndDelete(id);

    if (!deletedRecruiter) {
        throw new ApiError(404, 'Recruiter not found');
    }

    return ApiResponse.success(
        res,
        200,
        null,
        'Recruiter deleted successfully'
    );
});

export const recruitersController = {
    listRecruiters,
    createRecruiter,
    updateRecruiter,
    getRecruiterById,
    deleteRecruiter,
};
