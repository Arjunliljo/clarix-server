import { body, param, query, ValidationChain } from 'express-validator';

/**
 * Validation rules for creating a college
 * Validates and sanitizes all input data based on the complete college schema
 */
export const createCollegeValidation: ValidationChain[] = [
    // Basic Information
    body('name')
        .trim()
        .notEmpty()
        .withMessage('College name is required')
        .isLength({ min: 3, max: 200 })
        .withMessage('College name must be between 3 and 200 characters')
        .matches(/^[a-zA-Z0-9\s\-&'.()]+$/)
        .withMessage('College name contains invalid characters')
        .escape(),

    body('state')
        .trim()
        .notEmpty()
        .withMessage('State is required')
        .isLength({ min: 2, max: 100 })
        .withMessage('State must be between 2 and 100 characters')
        .escape(),

    body('city')
        .trim()
        .notEmpty()
        .withMessage('City is required')
        .isLength({ min: 2, max: 100 })
        .withMessage('City must be between 2 and 100 characters')
        .escape(),

    body('type')
        .trim()
        .notEmpty()
        .withMessage('College type is required')
        .toLowerCase()
        .isIn(['public', 'private', 'government', 'deemed'])
        .withMessage('College type must be one of: public, private, government, deemed'),

    body('rating')
        .optional()
        .isFloat({ min: 0, max: 5 })
        .withMessage('Rating must be between 0 and 5')
        .toFloat(),

    body('establishedYear')
        .notEmpty()
        .withMessage('Established year is required')
        .isInt({ min: 1800, max: new Date().getFullYear() })
        .withMessage(`Established year must be between 1800 and ${new Date().getFullYear()}`)
        .toInt(),

    body('accreditation')
        .trim()
        .notEmpty()
        .withMessage('Accreditation is required')
        .isLength({ min: 2, max: 100 })
        .withMessage('Accreditation must be between 2 and 100 characters')
        .escape(),

    body('logo')
        .trim()
        .notEmpty()
        .withMessage('Logo URL is required')
        .isURL({ protocols: ['http', 'https'] })
        .withMessage('Invalid logo URL format'),

    body('brochure')
        .optional()
        .trim()
        .isURL({ protocols: ['http', 'https'] })
        .withMessage('Invalid brochure URL format'),

    // Description & Details
    body('description')
        .trim()
        .notEmpty()
        .withMessage('Description is required')
        .isLength({ min: 10, max: 5000 })
        .withMessage('Description must be between 10 and 5000 characters')
        .escape(),

    body('university')
        .notEmpty()
        .withMessage('University ID is required')
        .isMongoId()
        .withMessage('Invalid university ID format'),

    body('students')
        .optional()
        .isInt({ min: 0 })
        .withMessage('Number of students must be a positive integer')
        .toInt(),

    body('campusSize')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Campus size must not exceed 100 characters')
        .escape(),

    // Placement Information
    body('averageSalary')
        .optional()
        .isInt({ min: 0 })
        .withMessage('Average salary must be a positive number')
        .toInt(),

    body('placementPercentage')
        .optional()
        .isFloat({ min: 0, max: 100 })
        .withMessage('Placement percentage must be between 0 and 100')
        .toFloat(),

    body('highestSalary')
        .optional()
        .isInt({ min: 0 })
        .withMessage('Highest salary must be a positive number')
        .toInt(),

    body('recruiters')
        .optional()
        .isArray()
        .withMessage('Recruiters must be an array'),

    body('recruiters.*')
        .optional()
        .isMongoId()
        .withMessage('Each recruiter ID must be a valid MongoDB ID'),

    // Courses
    body('courses')
        .optional()
        .isArray()
        .withMessage('Courses must be an array'),

    body('courses.*')
        .optional()
        .isMongoId()
        .withMessage('Each course ID must be a valid MongoDB ID'),

    // Admission Dates
    body('applicationOpeningDate')
        .optional()
        .isISO8601()
        .withMessage('Invalid application opening date format')
        .toDate(),

    body('applicationClosingDate')
        .optional()
        .isISO8601()
        .withMessage('Invalid application closing date format')
        .toDate(),

    body('entranceExam')
        .optional()
        .isMongoId()
        .withMessage('Invalid entrance exam ID format'),

    body('entranceExamDate')
        .optional()
        .isISO8601()
        .withMessage('Invalid entrance exam date format')
        .toDate(),

    body('meritListAnnouncementDate')
        .optional()
        .isISO8601()
        .withMessage('Invalid merit list announcement date format')
        .toDate(),

    body('counsellingStartsFrom')
        .optional()
        .isISO8601()
        .withMessage('Invalid counselling start date format')
        .toDate(),

    body('accademicSectionStartsFrom')
        .optional()
        .isISO8601()
        .withMessage('Invalid academic section start date format')
        .toDate(),

    body('admissionMode')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Admission mode must not exceed 100 characters')
        .escape(),

    // Fees Information
    body('hostelFee')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Hostel fee must not exceed 100 characters')
        .escape(),

    body('messFee')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Mess fee must not exceed 100 characters')
        .escape(),

    body('libraryFee')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Library fee must not exceed 100 characters')
        .escape(),

    body('laboratoryFee')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Laboratory fee must not exceed 100 characters')
        .escape(),

    body('sportsFee')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Sports fee must not exceed 100 characters')
        .escape(),

    // Scholarships
    body('scholarships')
        .optional()
        .isArray()
        .withMessage('Scholarships must be an array'),

    body('scholarships.*')
        .optional()
        .isMongoId()
        .withMessage('Each scholarship ID must be a valid MongoDB ID'),

    // Facilities & Campus Life
    body('facilities')
        .optional()
        .isArray()
        .withMessage('Facilities must be an array'),

    body('facilities.*')
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Each facility must be between 2 and 100 characters')
        .escape(),

    body('clubsandsocieties')
        .optional()
        .isArray()
        .withMessage('Clubs and societies must be an array'),

    body('clubsandsocieties.*')
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Each club/society must be between 2 and 100 characters')
        .escape(),

    body('campusLifeDescription')
        .optional()
        .trim()
        .isLength({ max: 2000 })
        .withMessage('Campus life description must not exceed 2000 characters')
        .escape(),

    // Images
    body('campusImages')
        .optional()
        .isArray()
        .withMessage('Campus images must be an array'),

    body('campusImages.*')
        .optional()
        .trim()
        .isURL({ protocols: ['http', 'https'] })
        .withMessage('Each campus image must be a valid URL'),

    body('hostelImages')
        .optional()
        .isArray()
        .withMessage('Hostel images must be an array'),

    body('hostelImages.*')
        .optional()
        .trim()
        .isURL({ protocols: ['http', 'https'] })
        .withMessage('Each hostel image must be a valid URL'),

    body('labsImages')
        .optional()
        .isArray()
        .withMessage('Labs images must be an array'),

    body('labsImages.*')
        .optional()
        .trim()
        .isURL({ protocols: ['http', 'https'] })
        .withMessage('Each lab image must be a valid URL'),

    body('eventsImages')
        .optional()
        .isArray()
        .withMessage('Events images must be an array'),

    body('eventsImages.*')
        .optional()
        .trim()
        .isURL({ protocols: ['http', 'https'] })
        .withMessage('Each event image must be a valid URL'),

    // FAQs - Admission
    body('admissionFaqs')
        .optional()
        .isArray()
        .withMessage('Admission FAQs must be an array'),

    body('admissionFaqs.*.question')
        .optional()
        .trim()
        .isLength({ min: 5, max: 500 })
        .withMessage('FAQ question must be between 5 and 500 characters')
        .escape(),

    body('admissionFaqs.*.answer')
        .optional()
        .trim()
        .isLength({ min: 5, max: 2000 })
        .withMessage('FAQ answer must be between 5 and 2000 characters')
        .escape(),

    // FAQs - Course
    body('courseFaqs')
        .optional()
        .isArray()
        .withMessage('Course FAQs must be an array'),

    body('courseFaqs.*.question')
        .optional()
        .trim()
        .isLength({ min: 5, max: 500 })
        .withMessage('FAQ question must be between 5 and 500 characters')
        .escape(),

    body('courseFaqs.*.answer')
        .optional()
        .trim()
        .isLength({ min: 5, max: 2000 })
        .withMessage('FAQ answer must be between 5 and 2000 characters')
        .escape(),

    // FAQs - Fees Payment
    body('feesPaymentFaqs')
        .optional()
        .isArray()
        .withMessage('Fees payment FAQs must be an array'),

    body('feesPaymentFaqs.*.question')
        .optional()
        .trim()
        .isLength({ min: 5, max: 500 })
        .withMessage('FAQ question must be between 5 and 500 characters')
        .escape(),

    body('feesPaymentFaqs.*.answer')
        .optional()
        .trim()
        .isLength({ min: 5, max: 2000 })
        .withMessage('FAQ answer must be between 5 and 2000 characters')
        .escape(),

    // FAQs - Scholarship
    body('scholarshipFaqs')
        .optional()
        .isArray()
        .withMessage('Scholarship FAQs must be an array'),

    body('scholarshipFaqs.*.question')
        .optional()
        .trim()
        .isLength({ min: 5, max: 500 })
        .withMessage('FAQ question must be between 5 and 500 characters')
        .escape(),

    body('scholarshipFaqs.*.answer')
        .optional()
        .trim()
        .isLength({ min: 5, max: 2000 })
        .withMessage('FAQ answer must be between 5 and 2000 characters')
        .escape(),
];


export const updateCollegeValidation: ValidationChain[] = [
    param('id')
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

    body('rating')
        .optional()
        .isFloat({ min: 0, max: 5 })
        .withMessage('Rating must be between 0 and 5')
        .toFloat(),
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