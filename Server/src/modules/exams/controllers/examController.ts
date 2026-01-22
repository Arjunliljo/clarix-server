import { Request, Response } from 'express';
import { asyncHandler, ApiResponse, ApiError } from '../../../utils';
import { Exam } from '../model/examModel';

const listExams = asyncHandler(async (req: Request, res: Response) => {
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

    const pipeline: any[] = [];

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

    const newExam = new Exam({
        ...examData,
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

    if (!id) {
        throw new ApiError(400, 'Exam ID is required');
    }

    const updatedExam = await Exam.findByIdAndUpdate(
        id,
        {
            ...updateData,
        },
        { new: true, runValidators: true }
    );

    if (!updatedExam) {
        throw new ApiError(404, 'Exam not found');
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

    const exam = await Exam.findById(id);

    if (!exam) {
        throw new ApiError(404, 'Exam not found');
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
