function App(props){
    return(
        <>
            <h1>Name: {props.name}</h1>
            <h2>Age: {props.age}</h2>
            <h2>College: {props.college}</h2>
            <h2>Skills: {props.skills.map((item) => <li>{item}</li>)}</h2>
        </>
    )
};

const element = <App name = "Yuvraj" age = {21} college = "IIST" skills = {["HTML", "CSS", "SQL", "JS"]}></App>

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(element);