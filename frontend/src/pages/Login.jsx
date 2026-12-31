import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";

import logo from "../assets/Portal Logo/Logo.jpeg";
import api from "../services/api";
import "../css/Login.css";


function Login() {

  const navigate = useNavigate();


  const [form, setForm] = useState({
    email: "",
    password: "",
  });


  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");



  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setError("");

  };



  const handleSubmit = async (e) => {

    e.preventDefault();


    try {

      setLoading(true);

      setError("");


      const res = await api.post("/auth/login", form);


      localStorage.setItem("token", res.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );


      navigate("/dashboard");


    } catch (error) {

      setError(
        error.response?.data?.message || 
        "Invalid email or password"
      );


    } finally {

      setLoading(false);

    }

  };



  return (

    <div className="login-container">


      <div className="login-card">


        <img
          src={logo}
          alt="Student Portal Logo"
          className="portal-logo"
        />



        {error && (

          <p className="login-error">
            {error}
          </p>

        )}



        <form onSubmit={handleSubmit}>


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



          <button type="submit">

            {loading ? "Logging in..." : "Login"}

          </button>


        </form>



        <p>

          Don't have an account?{" "}

          <Link to="/signup">
            Signup
          </Link>

        </p>


      </div>


    </div>

  );

}


export default Login;