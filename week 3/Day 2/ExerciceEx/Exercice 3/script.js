
let allBoldItems;


function getBoldItems() {
  const paragraph = document.getElementById("sentence");
  allBoldItems = paragraph.querySelectorAll("strong");
}


function highlight() {
  for (const item of allBoldItems) {
    item.style.color = "blue";
  }
}


function returnItemsToDefault() {
  for (const item of allBoldItems) {
    item.style.color = "black";
  }
}


getBoldItems();


const paragraph = document.getElementById("sentence");
paragraph.addEventListener("mouseover", highlight);
paragraph.addEventListener("mouseout", returnItemsToDefault);