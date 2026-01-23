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
import { collegeFilesUploader } from '../../../utils';

const router = Router();

// Upload middleware for college creation
// Handles: logo, brochure, campusImages, hostelImages, labsImages, eventsImages
const collegeUploadMiddleware = collegeFilesUploader.fields([
    { name: 'logo', maxCount: 1 },
    { name: 'brochure', maxCount: 1 },
    { name: 'campusImages', maxCount: 10 },
    { name: 'hostelImages', maxCount: 10 },
    { name: 'labsImages', maxCount: 10 },
    { name: 'eventsImages', maxCount: 10 }
]);

router.route('/')
    .get(listCollegesValidation, validateFirst, collegeController.listColleges)
    .post(collegeUploadMiddleware, createCollegeValidation, validate, collegeController.createCollege)

router.route('/:id')
    .get(getCollegeByIdValidation, validate, collegeController.getCollegeById)
    .delete(deleteCollegeValidation, validate, collegeController.deleteCollege)
    .patch(updateCollegeValidation, validate, collegeController.updateCollege);

export default router;
