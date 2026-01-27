import { Request, Response } from 'express';
import { asyncHandler, ApiResponse, ApiError } from '../../../utils';
import { Stream } from '../model/streamModel';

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

const listStreams = asyncHandler(async (req: Request, res: Response) => {
    const { 
        page = 1, 
        limit = 10, 
        search, 
        enabled,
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
            { title: { $regex: search, $options: 'i' } },
            { subheadline: { $regex: search, $options: 'i' } },
        ];
    }

    if (enabled !== undefined) {
        filter.enabled = enabled === 'true';
    }

    // Build sort
    const sortField = sortBy as string;
    const sortOrder = order === 'desc' ? -1 : 1;

    // Execute query
    const [streams, total] = await Promise.all([
        Stream.find(filter)
            .sort([[sortField, sortOrder]])
            .skip(skip)
            .limit(limitNum)
            .lean(),
        Stream.countDocuments(filter),
    ]);

    return ApiResponse.success(
        res,
        200,
        {
            streams,
            pagination: {
                total,
                page: pageNum,
                limit: limitNum,
                totalPages: Math.ceil(total / limitNum),
            },
        },
        'Streams fetched successfully'
    );
});

const createStream = asyncHandler(async (req: Request, res: Response) => {
    const streamData = req.body;
    const files = req.files as { [fieldname: string]: Express.MulterS3.File[] };

    // Extract uploaded image URL
    const image = files?.image?.[0]?.location;

    // Parse callToActionButtons if it's a JSON string
    const callToActionButtons = parseJSON(streamData.callToActionButtons);

    // Build stream data object
    const processedData = {
        title: streamData.title,
        subheadline: streamData.subheadline,
        image: image || streamData.image || '',
        enabled: streamData.enabled !== undefined ? streamData.enabled === 'true' : true,
        callToActionButtons: callToActionButtons || {
            topCoursesButton: streamData.topCoursesButton || '',
            topCoursesLink: streamData.topCoursesLink || '',
            popularCareersButton: streamData.popularCareersButton || '',
            popularCareersLink: streamData.popularCareersLink || '',
        },
    };

    // Create and save new stream
    const newStream = new Stream(processedData);
    await newStream.save();

    return ApiResponse.created(
        res,
        newStream,
        'Stream created successfully'
    );
});

const updateStream = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const updateData = req.body;

    const files = req.files as { [fieldname: string]: Express.MulterS3.File[] };

    // Extract uploaded image URL if present
    const image = files?.image?.[0]?.location;

    // Build update object
    const processedUpdateData: any = {};

    // Handle simple fields
    if (updateData.title !== undefined) processedUpdateData.title = updateData.title;
    if (updateData.subheadline !== undefined) processedUpdateData.subheadline = updateData.subheadline;
    if (updateData.enabled !== undefined) processedUpdateData.enabled = updateData.enabled === 'true';
    
    // Handle image update
    if (image) processedUpdateData.image = image;

    // Handle callToActionButtons
    if (updateData.callToActionButtons) {
        processedUpdateData.callToActionButtons = parseJSON(updateData.callToActionButtons);
    } else if (updateData.topCoursesButton || updateData.topCoursesLink || 
               updateData.popularCareersButton || updateData.popularCareersLink) {
        // If individual button fields are provided
        processedUpdateData.callToActionButtons = {
            ...(updateData.topCoursesButton && { topCoursesButton: updateData.topCoursesButton }),
            ...(updateData.topCoursesLink && { topCoursesLink: updateData.topCoursesLink }),
            ...(updateData.popularCareersButton && { popularCareersButton: updateData.popularCareersButton }),
            ...(updateData.popularCareersLink && { popularCareersLink: updateData.popularCareersLink }),
        };
    }

    // Update stream
    const updatedStream = await Stream.findByIdAndUpdate(
        id,
        { $set: processedUpdateData },
        { new: true, runValidators: true }
    ).lean();

    if (!updatedStream) {
        throw new ApiError(404, 'Stream not found');
    }

    return ApiResponse.success(
        res,
        200,
        updatedStream,
        'Stream updated successfully'
    );
});

const getStreamById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const stream = await Stream.findById(id).lean();

    if (!stream) {
        throw new ApiError(404, 'Stream not found');
    }

    return ApiResponse.success(
        res,
        200,
        stream,
        'Stream fetched successfully'
    );
});

const deleteStream = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const deletedStream = await Stream.findByIdAndDelete(id);

    if (!deletedStream) {
        throw new ApiError(404, 'Stream not found');
    }

    return ApiResponse.success(
        res,
        200,
        { id },
        'Stream deleted successfully'
    );
});

const toggleStreamStatus = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const stream = await Stream.findById(id);

    if (!stream) {
        throw new ApiError(404, 'Stream not found');
    }

    stream.enabled = !stream.enabled;
    await stream.save();

    return ApiResponse.success(
        res,
        200,
        stream,
        `Stream ${stream.enabled ? 'enabled' : 'disabled'} successfully`
    );
});

export const streamController = {
    listStreams,
    createStream,
    updateStream,
    getStreamById,
    deleteStream,
    toggleStreamStatus,
};

