
const path = require("path");
const { readFile, writeFile } = require("./fileManager");

const helloFilePath = path.join(__dirname, "Hello World.txt");
const byeFilePath = path.join(__dirname, "Bye World.txt");


readFile(helloFilePath, (readErr, content) => {
  if (readErr) {
    console.error("Error reading Hello World.txt:", readErr.message);
    return;
  }

  console.log("Content of Hello World.txt:", content);

  writeFile(byeFilePath, "Writing to the file", (writeErr) => {
    if (writeErr) {
      console.error("Error writing to Bye World.txt:", writeErr.message);
      return;
    }

    console.log('Successfully wrote "Writing to the file" to Bye World.txt.');
  });
});