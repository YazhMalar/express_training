import { Router } from 'express';
import { createCompany, getCompanies, updateCompany, deleteCompany, getCEONames } from './../../controllers/companyController';
import { CompanySerializer } from '../../serializers/companySerializer';
import { deserializeRequest } from '../../middleware/deserializeRequest';
import { validateRequest } from '../../middleware/validateRequest';
import { createCompanySchema, updateCompanySchema } from '../../validations/companyValidation';

const router = Router();

// Create a company
router.post(
  '/',
  deserializeRequest(CompanySerializer, 'company'),
  validateRequest(createCompanySchema, 'company'),
  createCompany
);

// Get all companies
router.get('/', getCompanies);

//get all ceo
router.get('/ceos', getCEONames);

// Update a company
router.put(
  '/:id',
  deserializeRequest(CompanySerializer, 'company'),
  validateRequest(updateCompanySchema, 'company'),
  updateCompany
);

// Delete a company
router.delete('/:id', deleteCompany);

export default router;
