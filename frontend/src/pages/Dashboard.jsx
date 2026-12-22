import Navbar from "../components/Navbar";
import StudentForm from "../components/StudentForm";
import StudentCard from "../components/StudentCard";

import "../css/Dashboard.css";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="dashboard">

      <Navbar />

      <div className="dashboard-content">

        <h1>
          Welcome, {user?.name} 👋
        </h1>

        <StudentForm />

        <h2>All Students</h2>

        <StudentCard />

      </div>

    </div>
  );
}

export default Dashboard;