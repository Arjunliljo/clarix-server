import { Router } from 'express';
import { examController } from '../controllers/examController';
import { validate, validateFirst } from '../../../middlewares/validate.middleware';
import {
    listExamsValidation,
    createExamValidation,
    updateExamValidation,
    examIdValidation,
} from '../validations/examValidations';

const router = Router();

router.route('/')
    .get(listExamsValidation, validateFirst, examController.listExams)
    .post(createExamValidation, validate, examController.createExam)

router.route('/:id')
    .get(examIdValidation, validate, examController.getExamById)
    .patch(updateExamValidation, validate, examController.updateExam)
    .delete(examIdValidation, validate, examController.deleteExam)

export default router;
