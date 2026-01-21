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

const router = Router();

router.route('/')
    .get(listCoursesValidation, validateFirst, courseController.listCourses)
    .post(createCourseValidation, validate, courseController.createCourse)
    .patch(updateCourseValidation, validate, courseController.updateCourse);

router.route('/:id')
    .get(getCourseByIdValidation, validate, courseController.getCourseById)
    .delete(deleteCourseValidation, validate, courseController.deleteCourse);

export default router;
