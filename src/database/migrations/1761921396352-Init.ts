import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1761921396352 implements MigrationInterface {
    name = 'Init1761921396352'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "employees" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "phone" character varying NOT NULL, "company_id" integer NOT NULL, "designation" character varying, "password" character varying NOT NULL, CONSTRAINT "UQ_cbc362d1c574464a63d3acc3ead" UNIQUE ("phone"), CONSTRAINT "PK_b9535a98350d5b26e7eb0c26af4" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "employee_projects" ("employee_id" integer NOT NULL, "project_id" integer NOT NULL, CONSTRAINT "PK_e17dcd2b4ccaa48895ed0f1fb4b" PRIMARY KEY ("employee_id", "project_id"))`);
        await queryRunner.query(`CREATE TABLE "projects" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, CONSTRAINT "PK_6271df0a7aed1d6c0691ce6ac50" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "companies" ("id" SERIAL NOT NULL, "company_name" character varying NOT NULL, "ceo_name" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_d4bc3e82a314fa9e29f652c2c22" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "employee_projects" ADD CONSTRAINT "FK_77c7f378f40dd99d1ce2b953d3d" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "employee_projects" ADD CONSTRAINT "FK_df1bcb16fadeb9c88e79530cdce" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "employee_projects" DROP CONSTRAINT "FK_df1bcb16fadeb9c88e79530cdce"`);
        await queryRunner.query(`ALTER TABLE "employee_projects" DROP CONSTRAINT "FK_77c7f378f40dd99d1ce2b953d3d"`);
        await queryRunner.query(`DROP TABLE "companies"`);
        await queryRunner.query(`DROP TABLE "projects"`);
        await queryRunner.query(`DROP TABLE "employee_projects"`);
        await queryRunner.query(`DROP TABLE "employees"`);
    }

}
