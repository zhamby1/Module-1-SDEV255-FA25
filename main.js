//functions mathy definition - input -> calculation -> output/answer
//SDEV definition/characteristic 1 - functions can be groups of statements that can be called repeatedly throughout a program
//function is the verb of the programming world - it usually performs actions or calculations whereas variables are like nouns (hold data or items)

//function to repeate vode
//we use the function keyword to create a function followed by the function name and ()
//this is defining a function but not using it yet

function say_hello(){
    console.log("Hello")
}

//to run/use/call a function type it's name followed by ()
say_hello()
say_hello()
say_hello()

//SDEV definition 2 is the way we most often use functions
//functions are blueprints or series of statements that will be ran if called. We use paramaters to take in values, and perform action on those values

// parameters are similar to placeholders.  They define the number of inputs/data that you wish a function to take in
// they do not determine what the data actually is
// parameters are used inside the functions body (in between the {}) to tell the code what action you want to perform on the data
// the names do not matter, order does
//syntax function function_name(parameter,parameter)
function add_number(number1,number2){
    let sum = number1 + number2
    console.log(sum)
}

//when running functions with parameters, they can be raw values or variables and their name does not have to match the parameter name
let val1 = 5
let val2 = 6
add_number(val1,val2)

add_number(10,8)

//so far we have used void function aka functions that do not return data to something else
//a lot of times, we will use return functions
//return functions take a result and store that result into a variable or pass it to another function

//take the add_number example but make it a return function
function add_number_return(number1,number2){
    let sum = number1 + number2
    //we use the return keyword plus the variable name that we want to return
    return sum
    //later on, we can also use the return keyword to prematurely exit a function
}

let answer = add_number_return(10,80)
console.log(answer)

//you don't always have to just return data into a variable
//returns in js can also return into functions or chain functions to have multiple steps with our data
console.log(add_number_return(5,4))