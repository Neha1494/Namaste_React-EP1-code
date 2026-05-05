import React from "react";
import { createRoot } from "react-dom/client";
// create Header
const header = React.createElement(
  "div", {id: "header", key: "header"}, [React.createElement(
    "div", {id: "logo", key: "logo"}, "LOGO"),
    React.createElement("nav", {id:"nav", key: "nav"}, 
      [React.createElement("ul", {id:"ul", key:"ul"},
        [React.createElement("li", {key:"home"}, "Home"),
         React.createElement("li", {key:"about"}, "About"),
         React.createElement("li", {key:"contact"}, "contact") 
        ]
      )]
    )
  ]
);

// body

const body = React.createElement(
  "div",{id:"body", key:"body"}, [React.createElement(
    "h1", {id:"h1", key:"h1"}, "This is Main React App"),
    React.createElement("p", {id: "content", key: "content"}, "this is practice react app with involed header body footer in create element structure.")
  ]
);

// Footer

const footer = React.createElement("p", {id:"copyright", key: "copyright"}, "copyright by Neha");

const appLayout = React.createElement("div", {id:"app", key:"app"}, header, body, footer);

const root = createRoot(document.getElementById("root"));
root.render(appLayout)