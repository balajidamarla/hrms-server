import { prisma } from "../../utils/prismaClient.js";

// Mark attendance
export const markAttendance = async (req, res) => {
  try {
    let { employeeId, date, status } = req.body;

    // Ensure employeeId is a number
    employeeId = parseInt(employeeId);

    // Ensure date is valid
    const parsedDate = new Date(date);
    if (isNaN(parsedDate)) {
      return res.status(400).json({ error: "Invalid date format. Use YYYY-MM-DD" });
    }

    const attendance = await prisma.attendance.create({
      data: {
        employeeId,
        date: parsedDate,
        status,
      },
    });

    res.json(attendance);
  } catch (err) {
    console.error("Error marking attendance:", err);
    res.status(500).json({ error: err.message });
  }
};

//Get attendance by employeeId
export const getAttendanceByEmployee = async (req, res) => {
  try {
    const employeeId = parseInt(req.params.employeeId);

    if (isNaN(employeeId)) {
      return res.status(400).json({ error: "Invalid employeeId" });
    }

    const attendance = await prisma.attendance.findMany({
      where: { employeeId },
      orderBy: { date: "desc" }, // latest first
    });

    res.json(attendance);
  } catch (err) {
    console.error("Error fetching attendance:", err);
    res.status(500).json({ error: err.message });
  }
};
