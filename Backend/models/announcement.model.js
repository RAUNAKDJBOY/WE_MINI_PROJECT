import mongoose from "mongoose";

const announcementSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: false // Optional if uploading a file only
    },
    fileUrl: {
        type: String,
        required: false // Optional if just text
    },
    originalFileName: {
        type: String,
        required: false
    },
    type: {
        type: String,
        enum: ["Notice", "Announcement"],
        default: "Announcement"
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

export const Announcement = mongoose.model("Announcement", announcementSchema);
