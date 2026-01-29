import { Request, Response } from 'express';
import { asyncHandler, ApiResponse, ApiError } from '../../../../utils';
import { HomePage } from '../model/homePageCmsModel';

// Helper function to parse flat FormData fields with bracket notation into nested objects
const parseNestedFormData = (flatData: any): any => {
    // Handle null, undefined, or non-object inputs
    if (!flatData || typeof flatData !== 'object') {
        return flatData || {};
    }
    
    const result: Record<string, any> = {};
    const keys = Object.keys(flatData);
    
    for (const key of keys) {
        
        const value = flatData[key];
        // Match bracket notation like "hero[enabled]" or "streams[items][0][name]"
        const match = key.match(/^([^\[]+)(.*)$/);
        
        if (!match || !match[1]) {
            result[key] = value;
            continue;
        }
        
        const rootKey = match[1];
        const bracketPart = match[2] || '';
        
        if (!bracketPart) {
            // Simple key without brackets
            result[rootKey] = value;
            continue;
        }
        
        // Parse bracket notation
        const bracketMatches = bracketPart.match(/\[([^\]]+)\]/g);
        if (!bracketMatches || bracketMatches.length === 0) {
            result[rootKey] = value;
            continue;
        }
        
        const path = bracketMatches.map((b: string) => b.slice(1, -1)).filter((s): s is string => s !== undefined);
        
        // Initialize root key if needed
        if (!result[rootKey]) {
            result[rootKey] = {};
        }
        
        let current: any = result[rootKey];
        
        // Navigate through the path
        for (let i = 0; i < path.length - 1; i++) {
            const segment = path[i];
            if (segment === undefined || segment === '') continue;
            
            const isArrayIndex = /^\d+$/.test(segment);
            
            if (isArrayIndex) {
                const index = parseInt(segment, 10);
                if (!Array.isArray(current)) {
                    current = [];
                }
                while (current.length <= index) {
                    current.push({});
                }
                if (current[index] === undefined || current[index] === null) {
                    current[index] = {};
                }
                current = current[index];
            } else {
                if (current[segment] === undefined || current[segment] === null) {
                    current[segment] = {};
                }
                current = current[segment];
            }
        }
        
        // Set the final value
        const lastSegment = path[path.length - 1];
        if (lastSegment === undefined || lastSegment === '') {
            // Empty bracket means array append
            if (!Array.isArray(current)) {
                const temp = typeof current === 'object' && current !== null ? { ...current } : {};
                current = [];
                if (typeof temp === 'object' && temp !== null) {
                    Object.keys(temp).forEach((k) => {
                        const idx = parseInt(k, 10);
                        if (!isNaN(idx)) {
                            current[idx] = temp[k as keyof typeof temp];
                        }
                    });
                }
            }
            current.push(value);
        } else {
            const isArrayIndex = /^\d+$/.test(lastSegment);
            if (isArrayIndex) {
                const index = parseInt(lastSegment, 10);
                if (!Array.isArray(current)) {
                    const temp = typeof current === 'object' && current !== null ? { ...current } : {};
                    current = [];
                    if (typeof temp === 'object' && temp !== null) {
                        Object.keys(temp).forEach((k) => {
                            const idx = parseInt(k, 10);
                            if (!isNaN(idx)) {
                                current[idx] = temp[k as keyof typeof temp];
                            }
                        });
                    }
                }
                while (current.length <= index) {
                    current.push('');
                }
                current[index] = value;
            } else {
                current[lastSegment] = value;
            }
        }
    }
    
    return result;
};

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
    // Parse flat FormData structure into nested object
    // Ensure req.body exists and is an object
    const bodyData = req.body && typeof req.body === 'object' ? req.body : {};
    const updateData = parseNestedFormData(bodyData);
    const files = req.files as { [fieldname: string]: Express.MulterS3.File[] };

    // Extract uploaded background media file URL
    const backgroundFile = files?.['hero[backgroundMedia][backgroundFile]']?.[0]?.location;
    
    // If a new file was uploaded, add it to hero.images array
    if (backgroundFile) {
        if (!updateData.hero) {
            updateData.hero = {};
        }
        if (!updateData.hero.images) {
            updateData.hero.images = [];
        }
        // Add the new file URL to the images array
        updateData.hero.images = Array.isArray(updateData.hero.images) 
            ? [...updateData.hero.images, backgroundFile]
            : [backgroundFile];
    }

    console.log(updateData, "update Data");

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
    // Parse flat FormData structure into nested object
    // Ensure req.body exists and is an object
    const bodyData = req.body && typeof req.body === 'object' ? req.body : {};
    const data = parseNestedFormData(bodyData);
    const files = req.files as { [fieldname: string]: Express.MulterS3.File[] };

    // Extract uploaded background media file URL
    const backgroundFile = files?.['hero[backgroundMedia][backgroundFile]']?.[0]?.location;
    
    // If a new file was uploaded, add it to hero.images array
    if (backgroundFile) {
        if (!data.hero) {
            data.hero = {};
        }
        if (!data.hero.images) {
            data.hero.images = [];
        }
        // Add the new file URL to the images array
        data.hero.images = Array.isArray(data.hero.images) 
            ? [...data.hero.images, backgroundFile]
            : [backgroundFile];
    }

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
