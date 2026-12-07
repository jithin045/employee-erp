
import { useNavigate } from "react-router-dom";
import authService from "../services/authService";

function DashboardLayout({ children, userLabel }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h2><span>▦</span> Employee ERP</h2>

        <div className="header-right">
          <span className="user-label">{userLabel}</span>

          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </header>

      {children}
    </div>
  );
}

export default DashboardLayout;
