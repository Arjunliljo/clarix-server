import { body, param, query, ValidationChain } from 'express-validator';

/**
 * Validation rules for creating a course
 */
export const createCourseValidation: ValidationChain[] = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Course name is required')
        .isLength({ min: 2, max: 200 })
        .withMessage('Course name must be between 2 and 200 characters')
        .escape(),

    body('stream')
        .notEmpty()
        .withMessage('Stream ID is required')
        .isMongoId()
        .withMessage('Invalid stream ID format'),

    body('type')
        .trim()
        .notEmpty()
        .withMessage('Course type is required')
        .isIn(['Full Time', 'Part Time', 'Online', 'Distance', 'Other'])
        .withMessage('Course type must be one of: Full Time, Part Time, Online, Distance, Other'),

    body('duration')
        .trim()
        .notEmpty()
        .withMessage('Duration is required')
        .escape(),

    body('fees')
        .notEmpty()
        .withMessage('Fees is required')
        .isFloat({ min: 0 })
        .withMessage('Fees must be a positive number')
        .toFloat(),

    body('intakeCapacity')
        .notEmpty()
        .withMessage('Intake capacity is required')
        .isInt({ min: 0 })
        .withMessage('Intake capacity must be a positive integer')
        .toInt(),

    body('eligibility')
        .trim()
        .notEmpty()
        .withMessage('Eligibility criteria is required')
        .escape(),

    body('images')
        .optional()
        .isArray()
        .withMessage('Images must be an array'),

    body('images.*')
        .optional()
        .trim()
        .isURL({ protocols: ['http', 'https'] })
        .withMessage('Each image must be a valid URL'),
];

/**
 * Validation rules for updating a course
 */
export const updateCourseValidation: ValidationChain[] = [
    body('id')
        .notEmpty()
        .withMessage('Course ID is required')
        .isMongoId()
        .withMessage('Invalid course ID format'),

    body('name')
        .optional()
        .trim()
        .isLength({ min: 2, max: 200 })
        .withMessage('Course name must be between 2 and 200 characters')
        .escape(),

    body('stream')
        .optional()
        .isMongoId()
        .withMessage('Invalid stream ID format'),

    body('type')
        .optional()
        .trim()
        .isIn(['Full Time', 'Part Time', 'Online', 'Distance', 'Other'])
        .withMessage('Course type must be one of: Full Time, Part Time, Online, Distance, Other'),

    body('duration')
        .optional()
        .trim()
        .escape(),

    body('fees')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('Fees must be a positive number')
        .toFloat(),

    body('intakeCapacity')
        .optional()
        .isInt({ min: 0 })
        .withMessage('Intake capacity must be a positive integer')
        .toInt(),

    body('eligibility')
        .optional()
        .trim()
        .escape(),

    body('images')
        .optional()
        .isArray()
        .withMessage('Images must be an array'),

    body('images.*')
        .optional()
        .trim()
        .isURL({ protocols: ['http', 'https'] })
        .withMessage('Each image must be a valid URL'),
];

/**
 * Validation rules for getting a course by ID
 */
export const getCourseByIdValidation: ValidationChain[] = [
    param('id')
        .notEmpty()
        .withMessage('Course ID is required')
        .isMongoId()
        .withMessage('Invalid course ID format'),
];

/**
 * Validation rules for listing courses
 */
export const listCoursesValidation: ValidationChain[] = [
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
];

/**
 * Validation rules for deleting a course
 */
export const deleteCourseValidation: ValidationChain[] = [
    param('id')
        .notEmpty()
        .withMessage('Course ID is required')
        .isMongoId()
        .withMessage('Invalid course ID format'),
];
