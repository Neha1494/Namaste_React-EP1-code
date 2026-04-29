//const heading = React.createElement("h1", {}, "Namaste React!!");

/*const nestedhtml = React.createElement(
  "div",
  { id: "parent" },
  React.createElement(
    "div",
    { id: "child" },
    [React.createElement("h1", {}, "I am learning React"),
     React.createElement("h2", {}, "I am learning React ep - 1"),
     React.createElement("p", {}, "I am learning React from namste react"),  
    ] ),
);*/

const appLayout = React.createElement(
  "div",
  { id: "parent" },
  [React.createElement("div", { id: "child1" }, [
    React.createElement("h1", {}, "React form child1"),
    React.createElement("p", {}, "I am learning React from Namste React"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "React form child2"),
    React.createElement("p", {}, "I am learning React from Namste React"),
  ])]
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(appLayout);
