import { Router } from 'express';
import { footerCMSController } from '../controllers/footerCMSController';
import { validate } from '../../../../middlewares/validate.middleware';
import { updateFooterCMSValidation } from '../validations/footerCMSValidation';

const router = Router();

router.route('/')
    .get(footerCMSController.getFooter)
    .post(updateFooterCMSValidation, validate, footerCMSController.createFooter)
    .patch(updateFooterCMSValidation, validate, footerCMSController.updateFooter);

export default router;
