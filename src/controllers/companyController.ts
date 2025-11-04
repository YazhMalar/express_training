import type { RequestHandler } from "express";
import AppDataSource from "../database/datasource";
import { Company } from "../database/entities/companyEntity";

/**
 * Create a new company
 */
export const createCompany: RequestHandler<object, object, { company: { company_name: string, ceo_name: string } }> = async (
  { body: { company } },
  res
) => {
  console.log("Received body:", company); // Debug log
  
  const companyRepo = AppDataSource.getRepository(Company);

  const existingCompany = await companyRepo.findOne({ where: { company_name: company.company_name } });
  if (existingCompany) {
    return res.status(400).json({ message: "Company already exists" });
  }
    console.log("Creating company with:", { 
    company_name: company.company_name, 
    ceo_name: company.ceo_name 
  }); // Debug log


  const newCompany = companyRepo.create({ 
    company_name: company.company_name, 
    ceo_name: company.ceo_name 
  });
  console.log("Company object before save:", newCompany); // Debug log
  
  await companyRepo.save(newCompany);

  res.status(200).json({
    message: "Company created successfully",
    company: newCompany,
  });
};

/**
 * Get all companies
 */
export const getCompanies: RequestHandler = async (_, res) => {
  const companyRepo = AppDataSource.getRepository(Company);
  const companies = await companyRepo.find({ order: { id: "ASC" } });

  res.status(200).json({
    message: "Companies fetched successfully",
    companies,
  });
};

/**
 * Update a company by ID
 */
export const updateCompany: RequestHandler<{ id: string }, object, { company: { company_name: string, ceo_name?: string } }> = async (
  { params: { id }, body: { company } },
  res
) => {
  const companyRepo = AppDataSource.getRepository(Company);
  const existingCompany = await companyRepo.findOne({ where: { id: Number(id) } });

  if (!existingCompany) {
    return res.status(404).json({ message: "Company not found" });
  }

  existingCompany.company_name = company.company_name;
  
  // Update ceo_name if provided
  if (company.ceo_name !== undefined) {
    existingCompany.ceo_name = company.ceo_name;
  }
  
  await companyRepo.save(existingCompany);

  res.status(200).json({
    message: "Company updated successfully",
    company: existingCompany,
  });
};

/**
 * Delete a company by ID
 */
export const deleteCompany: RequestHandler<{ id: string }> = async ({ params: { id } }, res) => {
  const companyRepo = AppDataSource.getRepository(Company);
  const existingCompany = await companyRepo.findOne({ where: { id: Number(id) } });

  if (!existingCompany) {
    return res.status(404).json({ message: "Company not found" });
  }

  await companyRepo.remove(existingCompany);

  res.status(200).json({
    message: "Company deleted successfully",
  });
};

/**
 * Get all CEO names
 */
export const getCEONames: RequestHandler = async (_, res) => {
  const companyRepo = AppDataSource.getRepository(Company);
  
  const ceos = await companyRepo.find({ 
    select: ['ceo_name', 'company_name'], // Only select these fields
    order: { company_name: 'ASC' } 
  });

  res.status(200).json({
    message: "CEO names fetched successfully",
    ceos: ceos.map(company => ({
      company: company.company_name,
      ceo: company.ceo_name
    }))
  });
};