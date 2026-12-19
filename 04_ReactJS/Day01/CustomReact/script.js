const React = {
    createElement: function(type, props, children){
        return{
            type: type,
            props: {
                ...props,
                children: children
            }
        }
    }
}

const ReactDOM = {
    render: function(reactElement, parent){
        parent.innerHTML = "";  //-> Used to remove previous elements
        const element = document.createElement(reactElement.type);
        const {props} = reactElement;

        for(const key in props){
            if(key === 'style'){
                Object.assign(element.style, props.style)
            }else if(key === 'children'){
                element.textContent = props[key];
            }else{
                element[key] = props[key];
            }
        }

        parent.append(element);
    }
}

const element1 = React.createElement(
    "h1", 
    {
        className: "Element", 
        id: "First", 
        style: {
            color: "white", 
            backgroundColor: "black", 
            fontSize: "35px"
        }
    },
    "This is h1 Tag!"
);

const element2 = React.createElement(
    "h2", 
    {
        className: "Element", 
        id: "Second", 
        style: {
            color: "white", 
            backgroundColor: "black", 
            fontSize: "30px"
        }
    },
    "This is h2 Tag!"
);


const div = React.createElement("div", null, element1, element2, "Hello World!")


ReactDOM.render(div, document.querySelector("#root"));

//React18 New Render->
//1. Select parent
const root = ReactDOM.createRoot(document.querySelector("#root"));

//2. Render Children
root.render(div);