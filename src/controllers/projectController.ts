import type { RequestHandler } from "express";
import AppDataSource from "../database/datasource";
import { Project } from "../database/entities/projectEntity";
import { EmployeeProject } from "../database/entities/employeeProjectEntity";
import { Employee } from "../database/entities/employeeEntity";
import { ErrorMessages, SuccessMessages } from "../constants/messages";

/**
 * Create a new project
 */
export const createProject: RequestHandler<
  object,
  object,
  { project: { name: string } }
> = async ({ body: { project } }, res) => {
  const projectRepo = AppDataSource.getRepository(Project);

  // Check if a project with same name exists
  const existingProject = await projectRepo.findOne({
    where: { name: project.name },
  });

  if (existingProject) {
    return res.status(400).json({ message: ErrorMessages.DUPLICATE_ENTRY });
  }

  // Create new project
  const newProject = projectRepo.create({ name: project.name });
  await projectRepo.save(newProject);

  res.status(201).json({
    message: SuccessMessages.PROJECT_CREATED,
    project: newProject,
  });
};

/**
 * Get all projects
 */
export const getProjects: RequestHandler = async (_, res) => {
  const projectRepo = AppDataSource.getRepository(Project);

  const projects = await projectRepo.find({
    order: { id: "ASC" },
  });

  res.status(200).json({
    message: SuccessMessages.PROJECT_FETCHED,
    projects,
  });
};

/**
 * Get project by ID
 */
export const getProjectById: RequestHandler<{ id: string }> = async (
  { params: { id } },
  res
) => {
  const projectRepo = AppDataSource.getRepository(Project);
  const project = await projectRepo.findOne({ where: { id: Number(id) } });

  if (!project) {
    return res.status(404).json({ message: ErrorMessages.PROJECT_NOT_FOUND });
  }

  res.status(200).json({
    message: SuccessMessages.PROJECT_FETCHED,
    project,
  });
};

/**
 * Update a project
 */
export const updateProject: RequestHandler<
  { id: string },
  object,
  { project: { name?: string } }
> = async ({ params: { id }, body: { project } }, res) => {
  const projectRepo = AppDataSource.getRepository(Project);
  const existingProject = await projectRepo.findOne({ where: { id: Number(id) } });

  if (!existingProject) {
    return res.status(404).json({ message: ErrorMessages.PROJECT_NOT_FOUND });
  }

  existingProject.name = project.name ?? existingProject.name;

  await projectRepo.save(existingProject);

  res.status(200).json({
    message: SuccessMessages.PROJECT_UPDATED,
    project: existingProject,
  });
};

/**
 * Delete a project
 */
export const deleteProject: RequestHandler<{ id: string }> = async (
  { params: { id } },
  res
) => {
  const projectRepo = AppDataSource.getRepository(Project);
  const existingProject = await projectRepo.findOne({ where: { id: Number(id) } });

  if (!existingProject) {
    return res.status(404).json({ message: ErrorMessages.PROJECT_NOT_FOUND });
  }

  await projectRepo.remove(existingProject);

  res.status(200).json({
    message: SuccessMessages.PROJECT_DELETED,
  });
};

/**
 * Get project with employees
 */
export const getProjectWithEmployees: RequestHandler<{ id: string }> = async (
  { params: { id } },
  res
) => {
  const projectRepo = AppDataSource.getRepository(Project);

  const project = await projectRepo.findOne({
    where: { id: Number(id) },
    relations: ["employeeProjects", "employeeProjects.employee"],
  });

  if (!project) {
    return res.status(404).json({ message: ErrorMessages.PROJECT_NOT_FOUND });
  }

  const employees = project.employeeProjects.map((ep) => ep.employee);

  res.status(200).json({
    message: SuccessMessages.EMPLOYEES_FETCHED,
    project: {
      id: project.id,
      name: project.name,
      employees,
    },
  });
};

export const getEmployeesByProjectId: RequestHandler<{ projectId: string }> = async (
  { params: { projectId } },
  res
) => {
  const employeeProjectRepo = AppDataSource.getRepository(EmployeeProject);

  // Get all employee-project relations for this project
  const employeeProjects = await employeeProjectRepo.find({
    where: { projectId: Number(projectId) },
    relations: ["employee"], // Load employee details via relation
  });

  if (employeeProjects.length === 0) {
    return res.status(404).json({ message: ErrorMessages.EMPLOYEE_NOT_FOUND });
  }

  // Extract employee details
  const employees = employeeProjects.map((ep) => ep.employee);

  res.status(200).json({
    message: SuccessMessages.EMPLOYEES_FETCHED,
    projectId,
    employees,
  });
};

/**
 * Assign employees to a project
 */
export const addEmployeesToProject: RequestHandler<
  { projectId: string },
  object,
  { employeeIds: number[] }
> = async ({ params: { projectId }, body: { employeeIds } }, res) => {
  const projectRepo = AppDataSource.getRepository(Project);
  const employeeRepo = AppDataSource.getRepository(Employee);
  const employeeProjectRepo = AppDataSource.getRepository(EmployeeProject);

  // Check if project exists
  const project = await projectRepo.findOne({ where: { id: Number(projectId) } });
  if (!project) {
    return res.status(404).json({ message: ErrorMessages.PROJECT_NOT_FOUND });
  }

  // Fetch all valid employees from given IDs
  const employees = await employeeRepo.findByIds(employeeIds);
  if (employees.length === 0) {
    return res.status(404).json({ message: ErrorMessages.INVALID_EMPLOYEE_IDS });
  }

  // Create employee-project mappings
  const employeeProjects = employees.map((employee) =>
    employeeProjectRepo.create({
      employeeId: employee.id,
      projectId: project.id,
    })
  );

  // Save mappings (avoid duplicates if needed)
  await employeeProjectRepo.save(employeeProjects);

  res.status(201).json({
    message: SuccessMessages.EMPLOYEES_ASSIGNED,
    projectId,
    assignedEmployees: employees.map((e) => ({ id: e.id, name: e.name })),
  });
};
