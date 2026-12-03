import { Request, Response } from 'express';
import { Enquiry } from '../models/Enquiry.model';
import { sendEnquiryNotification, sendEnquiryConfirmation } from '../utils/email';
import mongoose from 'mongoose';

export const createEnquiry = async (req: Request, res: Response): Promise<void> => {
  try {
    if (mongoose.connection.readyState !== 1) {
      res.status(503).json({
        success: false,
        message: 'Enquiry storage is temporarily unavailable. Please email us directly.',
      });
      return;
    }

    const { name, email, phone, company, projectType, budget, description } = req.body;
    const ipAddress = req.ip || req.socket.remoteAddress;

    const enquiry = new Enquiry({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim(),
      company: company?.trim(),
      projectType: projectType.trim(),
      budget: budget.trim(),
      description: description.trim(),
      ipAddress,
    });

    await enquiry.save();

    // Send emails (non-blocking)
    Promise.all([
      sendEnquiryNotification({ name, email, phone, company, projectType, budget, description }),
      sendEnquiryConfirmation({ name, email, phone, company, projectType, budget, description }),
    ]).catch((err) => console.error('Email error:', err));

    res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully. We'll be in touch soon!",
    });
  } catch (error) {
    console.error('Create enquiry error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit enquiry. Please try again.',
    });
  }
};
