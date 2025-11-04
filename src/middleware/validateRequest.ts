import express from "express";
type Request = express.Request;
type Response = express.Response;
type NextFunction = express.NextFunction;
import Joi from 'joi';

export const validateRequest = (schema: Joi.ObjectSchema, key: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body[key], { abortEarly: false });

    if (error) {
      return res.status(400).json({
        message: 'Validation error',
        details: error.details.map((d) => d.message),
      });
    }

    next();
  };
};
