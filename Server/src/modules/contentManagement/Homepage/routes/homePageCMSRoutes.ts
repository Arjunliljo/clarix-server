
import { Router } from 'express';
import { homePageCMSController } from '../controllers/homePageCMScontroller';
import { validate } from '../../../../middlewares/validate.middleware';
import { updateHomePageValidation } from '../validations/homePageCMSValidation';

const router = Router();

router.route('/')
    .get(homePageCMSController.getHomePage)
    .post(updateHomePageValidation, validate, homePageCMSController.createHomePage)
    .patch(updateHomePageValidation, validate, homePageCMSController.updateHomePage);

export default router;
