// ===== PAGE NAVIGATION =====

// Go to Contact Page
function goToContact() {
    window.location.href = "contact.html";
}

// Go to Images Page
function goToImages() {
    window.location.href = "image.html";
}

// Go Back to Home
function goToHome() {
    window.location.href = "index.html";
}

// Smooth fade transition (optional)
document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("loaded");
});
// ===== BACKGROUND MUSIC =====

const music = new Audio('music/vibes.mp3'); // ← put your file path here
music.loop = true;
music.volume = 0.25; // 0.0 (silent) → 1.0 (full)

let musicStarted = false;

document.addEventListener('click', () => {
  if (!musicStarted) {
    music.play();
    musicStarted = true;
  }
}, { once: false });