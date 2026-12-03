document.querySelector("button").addEventListener("click", () => {
  console.log("Button clicked");
});

document.querySelector("#btn2").addEventListener("dblclick", () => {
  console.log("Double clicked");
});

document.addEventListener("mousedown", () => console.log("Mouse down"));
