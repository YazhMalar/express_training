import { Router } from "express";
import { downloadEmployeeReport } from "../../controllers/reportController";

const router = Router();

router.get("/employees/report", downloadEmployeeReport);

export default router;
