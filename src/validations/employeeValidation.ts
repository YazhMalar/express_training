import Joi from "joi";

export const createEmployeeSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  phone: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .message("Phone number must be a valid 10-digit number")
    .required(),
  designation: Joi.string().min(2).max(50).required(),
  company_id: Joi.number().integer().positive().optional(),
  password: Joi.string().required()
});

export const updateEmployeeSchema = Joi.object({
  name: Joi.string().min(2).max(100).optional(),
  phone: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .message("Phone number must be a valid 10-digit number")
    .optional(),
  designation: Joi.string().min(2).max(50).optional(),
  company_id: Joi.number().integer().positive().optional(),
  password: Joi.string().required()
});
