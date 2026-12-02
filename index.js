"use strict";
const closeBtn = document.querySelector("header .nav-right")
const chat = document.querySelector("#chat")
const openChat = document.querySelector(".open-chat")
const inp = document.querySelector(" footer input")
const main = document.querySelector("main")
closeBtn.addEventListener("click", function () {
    chat.classList.add("d-none")
})
openChat.addEventListener("click", function () {

    chat.classList.remove("d-none")


})
inp.addEventListener("keyup", function (a) {
    if (a.keyCode == 13) {
        // console.log(inp.value);
        main.insertAdjacentHTML("beforeend"), `<div class="message user"> ${inp.value}</div>`
    }


})