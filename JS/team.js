
// ==========================================
// TEAM MEMBER IMAGE HOVER
// VANILLA JAVASCRIPT / DOM
// ==========================================

const teamCards = document.querySelectorAll(".team-card");


// Mouse enters card
teamCards.forEach((card) => {

    card.addEventListener("pointerenter", () => {

        card.dataset.hovered = "true";

    });


    // Mouse leaves card
    card.addEventListener("pointerleave", () => {

        card.dataset.hovered = "false";

    });


    // Keyboard accessibility
    card.addEventListener("focusin", () => {

        card.dataset.hovered = "true";

    });


    card.addEventListener("focusout", (event) => {

        if (!card.contains(event.relatedTarget)) {

            card.dataset.hovered = "false";

        }

    });

});


// ==========================================
// SOCIAL ICON INTERACTION
// ==========================================

document.querySelectorAll(".team-social-link").forEach((link) => {

    link.addEventListener("click", (event) => {

        if (link.getAttribute("href") === "#") {
            event.preventDefault();
        }

    });

});
