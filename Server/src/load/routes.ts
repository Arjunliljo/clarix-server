import { Router } from 'express';
import collegeRoutes from '../modules/colleges/routes/collegeRoutes';
import courseRoutes from '../modules/courses/routes/courseRoutes';
import examRoutes from '../modules/exams/routes/examRoutes';
import scholarshipRoutes from '../modules/scholorship/routes/scholorshipRoutes';
import recruitersRoutes from '../modules/recruiters/routes/recruitersRoutes';
import jobRoutes from '../modules/jobs/routes/jobRoutes';
import reviewRoutes from '../modules/reviews/routes/reviewRoutes';
import homePageCMSRoutes from '../modules/contentManagement/Homepage/routes/homePageCMSRoutes';
import blogCMSRoutes from '../modules/contentManagement/Blogpage/routes/blogCMSRoutes';
import aboutCMSRoutes from '../modules/contentManagement/Aboutpage/routes/aboutCMSRoutes';

const router = Router();

router.use('/college', collegeRoutes);
router.use('/course', courseRoutes);
router.use('/exam', examRoutes);
router.use('/scholarship', scholarshipRoutes);
router.use('/recruiter', recruitersRoutes);
router.use('/job', jobRoutes);
router.use('/review', reviewRoutes);
router.use('/cms/homepage', homePageCMSRoutes);
router.use('/cms/blogpage', blogCMSRoutes);
router.use('/cms/aboutpage', aboutCMSRoutes);

export default router;
