import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

import api from "../services/api";
import "../css/Signup.css";


function Signup() {

  const navigate = useNavigate();


  const [form, setForm] = useState({

    name: "",
    email: "",
    password: "",

  });


  const [image, setImage] = useState(null);


  const [loading, setLoading] = useState(false);



  const handleChange = (e) => {

    setForm({

      ...form,

      [e.target.name]: e.target.value,

    });

  };




  const handleSubmit = async (e) => {

    e.preventDefault();


    try {

      setLoading(true);



      const formData = new FormData();


      formData.append(
        "name",
        form.name
      );


      formData.append(
        "email",
        form.email
      );


      formData.append(
        "password",
        form.password
      );



      if (image) {

        formData.append(
          "image",
          image
        );

      }




      await api.post(

        "/auth/signup",

        formData,

        {

          headers: {

            "Content-Type": "multipart/form-data",

          },

        }

      );




      alert("Account created successfully!");


      navigate("/");



    } catch (error) {


      alert(

        error.response?.data?.message ||

        "Signup Failed"

      );


    } finally {


      setLoading(false);


    }


  };



  return (

    <div className="signup-container">

      <div className="signup-card">


        <h1>Create Account</h1>


        <p>Register to use Student Management</p>



        <form onSubmit={handleSubmit}>


          <div className="input-group">

            <FaUser />

            <input

              type="text"

              name="name"

              placeholder="Full Name"

              value={form.name}

              onChange={handleChange}

              required

            />

          </div>




          <div className="input-group">

            <FaEnvelope />

            <input

              type="email"

              name="email"

              placeholder="Email"

              value={form.email}

              onChange={handleChange}

              required

            />

          </div>




          <div className="input-group">

            <FaLock />

            <input

              type="password"

              name="password"

              placeholder="Password"

              value={form.password}

              onChange={handleChange}

              required

            />

          </div>




          <div className="input-group">

            <input

              type="file"

              accept="image/*"

              onChange={(e)=>setImage(e.target.files[0])}

            />

          </div>




          <button type="submit">

            {loading ? "Creating..." : "Create Account"}

          </button>



        </form>



        <p>

          Already have an account?{" "}

          <Link to="/">Login</Link>

        </p>


      </div>

    </div>

  );

}


export default Signup;