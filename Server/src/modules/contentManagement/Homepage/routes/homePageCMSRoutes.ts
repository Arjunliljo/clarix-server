
import { Router } from 'express';
import { homePageCMSController } from '../controllers/homePageCMScontroller';
import { validate } from '../../../../middlewares/validate.middleware';
import { updateHomePageValidation } from '../validations/homePageCMSValidation';
import { cmsHomePageUploader } from '../../../../utils/uploader';

const router = Router();

// Upload middleware for background media file and location images
const cmsUploadMiddleware = cmsHomePageUploader.fields([
    { name: 'hero[backgroundMedia][backgroundFile]', maxCount: 20 },
    { name: 'location[images][]', maxCount: 50 },
]);

router.route('/')
    .get(homePageCMSController.getHomePage)
    .post(cmsUploadMiddleware, updateHomePageValidation, validate, homePageCMSController.createHomePage)
    .patch(cmsUploadMiddleware, updateHomePageValidation, validate, homePageCMSController.updateHomePage);

export default router;
