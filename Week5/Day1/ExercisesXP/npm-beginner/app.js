// Exercise 6: chalk v4 supports require()
const chalk = require("chalk");

console.log(chalk.blue("Hello from Node.js!"));
console.log(chalk.green.bold("Success: chalk is installed and working."));
console.log(chalk.bgYellow.black(" Warning: this is a highlighted message "));
console.log(chalk.red.underline("Error messages can be red and underlined."));
console.log(chalk.magenta("Mix ") + chalk.cyan("multiple ") + chalk.yellow("colors!"));
