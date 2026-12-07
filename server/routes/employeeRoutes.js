
const express = require("express");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");

const Employee = require("../models/Employee");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// ADMIN: Add employee
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required"
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters"
      });
    }

    const existingEmployee = await Employee.findOne({
      email: email.toLowerCase()
    });

    if (existingEmployee) {
      return res.status(409).json({
        message: "Email already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const employee = await Employee.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: "employee"
    });

    res.status(201).json({
      message: "Employee created successfully",
      employee: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
        role: employee.role
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to create employee",
      error: error.message
    });
  }
});

// ADMIN: Get all employees
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const employees = await Employee.find({
      role: "employee"
    }).select("-password");

    res.json(employees);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch employees"
    });
  }
});

// EMPLOYEE OR ADMIN: Get own profile
router.get("/me", protect, async (req, res) => {
  try {
    const employee = await Employee.findById(
      req.user.id
    ).select("-password");

    if (!employee) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json(employee);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch profile"
    });
  }
});

// ADMIN: Update employee
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid employee ID"
      });
    }

    const employee = await Employee.findOne({
      _id: req.params.id,
      role: "employee"
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    if (name !== undefined) employee.name = name;

    if (email !== undefined) {
      const normalizedEmail = email.toLowerCase();

      const existing = await Employee.findOne({
        email: normalizedEmail,
        _id: { $ne: employee._id }
      });

      if (existing) {
        return res.status(409).json({
          message: "Email already exists"
        });
      }

      employee.email = normalizedEmail;
    }

    if (password !== undefined && password !== "") {
      if (password.length < 6) {
        return res.status(400).json({
          message: "Password must be at least 6 characters"
        });
      }

      employee.password = await bcrypt.hash(password, 10);
    }

    await employee.save();

    res.json({
      message: "Employee updated successfully",
      employee: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
        role: employee.role
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update employee",
      error: error.message
    });
  }
});

// ADMIN: Delete employee
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid employee ID"
      });
    }

    const employee = await Employee.findOneAndDelete({
      _id: req.params.id,
      role: "employee"
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.json({
      message: "Employee deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete employee"
    });
  }
});

module.exports = router;
