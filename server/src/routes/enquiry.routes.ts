import { Router } from 'express';
import { body } from 'express-validator';
import { createEnquiry } from '../controllers/enquiry.controller';
import { enquiryLimiter } from '../middleware/rateLimiter';
import { validate } from '../middleware/validate';

const router = Router();

const enquiryValidation = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }).withMessage('Name too long'),
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('phone').optional({ checkFalsy: true }).trim().isLength({ max: 30 }).withMessage('Phone number is too long'),
  body('company').optional().trim().isLength({ max: 100 }),
  body('projectType').trim().notEmpty().withMessage('Project type is required'),
  body('budget').trim().notEmpty().withMessage('Budget range is required'),
  body('description').trim().notEmpty().withMessage('Project description is required').isLength({ min: 20, max: 2000 }).withMessage('Description must be between 20 and 2000 characters'),
];

router.post('/', enquiryLimiter, enquiryValidation, validate, createEnquiry);

export default router;
