import { Router } from "express";
import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
  getProjectWithEmployees,
  getEmployeesByProjectId,
  addEmployeesToProject
} from "../../controllers/projectController";

const router = Router();

/**
 * @route   POST /projects
 * @desc    Create a new project
 */
router.post("/", createProject);

/**
 * @route   GET /projects
 * @desc    Get all projects
 */
router.get("/", getProjects);

/**
 * @route   GET /projects/:id
 * @desc    Get project by ID
 */
router.get("/:id", getProjectById);

/**
 * @route   PUT /projects/:id
 * @desc    Update project by ID
 */
router.put("/:id", updateProject);

/**
 * @route   DELETE /projects/:id
 * @desc    Delete project by ID
 */
router.delete("/:id", deleteProject);

/**
 * @route   GET /projects/:id/employees
 * @desc    Get all employees working under a specific project
 */
router.get("/:id/employees", getProjectWithEmployees);


// GET all employees under a specific project
router.get("/:projectId/employees", getEmployeesByProjectId);

// Add employees to a project
router.post("/:projectId/employees", addEmployeesToProject);

export default router;
