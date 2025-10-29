//loops repeat code until a condition is met...They use the same operators as conditionals
//there are two types of loops we use - count-controlled (for) and condition controlled (while)
//while loops - creates a conidition then the code repeats util the condition in true
//often use a flag or sentinel value - the value the loops uses to exit
//there are also two types of loops in js - pre-test(while) and post-test(do-while)

//while loop
//flag value
let answer = "n"
while(answer == "n"){
    answer = prompt("Are you going insane yet? Press y and enter to exit or n and enter to continue the insanity")
}

//sometimes we want to test a condition at the end of a loop run or run code before testing a condition
//this is a do while loop's purpose
//a do while loop will execute the body of loop at least one time
let answer2 = "y"
do{
    answer2 = prompt("Are you going insane yet? Press y and enter to exit or n and enter to continue the insanity")
}
while(answer2 == "n")


//for loops - javascript goes with the "traditional" way of doing a for loop unlike python :)
//a for loop is count controlled which means that it runs a certain number of times then exits
//for loops are really useful for iterating over data (we will see this with arrays next module)
//syntax is for(i=value; condition; increment value)
//for instance i = 0 until i is less than or equal to 10 and increases i by one each repetition
// the ++ syntax means increase the value by one each time you loop
for(i = 0; i <= 10; i++){
    console.log(i)
}

//break keyword - break in the middle of a loop if a condition is met
for(i = 0; i <= 5; i++){
    if(i == 3){
        break
    }
    console.log(i)
}

//continue - continues the loop after a break condition..then continues the loop
//do the same as above, but skip three and continue to display four and five
for(i = 0; i <= 5; i++){
    if(i == 3){
        continue
    }
    console.log(i)
}