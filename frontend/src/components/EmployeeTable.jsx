function EmployeeTable({
  employees,
  onEdit,
  onDelete,
}) {
  return (
    <div className="table-container">
      <table className="employee-table">

        <thead>
          <tr>
            <th>Code</th>
            <th>Employee Name</th>
            <th>Age</th>
            <th>Experience</th>
            <th>Salary (in Lacs)</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee._id}>

              <td data-label="Code">
                <span className="code">
                  {employee.code}
                </span>
              </td>

              <td data-label="Employee Name">
                <strong>
                  {employee.employeeName}
                </strong>
              </td>

              <td data-label="Age">
                {employee.age}
              </td>

              <td data-label="Experience">
                {employee.experience} Years
              </td>

              <td data-label="Salary">
                <strong>
                  {employee.salary} Lacs
                </strong>
              </td>

              <td data-label="Action">
                <div className="actions">

                  <button
                    className="edit-btn"
                    onClick={() =>
                      onEdit(employee)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      onDelete(employee._id)
                    }
                  >
                    Delete
                  </button>

                </div>
              </td>

            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default EmployeeTable;