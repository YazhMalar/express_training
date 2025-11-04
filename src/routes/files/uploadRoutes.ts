import express from "express";
import multer from "multer";
import { uploadEmployees } from "../../controllers/uploadController";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/upload_files", upload.single("file"), uploadEmployees);

export default router;
