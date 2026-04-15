

let puppy = "confused";
const btnClick = document.getElementById("btnClick");

btnClick.addEventListener("click", function () {
  alert(puppy);
});

const form = document.getElementById("form");
form.addEventListener("submit", function () {
  alert("form submitted");
});

const title = document.getElementById("title");
const btnchange = document.getElementById("btnchange");

btnchange.addEventListener("click", function () {
  title.textContent = "Javascript is good";
});

const box = document.getElementById("box");

box.addEventListener("mouseover", function(){
  box.style.backgroundColor = "red";
  box.style.width = "100px";
  box.style.height = "50px"

});

box.addEventListener("mouseout", function(){
  box.style.backgroundColor = "white";
});

// show what the user types

const input = document.getElementById("nameInput");
const display = document.getElementById("textdisplay");

input.addEventListener("input", function () {
  display.textContent = input.value;
});

const inputItem = document.getElementById("itemInput");


















let count = 0;
const incrementDiv = document.getElementById("increment");
const increaseButt = document.getElementById("increaseBtn");


increaseButt.addEventListener("click", function(){
  count++;
 incrementDiv.textContent = count;
})

