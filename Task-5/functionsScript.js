const toPascalCase = function (string) {
  string = string
    .split(" ")
    .map((word) => {
      return word[0].toUpperCase() + word.slice(1);
    })
    .join(" ");
  return string;
};

const longestWord = function (string) {
  string = string.split(" ");
  let longest = string[0];

  string.forEach((word) => {
    word.length > longest.length ? (longest = word) : longest;
  });
  return longest;
};

const lettersArranged = function (string) {
  return string.split("").sort().join("");
};

const month = function (date) {
  return new Date(date).toLocaleString("default", { month: "long" });
};

const randomArray = function () {
  let arr = [];
  while (arr.length < 5) {
    let number = Math.trunc(Math.random() * 10) + 1;
    if (!arr.includes(number)) arr.push(number);
  }
  console.log(arr);
};
