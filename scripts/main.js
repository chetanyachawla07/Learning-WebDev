const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/download.jpg") {
    myImage.setAttribute("src", "images/download2.svg");
  }
  else {
    myImage.setAttribute("src", "images/download.jpg");
  }
});
