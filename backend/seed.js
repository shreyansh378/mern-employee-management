const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Employee = require("./models/Employee");

dotenv.config();

const employees = [
  {
    code: "001",
    name: "Rahul Sharma",
    age: 25,
    experience: 2,
    salary: 4.5,
  },
  {
    code: "002",
    name: "Priya Singh",
    age: 28,
    experience: 4,
    salary: 6.2,
  },
  {
    code: "003",
    name: "Aman Verma",
    age: 31,
    experience: 7,
    salary: 8.5,
  },
  
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Employee.deleteMany();

    await Employee.insertMany(employees);

    console.log("Employees added successfully");

    await mongoose.disconnect();
  } catch (error) {
    console.error("Error:", error.message);
  }
};

seedDatabase();