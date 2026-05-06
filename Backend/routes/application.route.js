import express from "express";
import {
    applyJob,
    getApplicants,
    getAppliedJobs,
    updateStatus,
    getOnboardingApplications,
    uploadOnboardingDocument,
    updateDocumentStatus,
    scheduleInterviewByRecruiter,
    scheduleInterviewByApplicant,
} from "../controllers/application.controller.js";
import { singleUpload } from "../middleware/multer.js";
import isAuthenticated from "../middleware/isAuthenticated.js";

const router = express.Router();

router.route("/apply/:id").get(isAuthenticated, applyJob);
router.route("/get").get(isAuthenticated, getAppliedJobs);
router.route("/:id/applicants").get(isAuthenticated, getApplicants);
router.route("/status/:id/update").post(isAuthenticated, updateStatus);

// Onboarding Routes
router.route("/onboarding/applications").get(isAuthenticated, getOnboardingApplications); // For HR
router.route("/onboarding/:applicationId/upload").post(isAuthenticated, singleUpload, uploadOnboardingDocument); // For Student
router.route("/onboarding/:applicationId/document/:documentId/update").post(isAuthenticated, updateDocumentStatus); // For HR

// Interview Scheduling Routes
router.route("/schedule/recruiter/:id").post(isAuthenticated, scheduleInterviewByRecruiter);
router.route("/schedule/applicant/:id").post(isAuthenticated, scheduleInterviewByApplicant);

export default router;
