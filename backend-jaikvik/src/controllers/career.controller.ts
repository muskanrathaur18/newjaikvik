import { Request, Response } from "express";
import { Application } from "../models/career.model";
import logger from "../utils/logger";
import nodemailer from "nodemailer";

// @desc    Create new application & Send Email
// @route   POST /api/applications
// @access  Public
export const createApplication = async (req: Request, res: Response) => {
  try {
    const { name, phone, email, position, message } = req.body;
    const finalResumeUrl = req.file ? `/uploads/resumes/${req.file.filename}` : null;

    if (!finalResumeUrl) {
      return res.status(400).json({ success: false, message: "Resume file is required" });
    }

    // 1. Save to MongoDB
    const application = await Application.create({
      name,
      phone,
      email,
      position,
      message,
      resumeUrl: finalResumeUrl,
    });

    // 2. Send Email to Admin
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "info@jaikviktechnology.com", // Admin Email
      subject: `New Job Application: ${position}`,
      html: `
        <h3>New Application Received</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Position:</b> ${position}</p>
        <p><b>Message:</b> ${message}</p>
        <p><b>Resume Link:</b> <a href="${process.env.BASE_URL}${finalResumeUrl}">Download Resume</a></p>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.status(201).json({ success: true, message: "Application submitted and email sent!", data: application });
  } catch (err) {
    logger.error("Create application error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Baaki Get/Delete methods same rahenge jo aapne provide kiye hain...
export const getApplications = async (req: Request, res: Response) => {
  try {
    const apps = await Application.find().sort({ createdAt: -1 });
    res.json({ success: true, data: apps });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const deleteApplication = async (req: Request, res: Response) => {
  try {
    const app = await Application.findByIdAndDelete(req.params.id);
    if (!app) return res.status(404).json({ message: "Not found" });
    res.json({ success: true, message: "Deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};