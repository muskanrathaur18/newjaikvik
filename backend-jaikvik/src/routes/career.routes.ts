import express from "express";
import multer from "multer";
import path from "path";
import { createApplication, getApplications, deleteApplication } from "../controllers/career.controller";
import { protect, admin } from "../middleware/auth";

const router = express.Router();

// Professional Multer Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/resumes/");
  },
  filename: (req, file, cb) => {
    cb(null, `resume-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({ storage });

router.post("/", upload.single("resume"), createApplication);
router.get("/", protect, admin, getApplications);
router.delete("/:id", protect, admin, deleteApplication);

export default router;