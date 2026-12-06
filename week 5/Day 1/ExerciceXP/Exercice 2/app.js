
import { people } from "./data.js";

function printAverageAge(persons) {
  if (!Array.isArray(persons) || persons.length === 0) {
    console.log("No people found to calculate average age.");
    return;
  }

  const totalAge = persons.reduce((sum, person) => sum + person.age, 0);
  const averageAge = totalAge / persons.length;

  console.log(`Average age: ${averageAge}`);
}

printAverageAge(people); 