import { Request, Response } from "express";
import XLSX from "xlsx";
import multer from "multer";
import { Employee } from "../database/entities/employeeEntity";

const upload = multer({ dest: "uploads/" });

export const uploadEmployees = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const workbook = XLSX.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const sheet = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

    const validRows: any[] = [];
    const skippedRows: any[] = [];

    sheet.forEach((row: any, index: number) => {
      const name = row["name"];
      const phone = row["phone"];
      const company_id = Number(row["company_id"]);

      if (!name || !phone || !company_id || isNaN(company_id)) {
        skippedRows.push({ row: index + 2, reason: "Missing or invalid fields" });
        return;
      }

      validRows.push({
        name,
        phone,
        company_id,
        designation: "Employee", // optional default
        password: "123456", // default password
      });
    });

    if (validRows.length > 0) {
      await Employee.insert(validRows);
    }

    return res.status(200).json({
      message: "Employee upload completed",
      inserted: validRows.length,
      skipped: skippedRows.length,
      skipped_rows: skippedRows,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: "Server error",
      error,
    });
  }
};

export const uploadEmployeeMiddleware = upload.single("file");
