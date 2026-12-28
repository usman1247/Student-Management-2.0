import { useState } from "react";

import Navbar from "../components/Navbar";
import StudentForm from "../components/StudentForm";
import StudentCard from "../components/StudentCard";

import "../css/Dashboard.css";


function Dashboard() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [showForm, setShowForm] = useState(false);


  return (

    <div className="dashboard">


      <Navbar />



      <div className="dashboard-content">



        <h1>
          Welcome, {user?.name} 👋
        </h1>




        <button

          className="add-student-btn"

          onClick={() => setShowForm(!showForm)}

        >

          {showForm ? "Close Form" : "+ Add Student"}

        </button>





        {showForm && (

          <StudentForm
            closeForm={() => setShowForm(false)}
          />

        )}






        <h2>
          All Students
        </h2>



        <StudentCard />



      </div>



    </div>

  );

}


export default Dashboard;