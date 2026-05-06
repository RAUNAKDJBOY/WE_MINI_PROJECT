import { Announcement } from "../models/announcement.model.js";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloud.js";

export const createAnnouncement = async (req, res) => {
    try {
        const { title, content, type } = req.body;
        const file = req.file;

        if (!title || (!content && !file)) {
            return res.status(400).json({
                message: "Title and either Content or File are required.",
                success: false
            });
        }

        let fileUrl = "";
        let originalFileName = "";

        if (file) {
            // Check if using Local or Cloudinary based on previous user context (Local was set up for Resume)
            // But let's stick to Cloudinary if available, or fallback to Local.
            // Actually, the user prefers Cloudinary for Documents usually, but we recently switched to Local for Resumes.
            // Let's use Cloudinary for this feature to support PDFs easily on public URL, unless it fails.

            try {
                if (file.path) {
                    // DiskStorage
                    const cloudResponse = await cloudinary.uploader.upload(file.path, { resource_type: "auto" });
                    fileUrl = cloudResponse.secure_url;
                    originalFileName = file.originalname;
                } else {
                    // MemoryStorage (fallback)
                    const fileUri = getDataUri(file);
                    const cloudResponse = await cloudinary.uploader.upload(fileUri.content, { resource_type: "auto" });
                    fileUrl = cloudResponse.secure_url;
                    originalFileName = file.originalname;
                }
            } catch (error) {
                console.error("Cloudinary Error, falling back to local:", error);
                const port = process.env.PORT || 5011; // Ensure port matches backend
                fileUrl = `http://localhost:${port}/uploads/${file.filename}`;
                originalFileName = file.originalname;
            }
        }

        const announcement = await Announcement.create({
            title,
            content,
            fileUrl,
            originalFileName,
            type,
            createdBy: req.id
        });

        return res.status(201).json({
            message: "Announcement posted successfully.",
            announcement,
            success: true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        })
    }
}

export const getAnnouncements = async (req, res) => {
    try {
        const announcements = await Announcement.find()
            .sort({ createdAt: -1 })
            .limit(10); // Get last 10

        return res.status(200).json({
            announcements,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        })
    }
}

export const deleteAnnouncement = async (req, res) => {
    try {
        const announcementId = req.params.id;
        const announcement = await Announcement.findById(announcementId);

        if (!announcement) {
            return res.status(404).json({
                message: "Announcement not found",
                success: false
            });
        }

        // Ideally check if req.id === announcement.createdBy or if user is Admin/HR
        await Announcement.findByIdAndDelete(announcementId);

        return res.status(200).json({
            message: "Announcement deleted successfully.",
            success: true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        })
    }
}
