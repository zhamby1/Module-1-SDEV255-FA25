//this is a comment
//variables store data.  In javascript variables use the let or var keyword to declare them.
//JS is not type safe / strongly typed - do not declare data types before you use a variable
//let is used as a way to scope data

//let is function or block scoped - the variable is only scoped to the function or block of code you declare it in

//var is the old way to declare variables...it is globally scoped
//don't use var almost ever

//we will mainly be using number types, strings, and objects in javascript

//in your book javascript statements often end in a ;
//this is optional
let a = 8
let b = 10;
let z = a + b

//to display something on screen or to the terminal we use the console.log method/function
console.log(z)

//until we get to events, an alternative to this is to use the alert() function to have a popup on screen to display our data

// alert(z)

//javascript also utilizes constants as a type.  A constant can be declared but not changed after
const number = 100

//modulo - % takes two numbers, divides them, and the result is the remainder of that calculation
// 4 % 2 = 0 because there is no reminder when 4 / 2
let modanswer = 4 % 3
console.log(modanswer)

//incrementers and decrementers - you can take the current value of a variable and add something to it.
// z = z + 5
z += 5
console.log(z)

//string or text in js is surrounded by "" or ''.  You can combin strings but no other operations can be done (technically you can multiply but this is just adding multiple times)
//concatonation is what this is called when you combine strings
let first_name = "Zach"
let last_name = " Hamby"
let full_name = first_name + last_name
console.log(full_name)

//how does javascript take in input.  Input by default comes in as a string.
//we can use the prompt function to grab data
let myname = prompt("Give me your name")
console.log(myname)

//if we want to calculate data (or perform math operations) we have to convert or parse the data
//javascript, like python, uses functions as first class citizens (chain functions)
//parseDatatype is the function we will use..aka parseInt, parseFloat
let val1 = parseInt(prompt("Please give me the first number"))
let val2 = parseInt(prompt("Please give me the second number"))
result = val1 + val2
console.log(result)