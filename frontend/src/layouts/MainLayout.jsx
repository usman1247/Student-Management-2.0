import { useState } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";


function MainLayout() {


  const [sidebarOpen, setSidebarOpen] = useState(false);



  return (

    <div className="main-layout">


      <Navbar

        toggleSidebar={() => 
          setSidebarOpen(!sidebarOpen)
        }

      />



      <Sidebar

        sidebarOpen={sidebarOpen}

        closeSidebar={() => 
          setSidebarOpen(false)
        }

      />



      <main>

        <Outlet />

      </main>



    </div>

  );

}


export default MainLayout;