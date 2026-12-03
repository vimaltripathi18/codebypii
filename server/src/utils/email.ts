import nodemailer from 'nodemailer';

interface EnquiryEmailData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  projectType: string;
  budget: string;
  description: string;
}

function createTransporter() {
  const service = process.env.EMAIL_SERVICE;
  
  if (service === 'gmail') {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });
  }
  
  // SMTP fallback
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
}

export async function sendEnquiryNotification(data: EnquiryEmailData): Promise<void> {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
    console.log('Email not configured. Enquiry saved to database only.');
    return;
  }

  const transporter = createTransporter();
  const recipientEmail = process.env.NOTIFICATION_EMAIL || process.env.EMAIL_USER;

  const mailOptions = {
    from: `"CodeByPii Website" <${process.env.EMAIL_USER}>`,
    to: recipientEmail,
    subject: `New Project Enquiry from ${data.name}`,
    html: `
      <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; background: #101B17; color: #F4F2EA; padding: 40px; border-radius: 12px;">
        <div style="margin-bottom: 32px;">
          <span style="font-size: 24px; font-weight: 700; color: #C5F36B;">CodeByPii</span>
        </div>
        <h2 style="font-size: 20px; margin-bottom: 24px; color: #F4F2EA;">New Project Enquiry</h2>
        <div style="background: #192720; border-radius: 8px; padding: 24px; margin-bottom: 16px; border: 1px solid #344139;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #A7B4AA; width: 140px;">Name</td><td style="padding: 8px 0; color: #F4F2EA; font-weight: 500;">${data.name}</td></tr>
            <tr><td style="padding: 8px 0; color: #A7B4AA;">Email</td><td style="padding: 8px 0; color: #C5F36B;">${data.email}</td></tr>
            ${data.company ? `<tr><td style="padding: 8px 0; color: #A7B4AA;">Company</td><td style="padding: 8px 0; color: #F4F2EA;">${data.company}</td></tr>` : ''}
            <tr><td style="padding: 8px 0; color: #A7B4AA;">Project Type</td><td style="padding: 8px 0; color: #F4F2EA;">${data.projectType}</td></tr>
            <tr><td style="padding: 8px 0; color: #A7B4AA;">Budget</td><td style="padding: 8px 0; color: #F4F2EA;">${data.budget}</td></tr>
          </table>
        </div>
        <div style="background: #192720; border-radius: 8px; padding: 24px; border: 1px solid #344139;">
          <p style="color: #A7B4AA; margin-bottom: 12px; font-size: 14px;">Project Description</p>
          <p style="color: #F4F2EA; line-height: 1.6; margin: 0;">${data.description}</p>
        </div>
        <p style="color: #A7B4AA; font-size: 12px; margin-top: 32px;">Received via codebypii.com contact form</p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
}

export async function sendEnquiryConfirmation(data: EnquiryEmailData): Promise<void> {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
    return;
  }

  const transporter = createTransporter();

  const mailOptions = {
    from: `"CodeByPii" <${process.env.EMAIL_USER}>`,
    to: data.email,
    subject: `We received your enquiry, ${data.name.split(' ')[0]}!`,
    html: `
      <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; background: #101B17; color: #F4F2EA; padding: 40px; border-radius: 12px;">
        <div style="margin-bottom: 32px;">
          <span style="font-size: 24px; font-weight: 700; color: #C5F36B;">CodeByPii</span>
        </div>
        <h2 style="font-size: 22px; margin-bottom: 16px; color: #F4F2EA;">Thanks for reaching out, ${data.name.split(' ')[0]}.</h2>
        <p style="color: #A7B4AA; line-height: 1.6; margin-bottom: 24px;">We've received your project enquiry and we'll be in touch within 1–2 business days to discuss your project further.</p>
        <div style="background: #192720; border-radius: 8px; padding: 20px; border: 1px solid #344139; margin-bottom: 24px;">
          <p style="color: #A7B4AA; font-size: 13px; margin: 0 0 8px;">Your enquiry summary</p>
          <p style="color: #F4F2EA; font-size: 15px; margin: 0;"><strong>Project type:</strong> ${data.projectType}</p>
          <p style="color: #F4F2EA; font-size: 15px; margin: 8px 0 0;"><strong>Budget range:</strong> ${data.budget}</p>
        </div>
        <p style="color: #A7B4AA; font-size: 13px; line-height: 1.6;">In the meantime, feel free to explore our work at <a href="https://codebypii.com" style="color: #C5F36B;">codebypii.com</a></p>
        <p style="color: #A7B4AA; font-size: 12px; margin-top: 32px;">© 2025 CodeByPii. All rights reserved.</p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
}
