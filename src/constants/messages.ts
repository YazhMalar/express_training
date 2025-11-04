export const ErrorMessages = {
  EMPLOYEE_NOT_FOUND: "Employee not found",
  PROJECT_NOT_FOUND: "Project not found",
  COMPANY_NOT_FOUND: "Company not found",
  INVALID_EMPLOYEE_IDS: "No valid employees found",
  DUPLICATE_ENTRY: "Duplicate record exists",
  INTERNAL_SERVER_ERROR: "Something went wrong, please try again later",
} as const;

export const SuccessMessages = {
  EMPLOYEE_CREATED: "Employee created successfully",
  EMPLOYEE_UPDATED: "Employee updated successfully",
  EMPLOYEE_DELETED: "Employee deleted successfully",
  PROJECT_CREATED: "Project created successfully",
  PROJECT_UPDATED: "Project updated successfully",
  PROJECT_DELETED: "Project deleted successfully",
  EMPLOYEES_ASSIGNED: "Employees added to project successfully",
  PROJECT_FETCHED: "Project fetched successfully",
  EMPLOYEES_FETCHED: "Employees fetched successfully",
} as const;
