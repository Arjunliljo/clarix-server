import { Router } from 'express';
import { examController } from '../controllers/examController';
import { validate } from '../../../middlewares/validate.middleware';
import {
    createExamValidation,
    updateExamValidation,
    examIdValidation,
} from '../validations/examValidations';

const router = Router();

router.route('/')
    .get(examController.listExams)
    .post(createExamValidation, validate, examController.createExam)
    .patch(updateExamValidation, validate, examController.updateExam);

router.route('/:id')
    .get(examIdValidation, validate, examController.getExamById)
    .delete(examIdValidation, validate, examController.deleteExam);

export default router;
