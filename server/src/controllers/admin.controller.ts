import { Request, Response } from 'express';
import mongoose from 'mongoose';
import {
  adminCredentialsConfigured,
  clearAdminSessionCookie,
  credentialsMatch,
  createAdminSession,
  setAdminSessionCookie,
} from '../middleware/adminAuth';
import { Enquiry } from '../models/Enquiry.model';

export const loginAdmin = (req: Request, res: Response): void => {
  if (!adminCredentialsConfigured()) {
    res.status(503).json({ success: false, message: 'Admin authentication is not configured.' });
    return;
  }

  const { username, password } = req.body as { username: string; password: string };
  if (!credentialsMatch(username, password)) {
    res.status(401).json({ success: false, message: 'Invalid username or password.' });
    return;
  }

  const session = createAdminSession();
  setAdminSessionCookie(res, session.token);
  res.setHeader('Cache-Control', 'no-store');
  res.json({ success: true, data: { expiresAt: session.expiresAt } });
};

export const logoutAdmin = (_req: Request, res: Response): void => {
  clearAdminSessionCookie(res);
  res.json({ success: true });
};

export const getAdminSession = (_req: Request, res: Response): void => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({ success: true, data: { authenticated: true } });
};

export const getEnquiries = async (_req: Request, res: Response): Promise<void> => {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({ success: false, message: 'Enquiry storage is temporarily unavailable.' });
    return;
  }

  try {
    const enquiries = await Enquiry.find()
      .select('-ipAddress -__v')
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();
    res.json({ success: true, data: enquiries });
  } catch (error) {
    console.error('Failed to fetch enquiries:', error);
    res.status(500).json({ success: false, message: 'Failed to load enquiries.' });
  }
};

export const updateEnquiryStatus = async (req: Request, res: Response): Promise<void> => {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({ success: false, message: 'Enquiry storage is temporarily unavailable.' });
    return;
  }

  try {
    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true },
    ).select('-ipAddress -__v');

    if (!enquiry) {
      res.status(404).json({ success: false, message: 'Enquiry not found.' });
      return;
    }
    res.json({ success: true, data: enquiry });
  } catch (error) {
    if (error instanceof mongoose.Error.CastError) {
      res.status(400).json({ success: false, message: 'Invalid enquiry ID.' });
      return;
    }
    console.error('Failed to update enquiry status:', error);
    res.status(500).json({ success: false, message: 'Failed to update enquiry.' });
  }
};
