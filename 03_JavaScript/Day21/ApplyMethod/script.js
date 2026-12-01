let user = {
    name: "Yuvraj",
    age: 21
};

function greet(college, id, Eno){
    console.log(`Hello ${this.name}, Welcome to ${college} College!`);
    console.log(`Student ID: ${id}`);
    console.log(`Enrollment No: ${Eno}`);
}

greet.apply(user, ["IIST", 45666588, "0818CS221236"]);