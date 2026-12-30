import { useState } from "react";

import Navbar from "../components/Navbar";
import StudentForm from "../components/StudentForm";
import StudentCard from "../components/StudentCard";
import "../css/Modal.css";
import "../css/Dashboard.css";


function Dashboard() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [showForm, setShowForm] = useState(false);


  return (

    <div className="dashboard">


      <Navbar />


      <div className="dashboard-content">


        <h1>
         Student Management Dashboard
        </h1>


        <button

          className="add-student-btn"

          onClick={() => setShowForm(true)}

        >

          + Add Student

        </button>



        {showForm && (

          <div className="modal-overlay">

            <div className="student-modal">


              <button

                className="close-modal"

                onClick={() => setShowForm(false)}

              >
                ✕
              </button>



              <StudentForm

                closeForm={() => setShowForm(false)}

              />


            </div>

          </div>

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