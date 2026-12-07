
import { useCallback, useEffect, useState } from "react";

import DashboardLayout from "../components/DashboardLayout";
import EmployeeModal from "../components/EmployeeModal";
import EmployeeTable from "../components/EmployeeTable";
import employeeService from "../services/employeeService";

function AdminDashboard() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [editId, setEditId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const fetchEmployees = useCallback(async (showLoader = false) => {
    if (showLoader) {
      setLoading(true);
    } else {
      setRefreshing(true);
    }

    try {
      const data = await employeeService.getAll();
      setEmployees(data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load employees"
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchEmployees(true);
  }, [fetchEmployees]);

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      password: ""
    });
    setEditId(null);
  };

  const openAddModal = () => {
    resetForm();
    setMessage("");
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;

    setModalOpen(false);
    resetForm();
  };

  const handleEdit = (employee) => {
    setEditId(employee._id);

    setForm({
      name: employee.name,
      email: employee.email,
      password: ""
    });

    setMessage("");
    setModalOpen(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (saving) return;

    setSaving(true);
    setMessage("");

    try {
      if (editId) {
        await employeeService.update(editId, form);
        setMessage("Employee updated successfully");
      } else {
        await employeeService.create(form);
        setMessage("Employee added successfully");
      }

      setModalOpen(false);
      resetForm();

      await fetchEmployees();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Operation failed"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (deletingId) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    setDeletingId(id);
    setMessage("");

    try {
      await employeeService.remove(id);
      setMessage("Employee deleted successfully");
      await fetchEmployees();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to delete employee"
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <DashboardLayout userLabel="Super Admin">
      <main className="dashboard-main">
        <div className="dashboard-heading">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage employee accounts and information.</p>
          </div>

          <span className="admin-badge">Super Admin</span>
        </div>

        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <h3>Employee Management</h3>
              <p>View, add, edit, and delete employee accounts.</p>
            </div>

            <button
              type="button"
              className="primary-button"
              onClick={openAddModal}
            >
              + Add Employee
            </button>
          </div>

          {message && !modalOpen && (
            <p className="dashboard-message" role="status">
              {message}
            </p>
          )}

          <EmployeeTable
            employees={employees}
            loading={loading}
            refreshing={refreshing}
            deletingId={deletingId}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </section>
      </main>

      <EmployeeModal
        isOpen={modalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        form={form}
        setForm={setForm}
        editId={editId}
        saving={saving}
        error={modalOpen ? message : ""}
      />
    </DashboardLayout>
  );
}

export default AdminDashboard;
