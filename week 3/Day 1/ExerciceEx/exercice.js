
// exercice 1


displayNumbersDivisible(divisor);

function displayNumbersDivisible(){
    let i = 0;
    let sum = 0;
  while (i <= 500){
     if (i % divisor === 0){
         console.log("outcome :" + i);
         sum += i;
         
} i++
}
console.log("sum :" + sum);
}

// exercice 2

const stock = {
  banana: 6,
  apple: 0,
  pear: 12,
  orange: 32,
  blueberry: 1,
};

const prices = {
  banana: 4,
  apple: 2,
  pear: 1,
  orange: 1.5,
  blueberry: 10,
};

const shoppingList = ["banana", "orange", "apple"];

function myBill() {
  let total = 0;

  for (const item of shoppingList) {
    if (item in stock && stock[item] > 0) {
      total += prices[item];
      stock[item] -= 1; 
    }
  }

  return total;
}

console.log(myBill()); 
console.log(stock); 
 
// exercice 3

function changeEnough(itemPrice, amountOfChange) {
  const coinValues = [0.25, 0.10, 0.05, 0.01];
  let totalChange = 0;

  for (let i = 0; i < amountOfChange.length; i++) {
    totalChange += amountOfChange[i] * coinValues[i];
  }

  return totalChange >= itemPrice;
}

console.log(changeEnough(4.25, [25, 20, 5, 0])); // true (8.50 >= 4.25)
console.log(changeEnough(14.11, [2, 100, 0, 0])); // false (10.50 < 14.11)
console.log(changeEnough(0.75, [0, 0, 20, 5])); // true (1.05 >= 0.75)

// exercice 4


function hotelCost(nights) {
  return nights * 140;
}


function planeRideCost(destination) {
  const normalized = destination.trim().toLowerCase();

  if (normalized === "london") {
    return 183;
  }
  if (normalized === "paris") {
    return 220;
  }
  return 300;
}


function rentalCarCost(days) {
  let cost = days * 40;

  if (days > 10) {
    cost *= 0.95; 
  }

  return cost;
}

// Helper prompts for validation
function askForPositiveNumber(message) {
  while (true) {
    const input = prompt(message);
    if (input !== null && input.trim() !== "") {
      const value = Number(input);
      if (!Number.isNaN(value) && value >= 0) {
        return value;
      }
    }
  }
}

function askForDestination(message) {
  while (true) {
    const input = prompt(message);
    if (input !== null && input.trim() !== "" && Number.isNaN(Number(input))) {
      return input.trim();
    }
  }
}

function totalVacationCost() {
  const nights = askForPositiveNumber("How many nights would you like to stay in the hotel?");
  const destination = askForDestination("What is your destination?");
  const days = askForPositiveNumber("How many days would you like to rent the car?");

  const hotel = hotelCost(nights);
  const plane = planeRideCost(destination);
  const car = rentalCarCost(days);
  const total = hotel + plane + car;

  console.log(`The car cost: $${car}, the hotel cost: $${hotel}, the plane tickets cost: $${plane}.`);
  return total;
}

const totalCost = totalVacationCost();
console.log(`Total vacation cost: $${totalCost}`);


// exercice 5

// folder exercice 5 


// exercice 6 

// folder exercice 6


// exercice 7
// folder exercice 7

