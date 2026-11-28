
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





// ==========================================
// LANGUAGE DROPDOWN
// ==========================================

const languageToggle = document.getElementById("languageToggle");
const languageDropdown = document.getElementById("languageDropdown");
const languageArrow = document.getElementById("languageArrow");

const currentLanguage = document.getElementById("currentLanguage");
const currentFlag = document.getElementById("currentFlag");


// Open / Close Dropdown
languageToggle.addEventListener("click", function (e) {

    e.stopPropagation();

    languageDropdown.classList.toggle("hidden");

    languageArrow.classList.toggle("rotate-180");

});


// Close Dropdown Outside Click
document.addEventListener("click", function (e) {

    if (!document.getElementById("languageSelector").contains(e.target)) {

        languageDropdown.classList.add("hidden");

        languageArrow.classList.remove("rotate-180");

    }

});


// ==========================================
// GOOGLE TRANSLATE
// ==========================================

window.googleTranslateElementInit = function () {

    new google.translate.TranslateElement(
        {
            pageLanguage: "en",
            includedLanguages: "en,bn,es,fr,de,ar",
            autoDisplay: false
        },
        "google_translate_element"
    );

};


// Load Google Translate Script
const translateScript = document.createElement("script");

translateScript.src =
    "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";

document.body.appendChild(translateScript);


// ==========================================
// LANGUAGE SELECTION
// ==========================================

document.querySelectorAll(".language-option").forEach(function (option) {

    option.addEventListener("click", function () {

        const lang = this.dataset.lang;

        const name = this.dataset.name;

        const flag = this.dataset.flag;


        // Update Current Language
        currentLanguage.textContent = name;

        currentFlag.textContent = flag;


        // Close Dropdown
        languageDropdown.classList.add("hidden");

        languageArrow.classList.remove("rotate-180");


        // Find Google Translate Select
        const translateSelect = document.querySelector(".goog-te-combo");


        if (translateSelect) {

            translateSelect.value = lang;

            translateSelect.dispatchEvent(
                new Event("change", { bubbles: true })
            );

        } else {

            // Retry after Google Translate loads
            const checkTranslate = setInterval(function () {

                const select = document.querySelector(".goog-te-combo");

                if (select) {

                    select.value = lang;

                    select.dispatchEvent(
                        new Event("change", { bubbles: true })
                    );

                    clearInterval(checkTranslate);

                }

            }, 500);

            // Stop checking after 15 seconds
            setTimeout(function () {
                clearInterval(checkTranslate);
            }, 15000);

        }

    });

});
