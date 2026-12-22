import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";

import "../css/Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <nav className="navbar">

      <div className="logo">
        <h2>Student Management</h2>
      </div>

      <div className="nav-right">

        <span className="username">
          Welcome, {user?.name}
        </span>

        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;