// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const score = parseFloat(prompt('Score: '));

if (score >= 90) {
  console.log('Your grade is A');
} else if (score >= 80) {
  console.log('Your grade is B');
} else if (score >= 70) {
  console.log('Your grade is C');
} else {
  console.log('Your grade is D');
}
