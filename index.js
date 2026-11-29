// Exercise 1
// Create a person object that contains three keys: name, age, and county.
// Use yourself as an example to set the values for name, age, and country

// Create a function, logData(), that uses the person object to create a
// string in the following format: 
// "Per is 35 years old and lives in Norway"

// Call the logData() function to verify that it works

let person= {
    name: 'Constantin',
    age: 38,
    country: 'Romania',
    logData: function(){
        let string = this.name + ' is ' + this.age + ' years old and lives in ' + this.country;
        return string 
    },
}
console.log(person.logData());

// Exercise 2
let age = 15

// less than 6 years old -> free
// 6 to 17 years old     -> child discount
// 18 to 26 years old    -> student discount
// 27 to 66 years old    -> full price
// over 66 years old     -> senior citizen discount

// Create a conditional statement (if/else/else if) that logs out the discount
// the passenger will get based upon the value of the age variable
let message = ''
if(age < 6){
    message = 'free'
}else if(age >= 6 && age <= 17){
    message = 'child discount';
}else if(age >= 18 && age <= 26){
    message = 'student discount';
}else if(age >= 27 && age <= 66){
    message = 'full price'
}else{
    message = 'senior citizen discount';
}

console.log(message);

// Exercise 3
let largeCountries = ["China","India","USA","Indonesia","Pakistan"]

/* Use a for loop to log the following to the console:

The 5 largest countries in the world:
- China
- India
- United States
- Indinesia
- Pakistan
*/
// console.log(largeCountries.length);
console.log('The 5 largest countries in the world:');
for(let i = 0; i < largeCountries.length; i++){
    console.log('- ' + largeCountries[i]);
}

// Exercise 4
let largeCountries2 = ["Tuvalu","India","USA","Indonesia","Monaco"]

// You need to help me fixup the largeCountries array so that 
// China and Pakistan are added back into their respective places

// Use push() & pop() and their counterparts unshift() & shift()
// Google how to use unshift() and shift()

largeCountries2.pop();
console.log(largeCountries2);
largeCountries2.shift();
console.log(largeCountries2);
largeCountries2.unshift('China');
console.log(largeCountries2);
largeCountries2.push('Pakistan');
console.log(largeCountries2);

// Exercise 5
let dayOfMonth = 13 //31
let weekday = "Friday"

// If it is Friday the 13th, log out this spooky face: 😱
// Use the logical "AND operator" -> &&

if(dayOfMonth === 13 && weekday === 'Friday'){
    console.log('😱')
}
// Exercise 6
let hands = ["rock", "paper", "scissor"]

// Create a function that returns a random item from the array

function getRandomItem(){
    let randomNumber = Math.floor(Math.random() * hands.length);
    let randomItem = hands[randomNumber];
    return randomItem;
}

console.log(getRandomItem());

// Exercise 7
let fighters = ["🐉", "🐥", "🐊","💩", "🦍", "🐢", "🐩", "🦭", "🦀", "🐝", "🤖", "🐘", "🐸", "🕷","🐆", "🦕", "🦁"]

let stageEl = document.getElementById("stage")
let fightButton = document.getElementById("fightButton")

fightButton.addEventListener("click", function() {
    // Challenge:
    // When the user clicks on the "Pick Fighters" button, pick two random 
    let fighter1number = Math.floor(Math.random() * fighters.length);
    console.log(fighter1number);
    let fighter1 = fighters[fighter1number];
    let fighter2number = Math.floor(Math.random() * fighters.length);
    console.log(fighter2number);
    let fighter2 = fighters[fighter2number];
    // emoji fighters and display them as i.e. "🦀 vs 🐢" in the "stage" <div>.
    stageEl.textContent = fighter1 + ' vs ' + fighter2;
})

// Exercise 8
let fruit = ["🍎", "🍊", "🍎", "🍎", "🍊"]
let appleShelf = document.getElementById("apple-shelf")
let orangeShelf = document.getElementById("orange-shelf")

// Create a function that puts the apples onto the appleShelf
// and the oranges onto the orangeShelf. Use a for loop,
// a conditional statement, and the textContent property.
function sortFruits(){
    
    for(let i = 0; i < fruit.length; i++){
        // let randomItem = Math.floor(Math.random() * fruit.length);
        if(fruit[i] === '🍎' ){
            appleShelf.textContent += fruit[i] + ' ';
            
        }else if(fruit[i] === '🍊'){
            orangeShelf.textContent += fruit[i] + ' ';
        }
    }
}

sortFruits();
