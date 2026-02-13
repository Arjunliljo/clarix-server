import { body, param, query } from 'express-validator';
import type { ValidationChain } from 'express-validator';

export const listRecruitersValidation: ValidationChain[] = [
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
        .isLength({ max: 200 })
        .withMessage('Search query must not exceed 200 characters')
        .escape(),

    query('sortBy')
        .optional()
        .isIn(['name', 'jobTitle', 'hiringDuration', 'createdAt', 'updatedAt'])
        .withMessage('Invalid sort field'),

    query('order')
        .optional()
        .isIn(['asc', 'desc'])
        .withMessage('Order must be either asc or desc'),
];

export const createRecruiterValidation: ValidationChain[] = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Recruiter name is required')
        .isLength({ min: 2, max: 200 })
        .withMessage('Name must be between 2 and 200 characters')
        .escape(),

    body('jobTitle')
        .trim()
        .notEmpty()
        .withMessage('Job title is required')
        .isLength({ min: 2, max: 200 })
        .withMessage('Job title must be between 2 and 200 characters')
        .escape(),

    body('hiringDuration')
        .trim()
        .notEmpty()
        .withMessage('Hiring duration is required')
        .escape(),

    body('logo')
        .trim()
        .notEmpty()
        .withMessage('Logo URL is required')
        .isURL()
        .withMessage('Invalid logo URL format'),
];

export const updateRecruiterValidation: ValidationChain[] = [
    param('id')
        .notEmpty()
        .withMessage('Recruiter ID is required')
        .isMongoId()
        .withMessage('Invalid recruiter ID format'),

    body('name')
        .optional()
        .trim()
        .isLength({ min: 2, max: 200 })
        .withMessage('Name must be between 2 and 200 characters')
        .escape(),

    body('jobTitle')
        .optional()
        .trim()
        .isLength({ min: 2, max: 200 })
        .withMessage('Job title must be between 2 and 200 characters')
        .escape(),

    body('hiringDuration')
        .optional()
        .trim()
        .escape(),

    body('logo')
        .optional()
        .trim()
        .isURL()
        .withMessage('Invalid logo URL format'),
];

export const recruiterIdValidation: ValidationChain[] = [
    param('id')
        .notEmpty()
        .withMessage('Recruiter ID is required')
        .isMongoId()
        .withMessage('Invalid recruiter ID format'),
];
