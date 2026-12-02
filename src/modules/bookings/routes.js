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

const router = express.Router();

router.post('/booking', new_booking);
router.post('/booking/notes', authenticate, authorize('owner'), admin_notes);
router.get('/booking/client/phone', authenticate, authorize('owner'), get_client_by_phone);
router.get('/booking/client', authenticate, authorize('owner'), get_client_bookings);
router.get('/booking/date', authenticate, authorize('owner'), get_booking_by_date);
router.get('/booking/services', authenticate, authorize('owner'), get_booking_by_packages);
router.get('/booking/status', authenticate, authorize('owner'), get_booking_by_status);
router.get('/booking/ushers/:id', authenticate, authorize('owner'), get_booking_ushers);
router.get('/ushers/bookings/:id', authenticate, authorize('owner', 'staff'), get_ushers_booking);
router.post('/booking/usher/:booking_id/:usher_id', authenticate, authorize('owner'), assign_ushers_for_booking);
router.put('/booking/:id', authenticate, authorize('owner'), toggle_booking_status);

export default router;