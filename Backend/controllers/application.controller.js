import { Application } from "../models/application.model.js";
import { Job } from "../models/job.model.js";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloud.js";

export const applyJob = async (req, res) => {
  try {
    const userId = req.id;
    const jobId = req.params.id;
    if (!jobId) {
      return res
        .status(400)
        .json({ message: "Invalid job id", success: false });
    }
    // check if the user already has applied for this job
    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: userId,
    });
    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied for this job",
        success: false,
      });
    }
    //check if the job exists or not
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found", success: false });
    }
    // create a new application

    const newApplication = await Application.create({
      job: jobId,
      applicant: userId,
    });
    job.applications.push(newApplication._id);
    await job.save();

    return res
      .status(201)
      .json({ message: "Application submitted", success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};

export const getAppliedJobs = async (req, res) => {
  try {
    const userId = req.id;
    const application = await Application.find({ applicant: userId })
      .sort({ createdAt: -1 })
      .populate({
        path: "job",
        options: { sort: { createdAt: -1 } },
        populate: { path: "company", options: { sort: { createdAt: -1 } } },
      });
    if (!application) {
      return res
        .status(404)
        .json({ message: "No applications found", success: false });
    }

    return res.status(200).json({ application, success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};

export const getApplicants = async (req, res) => {
  try {
    const jobId = req.params.id;
    const job = await Job.findById(jobId).populate({
      path: "applications",
      options: { sort: { createdAt: -1 } },
      populate: { path: "applicant", options: { sort: { createdAt: -1 } } },
    });
    if (!job) {
      return res.status(404).json({ message: "Job not found", success: false });
    }

    return res.status(200).json({ job, success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const applicationId = req.params.id;
    console.log(`UpdateStatus: Received status '${status}' for App ID '${applicationId}'`); // DEBUG LOG

    if (!status) {
      return res.status(400).json({
        message: "status is required",
        success: false,
      });
    }

    // find the application by applicantion id
    const application = await Application.findOne({ _id: applicationId });
    if (!application) {
      console.log("UpdateStatus: Application not found"); // DEBUG LOG
      return res.status(404).json({
        message: "Application not found.",
        success: false,
      });
    }

    // update the status
    application.status = status.toLowerCase();
    await application.save();

    console.log(`UpdateStatus: Successfully updated status to '${application.status}'`); // DEBUG LOG

    return res
      .status(200)
      .json({ message: "Application status updated", success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};

// --- Onboarding Controllers ---

// 1. Get Applications for Onboarding (HR View)
export const getOnboardingApplications = async (req, res) => {
  try {
    // Find applications where status is 'accepted'
    // Populate job, applicant, and company details
    const applications = await Application.find({ status: "accepted" })
      .populate({
        path: "job",
        populate: { path: "company" }
      })
      .populate("applicant")
      .sort({ updatedAt: -1 });

    if (!applications) {
      return res.status(404).json({ message: "No accepted applications found", success: false });
    }

    return res.status(200).json({ applications, success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching onboarding applications", success: false });
  }
};

// 2. Upload Onboarding Document (Student/Candidate)
export const uploadOnboardingDocument = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { name } = req.body;
    const file = req.file;

    console.log(`Upload Request: AppID=${applicationId}, Name=${name}, File=${file ? file.originalname : 'MISSING'}`); // DEBUG LOG

    if (!name || !file) {
      console.log("Upload Failed: Missing name or file"); // DEBUG LOG
      return res.status(400).json({ message: "Document name and file are required", success: false });
    }

    const application = await Application.findById(applicationId);
    if (!application) {
      console.log("Upload Failed: Application not found"); // DEBUG LOG
      return res.status(404).json({ message: "Application not found", success: false });
    }

    // Upload to Local Storage (since Cloudinary keys are missing)
    // const fileUri = getDataUri(file); 
    // const cloudResponse = await cloudinary.uploader.upload(...)

    const port = process.env.PORT || 5001;
    const localUrl = `http://localhost:${port}/uploads/${file.filename}`;
    console.log("Local Upload Success:", localUrl); // DEBUG LOG

    // Add document to list
    application.onboarding.documents.push({
      name,
      url: localUrl,
      status: "uploaded"
    });

    // Update main onboarding status if needed
    if (application.onboarding.status === "pending") {
      application.onboarding.status = "in-progress";
    }

    await application.save();

    return res.status(200).json({ message: "Document uploaded successfully", success: true, application });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error uploading document", success: false });
  }
};

// 3. Update Document Status (HR Action: Accept/Reject)
export const updateDocumentStatus = async (req, res) => {
  try {
    const { applicationId, documentId } = req.params;
    const { status, comment } = req.body; // 'accepted' or 'rejected', optional comment

    if (!status) {
      return res.status(400).json({ message: "Status is required", success: false });
    }

    const application = await Application.findById(applicationId);
    if (!application) {
      return res.status(404).json({ message: "Application not found", success: false });
    }

    // Find the specific document subdocument
    const document = application.onboarding.documents.id(documentId);
    if (!document) {
      return res.status(404).json({ message: "Document not found", success: false });
    }

    document.status = status;
    if (comment) document.comment = comment;

    // Check if all documents are accepted to complete onboarding
    const allAccepted = application.onboarding.documents.every(doc => doc.status === "accepted");
    if (allAccepted && application.onboarding.documents.length > 0) {
      application.onboarding.status = "completed";
    } else if (status === "rejected") {
      application.onboarding.status = "in-progress"; // Revert to in-progress if any rejected
    }

    await application.save();

    return res.status(200).json({ message: `Document ${status}`, success: true, application });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error updating document status", success: false });
  }
};
// 4. Interview Scheduling Controllers

export const scheduleInterviewByRecruiter = async (req, res) => {
  try {
    const applicationId = req.params.id;
    const { slots } = req.body; // Expecting array of ISO Date strings

    if (!slots || !Array.isArray(slots) || slots.length === 0) {
      return res.status(400).json({ message: "At least one time slot is required", success: false });
    }

    const application = await Application.findById(applicationId);
    if (!application) {
      return res.status(404).json({ message: "Application not found", success: false });
    }

    application.interviewSchedule.recruiterSlots = slots;
    application.interviewSchedule.status = "slots_sent";
    await application.save();

    return res.status(200).json({ message: "Interview slots sent to applicant", success: true, application });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error scheduling interview", success: false });
  }
};

export const scheduleInterviewByApplicant = async (req, res) => {
  try {
    const applicationId = req.params.id;
    const { slots } = req.body; // Applicant's selected slots from the recruiter's list

    if (!slots || !Array.isArray(slots) || slots.length === 0) {
      return res.status(400).json({ message: "Please select at least one time slot", success: false });
    }

    const application = await Application.findById(applicationId);
    if (!application) {
      return res.status(404).json({ message: "Application not found", success: false });
    }

    application.interviewSchedule.applicantSlots = slots;

    // Find the earliest common slot
    const recruiterSlots = application.interviewSchedule.recruiterSlots.map(date => new Date(date).getTime());
    const applicantSlots = slots.map(date => new Date(date).getTime());

    // Find intersection
    const commonSlots = applicantSlots.filter(slot => recruiterSlots.includes(slot));

    if (commonSlots.length > 0) {
      // Sort to find the earliest
      commonSlots.sort((a, b) => a - b);
      application.interviewSchedule.finalizedDate = new Date(commonSlots[0]);
      application.interviewSchedule.status = "scheduled";
    }

    await application.save();

    return res.status(200).json({
      message: commonSlots.length > 0 ? "Interview scheduled successfully!" : "Slots submitted, waiting for confirmation",
      success: true,
      application
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error confirming interview", success: false });
  }
};
