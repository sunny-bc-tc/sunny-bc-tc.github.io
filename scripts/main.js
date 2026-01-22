let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");
function setUserName() {
  const myName = prompt("Please enter your name.");
  localStorage.setItem("name", myName);
  myHeading.textContent = `Fashion is cool, ${myName}`;
}
if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Fashion is cool, ${storedName}`;
}
myButton.onclick = function () {
  setUserName();
};

const myImage = document.querySelector("img");

myImage.onclick = () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images\fashion-show.png") {
    myImage.setAttribute("src", "images\fashion-show1.png");
  } else {
    myImage.setAttribute("src", "images\fashion-show.png");
  }
};