"use strict";

// ---------------------------- Task-1 ----------------------------
const btnNext = document.querySelector(".next");
const btnPrevious = document.querySelector(".previous");
const btnLoop = document.querySelector(".loop");
const imgContainer = document.querySelector(".img-container");

const nextImg = function () {
  const imgActive = document.querySelector(".active");
  imgActive.classList.remove("active");
  if (imgActive.nextElementSibling) {
    imgActive.nextElementSibling.classList.add("active");
  } else {
    imgContainer.firstElementChild.classList.add("active");
  }
};
const previousImg = function () {
  const imgActive = document.querySelector(".active");
  imgActive.classList.remove("active");
  if (imgActive.previousElementSibling) {
    imgActive.previousElementSibling.classList.add("active");
  } else {
    imgContainer.lastElementChild.classList.add("active");
  }
};

btnNext.addEventListener("click", () => {
  nextImg();
});
btnPrevious.addEventListener("click", () => {
  previousImg();
});

let loop = false;
let imgLoop;
btnLoop.addEventListener("click", () => {
  loop = !loop;
  if (loop) {
    imgLoop = setInterval(() => {
      nextImg();
    }, 1000);
  } else {
    clearInterval(imgLoop);
  }
});

// ---------------------------- Task-2 ----------------------------
const boxContainer = document.querySelector(".box-container");

const newBox = function () {
  const clickableBox = document.querySelector(".clickable-box");
  clickableBox.removeEventListener("click", newBox);
  clickableBox.textContent = "";
  clickableBox.classList.remove("clickable-box");

  const box = document.createElement("div");
  box.textContent = "Click";
  box.classList.add("box");
  box.classList.add("clickable-box");
  boxContainer.append(box);
  box.addEventListener("click", newBox);
};

document.querySelector(".clickable-box").addEventListener("click", newBox);

// ---------------------------- Task-3 ----------------------------
const form = document.querySelector("form");
const studentName = document.querySelector("input[type = 'text']");
const grade = document.querySelector("input[type = 'number']");
const submit = document.querySelector("input[type = 'submit']");

submit.addEventListener("click", (e) => {
  e.preventDefault();
  form.querySelector("p")?.remove();
  if (
    !isNaN(Number(studentName.value)) ||
    !grade.value ||
    grade.value < 0 ||
    grade.value > 100
  ) {
    if (!document.querySelector("form p")) {
      const error = document.createElement("p");
      error.textContent = "One of your inputs is invalid";
      studentName.parentElement.append(error);
    }
  } else {
    console.log(`Name: ${studentName.value} | Grade: ${grade.value}`);
  }
});
