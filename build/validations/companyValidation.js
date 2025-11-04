"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCompanySchema = exports.createCompanySchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.createCompanySchema = joi_1.default.object({
    company_name: joi_1.default.string().min(2).max(100).required(),
});
exports.updateCompanySchema = joi_1.default.object({
    id: joi_1.default.number().optional(),
    company_name: joi_1.default.string().required(),
});
