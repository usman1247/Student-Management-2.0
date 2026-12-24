import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSignOutAlt, FaPen } from "react-icons/fa";

import api from "../services/api";
import "../css/Navbar.css";


function Navbar() {

  const navigate = useNavigate();

  const fileInputRef = useRef(null);


  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );



  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");

  };





  const handleImageChange = async (e) => {


    const file = e.target.files[0];


    if (!file)
      return;



    try {


      const formData = new FormData();


      formData.append(
        "image",
        file
      );



      const res = await api.put(
        "/auth/profile-image",
        formData
      );



      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );



      setUser(res.data.user);



    } catch (error) {


      alert(
        error.response?.data?.message ||
        "Image update failed"
      );


    }

  };






  return (

    <nav className="navbar">


      <div className="logo">

        <h2>
          Student Management
        </h2>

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

              onClick={() =>
                fileInputRef.current.click()
              }

            >

              <FaPen />

            </button>



            <input

              ref={fileInputRef}

              type="file"

              accept="image/*"

              hidden

              onChange={handleImageChange}

            />


          </div>





          <span className="username">

            Welcome, {user?.name}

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