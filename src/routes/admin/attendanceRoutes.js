import express from "express";
import {
  markAttendance,
  getAttendanceByEmployee,
} from "../../controller/admin/attendanceController.js";

const router = express.Router();

router.post("/", markAttendance);
router.get("/:employeeId", getAttendanceByEmployee);

export default router;
