import { Router } from 'express';
import { careersCMSController } from '../controllers/careerCMSControllers.js';
import { validate } from '../../../../middlewares/validate.middleware.js';
import { updateCareersCMSValidation } from '../validations/careerCMSvalidation.js';

const router = Router();

router.route('/')
    .get(careersCMSController.getCareersPage)
    .post(updateCareersCMSValidation, validate, careersCMSController.createCareersPage)
    .patch(updateCareersCMSValidation, validate, careersCMSController.updateCareersPage);

export default router;
