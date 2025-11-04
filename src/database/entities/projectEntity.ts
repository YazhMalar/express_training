import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { EmployeeProject } from "./employeeProjectEntity";

@Entity({ name: "projects" })
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => EmployeeProject, (employeeProject) => employeeProject.project)
  employeeProjects: EmployeeProject[];
}
