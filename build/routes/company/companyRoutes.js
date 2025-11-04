"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const companyController_1 = require("./../../controllers/companyController");
const companySerializer_1 = require("../../serializers/companySerializer");
const deserializeRequest_1 = require("../../middleware/deserializeRequest");
const validateRequest_1 = require("../../middleware/validateRequest");
const companyValidation_1 = require("../../validations/companyValidation");
const router = (0, express_1.Router)();
// Create a company
router.post('/', (0, deserializeRequest_1.deserializeRequest)(companySerializer_1.CompanySerializer, 'company'), (0, validateRequest_1.validateRequest)(companyValidation_1.createCompanySchema, 'company'), companyController_1.createCompany);
// Get all companies
router.get('/', companyController_1.getCompanies);
// Update a company
router.put('/:id', (0, deserializeRequest_1.deserializeRequest)(companySerializer_1.CompanySerializer, 'company'), (0, validateRequest_1.validateRequest)(companyValidation_1.updateCompanySchema, 'company'), companyController_1.updateCompany);
// Delete a company
router.delete('/:id', companyController_1.deleteCompany);
exports.default = router;
