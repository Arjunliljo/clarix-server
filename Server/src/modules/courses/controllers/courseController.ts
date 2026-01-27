import { Request, Response } from 'express';
import { asyncHandler, ApiResponse, ApiError } from '../../../utils';
import { Course } from '../models/courseModel';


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


const listCourses = asyncHandler(async (req: Request, res: Response) => {
    const { 
        page = 1, 
        limit = 10, 
        search, 
        type, 
        sortBy = 'createdAt', 
        order = 'desc' 
    } = req.query;

    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    // Build query filter
    const filter: any = {};

    if (search) {
        filter.$or = [
            { name: { $regex: search, $options: 'i' } },
            { 'description.content': { $regex: search, $options: 'i' } },
        ];
    }

    if (type && type !== 'all') {
        filter.type = type;
    }

    // Build sort object
    const sortField = sortBy as string;
    const sortOrder = order === 'desc' ? -1 : 1;

    // Execute query
    const [courses, total] = await Promise.all([
        Course.find(filter)
            .populate('stream', 'name')
            .sort([[sortField, sortOrder]])
            .skip(skip)
            .limit(limitNum)
            .lean(),
        Course.countDocuments(filter),
    ]);

    return ApiResponse.success(
        res,
        200,
        {
            courses,
            pagination: {
                total,
                page: pageNum,
                limit: limitNum,
                totalPages: Math.ceil(total / limitNum),
            },
        },
        'Courses fetched successfully'
    );
});


const createCourse = asyncHandler(async (req: Request, res: Response) => {
    const courseData = req.body;
    const files = req.files as { [fieldname: string]: Express.MulterS3.File[] };

    // Extract uploaded file URLs
    const cardImage = files?.cardImage?.[0]?.location;
    const heroImage = files?.heroImage?.[0]?.location;
    const descriptionImage = files?.descriptionImage?.[0]?.location;

    // Parse JSON fields from FormData
    const eligibility = parseJSON(courseData.eligibility) || [];
    const descriptionObj = parseJSON(courseData.description) || {};
    const whyChoose = parseJSON(courseData.whyChoose) || {};
    const syllabus = parseJSON(courseData.syllabus) || {};
    const careerOpportunities = parseJSON(courseData.careerOpportunities) || {};

    // Sanitize description image field
    if (descriptionObj.image === '[object Object]') {
        descriptionObj.image = undefined;
    }

    // Build course data object with proper structure
    const processedData = {
        name: courseData.name,
        stream: courseData.stream,
        type: courseData.type,
        duration: courseData.duration,
        fees: courseData.fees,
        intakeCapacity: courseData.intakeCapacity,
        eligibility,
        cardImage: cardImage || '',
        heroImage: heroImage || '',
        description: {
            title: descriptionObj.title || '',
            content: descriptionObj.content || '',
            image: descriptionImage || descriptionObj.image || '',
        },
        whyChoose: {
            title: whyChoose.title || '',
            description: whyChoose.description || '',
            reasons: whyChoose.reasons || [],
        },
        syllabus: {
            title: syllabus.title || '',
            semesters: syllabus.semesters || [],
        },
        careerOpportunities: {
            title: careerOpportunities.title || '',
            items: careerOpportunities.items || [],
        },
    };

    // Create and save new course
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

    if (!id) {
        throw new ApiError(400, 'Course ID is required');
    }

    const files = req.files as { [fieldname: string]: Express.MulterS3.File[] };

    // Extract uploaded file URLs
    const cardImage = files?.cardImage?.[0]?.location;
    const heroImage = files?.heroImage?.[0]?.location;
    const descriptionImage = files?.descriptionImage?.[0]?.location;

    // Parse JSON fields
    const processedUpdateData: any = {};

    // Parse and assign fields that may be JSON strings
    const jsonFields = ['eligibility', 'whyChoose', 'syllabus', 'careerOpportunities', 'description'];
    jsonFields.forEach(field => {
        if (updateData[field]) {
            processedUpdateData[field] = parseJSON(updateData[field]);
        }
    });

    // Copy over non-JSON fields
    const directFields = ['name', 'stream', 'type', 'duration', 'fees', 'intakeCapacity'];
    directFields.forEach(field => {
        if (updateData[field] !== undefined) {
            processedUpdateData[field] = updateData[field];
        }
    });

    // Handle image updates
    if (cardImage) processedUpdateData.cardImage = cardImage;
    if (heroImage) processedUpdateData.heroImage = heroImage;
    
    if (descriptionImage) {
        if (!processedUpdateData.description) {
            processedUpdateData.description = {};
        }
        processedUpdateData.description.image = descriptionImage;
    }

    // Update course
    const updatedCourse = await Course.findByIdAndUpdate(
        id,
        { $set: processedUpdateData },
        { new: true, runValidators: true }
    ).populate('stream', 'name');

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

    const course = await Course.findById(id)
        .populate('stream', 'name')
        .lean();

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
        { id },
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
