
// exercice 1

function compareToTen(num) {
  return new Promise((resolve, reject) => {
    if (num <= 10) {
      resolve(`${num} is less than or equal to 10.`);
    } else {
      reject(`${num} is greater than 10.`);
    }
  });
}


compareToTen(15)
  .then((result) => console.log(result))
  .catch((error) => console.log(error));


compareToTen(8)
  .then((result) => console.log(result))
  .catch((error) => console.log(error));

  // exercice 2

  const delayedSuccess = new Promise((resolve) => {
  setTimeout(() => {
    resolve("success");
  }, 4000);
});

delayedSuccess.then((result) => console.log(result)); 

// exercice 3

const resolvedThree = Promise.resolve(3);
resolvedThree.then((value) => console.log(value)); 

const rejectedBoo = Promise.reject("Boo!");
rejectedBoo.catch((error) => console.log(error));

// exercice 4

