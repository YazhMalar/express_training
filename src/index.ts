import express from 'express';
import companyRouter from "./routes/company/companyRoutes";
import employeeRouter from "./routes/employee/employeeRouter";
import projectRouter from "./routes/project/projectRoutes";
// import authRoutes from "./routes/auth/authRoutes";
import cors from 'cors';
import dotenv from 'dotenv';
// import sequelize from "./database/config/database.ts";
import { initializeDatabase } from './database/index';
import templateRouter from "./routes/files/filesRouter";
import uploadRoutes from "./routes/files/uploadRoutes";
import employeeReportRoutes from "./routes/files/employeeReportRouter";
// import { initCompanyModel } from "./database/models/company.ts";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/companies", companyRouter);
app.use("/api/employees", employeeRouter);
app.use("/api/projects", projectRouter);
app.use("/", templateRouter);
app.use("/api", uploadRoutes);
app.use("/api", employeeReportRoutes);

// app.use("/api/auth", authRoutes);

app.get('/', (req: any, res: any) => {
  res.send('Hello from TypeScript!');
});

// Initialize models
// initCompanyModel(sequelize);

// Connect to DB
const connectDB = async () => {
  try {
    // await sequelize.authenticate();
    await initializeDatabase();
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.log("❌ Unable to connect to the database:", error);
  }
};

connectDB();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

export default app;