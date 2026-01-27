import { Request, Response, NextFunction } from 'express';
import { asyncHandler, ApiResponse, ApiError } from '../../../utils';
import { Course } from '../models/courseModel';

const listCourses = asyncHandler(async (req: Request, res: Response) => {
    const courses = await Course.find();

    return ApiResponse.success(
        res,
        200,
        courses,
        'Courses fetched successfully'
    );
});

const createCourse = asyncHandler(async (req: Request, res: Response) => {
    const courseData = req.body;
    const files = req.files as { [fieldname: string]: Express.MulterS3.File[] };

    // Helper function to parse JSON strings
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

    // Extract file URLs from uploaded files
    const cardImage = files?.cardImage?.[0]?.location;
    const heroImage = files?.heroImage?.[0]?.location;
    const descriptionImage = files?.descriptionImage?.[0]?.location;

    // Parse description and inject the uploaded image URL
    const description = parseJSON(courseData.description) || {};
    
    // Sanitize image field if it contains garbage string from frontend object coercion
    if (description.image === '[object Object]') {
        description.image = undefined;
    }

    // Set the uploaded description image URL
    if (descriptionImage) {
        description.image = descriptionImage;
    }

    // Parse all JSON fields
    const eligibility = parseJSON(courseData.eligibility);
    const whyChoose = parseJSON(courseData.whyChoose);
    const syllabus = parseJSON(courseData.syllabus);
    const careerOpportunities = parseJSON(courseData.careerOpportunities);

    // Build the processed data object
    const processedData = {
        name: courseData.name,
        stream: courseData.stream,
        type: courseData.type,
        duration: courseData.duration,
        fees: courseData.fees,
        intakeCapacity: courseData.intakeCapacity,
        eligibility: eligibility || [],
        cardImage: cardImage || '',
        heroImage: heroImage || '',
        description: {
            title: description.title || '',
            content: description.content || '',
            image: description.image || '',
        },
        whyChoose: whyChoose || {
            title: '',
            description: '',
            reasons: [],
        },
        syllabus: syllabus || {
            title: '',
            semesters: [],
        },
        careerOpportunities: careerOpportunities || {
            title: '',
            items: [],
        },
    };

    const newCourse = new Course(processedData);
    await newCourse.save();

    return ApiResponse.created(
        res,
        newCourse,
        'Course created successfully'
    );
});

const updateCourse = asyncHandler(async (req: Request, res: Response) => {
    const { id, ...updateData } = req.body;
    const files = req.files as { [fieldname: string]: Express.MulterS3.File[] };

    if (!id) {
        throw new ApiError(400, 'Course ID is required');
    }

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

    const cardImage = files?.cardImage?.[0]?.location;
    const heroImage = files?.heroImage?.[0]?.location;
    const descriptionImage = files?.descriptionImage?.[0]?.location;

    const fieldsToParse = ['eligibility', 'whyChoose', 'syllabus', 'careerOpportunities'];

    const processedUpdateData = { ...updateData };

    fieldsToParse.forEach(field => {
        if (processedUpdateData[field]) {
            processedUpdateData[field] = parseJSON(processedUpdateData[field]);
        }
    });

    if (processedUpdateData.description) {
        processedUpdateData.description = parseJSON(processedUpdateData.description);
    }

    // If description image is uploaded, we need to handle it. 
    // If description is also being updated, inject it.
    // If description is NOT being updated, we need to be careful (partial update?).
    // For simplicity, we assume generic description update if image changes, 
    // or we just set description.image if description object is there.

    if (descriptionImage) {
        if (!processedUpdateData.description) processedUpdateData.description = {};
        processedUpdateData.description.image = descriptionImage;
    }

    if (cardImage) processedUpdateData.cardImage = cardImage;
    if (heroImage) processedUpdateData.heroImage = heroImage;

    const updatedCourse = await Course.findByIdAndUpdate(
        id,
        processedUpdateData,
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
