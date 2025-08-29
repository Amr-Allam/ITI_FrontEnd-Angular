console.log(toPascalCase("the quick brown fox"));

console.log(longestWord("Web Development Tutorial"));

console.log(lettersArranged("javascript"));

console.log(month("2023-10-15"));

randomArray();

const arr = [2, 1, 10.0, 121];
console.log(arr.sort((a, b) => a - b));
console.log(arr.sort((a, b) => b - a));
console.log(arr.filter((num) => num > 5));

let max = arr[0],
  min = arr[0];
for (let i in arr) {
  if (arr[i] > max) {
    max = arr[i];
  }
  if (arr[i] < min) {
    min = arr[i];
  }
}
console.log(`max: ${max}, min: ${min}`);

const arrCopy = [...new Set(Array.from(arr))];
console.log(arrCopy.map((num) => num * 5));
