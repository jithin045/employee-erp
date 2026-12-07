
function EmployeeTable({
  employees,
  loading,
  onEdit,
  onDelete,
  deletingId
}) {
  if (loading) {
    return (
      <div className="table-container">
        <p className="table-message">Loading employees...</p>
      </div>
    );
  }

  if (employees.length === 0) {
    return (
      <div className="table-container">
        <p className="table-message">No employees found.</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="employee-table">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Email Address</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee._id}>
              <td className="employee-name">{employee.name}</td>
              <td>{employee.email}</td>
              <td>
                <span className="role-badge">{employee.role}</span>
              </td>
              <td>
                <div className="table-actions">
                  <button
                    type="button"
                    className="edit-button"
                    onClick={() => onEdit(employee)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-button"
                    disabled={deletingId === employee._id}
                    onClick={() => onDelete(employee._id)}
                  >
                    {deletingId === employee._id ? "Deleting..." : "Delete"}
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
