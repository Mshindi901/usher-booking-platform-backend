import express from 'express';
import {
    new_platform_settings,
    update_platform_settings,
    get_platform_settings,
    toggle_status
} from './controller.js';
import {authenticate, authorize} from '../../middlewares/auth.js';
import {update_setting_limiter} from '../../middlewares/rate-limit.js';

const router = express.Router();

router.post('/platform-setting', authenticate, authorize('owner', 'admin'), new_platform_settings);
router.put('/platform-setting/:id', update_setting_limiter, authenticate, authorize('owner'), update_platform_settings);
router.get('/platform-setting', get_platform_settings);
router.put('/platform-setting/status/:id', authenticate, authorize('admin'), toggle_status);

export default router;