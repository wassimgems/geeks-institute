const morse = `{
  "0": "-----",
  "1": ".----",
  "2": "..---",
  "3": "...--",
  "4": "....-",
  "5": ".....",
  "6": "-....",
  "7": "--...",
  "8": "---..",
  "9": "----.",
  "a": ".-",
  "b": "-...",
  "c": "-.-.",
  "d": "-..",
  "e": ".",
  "f": "..-.",
  "g": "--.",
  "h": "....",
  "i": "..",
  "j": ".---",
  "k": "-.-",
  "l": ".-..",
  "m": "--",
  "n": "-.",
  "o": "---",
  "p": ".--.",
  "q": "--.-",
  "r": ".-.",
  "s": "...",
  "t": "-",
  "u": "..-",
  "v": "...-",
  "w": ".--",
  "x": "-..-",
  "y": "-.--",
  "z": "--..",
  ".": ".-.-.-",
  ",": "--..--",
  "?": "..--..",
  "!": "-.-.--",
  "-": "-....-",
  "/": "-..-.",
  "@": ".--.-.",
  "(": "-.--.",
  ")": "-.--.-"
}`;


function toJs() {
  return new Promise((resolve, reject) => {
    try {
      const morseObj = JSON.parse(morse);
      if (!morseObj || Object.keys(morseObj).length === 0) {
        reject(new Error("The Morse dictionary object is empty."));
        return;
      }
      resolve(morseObj);
    } catch (err) {
      reject(new Error(`Invalid Morse JSON: ${err.message}`));
    }
  });
}


function toMorse(morseJS) {
  return new Promise((resolve, reject) => {
    const userInput = prompt("Enter a word or sentence to translate to Morse code:");

    if (userInput === null || userInput.trim() === "") {
      reject(new Error("No input provided."));
      return;
    }

    const characters = userInput.toLowerCase().split("");
    const translation = [];

    for (const char of characters) {
      if (char === " ") {
        continue; 
      }
      if (!(char in morseJS)) {
        reject(new Error(`Character "${char}" does not exist in the Morse dictionary.`));
        return;
      }
      translation.push(morseJS[char]);
    }

    if (translation.length === 0) {
      reject(new Error("No translatable characters found."));
      return;
    }

    resolve(translation);
  });
}


function joinWords(morseTranslation) {
  const outputEl = document.getElementById("morse-output");
  outputEl.innerHTML = morseTranslation.join("<br>");
}


toJs()
  .then((morseJS) => toMorse(morseJS))
  .then((morseTranslation) => joinWords(morseTranslation))
  .catch((error) => {
    console.error(error.message);
    const outputEl = document.getElementById("morse-output");
    if (outputEl) {
      outputEl.textContent = error.message;
    }
  });