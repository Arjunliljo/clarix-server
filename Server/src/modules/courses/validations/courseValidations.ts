import { body, param, query, ValidationChain } from 'express-validator';

/**
 * Validation rules for creating a course
 */
export const createCourseValidation: ValidationChain[] = [
    // Basic Info
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Course name is required')
        .isLength({ min: 2, max: 200 })
        .withMessage('Course name must be between 2 and 200 characters'),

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
        .withMessage('Duration is required'),

    body('fees')
        .trim()
        .notEmpty()
        .withMessage('Fees is required'),

    body('intakeCapacity')
        .trim()
        .notEmpty()
        .withMessage('Intake capacity is required'),

    body('eligibility')
        .isArray()
        .withMessage('Eligibility must be an array of strings')
        .notEmpty()
        .withMessage('Eligibility criteria is required'),

    body('eligibility.*')
        .trim()
        .notEmpty()
        .withMessage('Eligibility items cannot be empty'),

    // Images
    body('cardImage')
        .optional()
        .trim(),

    body('heroImage')
        .optional()
        .trim(),

    // Description Section
    body('description.title').optional().trim(),
    body('description.content').optional().trim(),
    body('description.image').optional().trim(),

    // Why Choose Section
    body('whyChoose.title').optional().trim(),
    body('whyChoose.description').optional().trim(),
    body('whyChoose.reasons').optional().isArray(),
    body('whyChoose.reasons.*.title').notEmpty().withMessage('Reason title is required'),
    body('whyChoose.reasons.*.description').notEmpty().withMessage('Reason description is required'),

    // Syllabus Section
    body('syllabus.title').optional().trim(),
    body('syllabus.semesters').optional().isArray(),
    body('syllabus.semesters.*.title').notEmpty().withMessage('Semester title is required'),
    body('syllabus.semesters.*.topics').notEmpty().withMessage('Semester topics are required'),

    // Career Opportunities Section
    body('careerOpportunities.title').optional().trim(),
    body('careerOpportunities.items').optional().isArray(),
    body('careerOpportunities.items.*.title').notEmpty().withMessage('Opportunity title is required'),
    body('careerOpportunities.items.*.description').notEmpty().withMessage('Opportunity description is required'),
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
        .withMessage('Course name must be between 2 and 200 characters'),

    body('stream')
        .optional()
        .isMongoId()
        .withMessage('Invalid stream ID format'),

    body('type')
        .optional()
        .trim()
        .isIn(['Full Time', 'Part Time', 'Online', 'Distance', 'Other'])
        .withMessage('Invalid course type'),

    body('duration').optional().trim(),
    body('fees').optional().trim(),
    body('intakeCapacity').optional().trim(),

    body('eligibility')
        .optional()
        .isArray()
        .withMessage('Eligibility must be an array'),

    body('eligibility.*')
        .optional()
        .trim()
        .notEmpty(),

    body('cardImage')
        .optional()
        .trim(),

    body('heroImage')
        .optional()
        .trim(),

    // Nested objects
    body('description.title').optional().trim(),
    body('description.content').optional().trim(),
    body('description.image').optional().trim(),

    body('whyChoose.title').optional().trim(),
    body('whyChoose.description').optional().trim(),
    body('whyChoose.reasons').optional().isArray(),
    body('whyChoose.reasons.*.title').optional().notEmpty(),
    body('whyChoose.reasons.*.description').optional().notEmpty(),

    body('syllabus.title').optional().trim(),
    body('syllabus.semesters').optional().isArray(),
    body('syllabus.semesters.*.title').optional().notEmpty(),
    body('syllabus.semesters.*.topics').optional().notEmpty(),

    body('careerOpportunities.title').optional().trim(),
    body('careerOpportunities.items').optional().isArray(),
    body('careerOpportunities.items.*.title').optional().notEmpty(),
    body('careerOpportunities.items.*.description').optional().notEmpty(),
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
