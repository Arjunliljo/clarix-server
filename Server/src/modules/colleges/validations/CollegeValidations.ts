import { body, param, query, ValidationChain } from 'express-validator';


export const createCollegeValidation: ValidationChain[] = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('College name is required')
        .isLength({ min: 3, max: 200 })
        .withMessage('College name must be between 3 and 200 characters')
        .matches(/^[a-zA-Z0-9\s\-&'.()]+$/)
        .withMessage('College name contains invalid characters')
        .escape(),

    body('location')
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Location must be between 2 and 100 characters')
        .escape(),

    body('email')
        .optional()
        .trim()
        .isEmail()
        .withMessage('Invalid email format')
        .normalizeEmail()
        .isLength({ max: 100 })
        .withMessage('Email must not exceed 100 characters'),

    body('phone')
        .optional()
        .trim()
        .matches(/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/)
        .withMessage('Invalid phone number format'),

    body('website')
        .optional()
        .trim()
        .isURL({ protocols: ['http', 'https'], require_protocol: true })
        .withMessage('Invalid website URL')
        .isLength({ max: 200 })
        .withMessage('Website URL must not exceed 200 characters'),

    body('establishedYear')
        .optional()
        .isInt({ min: 1800, max: new Date().getFullYear() })
        .withMessage(`Established year must be between 1800 and ${new Date().getFullYear()}`),

    body('type')
        .optional()
        .trim()
        .isIn(['Public', 'Private', 'Government', 'Deemed'])
        .withMessage('College type must be one of: Public, Private, Government, Deemed'),

    body('accreditation')
        .optional()
        .isArray()
        .withMessage('Accreditation must be an array'),

    body('accreditation.*')
        .optional()
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('Each accreditation must be between 2 and 50 characters')
        .escape(),

    body('description')
        .optional()
        .trim()
        .isLength({ max: 2000 })
        .withMessage('Description must not exceed 2000 characters')
        .escape(),

    body('address')
        .optional()
        .isObject()
        .withMessage('Address must be an object'),

    body('address.street')
        .optional()
        .trim()
        .isLength({ max: 200 })
        .withMessage('Street address must not exceed 200 characters')
        .escape(),

    body('address.city')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('City must not exceed 100 characters')
        .escape(),

    body('address.state')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('State must not exceed 100 characters')
        .escape(),

    body('address.zipCode')
        .optional()
        .trim()
        .matches(/^[0-9]{5,10}$/)
        .withMessage('Invalid zip code format'),

    body('address.country')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Country must not exceed 100 characters')
        .escape(),
];


export const updateCollegeValidation: ValidationChain[] = [
    body('id')
        .notEmpty()
        .withMessage('College ID is required')
        .isMongoId()
        .withMessage('Invalid college ID format'),

    body('name')
        .optional()
        .trim()
        .isLength({ min: 3, max: 200 })
        .withMessage('College name must be between 3 and 200 characters')
        .matches(/^[a-zA-Z0-9\s\-&'.()]+$/)
        .withMessage('College name contains invalid characters')
        .escape(),

    body('location')
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Location must be between 2 and 100 characters')
        .escape(),

    body('email')
        .optional()
        .trim()
        .isEmail()
        .withMessage('Invalid email format')
        .normalizeEmail(),

    body('phone')
        .optional()
        .trim()
        .matches(/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/)
        .withMessage('Invalid phone number format'),

    body('website')
        .optional()
        .trim()
        .isURL({ protocols: ['http', 'https'], require_protocol: true })
        .withMessage('Invalid website URL'),

    body('establishedYear')
        .optional()
        .isInt({ min: 1800, max: new Date().getFullYear() })
        .withMessage(`Established year must be between 1800 and ${new Date().getFullYear()}`),

    body('type')
        .optional()
        .trim()
        .isIn(['Public', 'Private', 'Government', 'Deemed'])
        .withMessage('College type must be one of: Public, Private, Government, Deemed'),
];


export const getCollegeByIdValidation: ValidationChain[] = [
    param('id')
        .notEmpty()
        .withMessage('College ID is required')
        .isMongoId()
        .withMessage('Invalid college ID format'),
];


export const listCollegesValidation: ValidationChain[] = [
    query('page')
        // .optional()
        .isInt({ min: 1 })
        .withMessage('Page must be a positive integer'),

    query('limit')
        // .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage('Limit must be between 1 and 100'),

    query('search')
        // .optional()
        .trim()
        .isLength({ max: 200 })
        .withMessage('Search query must not exceed 200 characters')
        .escape(),

    query('type')
        .optional()
        .trim()
        .isIn(['Public', 'Private', 'Government', 'Deemed'])
        .withMessage('Invalid college type'),

    query('location')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Location must not exceed 100 characters')
        .escape(),

    query('sortBy')
        .optional()
        .isIn(['name', 'establishedYear', 'createdAt', 'updatedAt'])
        .withMessage('Invalid sort field'),

    query('order')
        .optional()
        .isIn(['asc', 'desc'])
        .withMessage('Order must be either asc or desc'),
];


export const deleteCollegeValidation: ValidationChain[] = [
    param('id')
        .notEmpty()
        .withMessage('College ID is required')
        .isMongoId()
        .withMessage('Invalid college ID format'),
];