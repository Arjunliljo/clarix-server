import { Router } from 'express';
import { collegeController } from '../controllers/collegeControllers';

const router = Router();

router.route('/')
    .get(collegeController.listColleges)
    .put(collegeController.updateCollege);

export default router;
