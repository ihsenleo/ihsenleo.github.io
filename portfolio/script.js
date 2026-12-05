// Elements
const menu = document.getElementById("menu");
const closeButton = document.getElementById("close-mobile");
const nav = document.getElementById("nav-mobile");
const navLinks = document.querySelectorAll(".nav-link");

// Open mobile menu
menu.addEventListener("click", () => {
  nav.classList.add("show");
  document.body.style.overflow = "hidden"; // منع scroll الخلفية
});

// Close mobile menu
closeButton.addEventListener("click", () => {
  nav.classList.remove("show");
  document.body.style.overflow = "auto";
});

// Close menu on link click
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
    document.body.style.overflow = "auto";
  });
});

// Optional: close menu on click outside links
nav.addEventListener("click", (e) => {
  if (e.target === nav) {
    nav.classList.remove("show");
    document.body.style.overflow = "auto";
  }
});

// "Show my Work" button -> scroll to Projects section
const showWorkBtn = document.querySelector(".hero .content button");
if (showWorkBtn) {
  showWorkBtn.addEventListener("click", () => {
    document.getElementById("project").scrollIntoView({ behavior: "smooth" });
  });
}

// "Get In Touch" button -> open an email to Ihsene
const getInTouchBtn = document.querySelector("header .extra-nav button");
if (getInTouchBtn) {
  getInTouchBtn.addEventListener("click", () => {
    window.location.href =
      "mailto:ihsenhouari345@gmail.com?subject=" +
      encodeURIComponent("Portfolio contact");
  });
}

// "Github" buttons on project cards -> open Ihsene's GitHub profile
document.querySelectorAll(".card .action button").forEach((btn) => {
  if (btn.textContent.trim() === "Github") {
    btn.addEventListener("click", () => {
      window.open("https://github.com/ihsenleo", "_blank", "noopener");
    });
  }
});

// GitHub icon in the Skill section -> open Ihsene's GitHub profile
const githubSkill = document.querySelector('.skill-box img[alt="github"]');
if (githubSkill) {
  const box = githubSkill.closest(".skill-box");
  box.style.cursor = "pointer";
  box.addEventListener("click", () => {
    window.open("https://github.com/ihsenleo", "_blank", "noopener");
  });
}
