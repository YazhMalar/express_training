import { Request, Response } from "express";
import PDFDocument from "pdfkit";
import { Employee } from "../database/entities/employeeEntity";

export const downloadEmployeeReport = async (req: Request, res: Response) => {
  try {
    const employees = await Employee.find();

    if (!employees || employees.length === 0) {
      return res.status(404).json({ message: "No employees found" });
    }

    // Set response headers for file download
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=employees_report.pdf");

    // Create PDF document
    const doc = new PDFDocument({ margin: 40 });
    doc.pipe(res);

    // Title
    doc.fontSize(18).text("Employee Report", { align: "center" });
    doc.moveDown();

    // Table headers
    doc.fontSize(12).text("Name", 50, doc.y, { continued: true });
    doc.text("Phone", 200, doc.y, { continued: true });
    doc.text("Company ID", 320, doc.y, { continued: true });
    doc.text("Designation", 450, doc.y);
    doc.moveDown(0.5);

    doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();
    doc.moveDown();

    // Employee rows
    employees.forEach((emp: any) => {
      doc.text(emp.name || "-", 50, doc.y, { continued: true });
      doc.text(emp.phone || "-", 200, doc.y, { continued: true });
      doc.text(emp.company_id?.toString() || "-", 320, doc.y, { continued: true });
      doc.text(emp.designation || "-", 450, doc.y);
      doc.moveDown();
    });

    doc.end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error });
  }
};
