"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequest = void 0;
const validateRequest = (schema, key) => {
    return (req, res, next) => {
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
exports.validateRequest = validateRequest;
