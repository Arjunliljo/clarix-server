import { Router } from 'express';
import { recruitersController } from '../controllers/recruitersController';
import { validate, validateFirst } from '../../../middlewares/validate.middleware';
import {
    listRecruitersValidation,
    createRecruiterValidation,
    updateRecruiterValidation,
    recruiterIdValidation,
} from '../validations/recruitersValidation';

const router = Router();

router.route('/')
    .get(listRecruitersValidation, validateFirst, recruitersController.listRecruiters)
    .post(createRecruiterValidation, validate, recruitersController.createRecruiter);

router.route('/:id')
    .get(recruiterIdValidation, validate, recruitersController.getRecruiterById)
    .patch(updateRecruiterValidation, validate, recruitersController.updateRecruiter)
    .delete(recruiterIdValidation, validate, recruitersController.deleteRecruiter);

export default router;
