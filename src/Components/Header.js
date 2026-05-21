import {LOGO_URL} from "../utils/constants";
import { useState } from "react";

const Header = () => {

const [btnLogin, setBtnLogin] = useState("Login")

  return(
    <div className="header">
      <div className="logo">
        <img src={LOGO_URL} alt="logo"></img>
      </div>
      <nav className="nav-items">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact Us</li>
          <li>cart</li>
          <button className="login-btn" onClick={() => { btnLogin == "Login" ? setBtnLogin("Logout") : setBtnLogin("Login")}}>{btnLogin}</button>
        </ul>
      </nav>
    </div>
  )
}

export default Header;