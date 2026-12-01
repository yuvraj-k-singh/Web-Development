function greet(){
    console.log(`Hello ${this.name}`);
}

let user1 = {
    name: "Yuvraj",
    age: 21
};

let user2 = {
    name: "Mohit",
    age: 20
};

user1.greet = greet;
user2.greet = greet;

//User1 Call
user1.greet();

//User2 Call
user2.greet();