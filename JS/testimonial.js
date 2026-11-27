
/* ==========================================
   TESTIMONIAL SLIDER
   Vanilla JavaScript / DOM
=========================================== */

const testimonialTrack = document.getElementById("testimonialTrack");

const testimonialViewport = document.getElementById("testimonialViewport");

const testimonialTemplate = document.getElementById("testimonialCardTemplate");


// ==========================================
// DUMMY TESTIMONIAL DATA
// ==========================================

const testimonials = [

    {
        name: "Abigayle Comedy",
        role: "Developer",
        image: "images/reviewer.jpg",
        review: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even words slightly believable some form, bywords which Ipsum available, but the majority have"
    },

    {
        name: "William Jekson",
        role: "UI/UX Designer",
        image: "images/reviewer.jpg",
        review: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even words slightly believable some form, bywords which Ipsum available, but the majority have"
    },

    {
        name: "Sarah Wilson",
        role: "Project Manager",
        image: "images/reviewer.jpg",
        review: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even words slightly believable some form, bywords which Ipsum available, but the majority have"
    },

    {
        name: "David Miller",
        role: "Web Developer",
        image: "images/reviewer.jpg",
        review: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even words slightly believable some form, bywords which Ipsum available, but the majority have"
    },

    {
        name: "Emily Carter",
        role: "Marketing Specialist",
        image: "images/reviewer.jpg",
        review: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even words slightly believable some form, bywords which Ipsum available, but the majority have"
    }

];


// ==========================================
// GENERATE TESTIMONIAL CARDS
// ==========================================

testimonials.forEach((item) => {

    const card = testimonialTemplate.content.firstElementChild.cloneNode(true);

    card.querySelector("[data-review-name]").textContent = item.name;

    card.querySelector("[data-review-role]").textContent = item.role;

    card.querySelector("[data-review-text]").textContent = item.review;

    const avatar = card.querySelector("[data-review-image]");

    avatar.src = item.image;
    avatar.alt = item.name;

    testimonialTrack.appendChild(card);

});


// ==========================================
// INFINITE SLIDER CLONES
// ==========================================

const originalCards = Array.from(
    testimonialTrack.children
);

const totalCards = originalCards.length;


// Clone first 3 cards for seamless looping

originalCards.slice(0, 3).forEach((card) => {

    const clone = card.cloneNode(true);

    clone.dataset.clone = "true";

    clone.setAttribute("aria-hidden", "true");

    clone.setAttribute("tabindex", "-1");

    testimonialTrack.appendChild(clone);

});


// ==========================================
// SLIDER SETTINGS
// ==========================================

let currentIndex = 0;

let autoplayTimer = null;

const AUTOPLAY_DELAY = 4000;

const TRANSITION_DURATION = 700;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


// ==========================================
// GET CARD POSITION
// ==========================================

function updateSliderPosition() {

    const firstCard = testimonialTrack.firstElementChild;

    if (!firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;

    const trackStyle = window.getComputedStyle(testimonialTrack);

    const gap = parseFloat(trackStyle.columnGap) || 0;

    const distance = currentIndex * (cardWidth + gap);

    testimonialTrack.style.transform =
        `translate3d(-${distance}px, 0, 0)`;

}


// ==========================================
// MOVE TO NEXT CARD
// ==========================================

function nextTestimonial() {

    currentIndex++;

    updateSliderPosition();

}


// ==========================================
// INFINITE LOOP RESET
// ==========================================

testimonialTrack.addEventListener("transitionend", (event) => {

    if (
        event.target !== testimonialTrack ||
        event.propertyName !== "transform"
    ) {
        return;
    }

    if (currentIndex >= totalCards) {

        // Disable transition temporarily
        testimonialTrack.style.transition = "none";

        // Reset to first original card
        currentIndex = 0;

        updateSliderPosition();

        // Force browser layout
        testimonialTrack.offsetHeight;

        // Restore transition
        requestAnimationFrame(() => {

            testimonialTrack.style.transition = "";

        });

    }

});


// ==========================================
// AUTOPLAY
// ==========================================

function startAutoplay() {

    if (autoplayTimer || reducedMotion.matches) return;

    autoplayTimer = setInterval(() => {

        nextTestimonial();

    }, AUTOPLAY_DELAY);

}


function stopAutoplay() {

    clearInterval(autoplayTimer);

    autoplayTimer = null;

}


// Start slider
startAutoplay();


// ==========================================
// PAUSE ON MOUSE HOVER
// ==========================================

testimonialViewport.addEventListener("pointerenter", () => {

    stopAutoplay();

});


testimonialViewport.addEventListener("pointerleave", () => {

    startAutoplay();

});


// ==========================================
// CARD HOVER EFFECT
// PURE DOM
// ==========================================

testimonialTrack.addEventListener("pointerover", (event) => {

    const card = event.target.closest("[data-review-card]");

    if (!card || card.contains(event.relatedTarget)) return;

    // Only hovered card becomes blue
    card.dataset.hovered = "true";

});


testimonialTrack.addEventListener("pointerout", (event) => {

    const card = event.target.closest("[data-review-card]");

    if (!card || card.contains(event.relatedTarget)) return;

    // Restore normal card color
    card.dataset.hovered = "false";

});


// ==========================================
// KEYBOARD ACCESSIBILITY
// ==========================================

testimonialTrack.addEventListener("focusin", (event) => {

    const card = event.target.closest("[data-review-card]");

    if (card) {
        card.dataset.hovered = "true";
    }

    stopAutoplay();

});


testimonialTrack.addEventListener("focusout", (event) => {

    const card = event.target.closest("[data-review-card]");

    if (card && !card.contains(event.relatedTarget)) {
        card.dataset.hovered = "false";
    }

    if (!testimonialViewport.contains(event.relatedTarget)) {
        startAutoplay();
    }

});


// ==========================================
// RESPONSIVE RESIZE
// ==========================================

window.addEventListener("resize", () => {

    updateSliderPosition();

});


// ==========================================
// REDUCED MOTION SUPPORT
// ==========================================

reducedMotion.addEventListener("change", () => {

    if (reducedMotion.matches) {

        stopAutoplay();

    } else if (!testimonialViewport.matches(":hover")) {

        startAutoplay();

    }

});
