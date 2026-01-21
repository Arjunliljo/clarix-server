import { Request, Response } from 'express';
import { asyncHandler, ApiResponse, ApiError } from '../../../utils';
import { Exam } from '../model/examModel';

const listExams = asyncHandler(async (req: Request, res: Response) => {
    const exams = await Exam.find().sort({ createdAt: -1 });

    return ApiResponse.success(
        res,
        200,
        exams,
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
    const { id, ...updateData } = req.body;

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
