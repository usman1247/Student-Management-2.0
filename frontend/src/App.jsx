import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import EditProfile from "./pages/EditProfile";

import PrivateRoute from "./utils/PrivateRoute";


function App() {

  return (

    <Routes>


      {/* Public Routes */}

      <Route
        path="/"
        element={<Login />}
      />


      <Route
        path="/signup"
        element={<Signup />}
      />




      {/* Protected Routes */}


      <Route

        path="/dashboard"

        element={

          <PrivateRoute>

            <Dashboard />

          </PrivateRoute>

        }

      />




      <Route

        path="/edit-profile"

        element={

          <PrivateRoute>

            <EditProfile />

          </PrivateRoute>

        }

      />


    </Routes>

  );

}


export default App;