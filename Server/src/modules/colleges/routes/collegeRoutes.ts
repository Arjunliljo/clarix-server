import { Router } from 'express';
import { collegeController } from '../controllers/collegeControllers';
import { validate, validateFirst } from '../../../middlewares/validate.middleware';
import {
    createCollegeValidation,
    updateCollegeValidation,
    listCollegesValidation,
    getCollegeByIdValidation,
    deleteCollegeValidation,
} from '../validations/CollegeValidations';

const router = Router();


router.route('/')
    .get(listCollegesValidation, validateFirst, collegeController.listColleges)
    .post(createCollegeValidation, validate, collegeController.createCollege)

router.route('/:id')
    .get(getCollegeByIdValidation, validate, collegeController.getCollegeById)
    .delete(deleteCollegeValidation, validate, collegeController.deleteCollege)
    .patch(updateCollegeValidation, validate, collegeController.updateCollege);

export default router;
