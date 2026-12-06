

const form = document.querySelector("form");
console.log(form);


const fnameById = document.getElementById("fname");
const lnameById = document.getElementById("lname");
console.log(fnameById, lnameById);


const fnameByName = document.getElementsByName("firstname")[0];
const lnameByName = document.getElementsByName("lastname")[0];
console.log(fnameByName, lnameByName);


const usersAnswerList = document.querySelector(".usersAnswer");

form.addEventListener("submit", (event) => {
  
  event.preventDefault();

  const firstNameValue = fnameById.value.trim();
  const lastNameValue = lnameById.value.trim();

  
  if (firstNameValue === "" || lastNameValue === "") {
    return;
  }

  
  usersAnswerList.innerHTML = "";

  const firstLi = document.createElement("li");
  firstLi.textContent = firstNameValue;

  const lastLi = document.createElement("li");
  lastLi.textContent = lastNameValue;

  usersAnswerList.appendChild(firstLi);
  usersAnswerList.appendChild(lastLi);

  
  form.reset();
});