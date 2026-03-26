const createbtn = document.querySelector(".btn");
const notesContainer = document.querySelector(".notes-container");

let notes = document.querySelectorAll(".input-box");

createbtn.addEventListener("click", () => {
  let inputBox = document.createElement("p");
  inputBox.classList.add("input-box");
  let img = document.createElement("img");
  inputBox.setAttribute("contenteditable", "true");
  img.src = "images/delete.png";
  notesContainer.appendChild(inputBox).appendChild(img);
});

notesContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "IMG") {
    e.target.parentElement.remove();
  }
});
