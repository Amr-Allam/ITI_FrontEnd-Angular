// "use strict";
console.log("--------- External JavaScript file ---------");

// ------------------- var -------------------
// console.log(
//   number1,
//   "number1: undefined because it is before the declaration (hoisting)"
// );
// var number1 = 3;

// console.log(number1, "because it is declared and assigned to a value");
console.log("number1 can't be hoisted like var");

number1 = 3;
let number2 = 2.9;
const number3 = 0xff;

const firstName = "YourFirstName";
const middleName = 'YourMiddleName'; // prettier-ignore
const lastName = `YourLastName`;
const numbers = [1, 2, number1, number2, number3, 5];
const flag = true;

console.log("number1:", number1);

firstName[3] = "A";
console.log(firstName, "--index 3 didn't change");

console.log("number1", typeof number1);
console.log("number2", typeof number2);
console.log("number3", typeof number3);
console.log("firstName", typeof firstName);
console.log("middleName", typeof middleName);
console.log("lastName", typeof lastName);
console.log("numbers", typeof numbers);
console.log("flag", typeof flag);
