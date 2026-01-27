import { Router } from 'express';
import { courseController } from '../controllers/courseController';
import { validate, validateFirst } from '../../../middlewares/validate.middleware';
import {
    createCourseValidation,
    updateCourseValidation,
    listCoursesValidation,
    getCourseByIdValidation,
    deleteCourseValidation,
} from '../validations/courseValidations';

import { courseImagesUploader } from '../../../utils';

const router = Router();

const courseUploadMiddleware = courseImagesUploader.fields([
    { name: 'cardImage', maxCount: 1 },
    { name: 'heroImage', maxCount: 1 },
    { name: 'descriptionImage', maxCount: 1 },
]);

const parseCourseBody = (req: any, res: any, next: any) => {
    const fieldsToParse = [
        'eligibility',
        'whyChoose',
        'syllabus',
        'careerOpportunities',
        'description',
        'recruiters',
        'courses',
        'scholarships',
        'facilities',
        'clubsandsocieties',
        'admissionFaqs',
        'courseFaqs',
        'feesPaymentFaqs',
        'scholarshipFaqs'
    ];

    fieldsToParse.forEach(field => {
        if (req.body[field] && typeof req.body[field] === 'string') {
            try {
                req.body[field] = JSON.parse(req.body[field]);
            } catch (error) {
                // Keep original value if parsing fails
            }
        }
    });

    next();
};

router.route('/')
    .get(listCoursesValidation, validateFirst, courseController.listCourses)
    .post(courseUploadMiddleware, parseCourseBody, createCourseValidation, validate, courseController.createCourse)
    .patch(courseUploadMiddleware, parseCourseBody, updateCourseValidation, validate, courseController.updateCourse);

router.route('/:id')
    .get(getCourseByIdValidation, validate, courseController.getCourseById)
    .delete(deleteCourseValidation, validate, courseController.deleteCourse);

export default router;
