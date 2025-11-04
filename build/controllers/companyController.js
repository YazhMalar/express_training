"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCompany = exports.updateCompany = exports.getCompanies = exports.createCompany = void 0;
const datasource_1 = __importDefault(require("../database/datasource"));
// import { Company } from "../database/models/company.ts";
const companyEntity_1 = require("../database/entities/companyEntity");
/**
 * Create a new company
 */
const createCompany = async ({ body: { company } }, res) => {
    const companyRepo = datasource_1.default.getRepository(companyEntity_1.Company);
    const existingCompany = await companyRepo.findOne({ where: { company_name: company.company_name } });
    if (existingCompany) {
        return res.status(400).json({ message: "Company already exists" });
    }
    const newCompany = companyRepo.create({ company_name: company.company_name });
    await companyRepo.save(newCompany);
    res.status(200).json({
        message: "Company created successfully",
        company: newCompany,
    });
};
exports.createCompany = createCompany;
/**
 * Get all companies
 */
const getCompanies = async (_, res) => {
    const companyRepo = datasource_1.default.getRepository(companyEntity_1.Company);
    const companies = await companyRepo.find({ order: { id: "ASC" } });
    res.status(200).json({
        message: "Companies fetched successfully",
        companies,
    });
};
exports.getCompanies = getCompanies;
/**
 * Update a company by ID
 */
const updateCompany = async ({ params: { id }, body: { company } }, res) => {
    const companyRepo = datasource_1.default.getRepository(companyEntity_1.Company);
    const existingCompany = await companyRepo.findOne({ where: { id: Number(id) } });
    if (!existingCompany) {
        return res.status(404).json({ message: "Company not found" });
    }
    existingCompany.company_name = company.company_name;
    await companyRepo.save(existingCompany);
    res.status(200).json({
        message: "Company updated successfully",
        company: existingCompany,
    });
};
exports.updateCompany = updateCompany;
/**
 * Delete a company by ID
 */
const deleteCompany = async ({ params: { id } }, res) => {
    const companyRepo = datasource_1.default.getRepository(companyEntity_1.Company);
    const existingCompany = await companyRepo.findOne({ where: { id: Number(id) } });
    if (!existingCompany) {
        return res.status(404).json({ message: "Company not found" });
    }
    await companyRepo.remove(existingCompany);
    res.status(200).json({
        message: "Company deleted successfully",
    });
};
exports.deleteCompany = deleteCompany;
