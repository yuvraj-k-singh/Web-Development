let user = {
    name: "Yuvraj",
    age: 21
};

function greet(college, id){
    console.log(`Hello ${this.name}, Welcome to ${college} College!`);
    console.log(`Student ID: ${id}`);
}

greet.call(user, "IIST", 4456654);