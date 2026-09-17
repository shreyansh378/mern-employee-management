const express = require("express");

const {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");

const router = express.Router();

// GET all employees
router.get("/", getEmployees);

// GET one employee
router.get("/:id", getEmployee);

// ADD employee
router.post("/", createEmployee);

// EDIT employee
router.put("/:id", updateEmployee);

// DELETE employee
router.delete("/:id", deleteEmployee);

module.exports = router;