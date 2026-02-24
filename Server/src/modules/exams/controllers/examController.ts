import type { Request, Response } from 'express';
import { asyncHandler, ApiResponse, ApiError } from '../../../utils/index.js';
import { Exam } from '../model/examModel.js';
import { Stream } from '../../streams/model/streamModel.js';
import { isValidObjectId } from 'mongoose';

const capitalize = (str: string) => {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

const listExams = asyncHandler(async (req: Request, res: Response) => {
    const {
        page = 1,
        limit = 10,
        search,
        status,
        category,
        sortBy = 'createdAt',
        order = 'desc',
    } = req.query;

    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    const pipeline: any[] = [
        {
            $lookup: {
                from: 'streams',
                let: { categoryId: '$category' },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $and: [
                                    { $eq: [{ $type: '$$categoryId' }, 'objectId'] },
                                    { $eq: ['$_id', '$$categoryId'] }
                                ]
                            }
                        }
                    }
                ],
                as: 'category_obj'
            }
        },
        {
            $addFields: {
                category: {
                    $cond: {
                        if: { $gt: [{ $size: '$category_obj' }, 0] },
                        then: { $arrayElemAt: ['$category_obj.name', 0] },
                        else: '$category'
                    }
                }
            }
        }
    ];

    // Match stage
    const matchCriteria: any[] = [];

    if (search) {
        matchCriteria.push({
            $or: [
                { fullName: { $regex: search, $options: 'i' } },
                { shortName: { $regex: search, $options: 'i' } },
            ],
        });
    }

    if (status) {
        matchCriteria.push({ isActive: status === 'active' });
    }

    if (category) {
        matchCriteria.push({ category: category as string });
    }

    if (matchCriteria.length > 0) {
        pipeline.push({ $match: { $and: matchCriteria } });
    }

    // Sort stage
    const sortField = sortBy as string;
    const sortOrder = order === 'desc' ? -1 : 1;
    pipeline.push({ $sort: { [sortField]: sortOrder } });

    // Facet for pagination and data
    pipeline.push({
        $facet: {
            metadata: [{ $count: 'total' }],
            data: [{ $skip: skip }, { $limit: limitNum }],
        },
    });

    const [result] = await Exam.aggregate(pipeline);

    const exams = result.data;
    const total = result.metadata[0]?.total || 0;

    return ApiResponse.success(
        res,
        200,
        {
            exams,
            pagination: {
                total,
                page: pageNum,
                limit: limitNum,
                totalPages: Math.ceil(total / limitNum),
            },
        },
        'Exams fetched successfully'
    );
});

const createExam = asyncHandler(async (req: Request, res: Response) => {
    const examData = req.body;
    const file = req.file as Express.MulterS3.File | undefined;

    // Helper function to safely parse JSON strings
    const parseJSON = (value: any) => {
        if (!value) return undefined;
        if (typeof value === 'string') {
            try {
                return JSON.parse(value);
            } catch {
                return value;
            }
        }
        return value;
    };

    // Extract logo URL from uploaded file
    const logo = file?.location || examData.logo;

    // Parse qualification required if it's a JSON string
    const qualificationRequired = parseJSON(examData.qualificationRequired);

    const newExam = new Exam({
        ...examData,
        logo,
        qualificationRequired,
        category: examData.category ? capitalize(examData.category) : undefined,
    });

    await newExam.save();

    return ApiResponse.created(
        res,
        newExam,
        'Exam created successfully'
    );
});

const updateExam = asyncHandler(async (req: Request, res: Response) => {
    const { ...updateData } = req.body;
    const { id } = req.params;
    const file = req.file as Express.MulterS3.File | undefined;

    if (!id) {
        throw new ApiError(400, 'Exam ID is required');
    }

    // Helper function to safely parse JSON strings
    const parseJSON = (value: any) => {
        if (!value) return undefined;
        if (typeof value === 'string') {
            try {
                return JSON.parse(value);
            } catch {
                return value;
            }
        }
        return value;
    };

    // Extract logo URL from uploaded file if provided
    const logo = file?.location;

    // Parse qualification required if it's provided and is a JSON string
    const qualificationRequired = updateData.qualificationRequired
        ? parseJSON(updateData.qualificationRequired)
        : undefined;

    const dataToUpdate: any = {
        ...updateData,
    };

    if (updateData.category) {
        dataToUpdate.category = capitalize(updateData.category);
    }

    if (logo) {
        dataToUpdate.logo = logo;
    }

    if (qualificationRequired) {
        dataToUpdate.qualificationRequired = qualificationRequired;
    }

    const updatedExam = await Exam.findByIdAndUpdate(
        id,
        dataToUpdate,
        { new: true, runValidators: true }
    ).lean();

    if (!updatedExam) {
        throw new ApiError(404, 'Exam not found');
    }

    if (updatedExam && isValidObjectId(updatedExam.category)) {
        const stream = await Stream.findById(updatedExam.category);
        if (stream) {
            (updatedExam as any).category = stream.name;
        }
    }

    return ApiResponse.success(
        res,
        200,
        updatedExam,
        'Exam updated successfully'
    );
});

const getExamById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const exam = await Exam.findById(id).lean();

    if (!exam) {
        throw new ApiError(404, 'Exam not found');
    }

    if (exam && isValidObjectId((exam as any).category)) {
        const stream = await Stream.findById((exam as any).category);
        if (stream) {
            (exam as any).category = stream.name;
        }
    }

    return ApiResponse.success(
        res,
        200,
        exam,
        'Exam fetched successfully'
    );
});

const deleteExam = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const deletedExam = await Exam.findByIdAndDelete(id);

    if (!deletedExam) {
        throw new ApiError(404, 'Exam not found');
    }

    return ApiResponse.success(
        res,
        200,
        null,
        'Exam deleted successfully'
    );
});

export const examController = {
    listExams,
    createExam,
    updateExam,
    getExamById,
    deleteExam,
};
