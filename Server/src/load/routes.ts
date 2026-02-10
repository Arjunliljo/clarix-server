import { Router } from 'express';
import collegeRoutes from '../modules/colleges/routes/collegeRoutes';
import courseRoutes from '../modules/courses/routes/courseRoutes';
import examRoutes from '../modules/exams/routes/examRoutes';
import scholarshipRoutes from '../modules/scholorship/routes/scholorshipRoutes';
import recruitersRoutes from '../modules/recruiters/routes/recruitersRoutes';
import jobRoutes from '../modules/jobs/routes/jobRoutes';
import reviewRoutes from '../modules/reviews/routes/reviewRoutes';
import streamRoutes from '../modules/streams/routes/streamRoutes';
import universityRoutes from '../modules/universities/routes/universityRoutes';
import homePageCMSRoutes from '../modules/contentManagement/Homepage/routes/homePageCMSRoutes';
import blogCMSRoutes from '../modules/contentManagement/Blogpage/routes/blogCMSRoutes';
import aboutCMSRoutes from '../modules/contentManagement/Aboutpage/routes/aboutCMSRoutes';
import careerCMSRoutes from '../modules/contentManagement/Careerpage/routes/careerCMSRoutes';
import footerCMSRoutes from '../modules/contentManagement/Footer/routes/footerCMSRoutes';
import blogRoutes from '../modules/blogs/routes/blogRoutes';
import userRoutes from '../modules/users/routes/userRoutes';

const router = Router();

router.use('/college', collegeRoutes);
router.use('/course', courseRoutes);
router.use('/exam', examRoutes);
router.use('/scholarship', scholarshipRoutes);
router.use('/recruiter', recruitersRoutes);
router.use('/job', jobRoutes);
router.use('/review', reviewRoutes);
router.use('/stream', streamRoutes);
router.use('/university', universityRoutes);
router.use('/reviews', reviewRoutes);
router.use('/cms/homepage', homePageCMSRoutes);
router.use('/cms/blogpage', blogCMSRoutes);
router.use('/cms/aboutpage', aboutCMSRoutes);
router.use('/cms/careerpage', careerCMSRoutes);
router.use('/cms/footer', footerCMSRoutes);
router.use('/blog', blogRoutes);
router.use('/users', userRoutes);

export default router;
