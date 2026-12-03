import express from 'express';
import {
    new_package,
    get_all_packages,
    get_package_by_activity,
    get_package_by_id,
    toggle_package_activity,
    update_package,
    delete_package
} from './controller.js';
import {authenticate, authorize} from '../../middlewares/auth.js';
import {service_limiter} from '../../middlewares/rate-limit.js';

const router = express.Router();

router.post('/services', service_limiter, authenticate, authorize('owner'), new_package);
router.get('/services', service_limiter, get_all_packages);
router.get('/services/activity', service_limiter,  authenticate, authorize('owner'), get_package_by_activity);
router.get('/service/:id', service_limiter, authenticate, authorize('owner'), get_package_by_id);
router.put('/services/activity/:id', service_limiter, authenticate, authorize('owner'), toggle_package_activity);
router.put('/services/:id', service_limiter, authenticate, authorize('owner'), update_package);
router.delete('/services/:id', service_limiter, authenticate, authorize('owner'), delete_package);

export default router;