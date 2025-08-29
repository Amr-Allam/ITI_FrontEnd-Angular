console.log("printVariables before function:", printVariables(1, 2, 3));

// console.log("localVar & testing var before function", localVar, testingVar);

function printVariables(value1, value2, value3 = 5) {
  console.log("localVar inside", localVar);

  var localVar = 3;
  testingVar = 5;

  console.log("printing using arguments");
  for (num of arguments) {
    console.log(num);
  }

  // return [value1, value2, value3];
}

function enterNumber() {
  let num = Number(prompt("Enter number"));
  if (!isNaN(num)) {
    return num;
  } else {
    return enterNumber();
  }
}
