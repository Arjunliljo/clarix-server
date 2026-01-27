import { Router } from 'express';
import { streamController } from '../controllers/SteamController';
import { validate, validateFirst } from '../../../middlewares/validate.middleware';
import {
    createStreamValidation,
    updateStreamValidation,
    listStreamsValidation,
    getStreamByIdValidation,
    deleteStreamValidation,
} from '../validations/streamValidations';
import { generalUploader } from '../../../utils';

const router = Router();

const streamUploadMiddleware = generalUploader.fields([
    { name: 'image', maxCount: 1 },
]);

router.get('/', listStreamsValidation, validateFirst, streamController.listStreams);

router.post('/', streamUploadMiddleware, createStreamValidation, validate, streamController.createStream);

router.patch('/:id', streamUploadMiddleware, updateStreamValidation, validate, streamController.updateStream);

router.get('/:id', getStreamByIdValidation, validate, streamController.getStreamById);

router.delete('/:id', deleteStreamValidation, validate, streamController.deleteStream);

router.patch('/:id/toggle', getStreamByIdValidation, validate, streamController.toggleStreamStatus);

export default router;

