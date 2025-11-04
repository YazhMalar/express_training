import Joi from 'joi';

export const createCompanySchema = Joi.object({
  company_name: Joi.string().min(2).max(100).required(),
  ceo_name: Joi.string().min(2).max(100).required(),
});

export const updateCompanySchema = Joi.object({
  id: Joi.number().optional(),
  company_name: Joi.string().required(),
  ceo_name: Joi.string().required(),
});
