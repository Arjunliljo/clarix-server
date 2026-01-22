import { Router } from 'express';
import { aboutCMSController } from '../controllers/aboutCMSControllers';
import { validate } from '../../../../middlewares/validate.middleware';
import { updateAboutCMSValidation } from '../validations/aboutCMSvalidation';

const router = Router();

router.route('/')
    .get(aboutCMSController.getAboutPage)
    .post(updateAboutCMSValidation, validate, aboutCMSController.createAboutPage)
    .patch(updateAboutCMSValidation, validate, aboutCMSController.updateAboutPage);

export default router;
