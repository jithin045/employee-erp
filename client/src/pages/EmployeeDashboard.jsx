
import { useEffect, useState } from "react";
import employeeService from "../services/employeeService";
import DashboardLayout from "../components/DashboardLayout";

function EmployeeDashboard() {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await employeeService.getMe();
        setEmployee(data);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load profile. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const avatarLetter = employee?.name?.charAt(0).toUpperCase() || "?";

  return (
    <DashboardLayout userLabel="Employee Portal">
      <main className="dashboard-main">
        <div className="dashboard-heading">
          <div>
            <h1>
              Welcome{employee?.name ? `, ${employee.name}` : ""}!
            </h1>
            <p>View your personal employee information.</p>
          </div>

          <span className="admin-badge">Employee</span>
        </div>

        <section className="dashboard-section profile-section">
          <div className="section-heading">
            <div>
              <h3>My Profile</h3>
              <p>Your registered account information.</p>
            </div>
          </div>

          {loading && (
            <p className="table-message" role="status">
              Loading profile...
            </p>
          )}

          {!loading && error && (
            <p className="dashboard-message error" role="alert">
              {error}
            </p>
          )}

          {!loading && !error && employee && (
            <div className="profile-card">
              <div className="profile-avatar">
                {avatarLetter}
              </div>

              <h2>{employee.name}</h2>
              <p className="profile-role">Employee Account</p>

              <div className="profile-details">
                <div>
                  <span>Full Name</span>
                  <strong>{employee.name}</strong>
                </div>

                <div>
                  <span>Email Address</span>
                  <strong>{employee.email}</strong>
                </div>

                <div>
                  <span>Account Role</span>
                  <strong className="role-badge">
                    {employee.role}
                  </strong>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </DashboardLayout>
  );
}

export default EmployeeDashboard;
