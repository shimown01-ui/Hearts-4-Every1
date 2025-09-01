"use strict"

const title = document.querySelector(".title");
const btnCOntainer = document.querySelector(".buttons");
const MaleBtn = document.querySelector(".btn-Male");
const FemaleBtn = document.querySelector(".btn-Female");

let play = true;
let maleCount = 0;
let femaleCount = 0;
let noButtonSize = 1;

const maleBtnMessages = [
    "Hello to you too",
    "Click me!",
    "Again!",
    "F u",
    "Ihy"
]
const maleTitleMessages = [
    "Good day to you sir!",
    "Could you so kindly press the red button?",
    "Apologies, again please?",
    "Good boy...",
    "LMAOOOOOOOOOOOOOOOO GET PRANKED L BOZO"
]

const femaleBtnMessages = [
    "Why hello there!",
    "Click me!",
    "Again!",
    "F u",
    "Ihy"
]

const femaleTitleMessages = [
    "Good day to you, m'lady!",
    "Could I so kindly ask you to press the green button?",
    "It seems it didn't work, please try again?",
    "Good girl...",
    "LMAOOOOOOOOOOOOOOOO GET PRANKED L BOZO"
]

MaleBtn.addEventListener("click", () => { 
    maleCount++;
    const msgIndex = Math.min(maleCount, maleBtnMessages.length - 1);
    MaleBtn.textContent = maleBtnMessages[msgIndex];
    title.innerHTML = maleTitleMessages[msgIndex];
    FemaleBtn.style.display = "none";
});

FemaleBtn.addEventListener("click", () => {
    femaleCount++;
    const msgIndex = Math.min(femaleCount, femaleBtnMessages.length - 1);
    FemaleBtn.textContent = femaleBtnMessages[msgIndex];
    title.textContent = femaleTitleMessages[msgIndex];
    MaleBtn.style.display = "none";
});



