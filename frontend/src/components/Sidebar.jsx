import { NavLink } from "react-router-dom";

import { 
  FaTachometerAlt,
  FaUserGraduate,
  FaBook,
  FaChartBar
} from "react-icons/fa";

import "../css/Sidebar.css";


function Sidebar({ sidebarOpen, closeSidebar }) {


  return (

    <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>


      <div className="sidebar-menu">



        <NavLink

          to="/dashboard"

          className="sidebar-item"

          onClick={closeSidebar}

        >

          <FaTachometerAlt />

          <span>
            Dashboard
          </span>


        </NavLink>





        <NavLink

          to="/students"

          className="sidebar-item"

          onClick={closeSidebar}

        >

          <FaUserGraduate />

          <span>
            Students
          </span>


        </NavLink>





        <div className="sidebar-item disabled">


          <FaBook />


          <span>
            Assignments
          </span>


          <small>
            Coming Soon
          </small>


        </div>





        <div className="sidebar-item disabled">


          <FaChartBar />


          <span>
            Results
          </span>


          <small>
            Coming Soon
          </small>


        </div>



      </div>


    </aside>

  );

}


export default Sidebar;