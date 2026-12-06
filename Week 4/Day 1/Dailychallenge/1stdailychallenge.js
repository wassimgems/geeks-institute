function makeAllCaps(words) {
  return new Promise((resolve, reject) => {
    const allStrings = Array.isArray(words) && words.every((word) => typeof word === "string");

    if (allStrings) {
      resolve(words.map((word) => word.toUpperCase()));
    } else {
      reject("Error: All elements in the array must be strings.");
    }
  });
}

function sortWords(uppercasedWords) {
  return new Promise((resolve, reject) => {
    if (Array.isArray(uppercasedWords) && uppercasedWords.length > 4) {
      resolve([...uppercasedWords].sort());
    } else {
      reject("Error: Array length must be greater than 4.");
    }
  });
}


makeAllCaps([1, "pear", "banana"])
  .then((arr) => sortWords(arr))
  .then((result) => console.log(result))
  .catch((error) => console.log(error));


makeAllCaps(["apple", "pear", "banana"])
  .then((arr) => sortWords(arr))
  .then((result) => console.log(result))
  .catch((error) => console.log(error));

makeAllCaps(["apple", "pear", "banana", "melon", "kiwi"])
  .then((arr) => sortWords(arr))
  .then((result) => console.log(result)) 
  .catch((error) => console.log(error));


  