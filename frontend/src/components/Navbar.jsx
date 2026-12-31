import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import { 
  FaBars,
  FaSignOutAlt,
  FaPen
} from "react-icons/fa";

import logo from "../assets/Portal Logo/Dashboard Logo.jpg";

import "../css/Navbar.css";


function Navbar({ toggleSidebar }) {


  const navigate = useNavigate();

  const menuRef = useRef(null);



  const [user,setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );



  const [openMenu,setOpenMenu] = useState(false);

  const [showImage,setShowImage] = useState(false);





  const handleLogout = () => {


    localStorage.removeItem("token");

    localStorage.removeItem("user");


    setUser(null);


    navigate("/");


  };






  useEffect(()=>{


    const closeMenu = (e)=>{


      if(
        menuRef.current &&
        !menuRef.current.contains(e.target)
      ){

        setOpenMenu(false);

      }


    };



    document.addEventListener(
      "mousedown",
      closeMenu
    );



    return ()=>{

      document.removeEventListener(
        "mousedown",
        closeMenu
      );

    };


  },[]);







  return (

    <nav className="navbar">



      <div className="navbar-left">


        <button

          className="sidebar-toggle"

          onClick={toggleSidebar}

        >

          <FaBars />

        </button>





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


      </div>







      <div className="nav-right">


        <div className="user-info">



          <span className="username">

            {user?.name}

          </span>





          <div

            className="menu-container"

            ref={menuRef}

          >



            {user?.profileImage ? (


              <img

                src={user.profileImage}

                alt="Profile"

                className="profile-image"

                onClick={()=>setOpenMenu(!openMenu)}

              />


            ):(


              <div

                className="default-profile"

                onClick={()=>setOpenMenu(!openMenu)}

              >

                {user?.name?.charAt(0).toUpperCase()}


              </div>


            )}







            {openMenu && (


              <div className="profile-dropdown">



                <button

                  onClick={()=>{

                    setOpenMenu(false);

                    navigate("/edit-profile");

                  }}

                >

                  <FaPen />

                  Edit Profile

                </button>





                <button

                  className="logout-dropdown"

                  onClick={handleLogout}

                >

                  <FaSignOutAlt />

                  Logout

                </button>


              </div>


            )}


          </div>


        </div>


      </div>







      {showImage && (


        <div

          className="image-modal"

          onClick={()=>setShowImage(false)}

        >


          <div

            className="image-box"

            onClick={(e)=>e.stopPropagation()}

          >


            <button

              className="close-image"

              onClick={()=>setShowImage(false)}

            >

              ×

            </button>



            <img

              src={
                user?.profileImage
                ? user.profileImage
                : logo
              }

              alt="Large Profile"

              className="large-profile-image"

            />


          </div>


        </div>


      )}



    </nav>

  );


}


export default Navbar;