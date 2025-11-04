import express from "express";
import { applyLeave, getLeavesByEmployee } from "../controller/admin/leaveController.js";

const router = express.Router();

router.post("/", applyLeave);
router.get("/:employeeId", getLeavesByEmployee);

export default router;
