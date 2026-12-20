//1. Return Single Parent
const element1 = (
    <>
        <h1>1. Hello World!</h1>
        <h2>This is Single Parent!</h2>
    </>
);

//2. Use className instead of class
const element2 = <h1 className="title">2. Use className instead of class</h1>;

//3. Use Parenthesis for multiline elements
const element3 = (
    <>
        <h2>3. Use Parenthesis for multiline elements</h2>
        <p>lorem1</p>
        <p>lorem2</p>
    </>
);

//4. Close all tags
const element4 = <img src="https://img.magnific.com/free-photo/image-icon-front-side_187299-39480.jpg?semt=ais_hybrid&w=740&q=80"/>;


//5. Use {} for JS Expression
let name = "Yuvraj";
let age = 21;
const element5 = <h1>Hello {name}, age = {age}</h1>


//6. Style Rule
const element6 = <h1 style={{color: 'white', backgroundColor: 'black', fontSize: '55px'}}>6. Style Rule</h1>



//ReactDOM
const div1 = ReactDOM.createRoot(document.querySelector("#div1"));
const div2 = ReactDOM.createRoot(document.querySelector("#div2"));
const div3 = ReactDOM.createRoot(document.querySelector("#div3"));
const div4 = ReactDOM.createRoot(document.querySelector("#div4"));
const div5 = ReactDOM.createRoot(document.querySelector("#div5"));
const div6 = ReactDOM.createRoot(document.querySelector("#div6"));

div1.render(element1);
div2.render(element2);
div3.render(element3);
div4.render(element4);
div5.render(element5);
div6.render(element6);