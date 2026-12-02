const key = prompt("Enter key: ");
const value = prompt("Enter value: ");

//Store Item
sessionStorage.setItem(key, value);

//Get Item
let data = sessionStorage.getItem("name");
console.log(`Value of name Key: ${data}`);

//Length
console.log(`Session Storage Length: ${sessionStorage.length}`);

//Remove Item
sessionStorage.removeItem("course");

//Clear
if(sessionStorage.length === 7){
    sessionStorage.clear();
}

/* Objects in Session Storage */

let user = {
    name: "Yuvraj",
    college: "IIST",
    age: 21,
    skills: ["HTML 5", "CSS 3", "REACT JS"]
};

//Store
sessionStorage.setItem("OBJECT", JSON.stringify(user));

//Get
let objectData = JSON.parse(sessionStorage.getItem("OBJECT"));
console.log(objectData);