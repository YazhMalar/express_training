import { Entity, PrimaryColumn, ManyToOne, JoinColumn } from "typeorm";
import { Employee } from "./employeeEntity";
import { Project } from "./projectEntity";

@Entity({ name: "employee_projects" })
export class EmployeeProject {
  @PrimaryColumn({ name: "employee_id" })
  employeeId: number;

  @PrimaryColumn({ name: "project_id" })
  projectId: number;

  @ManyToOne(() => Employee, (employee) => employee.employeeProjects, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "employee_id" })
  employee: Employee;

  @ManyToOne(() => Project, (project) => project.employeeProjects, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "project_id" })
  project: Project;
}
