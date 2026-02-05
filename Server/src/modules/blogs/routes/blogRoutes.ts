import { Router, type RequestHandler } from 'express';
import { blogController } from '../controllers/blogController';
import { generalUploader } from '../../../utils';

const router = Router();

const blogUploadMiddleware: RequestHandler = generalUploader.fields([
    { name: 'thumbnail', maxCount: 1 },
]);

router.get('/', blogController.listBlogs);
router.post('/', blogUploadMiddleware, blogController.createBlog);

export default router;
