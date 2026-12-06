

const h1 = document.querySelector("article h1");
console.log(h1.textContent);


const article = document.querySelector("article");
const paragraphs = article.querySelectorAll("p");
const lastParagraph = paragraphs[paragraphs.length - 1];
if (lastParagraph) {
  article.removeChild(lastParagraph);
}


const h2 = article.querySelector("h2");
h2.addEventListener("click", () => {
  h2.style.backgroundColor = "red";
});


const h3 = article.querySelector("h3");
h3.addEventListener("click", () => {
  h3.style.display = "none";
});


const boldBtn = document.getElementById("bold-btn");
boldBtn.addEventListener("click", () => {
  const currentParagraphs = article.querySelectorAll("p");
  currentParagraphs.forEach((p) => {
    p.style.fontWeight = "bold";
  });
});

// 6. Bonus
h1.addEventListener("mouseover", () => {
  const randomSize = Math.floor(Math.random() * 101);
  h1.style.fontSize = `${randomSize}px`;
});

// 7. Bonus
const updatedParagraphs = article.querySelectorAll("p");
const secondParagraph = updatedParagraphs[1];
if (secondParagraph) {
  secondParagraph.addEventListener("mouseover", () => {
    secondParagraph.classList.add("fade-out");
  });
}