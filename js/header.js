const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) { // 80px aşağı düşəndə
    nav.classList.add("bg-white", "shadow-md");
    nav.classList.remove("bg-transparent");
  } else {
    nav.classList.remove("bg-white", "shadow-md");
    nav.classList.add("bg-transparent");
  }
});