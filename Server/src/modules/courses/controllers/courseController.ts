import { Request, Response, NextFunction } from 'express';
import { asyncHandler, ApiResponse, ApiError } from '../../../utils';
import { Course } from '../models/courseModel';

const listCourses = asyncHandler(async (req: Request, res: Response) => {
    // Basic implementation for now, can be expanded with pagination/search later
    const courses = await Course.find().populate('stream');

    return ApiResponse.success(
        res,
        200,
        courses,
        'Courses fetched successfully'
    );
});

const createCourse = asyncHandler(async (req: Request, res: Response) => {
    const courseData = req.body;

    const newCourse = new Course({
        ...courseData,
    });

    await newCourse.save();

    return ApiResponse.created(
        res,
        newCourse,
        'Course created successfully'
    );
});

const updateCourse = asyncHandler(async (req: Request, res: Response) => {
    const { id, ...updateData } = req.body;

    if (!id) {
        throw new ApiError(400, 'Course ID is required');
    }

    const updatedCourse = await Course.findByIdAndUpdate(
        id,
        {
            ...updateData,
        },
        { new: true, runValidators: true }
    );

    if (!updatedCourse) {
        throw new ApiError(404, 'Course not found');
    }

    return ApiResponse.success(
        res,
        200,
        updatedCourse,
        'Course updated successfully'
    );
});

const getCourseById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const course = await Course.findById(id).populate('stream');

    if (!course) {
        throw new ApiError(404, 'Course not found');
    }

    return ApiResponse.success(
        res,
        200,
        course,
        'Course fetched successfully'
    );
});

const deleteCourse = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const deletedCourse = await Course.findByIdAndDelete(id);

    if (!deletedCourse) {
        throw new ApiError(404, 'Course not found');
    }

    return ApiResponse.success(
        res,
        200,
        null,
        'Course deleted successfully'
    );
});

export const courseController = {
    listCourses,
    createCourse,
    updateCourse,
    getCourseById,
    deleteCourse,
};
