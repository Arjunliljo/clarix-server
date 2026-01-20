import { Router } from 'express';
import collegeRoutes from '../modules/colleges/routes/collegeRoutes';

const router = Router();

router.use('/college', collegeRoutes);

export default router;
