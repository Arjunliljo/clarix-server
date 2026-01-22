import { Request, Response } from 'express';
import { asyncHandler, ApiResponse, ApiError } from '../../../../utils';
import { HomePage } from '../model/homePageCmsModel';


const getHomePage = asyncHandler(async (req: Request, res: Response) => {
    let homePage = await HomePage.findOne();

    if (!homePage) {
        homePage = await HomePage.create({
            hero: { enabled: true, headline: 'Default Headline' },
            streams: { enabled: true, items: [] },
            contentBlocks: { enabled: true, blocks: [] },
            careerHub: { enabled: true, images: [], logo: [] },
            faq: { enabled: true, items: [] }
        });
    }

    return ApiResponse.success(
        res,
        200,
        homePage,
        'Homepage content fetched successfully'
    );
});


const updateHomePage = asyncHandler(async (req: Request, res: Response) => {
    const updateData = req.body;

    let homePage = await HomePage.findOne();

    if (!homePage) {
        homePage = await HomePage.create(updateData);
    } else {
        homePage = await HomePage.findOneAndUpdate(
            {},
            { $set: updateData },
            { new: true, runValidators: true }
        );
    }

    return ApiResponse.success(
        res,
        200,
        homePage,
        'Homepage content updated successfully'
    );
});

const createHomePage = asyncHandler(async (req: Request, res: Response) => {
    const data = req.body;

    let homePage = await HomePage.findOne();

    if (homePage) {
        throw new ApiError(400, 'Homepage content already exists. Use PUT/PATCH to update.');
    }

    homePage = await HomePage.create(data);

    return ApiResponse.created(
        res,
        homePage,
        'Homepage content created successfully'
    );
});

export const homePageCMSController = {
    getHomePage,
    updateHomePage,
    createHomePage
};
