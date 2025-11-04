// routes/employee.js
import express from "express";
import { prisma } from "../utils/prismaClient.js";
// import { authenticate } from "../middleware/"; // JWT auth middleware

const router = express.Router();

// GET /api/employee/attendance
router.get("/attendance", async (req, res) => {
  try {
    const employeeId = req.user.id; // get employee id from JWT

    const records = await prisma.attendance.findMany({
      where: { employeeId },
      orderBy: { date: "desc" },
    });

    res.json(records);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;
