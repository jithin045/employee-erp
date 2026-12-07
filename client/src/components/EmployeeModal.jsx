
function EmployeeModal({
  isOpen,
  onClose,
  onSubmit,
  form,
  setForm,
  editId,
  saving,
  error
}) {
  if (!isOpen) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value
    }));
  };

  const handleClose = () => {
    if (!saving) {
      onClose();
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={handleClose}
    >
      <div
        className="employee-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2 id="modal-title">
              {editId ? "Edit Employee" : "Add New Employee"}
            </h2>

            <p id="modal-description">
              {editId
                ? "Update employee account details."
                : "Enter details to create an employee account."}
            </p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={handleClose}
            disabled={saving}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {error && (
          <p className="dashboard-message error" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={onSubmit}>
          <div className="modal-fields">
            <div>
              <label htmlFor="employee-name">
                Employee Name
              </label>

              <input
                id="employee-name"
                type="text"
                name="name"
                placeholder="Enter employee name"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
                required
                disabled={saving}
              />
            </div>

            <div>
              <label htmlFor="employee-email">
                Email Address
              </label>

              <input
                id="employee-email"
                type="email"
                name="email"
                placeholder="Enter email address"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
                disabled={saving}
              />
            </div>

            <div>
              <label htmlFor="employee-password">
                Password {editId && "(Optional)"}
              </label>

              <input
                id="employee-password"
                type="password"
                name="password"
                placeholder={
                  editId
                    ? "Leave blank if unchanged"
                    : "Initial password"
                }
                value={form.password}
                onChange={handleChange}
                autoComplete="new-password"
                required={!editId}
                minLength={6}
                disabled={saving}
              />
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={handleClose}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editId
                  ? "Save Changes"
                  : "Create Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeeModal;
