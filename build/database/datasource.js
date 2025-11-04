"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const config_1 = __importDefault(require("./config/config"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const AppDataSource = new typeorm_1.DataSource({
    type: "postgres",
    host: config_1.default.development.host,
    port: config_1.default.development.port,
    username: config_1.default.development.username,
    password: config_1.default.development.password,
    database: config_1.default.development.database,
    useUTC: true,
    synchronize: false,
    logging: false,
    entities: ["src/database/entities/**/*.ts"],
    migrations: ["src/database/migrations/**/*.ts"],
    subscribers: [],
});
exports.default = AppDataSource;
