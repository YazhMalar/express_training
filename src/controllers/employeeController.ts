import type { RequestHandler } from "express";
import AppDataSource from "../database/datasource";
import { Employee } from "../database/entities/employeeEntity";
import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";


const employeeRepo = AppDataSource.getRepository(Employee);

/**
 * Register Employee
 */
export const registerEmployee: RequestHandler = async (req, res) => {
  try {
    const { name, phone, designation, password, company_id } = req.body;

    if (!name || !phone || !designation || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingEmployee = await employeeRepo.findOne({ where: { phone } });
    if (existingEmployee) {
      return res.status(400).json({ message: "Phone number already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newEmployee = employeeRepo.create({
      name,
      phone,
      designation,
      password: hashedPassword,
      company_id
    });

    await employeeRepo.save(newEmployee);

    return res.status(201).json({
      message: "Employee registered successfully",
      employee: {
        id: newEmployee.id,
        name: newEmployee.name,
        phone: newEmployee.phone,
        designation: newEmployee.designation,
      },
    });
  } catch (error) {
    console.error("Register Employee Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * Login Employee
 */
export const loginEmployee: RequestHandler = async (req, res) => {
  try {
    const { phone, password } = req.body;

    if (!phone || !password) {
      return res.status(400).json({ message: "Phone and password are required" });
    }

    const employee = await employeeRepo
      .createQueryBuilder("employee")
      .addSelect("employee.password")
      .where("employee.phone = :phone", { phone })
      .getOne();

    if (!employee) {
      return res.status(400).json({ message: "Invalid phone or password" });
    }

    const isPasswordMatch = await bcrypt.compare(password, employee.password);
    if (!isPasswordMatch) {
      return res.status(400).json({ message: "Invalid phone or password" });
    }

    // const token = jwt.sign(
    //   { id: employee.id, phone: employee.phone },
    //   process.env.JWT_SECRET || "default_secret",
    //   { expiresIn: "1d" }
    // );
    const tokenOptions: SignOptions = { expiresIn: "1d" };

const token = jwt.sign(
  { id: employee.id, phone: employee.phone },
  process.env.JWT_SECRET || "default_secret",
  tokenOptions
);


const refreshTokenOptions: SignOptions = {
  expiresIn: "7d",
};

const refreshToken = jwt.sign(
  { id: employee.id, phone: employee.phone },
  process.env.JWT_REFRESH_SECRET || "default_refresh_secret",
  refreshTokenOptions
);



return res.status(200).json({
  message: "Login successful",
  token,
  refreshToken,
  employee: {
    id: employee.id,
    name: employee.name,
    phone: employee.phone,
    designation: employee.designation,
  },
});

  } catch (error) {
    console.error("Login Employee Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * Create Employee
 */
export const createEmployee: RequestHandler = async (req, res) => {
  try {
    const { name, phone, company_id, designation, password } = req.body.employee || {};

    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const employee = Employee.create({
      name,
      phone,
      company_id,
      designation,
      password: hashedPassword,
    });

    await employee.save();

    res.status(201).json({ message: "Employee created successfully", employee });
  } catch (error) {
    console.error("Create employee error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * Get all employees
 */
export const getEmployees: RequestHandler = async (_, res) => {
  const employees = await employeeRepo.find({ order: { id: "ASC" } });
  res.status(200).json({
    message: "Employees fetched successfully",
    employees,
  });
};

/**
 * Update an employee by ID
 */
export const updateEmployee: RequestHandler<
  { id: string },
  object,
  { employee: { name?: string; phone?: string; company_id?: number; designation?: string } }
> = async ({ params: { id }, body: { employee } }, res) => {
  const existingEmployee = await employeeRepo.findOne({ where: { id: Number(id) } });

  if (!existingEmployee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  existingEmployee.name = employee.name ?? existingEmployee.name;
  existingEmployee.phone = employee.phone ?? existingEmployee.phone;
  existingEmployee.company_id = employee.company_id ?? existingEmployee.company_id;
  existingEmployee.designation = employee.designation ?? existingEmployee.designation;

  await employeeRepo.save(existingEmployee);

  res.status(200).json({
    message: "Employee updated successfully",
    employee: existingEmployee,
  });
};

/**
 * Delete an employee by ID
 */
export const deleteEmployee: RequestHandler<{ id: string }> = async ({ params: { id } }, res) => {
  const existingEmployee = await employeeRepo.findOne({ where: { id: Number(id) } });

  if (!existingEmployee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  await employeeRepo.remove(existingEmployee);

  res.status(200).json({
    message: "Employee deleted successfully",
  });
};

/**
 * Get employee with projects
 */
export const getEmployeeWithProjects: RequestHandler<{ id: string }> = async (
  { params: { id } },
  res
) => {
  const employee = await employeeRepo.findOne({
    where: { id: Number(id) },
    relations: ["employeeProjects", "employeeProjects.project"],
  });

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  const projects = employee.employeeProjects.map((ep) => ep.project);

  res.status(200).json({
    message: "Employee and their projects fetched successfully",
    employee: {
      id: employee.id,
      name: employee.name,
      phone: employee.phone,
      designation: employee.designation,
      company_id: employee.company_id,
      projects,
    },
  });
};
