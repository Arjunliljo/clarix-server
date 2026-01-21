import { Request, Response, NextFunction } from 'express';
import { asyncHandler, ApiResponse, ApiError } from '../../../utils';
import { College } from '../models/collegeModel';

const listColleges = asyncHandler(async (req: Request, res: Response) => {
    const colleges = [
        { id: 1, name: 'Sample College 1' },
        { id: 2, name: 'Sample College 2' },
    ];

    return ApiResponse.success(
        res,
        200,
        colleges,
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
    const { id, name, location } = req.body;

    if (!id) {
        throw new ApiError(400, 'College ID is required');
    }
    const updatedCollege = {
        id,
        name,
        location,
        updatedAt: new Date(),
    };

    console.log('Updating college:', updatedCollege);

    return ApiResponse.success(
        res,
        200,
        updatedCollege,
        'College updated successfully'
    );
});

export const collegeController = {
    listColleges,
    createCollege,
    updateCollege,
};
