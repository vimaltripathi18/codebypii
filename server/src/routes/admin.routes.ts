import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { body, param } from 'express-validator';
import {
  getAdminSession,
  getEnquiries,
  loginAdmin,
  logoutAdmin,
  updateEnquiryStatus,
} from '../controllers/admin.controller';
import { requireAdmin } from '../middleware/adminAuth';
import { validate } from '../middleware/validate';

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many login attempts. Please try again later.' },
});

router.post(
  '/login',
  loginLimiter,
  body('username').isString().trim().notEmpty().withMessage('Username is required'),
  body('password').isString().notEmpty().withMessage('Password is required'),
  validate,
  loginAdmin,
);
router.post('/logout', logoutAdmin);
router.get('/me', requireAdmin, getAdminSession);
router.get('/enquiries', requireAdmin, getEnquiries);
router.patch(
  '/enquiries/:id/status',
  requireAdmin,
  param('id').isMongoId().withMessage('Invalid enquiry ID'),
  body('status').isIn(['new', 'contacted', 'in-progress', 'closed']).withMessage('Invalid enquiry status'),
  validate,
  updateEnquiryStatus,
);

export default router;
