
// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {

    const isOpen = !navMenu.classList.contains("hidden");

    navMenu.classList.toggle("hidden", isOpen);
    navMenu.classList.toggle("flex", !isOpen);

    menuToggle.setAttribute("aria-expanded", String(!isOpen));

    const icon = menuToggle.querySelector("i");

    icon.classList.toggle("fa-bars", isOpen);
    icon.classList.toggle("fa-xmark", !isOpen);

});


// Close menu after clicking a navigation link

navMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.add("hidden");
        navMenu.classList.remove("flex");

        menuToggle.setAttribute("aria-expanded", "false");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


// =====================================
// SEARCH FUNCTIONALITY
// =====================================

const searchToggle = document.getElementById("searchToggle");
const searchBox = document.getElementById("searchBox");

searchToggle.addEventListener("click", (e) => {

    e.stopPropagation();

    searchBox.classList.toggle("hidden");

    if (!searchBox.classList.contains("hidden")) {
        searchBox.querySelector("input").focus();
    }

});


// Close search by clicking outside

document.addEventListener("click", (e) => {

    if (
        !searchBox.contains(e.target) &&
        !searchToggle.contains(e.target)
    ) {
        searchBox.classList.add("hidden");
    }

});


// =====================================
// ESCAPE KEY
// =====================================

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        searchBox.classList.add("hidden");

        navMenu.classList.add("hidden");
        navMenu.classList.remove("flex");

        menuToggle.setAttribute("aria-expanded", "false");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


// =====================================
// RESPONSIVE MENU RESET
// =====================================

window.addEventListener("resize", () => {

    if (window.innerWidth >= 768) {

        navMenu.classList.add("hidden");
        navMenu.classList.remove("flex");

        menuToggle.setAttribute("aria-expanded", "false");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});
