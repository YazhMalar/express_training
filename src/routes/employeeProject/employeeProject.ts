import { Request, Response } from "express";
import AppDataSource from "../../database/datasource";
import { Employee } from "../../database/entities/employeeEntity";

export const getEmployeeWithProjects = async (req: Request, res: Response) => {
  try {
    const employeeId = Number(req.params.id);

    const employeeRepository = AppDataSource.getRepository(Employee);

    const employee = await employeeRepository.findOne({
      where: { id: employeeId },
      relations: ["employeeProjects", "employeeProjects.project"], // 👈 include project details
    });

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(employee);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
