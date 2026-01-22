import { Router } from 'express';
import { reviewController } from '../controllers/reviewControllers';
import { validate, validateFirst } from '../../../middlewares/validate.middleware';
import {
    listReviewValidation,
    createReviewValidation,
    updateReviewValidation,
    reviewIdValidation,
} from '../validations/reviewValidations';

const router = Router();

router.route('/')
    .get(listReviewValidation, validateFirst, reviewController.listReviews)
    .post(createReviewValidation, validate, reviewController.createReview);

router.route('/:id')
    .get(reviewIdValidation, validate, reviewController.getReviewById)
    .patch(updateReviewValidation, validate, reviewController.updateReview)
    .delete(reviewIdValidation, validate, reviewController.deleteReview);

export default router;
