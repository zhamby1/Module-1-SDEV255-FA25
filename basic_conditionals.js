//if statements - single alternative where if a condition is true..run the code underneath
//comparison operators to compare values (>,>=,!=,==,<,<=)
//js have a couple special exceptions for = comparisons
//is most other languages == is used to compare two values to see if they are equal, because the = is used to assign value
// == compares values regardless of type..in a == example 5 would equal "5"
//strictly compares - data type and values must match : ===
// 5 === "5" would be false.... 5 === 5 would be true

//create a program to see if some can vote if they are above or at the age of 18
let age = 17

//js uses () for conditions
//js uses braces to define blocks of code...not the :
if (age >= 18){
    console.log("You can vote!")
} 

//else dual alternative and provides a response or answer if something does NOT meet the if condition if it evaluates to false
else{
    console.log("You CANNOT vote!")
}

//strings with conditionals
//feed someone when they are hungry
let hungry = prompt("Are you hungry?")
if (hungry == "y"){
    console.log("Here is some food")
}
else{
    console.log("I will not feed you")
}

//multi-alternative else-if.  You can have more than one "path" or conditions for an evaluation...switch case is also an example of this and we will talk about it soon

//create a program that assigns  letter grades to numbers grades (>=90 - A, >=80 - B, >=70 C....and so on)
let score = 72
let letter_grade

if (score >= 90){
    letter_grade = "A"
}
else if(score >= 80){
    letter_grade = "B"
}
else if(score >= 70){
    letter_grade = "C"
}
else if(score >= 60){
    letter_grade = "D"
}
else{
    letter_grade = "F"
}

console.log(letter_grade)