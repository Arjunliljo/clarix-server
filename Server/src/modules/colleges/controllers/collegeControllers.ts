import { Request, Response, NextFunction } from 'express';
import { asyncHandler, ApiResponse, ApiError, deleteFileFromS3 } from '../../../utils';
import { College } from '../models/collegeModel';
import { Course } from '../../courses/models/courseModel';

const calculateFeesRange = (courses: any[]) => {
    if (!courses || !Array.isArray(courses) || courses.length === 0) return 'N/A';

    const fees = courses
        .map((c: any) => {
            const feeStr = c.fees?.toString().replace(/[^0-9.]/g, '');
            return feeStr ? parseFloat(feeStr) : NaN;
        })
        .filter((f: any) => !isNaN(f));

    if (fees.length === 0) return 'N/A';

    const minFee = Math.min(...fees);
    const maxFee = Math.max(...fees);

    const formatNumber = (num: number) => {
        if (num >= 100000) return `${(num / 100000).toFixed(1).replace(/\.0$/, '')}L`;
        if (num >= 1000) return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}K`;
        return num.toString();
    };

    return minFee === maxFee
        ? `₹${formatNumber(minFee)}`
        : `₹${formatNumber(minFee)} - ${formatNumber(maxFee)}`;
};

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

    const pipeline: any[] = [{
        $lookup: {
            from: 'universities',
            localField: 'university',
            foreignField: '_id',
            as: 'university',
        },
    }, {
        $lookup: {
            from: 'recruiters',
            localField: 'recruiters',
            foreignField: '_id',
            as: 'recruiters',
        },
    }, {
        $lookup: {
            from: 'courses',
            localField: 'courses',
            foreignField: '_id',
            as: 'courses',
        },
    }, {
        $lookup: {
            from: 'scholarships',
            localField: 'scholarships',
            foreignField: '_id',
            as: 'scholarships',
        },
    }, {
        $addFields: {
            university: { $arrayElemAt: ['$university', 0] }
        }
    }];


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

    const colleges = result.data.map((college: any) => ({
        ...college,
        annualFeesRange: calculateFeesRange(college.courses)
    }));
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
    const files = req.files as { [fieldname: string]: Express.MulterS3.File[] };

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

    // Helper to capitalize first letter (for enum values)
    const capitalize = (str: string) => {
        if (!str) return str;
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    };

    // Extract file URLs from uploaded files
    const logo = files?.logo?.[0]?.location;
    const brochure = files?.brochure?.[0]?.location;
    // const campusImages = files?.campusImages?.map(file => file.location) || [];
    // const hostelImages = files?.hostelImages?.map(file => file.location) || [];
    // const labsImages = files?.labsImages?.map(file => file.location) || [];
    // const eventsImages = files?.eventsImages?.map(file => file.location) || [];

    // Parse JSON string fields
    const placementTrends = parseJSON(collegeData.placementTrends);
    const recruiters = parseJSON(collegeData.recruiters);
    const courses = parseJSON(collegeData.courses);
    const scholarships = parseJSON(collegeData.scholarships);
    // const facilities = parseJSON(collegeData.facilities);
    // const clubsandsocieties = parseJSON(collegeData.clubsandsocieties);
    const admissionFaqs = parseJSON(collegeData.admissionFaqs);
    const courseFaqs = parseJSON(collegeData.courseFaqs);
    const feesPaymentFaqs = parseJSON(collegeData.feesPaymentFaqs);
    const scholarshipFaqs = parseJSON(collegeData.scholarshipFaqs);

    // Prepare college data with processed values
    const processedData = {
        ...collegeData,
        // Fix enum values
        type: capitalize(collegeData.type),
        // File URLs
        logo,
        brochure,
        // // Gallery images (individual arrays)
        // campusImages,
        // hostelImages,
        // labsImages,
        // eventsImages,
        // Parsed arrays
        accreditation: parseJSON(collegeData.accreditation),
        admissionMode: parseJSON(collegeData.admissionMode),
        placementTrends,
        recruiters,
        courses,
        scholarships,
        // facilities,
        // clubsandsocieties,
        // FAQs
        admissionFaqs,
        courseFaqs,
        feesPaymentFaqs,
        scholarshipFaqs,
    };

    const newCollege = new College(processedData);
    await newCollege.save();

    return ApiResponse.created(
        res,
        newCollege,
        'College created successfully'
    );
});


const updateCollege = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const collegeData = req.body;
    const files = req.files as { [fieldname: string]: Express.MulterS3.File[] };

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

    // Helper to capitalize first letter (for enum values)
    const capitalize = (str: string) => {
        if (!str) return str;
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    };

    // Extract file URLs from uploaded files (only if new files were uploaded)
    const logo = files?.logo?.[0]?.location;
    const brochure = files?.brochure?.[0]?.location;

    // Parse JSON string fields
    const placementTrends = parseJSON(collegeData?.placementTrends);
    const recruiters = parseJSON(collegeData?.recruiters);
    const courses = parseJSON(collegeData?.courses);
    const scholarships = parseJSON(collegeData?.scholarships);
    const admissionFaqs = parseJSON(collegeData?.admissionFaqs);
    const courseFaqs = parseJSON(collegeData?.courseFaqs);
    const feesPaymentFaqs = parseJSON(collegeData?.feesPaymentFaqs);
    const scholarshipFaqs = parseJSON(collegeData?.scholarshipFaqs);

    // Prepare update data with processed values
    const updateData: any = {
        ...collegeData,
        // Fix enum values
        type: collegeData?.type ? capitalize(collegeData?.type) : undefined,
        // Parsed arrays
        accreditation: parseJSON(collegeData?.accreditation),
        admissionMode: parseJSON(collegeData?.admissionMode),
        placementTrends,
        recruiters,
        courses,
        scholarships,
        // FAQs
        admissionFaqs,
        courseFaqs,
        feesPaymentFaqs,
        scholarshipFaqs,
    };

    // Remove logo and brochure from update data initially
    // (they should only be updated if new files were uploaded)
    delete updateData.logo;
    delete updateData.brochure;

    const existingCollege = await College.findById(id);
    if (!existingCollege) {
        throw new ApiError(404, 'College not found');
    }

    if (logo && existingCollege.logo) {
        await deleteFileFromS3(existingCollege.logo);
    }
    if (brochure && existingCollege.brochure) {
        await deleteFileFromS3(existingCollege.brochure);
    }

    // Only update file URLs if new files were uploaded
    if (logo) updateData.logo = logo;
    if (brochure) updateData.brochure = brochure;

    const updatedCollege = await College.findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true, runValidators: true }
    )
        .populate('university')
        .populate('recruiters')
        .populate({
            path: 'courses',
            populate: {
                path: 'stream'
            }
        })
        .populate('scholarships');

    if (!updatedCollege) {
        throw new ApiError(404, 'College not found');
    }

    const collegeObj = updatedCollege.toObject();
    (collegeObj as any).annualFeesRange = calculateFeesRange(collegeObj?.courses as any);

    return ApiResponse.success(
        res,
        200,
        collegeObj,
        'College updated successfully'
    );
});

const getCollegeById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const college = await College.findById(id)
        .populate('university')
        .populate('recruiters')
        .populate({
            path: 'courses',
            populate: {
                path: 'stream'
            }
        })
        // .populate('entranceExam')
        .populate('scholarships');

    if (!college) {
        throw new ApiError(404, 'College not found');
    }

    const collegeObj = college.toObject();
    (collegeObj as any).annualFeesRange = calculateFeesRange(collegeObj?.courses as any);

    return ApiResponse.success(
        res,
        200,
        collegeObj,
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
