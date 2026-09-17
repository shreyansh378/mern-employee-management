import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5000/api/employees";

function App() {
  // =========================
  // STATES
  // =========================

  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    code: "",
    name: "",
    age: "",
    experience: "",
    salary: "",
  });

  // =========================
  // GET EMPLOYEES
  // =========================

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL);

      setEmployees(response.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
      setError("Unable to load employee data.");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // LOAD DATA WHEN PAGE OPENS
  // =========================

  useEffect(() => {
    fetchEmployees();
  }, []);

  // =========================
  // INPUT CHANGE
  // =========================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // =========================
  // OPEN ADD FORM
  // =========================

  const handleAdd = () => {
    setEditId(null);

    setFormData({
      code: "",
      name: "",
      age: "",
      experience: "",
      salary: "",
    });

    setShowForm(true);
  };

  // =========================
  // OPEN EDIT FORM
  // =========================

  const handleEdit = (employee) => {
    setEditId(employee._id);

    setFormData({
      code: employee.code,
      name: employee.name,
      age: employee.age,
      experience: employee.experience,
      salary: employee.salary,
    });

    setShowForm(true);
  };

  // =========================
  // DELETE EMPLOYEE
  // =========================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);

      alert("Employee deleted successfully!");

      fetchEmployees();
    } catch (error) {
      console.error("Error deleting employee:", error);
      alert("Error deleting employee.");
    }
  };

  // =========================
  // SUBMIT FORM
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.code.trim() ||
      !formData.name.trim() ||
      !formData.age ||
      !formData.experience ||
      !formData.salary
    ) {
      alert("Please fill all fields.");
      return;
    }

    const employeeData = {
      code: formData.code.trim(),
      name: formData.name.trim(),
      age: Number(formData.age),
      experience: Number(formData.experience),
      salary: Number(formData.salary),
    };

    try {
      // =========================
      // UPDATE
      // =========================

      if (editId) {
        await axios.put(
          `${API_URL}/${editId}`,
          employeeData
        );

        alert("Employee updated successfully!");
      }

      // =========================
      // ADD
      // =========================

      else {
        await axios.post(API_URL, employeeData);

        alert("Employee added successfully!");
      }

      // Refresh table from MongoDB
      await fetchEmployees();

      // Close form
      handleCancel();

    } catch (error) {
      console.error("Error saving employee:", error);

      if (error.response?.data?.error) {
        alert(error.response.data.error);
      } else {
        alert("Error saving employee.");
      }
    }
  };

  // =========================
  // CANCEL FORM
  // =========================

  const handleCancel = () => {
    setShowForm(false);
    setEditId(null);

    setFormData({
      code: "",
      name: "",
      age: "",
      experience: "",
      salary: "",
    });
  };

  // =========================
  // UI
  // =========================

  return (
    <div className="app">

      {/* =========================
          PAGE HEADER
      ========================= */}

      <div className="page-header">
        <p className="screen-title">Screen-1</p>
        <h1>Employee Details</h1>
        <p className="header-subtitle">
          Manage employee information easily
        </p>
      </div>

      {/* =========================
          EMPLOYEE CONTAINER
      ========================= */}

      <div className="employee-container">

        {/* SECTION HEADING */}

        <div className="section-heading">
          <div>
            <h2>Employee Details</h2>
            <p>All registered employees</p>
          </div>

          <div className="employee-count">
            Total Employees: <strong>{employees.length}</strong>
          </div>
        </div>

        {/* ERROR */}

        {error && (
          <div className="error-message">
            {error}
            <button onClick={fetchEmployees}>
              Retry
            </button>
          </div>
        )}

        {/* =========================
            TABLE
        ========================= */}

        <div className="table-wrapper">

          {loading ? (
            <div className="loading">
              Loading employees...
            </div>
          ) : (
            <table className="employee-table">

              <thead>
                <tr>
                  <th>Code</th>
                  <th>Employee Name</th>
                  <th>Age</th>
                  <th>Experience</th>
                  <th>Salary (in Lacs)</th>
                  <th>Edit</th>
                  <th>Delete</th>
                </tr>
              </thead>

              <tbody>

                {employees.length > 0 ? (
                  employees.map((employee) => (

                    <tr key={employee._id}>

                      <td data-label="Code">
                        {employee.code}
                      </td>

                      <td data-label="Employee Name">
                        {employee.name}
                      </td>

                      <td data-label="Age">
                        {employee.age}
                      </td>

                      <td data-label="Experience">
                        {employee.experience} years
                      </td>

                      <td data-label="Salary">
                        {Number(employee.salary).toFixed(2)}
                      </td>

                      <td data-label="Edit">
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(employee)}
                        >
                          Edit
                        </button>
                      </td>

                      <td data-label="Delete">
                        <button
                          className="delete-btn"
                          onClick={() =>
                            handleDelete(employee._id)
                          }
                        >
                          Delete
                        </button>
                      </td>

                    </tr>

                  ))
                ) : (

                  <tr>
                    <td
                      colSpan="7"
                      className="no-data"
                    >
                      No Employee Data Available
                    </td>
                  </tr>

                )}

              </tbody>

            </table>
          )}

        </div>

        {/* =========================
            ADD BUTTON
        ========================= */}

        <div className="add-button-container">

          <button
            className="add-btn"
            onClick={handleAdd}
          >
            + Add Employee
          </button>

        </div>

      </div>

      {/* =========================
          ADD / EDIT MODAL
      ========================= */}

      {showForm && (

        <div
          className="modal-overlay"
          onClick={handleCancel}
        >

          <div
            className="employee-form"
            onClick={(e) => e.stopPropagation()}
          >

            {/* FORM HEADER */}

            <div className="form-header">

              <div>
                <h2>
                  {editId
                    ? "Edit Employee"
                    : "Add Employee"}
                </h2>

                <p>
                  {editId
                    ? "Update employee details"
                    : "Enter employee details"}
                </p>
              </div>

              <button
                className="close-btn"
                onClick={handleCancel}
              >
                ×
              </button>

            </div>

            {/* FORM */}

            <form onSubmit={handleSubmit}>

              {/* CODE */}

              <div className="form-group">

                <label>
                  Employee Code
                </label>

                <input
                  type="text"
                  name="code"
                  placeholder="Enter employee code"
                  value={formData.code}
                  onChange={handleChange}
                />

              </div>

              {/* NAME */}

              <div className="form-group">

                <label>
                  Employee Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter employee name"
                  value={formData.name}
                  onChange={handleChange}
                />

              </div>

              {/* AGE */}

              <div className="form-group">

                <label>
                  Age
                </label>

                <input
                  type="number"
                  name="age"
                  placeholder="Enter age"
                  value={formData.age}
                  onChange={handleChange}
                />

              </div>

              {/* EXPERIENCE */}

              <div className="form-group">

                <label>
                  Experience
                </label>

                <input
                  type="number"
                  name="experience"
                  placeholder="Experience in years"
                  value={formData.experience}
                  onChange={handleChange}
                />

              </div>

              {/* SALARY */}

              <div className="form-group">

                <label>
                  Salary (in Lacs)
                </label>

                <input
                  type="number"
                  step="0.01"
                  name="salary"
                  placeholder="Enter salary"
                  value={formData.salary}
                  onChange={handleChange}
                />

              </div>

              {/* BUTTONS */}

              <div className="form-buttons">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="submit-btn"
                >
                  {editId
                    ? "Update Employee"
                    : "Submit"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;