import type { Request, Response } from 'express';
import { asyncHandler, ApiResponse, ApiError } from '../../../../utils/index.js';
import { CareersPage } from '../model/careerCMSmodel.js';

const getCareersPage = asyncHandler(async (req: Request, res: Response) => {
    let careersPage = await CareersPage.findOne();

    if (!careersPage) {
        careersPage = await CareersPage.create({
            heroSection: { enabled: true, primaryHeadline: 'Careers', subHeadline: 'Join our team' },
            secondSection: { enabled: true, images: [] },
            jobs: []
        });
    }

    return ApiResponse.success(
        res,
        200,
        careersPage,
        'Careers page content fetched successfully'
    );
});

const createCareersPage = asyncHandler(async (req: Request, res: Response) => {
    const data = req.body;

    let careersPage = await CareersPage.findOne();

    if (careersPage) {
        throw new ApiError(400, 'Careers page content already exists. Use PATCH to update.');
    }

    careersPage = await CareersPage.create(data);

    return ApiResponse.created(
        res,
        careersPage,
        'Careers page content created successfully'
    );
});

const updateCareersPage = asyncHandler(async (req: Request, res: Response) => {
    const updateData = req.body;

    let careersPage = await CareersPage.findOne();

    if (!careersPage) {
        careersPage = await CareersPage.create(updateData);
    } else {
        careersPage = await CareersPage.findOneAndUpdate(
            {},
            { $set: updateData },
            { new: true, runValidators: true }
        );
    }

    return ApiResponse.success(
        res,
        200,
        careersPage,
        'Careers page content updated successfully'
    );
});

export const careersCMSController = {
    getCareersPage,
    createCareersPage,
    updateCareersPage
};
