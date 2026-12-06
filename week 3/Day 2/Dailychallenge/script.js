
const form = document.getElementById("libform");
const nounInput = document.getElementById("noun");
const adjectiveInput = document.getElementById("adjective");
const personInput = document.getElementById("person");
const verbInput = document.getElementById("verb");
const placeInput = document.getElementById("place");
const shuffleButton = document.getElementById("shuffle-button");
const storySpan = document.getElementById("story");


let currentWords = null;
let lastStoryIndex = -1;


const storyTemplates = [
  ({ noun, adjective, person, verb, place }) =>
    `Yesterday, ${person} brought a ${adjective} ${noun} to ${place} and decided to ${verb} right on stage.`,
  ({ noun, adjective, person, verb, place }) =>
    `Nobody expected ${person} to ${verb} with a ${adjective} ${noun} inside ${place}, yet everyone cheered.`,
  ({ noun, adjective, person, verb, place }) =>
    `In ${place}, a ${adjective} ${noun} appeared while ${person} tried to ${verb} without spilling anything.`,
  ({ noun, adjective, person, verb, place }) =>
    `Legend says ${person} once used a ${adjective} ${noun} to ${verb} all the way across ${place}.`,
];

function getValidatedWords() {
  const noun = nounInput.value.trim();
  const adjective = adjectiveInput.value.trim();
  const person = personInput.value.trim();
  const verb = verbInput.value.trim();
  const place = placeInput.value.trim();

  if (!noun || !adjective || !person || !verb || !place) {
    return null;
  }

  return { noun, adjective, person, verb, place };
}

function renderRandomStory(words) {
  let randomIndex = Math.floor(Math.random() * storyTemplates.length);

 
  if (storyTemplates.length > 1) {
    while (randomIndex === lastStoryIndex) {
      randomIndex = Math.floor(Math.random() * storyTemplates.length);
    }
  }

  lastStoryIndex = randomIndex;
  storySpan.textContent = storyTemplates[randomIndex](words);
}


form.addEventListener("submit", (event) => {
  event.preventDefault();

  const words = getValidatedWords();
  if (!words) {
    storySpan.textContent = "Please fill in all fields before generating a story.";
    return;
  }

  currentWords = words;
  renderRandomStory(currentWords);
});


shuffleButton.addEventListener("click", () => {
  const words = getValidatedWords() || currentWords;

  if (!words) {
    storySpan.textContent = "Enter all words first, then click Shuffle Story.";
    return;
  }

  currentWords = words;
  renderRandomStory(currentWords);
});