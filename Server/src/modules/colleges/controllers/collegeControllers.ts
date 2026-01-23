import { Request, Response, NextFunction } from 'express';
import { asyncHandler, ApiResponse, ApiError } from '../../../utils';
import { College } from '../models/collegeModel';
import { Course } from '../../courses/models/courseModel';

const listColleges = asyncHandler(async (req: Request, res: Response) => {
    const {
        page = 1,
        limit = 10,
        search,
        type,
        location,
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
                { description: { $regex: search, $options: 'i' } },
            ],
        });
    }

    if (type) {
        matchCriteria.push({ type: (type as string) });
    }

    if (location) {
        matchCriteria.push({
            $or: [
                { city: { $regex: location, $options: 'i' } },
                { state: { $regex: location, $options: 'i' } },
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

    const [result] = await College.aggregate(pipeline);
    const totalCourse = await Course.countDocuments();

    const colleges = result.data;
    const total = result.metadata[0]?.total || 0;

    return ApiResponse.success(
        res,
        200,
        {
            colleges,
            pagination: {
                total,
                page: pageNum,
                limit: limitNum,
                totalPages: Math.ceil(total / limitNum),
            },
            matrix: [
                {
                    label: "Total Colleges",
                    value: total,
                },
                {
                    label: "Total Courses",
                    value: totalCourse,
                }
            ]
        },
        'Colleges fetched successfully'
    );
});

const createCollege = asyncHandler(async (req: Request, res: Response) => {
    const collegeData = req.body;

    const newCollege = new College({
        ...collegeData,
    });

    await newCollege.save();

    return ApiResponse.created(
        res,
        newCollege,
        'College created successfully'
    );
});


const updateCollege = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const updateData = req.body;

    const updatedCollege = await College.findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true, runValidators: true }
    );

    if (!updatedCollege) {
        throw new ApiError(404, 'College not found');
    }

    return ApiResponse.success(
        res,
        200,
        updatedCollege,
        'College updated successfully'
    );
});

const getCollegeById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const college = await College.findById(id)
    // .populate('university')
    // .populate('recruiters')
    // .populate('courses')
    // .populate('entranceExam')
    // .populate('scholarships');

    if (!college) {
        throw new ApiError(404, 'College not found');
    }

    return ApiResponse.success(
        res,
        200,
        college,
        'College details fetched successfully'
    );
});

const deleteCollege = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const deletedCollege = await College.findByIdAndDelete(id);

    if (!deletedCollege) {
        throw new ApiError(404, 'College not found');
    }

    return ApiResponse.success(
        res,
        200,
        null,
        'College deleted successfully'
    );
});

export const collegeController = {
    listColleges,
    createCollege,
    updateCollege,
    getCollegeById,
    deleteCollege,
};
