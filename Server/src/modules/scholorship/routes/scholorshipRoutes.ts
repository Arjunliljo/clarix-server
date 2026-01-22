import { Router } from 'express';
import { scholarshipController } from '../controllers/scholorshipControllers';
import { validate, validateFirst } from '../../../middlewares/validate.middleware';
import {
    listScholarshipValidation,
    createScholarshipValidation,
    updateScholarshipValidation,
    scholarshipIdValidation,
} from '../validations/scholorshipValidations';

const router = Router();

router.route('/')
    .get(listScholarshipValidation, validateFirst, scholarshipController.listScholarships)
    .post(createScholarshipValidation, validate, scholarshipController.createScholarship);

router.route('/:id')
    .get(scholarshipIdValidation, validate, scholarshipController.getScholarshipById)
    .patch(updateScholarshipValidation, validate, scholarshipController.updateScholarship)
    .delete(scholarshipIdValidation, validate, scholarshipController.deleteScholarship);

export default router;
