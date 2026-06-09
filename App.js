
import React from "react";
import ReactDOM from "react-dom/client";

const Parent = React.createElement(
    "div", 
    {id: "Parent"},
    [React.createElement("div", {id:"child"}, [
    React.createElement("h1", {}, "Hello from Ranjo"),
    React.createElement("h2",{},"Hello from child2"),
]),
React.createElement("div", {id:"child2"}, [
    React.createElement("h1", {}, "Hello from child1"),
    React.createElement("h2",{},"Hello from child2"),
])]
);

console.log(Parent); //Object

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(Parent);

