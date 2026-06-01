/*const heading = React.createElement(
    "h1", 
    {id: "heading"}, 
    "Hello world from React");
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);*/

const Parent = React.createElement(
    "div", 
    {id: "Parent"},
    [React.createElement("div", {id:"child"}, [
    React.createElement("h1", {}, "Hello from child1"),
    React.createElement("h2",{},"Hello from child2"),
]),
React.createElement("div", {id:"child2"}, [
    React.createElement("h1", {}, "Hello from child1"),
    React.createElement("h2",{},"Hello from child2"),
])]
);

//console.log(Parent);
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(Parent);

