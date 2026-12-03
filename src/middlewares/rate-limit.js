import {rateLimit} from 'express-rate-limit';

export const auth_limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,

    message: {
        success: false,
        message: "Too many login attempts. Try again later."
    },

    standardHeaders: true,
    legacyHeaders: false
});

export const booking_limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 7,

    message: {
        success: false,
        message: "Too many login attempts. Try again later."
    },

    standardHeaders: true,
    legacyHeaders: false
});

export const service_limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 9,

    message: {
        success: false,
        message: "Too many login attempts. Try again later."
    },

    standardHeaders: true,
    legacyHeaders: false
});

export const usher_limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,

    message: {
        success: false,
        message: "Too many login attempts. Try again later."
    },

    standardHeaders: true,
    legacyHeaders: false
});

export const update_setting_limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,

    message: {
        success: false,
        message: "Too many login attempts. Try again later."
    },

    standardHeaders: true,
    legacyHeaders: false
})