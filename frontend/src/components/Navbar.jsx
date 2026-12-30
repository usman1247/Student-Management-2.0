import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSignOutAlt, FaPen } from "react-icons/fa";
import logo from "../assets/Portal Logo/Dashboard Logo.jpg";
import "../css/Navbar.css";

function Navbar() {

  const navigate = useNavigate();

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="navbar">

     <div className="logo">

  <img 
    src={logo}
    alt="Student Portal Logo"
    className="navbar-logo"
  />

  <h1>
    Student Management
  </h1>

</div>
      <div className="nav-right">

        <div className="user-info">

          <div className="profile-wrapper">

            {user?.profileImage ? (
              <img
                src={user.profileImage}
                alt="Profile"
                className="profile-image"
              />
            ) : (
              <div className="default-profile">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
            )}

            <button
              className="profile-edit"
              onClick={() => navigate("/edit-profile")}
            >
              <FaPen />
            </button>

          </div>

          <span className="username">
            {user?.name}
          </span>

        </div>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;