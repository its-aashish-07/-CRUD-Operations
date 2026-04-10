const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Employee Name is Mandatory"]
  },
  email: {
    type: String,
    required: [true, "Employee Email is Mandatory"]
  },
  phone: {
    type: Number,
    required: [true, "Employee Phone  is Mandatory"]
  },
  designation: {
    type: String,
    required: [true, "Employee desingation is Mandatory"]
  },
  salary: {
    type: Number,
    required: [true, "Employee salary is Mandatory"]
  },
  city: {
    type: String
  },
  state: {
    type: String
  }
});

const Employee = new mongoose.model("Employee", EmployeeSchema);
module.exports = Employee;
