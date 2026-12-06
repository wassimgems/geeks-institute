
const fs = require("fs");

function readFile(filePath, callback) {
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      if (callback) callback(err, null);
      return;
    }
    if (callback) callback(null, data);
  });
}

function writeFile(filePath, content, callback) {
  fs.writeFile(filePath, content, "utf8", (err) => {
    if (err) {
      if (callback) callback(err);
      return;
    }
    if (callback) callback(null);
  });
}

module.exports = {
  readFile,
  writeFile,
};