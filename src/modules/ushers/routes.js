import express from 'express';
import {
    get_all_ushers,
    get_ushers_by_active,
    delete_usher,
    get_current_usher,
    toggle_usher_activity
} from './controller.js';
import {authenticate, authorize} from '../../middlewares/auth.js';
import {usher_limiter} from '../../middlewares/rate-limit.js';

const router = express.Router();

router.get('/ushers', usher_limiter, authenticate, authorize('owner'), get_all_ushers);
router.get('/ushers/me', usher_limiter, authenticate, authorize('staff'), get_current_usher);
router.get('/ushers/active', usher_limiter, authenticate, authorize('owner'), get_ushers_by_active);
router.put('/ushers/activity/:id', usher_limiter, authenticate, authorize('owner'), toggle_usher_activity);
router.delete('/ushers/:id', usher_limiter, authenticate, authorize('owner'), delete_usher);

export default router;