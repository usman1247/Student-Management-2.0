import "../css/SplashScreen.css";

import logo from "../assets/Portal Logo/Logo.jpeg";


function SplashScreen() {

  return (

    <div className="splash-container">

      <img
        src={logo}
        alt="Student Portal Logo"
        className="splash-logo"
      />


      <div className="spinner"></div>


    </div>

  );

}


export default SplashScreen;