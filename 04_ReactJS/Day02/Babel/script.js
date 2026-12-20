//JSX
const element = (
    <>
        <h1>Hello, World!</h1>
        <h2>This is Babel Compiler (Transpiler)</h2>
    </>
);


const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(element);