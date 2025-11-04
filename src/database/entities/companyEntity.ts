import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity({ name: "companies" })
export class Company {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", nullable: false })
  company_name: string;

  @Column({ type: "varchar", nullable: false })
  ceo_name: string;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;
}
