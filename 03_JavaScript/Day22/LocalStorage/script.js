const key = prompt("Enter key: ");
const value = prompt("Enter Value: ");

console.log(`Key ${key} : Value ${value}`);

//Store Data
localStorage.setItem(key, value);

//Retrive Data
let data = localStorage.getItem("city");
console.log(`Local storage data at city: ${data}`);

//Remove Item
localStorage.removeItem("course");

//Length
console.log(`Length of local storage: ${localStorage.length}`);

//Clear
if(localStorage.length === 8){
    localStorage.clear();
}


/* Object in Local Storage */
let user = {
    name: "Yuvraj",
    age: 21,
    skills: ["HTML", "CSS", "JS"]
};

//Store
localStorage.setItem("USER", JSON.stringify(user));

//Retrieve
let objectData = JSON.parse(localStorage.getItem("USER"));

console.log(objectData);