// Wendy Ge portfolio — small JavaScript helpers

// 1) Mobile menu: open/close when the ☰ button is tapped
var navToggle = document.getElementById("navToggle");
var navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// Close the mobile menu after choosing a section
navLinks.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("open");
  }
});

// 2) Highlight the current section in the navigation while scrolling
var sections = document.querySelectorAll("main section[id]");
var links = navLinks.querySelectorAll("a");

window.addEventListener("scroll", function () {
  var currentId = "";
  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 120) {
      currentId = section.id;
    }
  });
  links.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
  });
});

// 3) Footer year, always current
document.getElementById("year").textContent = new Date().getFullYear();
