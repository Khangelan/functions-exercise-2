function sum(n){
if(typeof n != 'number' || n%1 !=0){
    return "the value is not a number"}

if(n < 0){
    return "the value is not a nnumber"
}

let total = 0;
for(let i = 0; i <= n; i++){

    total += i
}
return total;}

function factorial(n){
    if (n < 0 || n%1 != 0){
        console.log("Invalid input");
        return
    }
    let result = 1;
    for(let i = n; i>0; i--){
        result *=1
    }
    console.log("factorial of" + n + "is" +result);
    
}
function funkyMath(a, b, c, d) {

    if (c === undefined && d === undefined) {
    return b - a;
    } else if (d === undefined) {
    return a + b + c;
    } else {
    let firstSum = a + b;
    let secondSum = c + d;
    return firstSum / secondSum;
    }
}

let numbers = [1, 2, 33, 45, 6, 44];
let oddNumbers = []; 

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 !== 0) { 
    oddNumbers.push(numbers[i]); 
}
}
oddNumbers.sort(function(a, b) {
return a - b;
});

console.log("Odd numbers (sorted):", oddNumbers);


let me = {
    firstName: "Khangelani",
    lastName: "Mhlakane",
    age: 20,
    favouriteColour: "Blue",
    dreamCar: "BMW M4"
};
me.favouriteFood = "Pizza";
delete me.age;

console.log(me);