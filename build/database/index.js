"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initializeDatabase = void 0;
// import logger from "../utils/logger";
const datasource_1 = __importDefault(require("./datasource"));
const initializeDatabase = async () => {
    const dataSource = await datasource_1.default.initialize();
    // logger.info("Database connected");
    return dataSource;
};
exports.initializeDatabase = initializeDatabase;
