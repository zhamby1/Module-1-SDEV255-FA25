//switch case is a very useful type of condition structure
//it is similar to an else-if but instead you are looking for exact values or matches
//this of multiple choice or a dropdown menu

//determine what type of coin value would be associated with a penny, nickel or dime based on it's value

let pocket_change = 10
let coin

switch(pocket_change){
    case 1:
        coin = "penny"
        break
    case 5:
        coin = "nickel"
        break
    case 10:
        coin = "dime"
        break
    //default - else statement
    default:
        coin = "unknown"
}

console.log(coin)