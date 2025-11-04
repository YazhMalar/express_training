import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, OneToMany } from "typeorm";
import { EmployeeProject } from "./employeeProjectEntity";

@Entity({ name: "employees" })
export class Employee extends BaseEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  phone!: string;

  @Column()
  company_id!: number;

  @Column({ nullable: true })
  designation?: string;

  @Column({ select: false }) // password will not be returned by default in queries
  password!: string;

  @OneToMany(() => EmployeeProject, (ep) => ep.employee)
  employeeProjects!: EmployeeProject[];
}
