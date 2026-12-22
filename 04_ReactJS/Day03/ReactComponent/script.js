function App(){
    return(
        <>
            <h1>Hello, World!</h1>
            <h2>This is React Component</h2>
        </>
    )
};

const root = ReactDOM.createRoot(document.querySelector("#root"));
// root.render(App());
root.render(<App/>);