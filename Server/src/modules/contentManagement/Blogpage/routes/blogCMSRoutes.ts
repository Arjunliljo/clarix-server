import { Router } from 'express';
import { blogCMSController } from '../controllers/blogCMSControllers';
import { validate } from '../../../../middlewares/validate.middleware';
import { updateBlogCMSValidation } from '../validations/blogCMSvalidation';

const router = Router();

router.route('/')
    .get(blogCMSController.getBlogPage)
    .post(updateBlogCMSValidation, validate, blogCMSController.createBlogPage)
    .patch(updateBlogCMSValidation, validate, blogCMSController.updateBlogPage);

export default router;
