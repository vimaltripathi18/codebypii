import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import nodemailer from 'nodemailer';
import Enquiry from '../models/Enquiry';

const router = Router();

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { success: false, message: 'Too many enquiries submitted. Please try again later.' },
});

const validation = [
  body('name').trim().isLength({ min: 2, max: 100 }).escape(),
  body('email').trim().isEmail().normalizeEmail().isLength({ max: 254 }),
  body('company').optional({ checkFalsy: true }).trim().isLength({ max: 100 }).escape(),
  body('projectType').trim().isLength({ min: 1, max: 100 }).escape(),
  body('budget').trim().isLength({ min: 1, max: 100 }).escape(),
  body('description').trim().isLength({ min: 20, max: 2000 }).escape(),
];

async function sendNotification(enquiry: {
  name: string;
  email: string;
  company?: string;
  projectType: string;
  budget: string;
  description: string;
}) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER || process.env.EMAIL_USER;
  const pass = process.env.SMTP_PASS || process.env.EMAIL_PASSWORD;
  const notificationEmail = process.env.NOTIFICATION_EMAIL;

  if (!host || !user || !pass || !notificationEmail) return false;

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"CodeByPii Website" <${user}>`,
    to: notificationEmail,
    replyTo: enquiry.email,
    subject: `New project enquiry from ${enquiry.name}`,
    text: [
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      `Company: ${enquiry.company || 'Not provided'}`,
      `Project type: ${enquiry.projectType}`,
      `Budget: ${enquiry.budget}`,
      '',
      enquiry.description,
    ].join('\n'),
  });

  return true;
}

router.post('/', enquiryLimiter, validation, async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(422).json({
      success: false,
      message: 'Please check the information and try again.',
      errors: errors.array(),
    });
    return;
  }

  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({
      success: false,
      message: 'The enquiry service is temporarily unavailable. Please email us directly.',
    });
    return;
  }

  try {
    const enquiry = await Enquiry.create({
      name: req.body.name,
      email: req.body.email,
      company: req.body.company,
      projectType: req.body.projectType,
      budget: req.body.budget,
      description: req.body.description,
    });

    try {
      await sendNotification(enquiry.toObject());
    } catch (emailError) {
      console.error('Enquiry saved but notification email failed:', emailError);
    }

    res.status(201).json({
      success: true,
      message: 'Thanks! Your enquiry has been received.',
      data: { id: enquiry._id },
    });
  } catch (error) {
    console.error('Failed to save enquiry:', error);
    res.status(500).json({ success: false, message: 'Unable to submit your enquiry right now.' });
  }
});

export default router;
