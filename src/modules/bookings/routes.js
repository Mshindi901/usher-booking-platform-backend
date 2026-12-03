import express from 'express';
import {authenticate, authorize} from '../../middlewares/auth.js';
import {
    new_booking,
    admin_notes,
    get_client_by_phone,
    get_client_bookings,
    get_booking_by_date,
    get_booking_by_packages,
    get_booking_by_status,
    get_booking_ushers,
    assign_ushers_for_booking,
    get_ushers_booking,
    toggle_booking_status,
}  from './controller.js';
import {booking_limiter} from '../../middlewares/rate-limit.js';

const router = express.Router();

router.post('/booking', booking_limiter, new_booking);
router.post('/booking/notes', booking_limiter, authenticate, authorize('owner'), admin_notes);
router.get('/booking/client/phone', booking_limiter, authenticate, authorize('owner'), get_client_by_phone);
router.get('/booking/client', booking_limiter, authenticate, authorize('owner'), get_client_bookings);
router.get('/booking/date', booking_limiter, authenticate, authorize('owner'), get_booking_by_date);
router.get('/booking/services',booking_limiter, authenticate, authorize('owner'), get_booking_by_packages);
router.get('/booking/status', booking_limiter, authenticate, authorize('owner'), get_booking_by_status);
router.get('/booking/ushers/:id', booking_limiter, authenticate, authorize('owner'), get_booking_ushers);
router.get('/ushers/bookings/:id', booking_limiter, authenticate, authorize('owner', 'staff'), get_ushers_booking);
router.post('/booking/usher/:booking_id/:usher_id', booking_limiter, authenticate, authorize('owner'), assign_ushers_for_booking);
router.put('/booking/:id', booking_limiter, authenticate, authorize('owner'), toggle_booking_status);

export default router;