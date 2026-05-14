import React from "react";
import { createRoot } from "react-dom/client";
import Header from "./Components/Header";
import Body from "./Components/Body";

const AppLayout = () => {
  return(
  <>
    <Header />
    <Body />
  </>
  )
}

const root = createRoot(document.getElementById("root"));
root.render(<AppLayout />);