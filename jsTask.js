// Task 1: User Details 
let name = prompt("Enter your name:");
let age = Number(prompt("Enter your age"));

console.log("Name:", name);
console.log("Age:", age);
console.log("Age after 5 years:", age + 5);


//  Task 2: Eligibility Check 
//let userAge = Number(prompt("Enter your age for eligibility"));

//if (userAge >= 18) {
 // console.log("Eligible");
//} else {
 // console.log("Not Eligible");
//}


//let result = userAge >= 18 ? "Eligible" : "Not Eligible";
//console.log("Ternary Result:", result);


//  Task 3: Day Finder
//let dayNum = Number(prompt("Enter day number (1-7)"));

//switch (dayNum) {
  //case 1: console.log("Monday"); break;
  //case 2: console.log("Tuesday"); break;
  //case 3: console.log("Wednesday"); break;
  //case 4: console.log("Thursday"); break;
  //case 5: console.log("Friday"); break;
  //case 6: console.log("Saturday"); break;
  //case 7: console.log("Sunday"); break;
  //default: console.log("Invalid Day");
//}


// Task 4: Username Validation 
//let username = prompt("Enter username");

//if (!username) {
  //console.log("Error: Username is empty");
//} else {
  //console.log("Welcome", username);
//}


//  Task 5: Add Numbers 
//function add(a, b) {
  //return a + b;
//}

//console.log("Sum:", add(10, 20));


//  Task 6: Arrow Function 
//const square = (num) => num * num;
//console.log("Square:", square(5));


// Task 7: Default Parameter 
//function greet(name = "Guest") {
  //console.log("Hello", name);
//}

//greet();
//greet("Neha");


//  Task 8: Callback Function 
//function mainFunction(callback) {
  //console.log("Inside main function");
  //callback();
//}

//function callbackFunction() {
  //console.log("Callback function called");
//}

//mainFunction(callbackFunction);


//  Task 9: Scope Test 
//let globalVar = "I am global";

//function scopeTest() {
  //let localVar = "I am local";
  //console.log(globalVar); 
  //console.log(localVar);  

//scopeTest();



// Task 10: Hoisting Check 
//console.log(a); 
//var a = 10;
//let b = 20;
//const c = 30;