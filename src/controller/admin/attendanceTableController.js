// controllers/attendanceTableController.js
import { prisma } from "../../utils/prismaClient.js";

// Get attendance table for a month
export const getAttendanceTable = async (req, res) => {
  const { month, year } = req.query;

  if (!month || !year) {
    return res.status(400).json({ error: "Month and year are required" });
  }

  try {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);
    // console.log("-----------");
    // Fetch all employees
    const employees = await prisma.employee.findMany({
      orderBy: { fullName: "asc" },
    });

    // Fetch attendance records for the month
    const attendanceRecords = await prisma.attendance.findMany({
      where: { date: { gte: startDate, lte: endDate } },
      include: { employee: true },
      orderBy: { date: "asc" },
    });

    // Build table rows
    const table = employees.map((emp) => {
      const row = {
        employeeId: emp.id,
        name: emp.fullName,
      };

      // For each day in the month
      for (let d = 1; d <= endDate.getDate(); d++) {
        const currentDate = new Date(year, month - 1, d);
        const dateKey = currentDate.toISOString().split("T")[0];

        const record = attendanceRecords.find(
          (att) =>
            att.employeeId === emp.id &&
            att.date.toISOString().split("T")[0] === dateKey
        );

        // Mark status or default "-"
        row[dateKey] = record ? record.status : "-";
      }

      return row;
    });

    res.json(table);
  } catch (err) {
    console.error("Error fetching attendance table:", err);
    res.status(500).json({ error: err.message });
  }
};
