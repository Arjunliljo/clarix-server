import { Router } from 'express';
import { careersCMSController } from '../controllers/careerCMSControllers';
import { validate } from '../../../../middlewares/validate.middleware';
import { updateCareersCMSValidation } from '../validations/careerCMSvalidation';

const router = Router();

router.route('/')
    .get(careersCMSController.getCareersPage)
    .post(updateCareersCMSValidation, validate, careersCMSController.createCareersPage)
    .patch(updateCareersCMSValidation, validate, careersCMSController.updateCareersPage);

export default router;
