import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Apply for leave
export const applyLeave = async (req, res) => {
  try {
    const { employeeId, type, startDate, endDate, status } = req.body;
    const leave = await prisma.leave.create({
      data: { employeeId, type, startDate: new Date(startDate), endDate: new Date(endDate), status },
    });
    res.json(leave);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get leave history by employee
export const getLeavesByEmployee = async (req, res) => {
  try {
    const leaves = await prisma.leave.findMany({
      where: { employeeId: parseInt(req.params.employeeId) },
    });
    res.json(leaves);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
