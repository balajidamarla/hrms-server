// routes/attendanceTableRoutes.js
import express from "express";
import { getAttendanceTable } from "../../controller/admin/attendanceTableController.js";

const router = express.Router();

// GET /api/attendanceTable?month=8&year=2025
router.get("/", getAttendanceTable);

export default router;
