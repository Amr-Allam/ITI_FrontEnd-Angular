"use strict";

const audio = document.querySelector("audio");
audio.controlsList = "noplaybackrate nodownload";

const shuffleBtn = document.querySelector(".shuffle");
const repeatBtn = document.querySelector(".repeat");
const playBtn = document.querySelector(".play");
const sampleBtns = [...document.querySelectorAll(".sample")];

const musicSamples = [
  "Music/sample1.ogg",
  "Music/sample2.ogg",
  "Music/sample3.ogg",
  "Music/sample4.ogg",
];

const randomSongIndex = () => Math.trunc(Math.random() * musicSamples.length);
const playSample = () => {
  audio.play();
  playBtn.textContent = "Pause";
};
const activeBtn = (button) =>
  (button.style.boxShadow = "#000000ba 0px 1px 5px 0px inset");
const inactiveBtn = (button) => (button.style.boxShadow = "none");
const inactiveCurrentSample = () => {
  const currentSongIndex = musicSamples.indexOf(`${audio.getAttribute("src")}`);
  inactiveBtn(sampleBtns[currentSongIndex]);
};
let shuffle = false;
let repeat = false;

shuffleBtn.addEventListener("click", () => {
  if (shuffle === false) {
    inactiveCurrentSample();
    activeBtn(shuffleBtn);
    const random = randomSongIndex();
    audio.src = musicSamples[random];
    activeBtn(sampleBtns[random]);
    playSample();
  } else {
    inactiveBtn(shuffleBtn);
  }
  shuffle = !shuffle;
});

repeatBtn.addEventListener("click", () => {
  if (repeat === false) {
    activeBtn(repeatBtn);
  } else {
    inactiveBtn(repeatBtn);
  }
  repeat = !repeat;
});

playBtn.addEventListener("click", () => {
  const currentSongIndex = musicSamples.indexOf(`${audio.getAttribute("src")}`);
  if (audio.paused) {
    activeBtn(sampleBtns[currentSongIndex]);
    playSample();
  } else {
    audio.pause();
    playBtn.textContent = "Play";
  }
});

audio.addEventListener("ended", () => {
  const currentSongIndex = musicSamples.indexOf(`${audio.getAttribute("src")}`);
  inactiveBtn(sampleBtns[currentSongIndex]);
  if (shuffle) {
    const random = randomSongIndex();
    audio.src = musicSamples[random];
    activeBtn(sampleBtns[random]);
    playSample();
  } else if (repeat && currentSongIndex === musicSamples.length - 1) {
    audio.src = musicSamples[0];
    activeBtn(sampleBtns[0]);
    playSample();
  } else if (currentSongIndex < musicSamples.length - 1) {
    audio.src = musicSamples[currentSongIndex + 1];
    activeBtn(sampleBtns[currentSongIndex + 1]);
    playSample();
  } else {
    playBtn.textContent = "Play";
  }
});

for (let [i, sampleBtn] of sampleBtns.entries()) {
  sampleBtn.addEventListener("click", () => {
    inactiveCurrentSample();
    audio.src = musicSamples[i];
    activeBtn(sampleBtns[i]);
    playSample();
  });
}
