
// exercice 1

//  output :   I am John Doe from Vancouver, Canada. Latitude(49.2827), Longitude(-123.1207)

//exercice 2

function displayStudentInfo({ first, last }) {
  return `Your full name is ${first} ${last}`;
}

console.log(displayStudentInfo({ first: "Elie", last: "Schoppik" }));


// exercice 3

const users = { user1: 18273, user2: 92833, user3: 90315 };

const usersArray = Object.entries(users);
console.log(usersArray);


const doubledIdUsers = usersArray.map(([user, id]) => [user, id * 2]);
console.log(doubledIdUsers);

// exercice 4

// output :   object

// exercice 5

// 2 
class Labrador extends Dog {
  constructor(name, size) {
    super(name);
    this.size = size;
  }
}

// exercise 6

 //  [2] === [2] -> false

 // {} === {} -> false

 // object1.number: 4   

 // object2.number: 4

 // object3.number: 4

 // object4.number: 5


 // 1
class Animal {
  constructor(name, type, color) {
    this.name = name;
    this.type = type;
    this.color = color;
  }
}

// 2. 
class Mammal extends Animal {
  sound(animalSound) {
    return `${animalSound} I'm a ${this.type}, named ${this.name} and I'm ${this.color}`;
  }
}

// 3 and 4.
const farmerCow = new Mammal("Lily", "cow", "brown and white");
console.log(farmerCow.sound("Moooo"));
// Output: Moooo I'm a cow, named Lily and I'm brown and white