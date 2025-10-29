//compound conditions - and, or, not
//this allows us to combine multiple evaluations in one if statement
//this along with else-if statements allow us to avoid certain nesting requirements.
//and (&&) - both statements must be true for the statement to evaluate to true
//or (||) - only one of the conditions must be true for the evaluation to be true
//not (!) - takes the boolean result of a condition, and does the opposite ie true becomes false, false becomes true

//voting program with us citizen added
//both must be true to vote
//we will use the and operator

let age = 19
let us_citizen = "n"


if(age >= 18 && us_citizen == "y"){
    console.log("You can vote")
}
else{
    console.log("You CANNOT vote")
}

//I am at the movies and I want to see if I get a discount
//children or senior citizens can get a discount
//this would use the or operator
let age2 = 10
if(age2 <= 12 || age2 >= 65){
    console.log("You get a discount")
}
else{
    console.log("You cannot get a discount")
}

//if you are a sams club member you can shop there
let member = "n"
if(member != "y"){
    console.log("You cannot shop at this Sam's Club")
}

//js has some cool functions that can help use with evaluation and defense programming
//isNAN - is not a number to see if something is a number or not
//this will return a true or a false
let value = "y"
let isnumber = isNaN(value)
console.log(isnumber)

//ternary operator - shorthands an if else statement with known or 2 responses
//if we want to see if a score is a passing grade or not
// if score >= 60 then it is passing, otherwise they are failing
//ternary syntax - condition ? true statement : false statement
let score = 50
console.log(score >= 60 ? "passing" : "failing")