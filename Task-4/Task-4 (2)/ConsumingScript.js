// console.log(value1, value2, value3);

console.log("printVariables with its parameters", printVariables(1, 2, 3));
console.log("printVariables with fewer values", printVariables(1, 2));
console.log("printVariables with too many values", printVariables(1, 2, 3, 4));

// console.log("localVar & testing var after function", localVar, testingVar);

let localVar = 90;

console.log(localVar, testingVar);

let input1;
let input2;
while (isNaN(input1) || isNaN(input2)) {
  input1 = Number(prompt("Enter the 1st number"));
  if (isNaN(input1)) continue;
  input2 = Number(prompt("Enter the 2nd number"));
}
console.log(`1st: ${input1}, 2nd: ${input2}`);

const count = Number(prompt("How many numbers you want to sum?"));
let sum = 0;
for (let i = count; i > 0; i--) {
  sum += enterNumber();
}
console.log("sum of the numbers entered:", sum);
