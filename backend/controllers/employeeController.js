const Employee = require("../models/Employee");

// ===============================
// GET ALL EMPLOYEES
// ===============================
const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ code: 1 });

    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching employees",
      error: error.message,
    });
  }
};

// ===============================
// GET SINGLE EMPLOYEE
// ===============================
const getEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    res.status(200).json(employee);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching employee",
      error: error.message,
    });
  }
};

// ===============================
// ADD EMPLOYEE
// ===============================
const createEmployee = async (req, res) => {
  try {
    const {
      code,
      name,
      age,
      experience,
      salary,
    } = req.body;

    if (
      !code ||
      !name ||
      age === undefined ||
      experience === undefined ||
      salary === undefined
    ) {
      return res.status(400).json({
        message: "Please fill all fields",
      });
    }

    const employee = await Employee.create({
      code,
      name,
      age,
      experience,
      salary,
    });

    res.status(201).json({
      message: "Employee added successfully",
      employee,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding employee",
      error: error.message,
    });
  }
};

// ===============================
// UPDATE EMPLOYEE
// ===============================
const updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    res.status(200).json({
      message: "Employee updated successfully",
      employee,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating employee",
      error: error.message,
    });
  }
};

// ===============================
// DELETE EMPLOYEE
// ===============================
const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(
      req.params.id
    );

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    res.status(200).json({
      message: "Employee deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting employee",
      error: error.message,
    });
  }
};

module.exports = {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};