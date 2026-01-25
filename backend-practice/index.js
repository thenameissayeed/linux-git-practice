const fs = require('fs');
fs.writeFile('progress.txt', "I am writing the fs module on day 2", (err) => {
if(err) throw err; 
console.log("progress.txt has been created by node.js");
});
