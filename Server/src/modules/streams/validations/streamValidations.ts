import { body, param, query, ValidationChain } from 'express-validator';

export const createStreamValidation: ValidationChain[] = [
    body('title')
        .trim()
        .notEmpty()
        .withMessage('Stream title is required')
        .isLength({ min: 2, max: 100 })
        .withMessage('Stream title must be between 2 and 100 characters'),

    body('subheadline')
        .trim()
        .notEmpty()
        .withMessage('Subheadline is required')
        .isLength({ max: 200 })
        .withMessage('Subheadline must not exceed 200 characters'),

    body('enabled')
        .optional()
        .isBoolean()
        .withMessage('Enabled must be a boolean value'),

    // Call to action buttons validation
    body('callToActionButtons.topCoursesButton')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('Top courses button text is required if provided'),

    body('callToActionButtons.topCoursesLink')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('Top courses link is required if provided'),

    body('callToActionButtons.popularCareersButton')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('Popular careers button text is required if provided'),

    body('callToActionButtons.popularCareersLink')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('Popular careers link is required if provided'),
];

export const updateStreamValidation: ValidationChain[] = [
    param('id')
        .notEmpty()
        .withMessage('Stream ID is required')
        .isMongoId()
        .withMessage('Invalid stream ID format'),

    body('title')
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Stream title must be between 2 and 100 characters'),

    body('subheadline')
        .optional()
        .trim()
        .isLength({ max: 200 })
        .withMessage('Subheadline must not exceed 200 characters'),

    body('enabled')
        .optional()
        .isBoolean()
        .withMessage('Enabled must be a boolean value'),

    body('callToActionButtons.topCoursesButton')
        .optional()
        .trim()
        .notEmpty(),

    body('callToActionButtons.topCoursesLink')
        .optional()
        .trim()
        .notEmpty(),

    body('callToActionButtons.popularCareersButton')
        .optional()
        .trim()
        .notEmpty(),

    body('callToActionButtons.popularCareersLink')
        .optional()
        .trim()
        .notEmpty(),
];

export const getStreamByIdValidation: ValidationChain[] = [
    param('id')
        .notEmpty()
        .withMessage('Stream ID is required')
        .isMongoId()
        .withMessage('Invalid stream ID format'),
];

export const listStreamsValidation: ValidationChain[] = [
    query('page')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Page must be a positive integer'),

    query('limit')
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage('Limit must be between 1 and 100'),

    query('search')
        .optional()
        .trim()
        .escape(),

    query('enabled')
        .optional()
        .isIn(['true', 'false'])
        .withMessage('Enabled must be true or false'),

    query('sortBy')
        .optional()
        .isIn(['title', 'createdAt', 'updatedAt'])
        .withMessage('Sort by must be one of: title, createdAt, updatedAt'),

    query('order')
        .optional()
        .isIn(['asc', 'desc'])
        .withMessage('Order must be asc or desc'),
];

export const deleteStreamValidation: ValidationChain[] = [
    param('id')
        .notEmpty()
        .withMessage('Stream ID is required')
        .isMongoId()
        .withMessage('Invalid stream ID format'),
];

