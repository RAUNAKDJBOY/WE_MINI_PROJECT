import express from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";
import { singleUpload } from "../middleware/multer.js";
import { createAnnouncement, getAnnouncements, deleteAnnouncement } from "../controllers/announcement.controller.js";

const router = express.Router();

router.route("/create").post(isAuthenticated, singleUpload, createAnnouncement);
router.route("/get").get(getAnnouncements);
router.route("/delete/:id").delete(isAuthenticated, deleteAnnouncement);

export default router;
