import express from 'express';
import {
    admin_sign_up,
    owner_sign_up,
    staff_sign_up,
    sign_in,
    get_all_user_by_role,
    get_all_users,
    get_user_by_id,
    update_user,
    delete_user
} from './controller.js';
import {authenticate, authorize} from '../../middlewares/auth.js';
import {auth_limiter} from '../../middlewares/rate-limit.js';

const router = express.Router();

router.post('/auth/admin/signup', auth_limiter, authenticate, authorize('admin'), admin_sign_up);
router.post('/auth/owner/signup', auth_limiter, authenticate, authorize('admin'), owner_sign_up);
router.post('/auth/staff/signup', auth_limiter, authenticate, authorize('admin', 'owner'), staff_sign_up);
router.post('/auth/signin', auth_limiter, sign_in);
router.get('/auth/user/role', auth_limiter, authenticate, authorize('admin'), get_all_user_by_role);
router.get('/auth/users', auth_limiter, authenticate, authorize('admin'), get_all_users);
router.get('/auth/users/:id', auth_limiter, authenticate, authorize('owner', 'admin'), get_user_by_id);
router.put('/auth/user/:id', auth_limiter, authenticate, authorize('admin', 'owner', 'staff'), update_user);
router.delete('/auth/user/:id', auth_limiter, authenticate, authorize('admin', 'owner'), delete_user);

export default router;