import {LOGO_URL} from "../utils/constants";

const Header = () => {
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
        </ul>
      </nav>
    </div>
  )
}

export default Header;