import React, { useEffect, useState } from "react";

function EmployeeForm({ selectedEmployee, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    code: "",
    employeeName: "",
    age: "",
    experience: "",
    salary: "",
  });

  useEffect(() => {
    if (selectedEmployee) {
      setFormData({
        code: selectedEmployee.code,
        employeeName: selectedEmployee.employeeName,
        age: selectedEmployee.age,
        experience: selectedEmployee.experience,
        salary: selectedEmployee.salary,
      });
    } else {
      setFormData({
        code: "",
        employeeName: "",
        age: "",
        experience: "",
        salary: "",
      });
    }
  }, [selectedEmployee]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...formData,
      age: Number(formData.age),
      experience: Number(formData.experience),
      salary: Number(formData.salary),
    });
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <div>
          <h2>
            {selectedEmployee ? "Edit Employee" : "Add Employee"}
          </h2>

          <p>
            {selectedEmployee
              ? "Update employee information"
              : "Enter employee information"}
          </p>
        </div>

        {selectedEmployee && (
          <button className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">

          <div className="input-group">
            <label>Employee Code</label>

            <input
              type="text"
              name="code"
              placeholder="Enter employee code"
              value={formData.code}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Employee Name</label>

            <input
              type="text"
              name="employeeName"
              placeholder="Enter employee name"
              value={formData.employeeName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Age</label>

            <input
              type="number"
              name="age"
              placeholder="Enter age"
              value={formData.age}
              onChange={handleChange}
              min="18"
              required
            />
          </div>

          <div className="input-group">
            <label>Experience</label>

            <input
              type="number"
              name="experience"
              placeholder="Experience in years"
              value={formData.experience}
              onChange={handleChange}
              min="0"
              required
            />
          </div>

          <div className="input-group">
            <label>Salary (in Lacs)</label>

            <input
              type="number"
              name="salary"
              placeholder="Enter salary"
              value={formData.salary}
              onChange={handleChange}
              min="0"
              step="0.1"
              required
            />
          </div>

        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            {selectedEmployee ? "Update Employee" : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EmployeeForm;