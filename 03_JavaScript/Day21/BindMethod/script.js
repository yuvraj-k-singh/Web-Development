let user = {
    name: "Yuvraj",
    age: 21
};

function greet(college, id, Eno){
    console.log(`Hello ${this.name}, Welcome to ${college} College!`);
    console.log(`Student ID: ${id}`);
    console.log(`Enrollment No: ${Eno}`);
}

const call = greet.bind(user, "IIST", 4568556, "0818CS241566");
call();