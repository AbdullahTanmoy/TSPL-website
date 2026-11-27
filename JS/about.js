
// ============================================
// ABOUT SECTION - YOUTUBE VIDEO MODAL
// ============================================

const videoPlayButton = document.getElementById("aboutVideoPlay");
const videoModal = document.getElementById("aboutVideoModal");
const videoCloseButton = document.getElementById("aboutVideoClose");
const youtubeFrame = document.getElementById("aboutYoutubeFrame");


// OPEN VIDEO MODAL
function openAboutVideo() {

    const videoId = videoPlayButton.dataset.youtubeId;

    // Prevent opening with an empty or placeholder ID
    if (!videoId || videoId === "YOUR_YOUTUBE_VIDEO_ID") {
        alert("Please add your YouTube video ID first.");
        return;
    }

    // Load YouTube video
    youtubeFrame.src =
        `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;

    // Show modal
    videoModal.classList.remove("hidden");
    videoModal.classList.add("flex");

    videoModal.setAttribute("aria-hidden", "false");

    // Prevent background scrolling
    document.body.classList.add("overflow-hidden");

    // Focus close button
    videoCloseButton.focus();
}


// CLOSE VIDEO MODAL
function closeAboutVideo() {

    // Stop video playback
    youtubeFrame.src = "";

    // Hide modal
    videoModal.classList.add("hidden");
    videoModal.classList.remove("flex");

    videoModal.setAttribute("aria-hidden", "true");

    // Restore background scrolling
    document.body.classList.remove("overflow-hidden");

    // Return focus to play button
    videoPlayButton.focus();
}


// Play button click
videoPlayButton.addEventListener("click", openAboutVideo);


// Close button click
videoCloseButton.addEventListener("click", closeAboutVideo);


// Close by clicking outside video
videoModal.addEventListener("click", function (event) {

    if (event.target === videoModal) {
        closeAboutVideo();
    }

});


// Close by pressing ESC
document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        !videoModal.classList.contains("hidden")
    ) {
        closeAboutVideo();
    }

});
