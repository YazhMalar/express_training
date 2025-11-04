import { Router } from "express";
import {
  registerEmployee,
  loginEmployee,
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getEmployeeWithProjects
} from "../../controllers/employeeController";

const router = Router();

router.post("/register", registerEmployee);
router.post("/login", loginEmployee);
router.get("/", getEmployees);
router.post("/", createEmployee);
router.put("/:id", updateEmployee);
router.delete("/:id", deleteEmployee);
router.get("/:id/projects", getEmployeeWithProjects);

export default router;
