const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const muteBtn = document.getElementById("muteBtn");
const volumeSlider = document.getElementById("volume");
const progress = document.getElementById("progress");

// Play music
playBtn.addEventListener("click", () => {
  audio.play();
});

// Pause music
pauseBtn.addEventListener("click", () => {
  audio.pause();
});

// Mute/Unmute
muteBtn.addEventListener("click", () => {
  audio.muted = !audio.muted;
  muteBtn.textContent = audio.muted ? "🔊 Unmute" : "🔇 Mute";
});

// Volume control
volumeSlider.addEventListener("input", () => {
  audio.volume = volumeSlider.value;
});

// Update progress bar
audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100;
});

// Seek music
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value * audio.duration) / 100;
});