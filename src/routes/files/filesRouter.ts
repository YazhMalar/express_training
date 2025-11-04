import express from "express";
import ExcelJS from "exceljs";

const router = express.Router();

/**
 * GET /template
 * Generates and downloads an Excel sheet template
 */
router.get("/template", async (req, res) => {
  try {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Employee Template");

    // Define headers
    worksheet.columns = [
      { header: "Employee Name", key: "employee_name", width: 30 },
      { header: "Phone", key: "phone", width: 10 },
      { header: "Company ID", key: "company_id", width: 30 },
    ];

    // Optional: Add one empty row as a guide
    worksheet.addRow({ employee_name: "", phone: "" , company_id: "" });

    // Set response headers for file download
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=employee_template.xlsx"
    );
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    // Write workbook to response
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Error generating template:", error);
    res.status(500).send("Error generating template");
  }
});

export default router;
