import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import EditProfile from "./pages/EditProfile";

import PrivateRoute from "./utils/PrivateRoute";
import SplashScreen from "./components/SplashScreen";


function App() {

  const [showSplash, setShowSplash] = useState(() => {

    return !sessionStorage.getItem("visited");

  });


  useEffect(() => {

    if (showSplash) {

      const timer = setTimeout(() => {

        sessionStorage.setItem("visited", "true");

        setShowSplash(false);

      }, 1500);


      return () => clearTimeout(timer);

    }

  }, [showSplash]);


  if (showSplash) {

    return <SplashScreen />;

  }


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