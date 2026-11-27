
// FOOTBALL ZONE - PREMIUM JAVASCRIPT

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuToggle.textContent = nav.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// MATCH FILTER
const filters = document.querySelectorAll(".filter");
const matches = document.querySelectorAll(".match-card");

filters.forEach(filter => {
  filter.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    filter.classList.add("active");

    const selected = filter.dataset.filter;

    matches.forEach(match => {
      match.style.display =
        selected === "all" || match.dataset.league === selected
          ? "block"
          : "none";
    });
  });
});

// CLUB SEARCH
const clubSearch = document.getElementById("clubSearch");
const clubs = document.querySelectorAll(".club-card");
const noClubs = document.getElementById("noClubs");

clubSearch.addEventListener("input", () => {
  const value = clubSearch.value.toLowerCase().trim();
  let count = 0;

  clubs.forEach(club => {
    const name = club.dataset.name.toLowerCase();
    const visible = name.includes(value);

    club.style.display = visible ? "flex" : "none";

    if (visible) count++;

    // Hide empty league headings
    const grid = club.parentElement;
    const heading = grid.previousElementSibling;

    if (heading && heading.classList.contains("league-label")) {
      const visibleInLeague = [...grid.children].some(
        item => item.style.display !== "none"
      );
      heading.style.display = visibleInLeague ? "block" : "none";
      grid.style.display = visibleInLeague ? "grid" : "none";
    }
  });

  noClubs.style.display = count === 0 ? "block" : "none";
});

// LOGO IMAGE FALLBACK
document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => {
    img.style.opacity = "0.15";
    img.title = "Logo yuklanmadi. Internetni tekshiring.";
  });
});

// HEADER SCROLL
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  header.style.background = window.scrollY > 40
    ? "rgba(7,10,9,.98)"
    : "rgba(7,10,9,.97)";
});

// NAV ACTIVE SECTION
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const top = section.offsetTop - 130;

    if (window.scrollY >= top) {
      current = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + current
    );
  });
});

console.log("FOOTBALL ZONE PREMIUM LOADED ⚽");
