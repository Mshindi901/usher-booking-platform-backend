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

const router = express.Router();

router.post('/services', authenticate, authorize('owner'), new_package);
router.get('/services', authenticate, authorize('owner'), get_all_packages);
router.get('/services/activity', authenticate, authorize('owner'), get_package_by_activity);
router.get('/service/:id', authenticate, authorize('owner'), get_package_by_id);
router.put('/services/activity/:id', authenticate, authorize('owner'), toggle_package_activity);
router.put('/services/:id', authenticate, authorize('owner'), update_package);
router.delete('/services/:id', authenticate, authorize('owner'), delete_package);

export default router;