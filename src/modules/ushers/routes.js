import express from 'express';
import {
    get_all_ushers,
    get_ushers_by_active,
    delete_usher,
    get_current_usher
} from './controller.js';
import {authenticate, authorize} from '../../middlewares/auth.js';

const router = express.Router();

router.get('/ushers', authenticate, authorize('owner'), get_all_ushers);
router.get('/ushers/me', authenticate, authorize('staff'), get_current_usher);
router.get('/ushers/active', authenticate, authorize('owner'), get_ushers_by_active);
router.delete('/ushers/:id', authenticate, authorize('owner'), delete_usher);

export default router;