"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const companyRoutes_1 = __importDefault(require("./routes/company/companyRoutes"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
// import sequelize from "./database/config/database.ts";
const index_1 = require("./database/index");
// import { initCompanyModel } from "./database/models/company.ts";
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use("/api/companies", companyRoutes_1.default);
app.get('/', (req, res) => {
    res.send('Hello from TypeScript!');
});
// Initialize models
// initCompanyModel(sequelize);
// Connect to DB
const connectDB = async () => {
    try {
        // await sequelize.authenticate();
        console.log("Hi");
        await (0, index_1.initializeDatabase)();
        console.log("✅ Database connected successfully");
    }
    catch (error) {
        console.log("❌ Unable to connect to the database:", error);
    }
};
connectDB();
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
exports.default = app;
