// 2.1 Retrieve the div and log it
const container = document.getElementById("container");
console.log(container);

const lists = document.querySelectorAll("ul.list");

// 2.2 Change "Pete" to "Richard"
const secondLiFirstUl = lists[0].children[1];
if (secondLiFirstUl && secondLiFirstUl.textContent === "Pete") {
  secondLiFirstUl.textContent = "Richard";
}

// 2.3 Delete the second <li> of the second <ul> ("Sarah")
const secondLiSecondUl = lists[1].children[1];
if (secondLiSecondUl) {
  secondLiSecondUl.remove();
}

// 2.4 Change the name of the first <li> of each <ul> to your name
const myName = "Alex"; // Replace with your name
for (const ul of lists) {
  if (ul.firstElementChild) {
    ul.firstElementChild.textContent = myName;
  }
}

// 3.1 Add "student_list" to both <ul> elements
// 3.2 Add "university" and "attendance" to the first <ul>
lists.forEach((ul, index) => {
  ul.classList.add("student_list");
  if (index === 0) {
    ul.classList.add("university", "attendance");
  }
});

// 4.1 Add a light blue background color and padding to the <div>
container.style.backgroundColor = "lightblue";
container.style.padding = "12px";

// 4.2 Do not display the <li> that contains "Dan"
const allLis = document.querySelectorAll("li");
for (const li of allLis) {
  if (li.textContent.trim() === "Dan") {
    li.style.display = "none";
  }

  // 4.3 Add a border to the <li> that contains "Richard"
  if (li.textContent.trim() === "Richard") {
    li.style.border = "1px solid black";
  }
}

// 4.4 Change the font size of the whole body
document.body.style.fontSize = "18px";

// 5. Bonus: Alert "Hello x and y" when the div background is light blue
if (container.style.backgroundColor === "lightblue") {
  const visibleUsers = Array.from(document.querySelectorAll("li"))
    .filter((li) => li.style.display !== "none")
    .map((li) => li.textContent.trim());

  if (visibleUsers.length >= 2) {
    alert(`Hello ${visibleUsers[0]} and ${visibleUsers[1]}`);
  }
}