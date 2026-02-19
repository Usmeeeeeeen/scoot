let openburger = document.querySelector(".header__open-burger");
let closeburger = document.querySelector(".header__close-burger");
let div = document.querySelector(".header__mb-div");
let links = document.querySelectorAll(".header__mb-links-texts");
let btn = document.querySelector(".header__mb-button");
let acardion = document.querySelectorAll(".faq__bottom-mini-open-boxes");
let acardionText = document.querySelectorAll(".faq__bottom-mini-boxes-texts");
let icons = document.querySelectorAll(".faq__icons");
openburger.addEventListener("click", () => {
  div.style.opacity = "1";
  div.style.display = "block";
  closeburger.style.display = "block";
  openburger.style.display = "none";
});
closeburger.addEventListener("click", () => {
  div.style.opacity = "0";
  div.style.display = "none";
  closeburger.style.display = "none";
  openburger.style.display = "block";
});
links.forEach((link) => {
  link.addEventListener("click", () => {
    div.style.opacity = "0";
    div.style.display = "none";
    closeburger.style.display = "none";
    openburger.style.display = "block";
  });
});
btn.addEventListener("click", () => {
  div.style.opacity = "0";
  div.style.display = "none";
  closeburger.style.display = "none";
  openburger.style.display = "block";
});
acardion.forEach((element,index)  => {
  const text = acardionText[index];
  const icon = icons[index];
  element.addEventListener("click", () => {
    if (text.style.display === "none") {
      text.style.display = "block";
      icon.style.transform = "rotate(180deg)";
    } else {
       text.style.display = "none";
      icon.style.transform = "rotate(0deg)";
    }
  });
});
