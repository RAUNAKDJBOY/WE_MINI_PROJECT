import mongoose from "mongoose";
const applicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
    onboarding: {
      status: {
        type: String,
        enum: ["pending", "in-progress", "completed"],
        default: "pending",
      },
      documents: [
        {
          name: { type: String, required: true },
          url: { type: String },
          status: {
            type: String,
            enum: ["pending", "uploaded", "accepted", "rejected"],
            default: "pending",
          },
          comment: { type: String },
        },
      ],
    },
    interviewSchedule: {
      recruiterSlots: [{ type: Date }],
      applicantSlots: [{ type: Date }],
      finalizedDate: { type: Date },
      status: {
        type: String,
        enum: ["pending", "slots_sent", "scheduled"],
        default: "pending",
      },
    },
  },
  {
    timestamps: true,
  }
);

export const Application = mongoose.model("Application", applicationSchema);
