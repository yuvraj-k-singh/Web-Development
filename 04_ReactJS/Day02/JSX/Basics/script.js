//Without JSX
const element1 = React.createElement("div", null, 
    React.createElement("h1", null, "H1 - Without JSX"),
    React.createElement("h2", null, "H2 - Without JSX")
);

//With JSX
const element2 = (
    <>
        <h1>H1 - With JSX</h1>
        <h2>H2 - With JSX</h2>
    </>
)


//ReactDOM
const div1 = ReactDOM.createRoot(document.querySelector("#without"));
const div2 = ReactDOM.createRoot(document.querySelector("#with"));
div1.render(element1);
div2.render(element2);