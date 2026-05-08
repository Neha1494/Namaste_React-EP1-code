import React from "react";
import { createRoot } from "react-dom/client";

const Header = () => (
  <header>
    <div className="logo">logo</div>
    <nav className="nav">
      <ul>
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#">About</a>
        </li>
        <li>
          <a href="#">contact</a>
        </li>
      </ul>
    </nav>
  </header>
);

const Body = () => (
  <div className="wrapper">
    <h1>This is React EP 3</h1>
    <p>In this ep 3 learnd about JSX components and babel. which is very useful.</p>
  </div>
)

const Footer = () => (
  <footer>
    <p>Copyright@ from Neha.</p>
  </footer>
)

const name = "Neha";

const Card = () => (
  <div className="card">
    {name}
  </div>
);
const App = () => (
  <div id="app">
  <Header />
  <Body />
  <Footer />
  <Card />
  </div>
)

const root = createRoot(document.getElementById("root"));
root.render(<App />);