// --- 1. Telugu Song Playlist Data ---
// IMPORTANT: The placeholder links below have been replaced with publicly available, Creative Commons licensed audio files 
// (from Wikimedia) so the player will work immediately.
// You can replace these links with your own hosted MP3 files for the final project.
const playlist = [
    {
        title: "Carnatic Flute Melody",
        artist: "Traditional/Generic Telugu Style",
        src: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Carnatic_Flute_Melody.ogg", 
        albumArt: "https://placehold.co/200x200/007bff/white?text=Telugu+Flute"
    },
    {
        title: "Indian Raga",
        artist: "Ravi Shankar (Inspiration)",
        src: "https://upload.wikimedia.org/wikipedia/commons/2/27/Indian_Raga.ogg", 
        albumArt: "https://placehold.co/200x200/28a745/white?text=Indian+Raga"
    },
    {
        title: "Acoustic Sitar",
        artist: "World Music Sample",
        src: "https://upload.wikimedia.org/wikipedia/commons/c/c5/AcousticSitar.ogg", 
        albumArt: "https://placehold.co/200x200/ffc107/black?text=Sitar+Sample"
    }
];

// --- 2. DOM Elements & State ---
const audio = new Audio();
let trackIndex = 0;
let isPlaying = false;

const playPauseBtn = document.getElementById('play-pause');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const titleElement = document.getElementById('title');
const artistElement = document.getElementById('artist');
const artElement = document.getElementById('album-art');
const progressBar = document.getElementById('progress-bar');
const volumeBar = document.getElementById('volume-bar');
const currentTimeElement = document.getElementById('current-time');
const durationElement = document.getElementById('duration');

// --- 3. Core Functions ---

// Helper function to format time (seconds to m:ss)
function formatTime(secs) {
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

// Loads the current song into the audio element and updates the UI
function loadTrack(index) {
    trackIndex = index;
    const track = playlist[trackIndex];
    
    // Update audio source and volume
    audio.src = track.src;
    // Set volume immediately from the bar value
    audio.volume = volumeBar.value; 
    
    // Update UI
    titleElement.textContent = track.title;
    artistElement.textContent = track.artist;
    artElement.src = track.albumArt;

    // Reset UI elements
    currentTimeElement.textContent = '0:00';
    durationElement.textContent = '0:00';
    progressBar.value = 0;
}

function playTrack() {
    audio.play();
    isPlaying = true;
    playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
}

function pauseTrack() {
    audio.pause();
    isPlaying = false;
    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
}

function nextTrack() {
    trackIndex = (trackIndex + 1) % playlist.length;
    loadTrack(trackIndex);
    playTrack();
}

function prevTrack() {
    trackIndex = (trackIndex - 1 + playlist.length) % playlist.length;
    loadTrack(trackIndex);
    playTrack();
}

// --- 4. Event Listeners ---

// Play/Pause button toggle
playPauseBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseTrack();
    } else {
        // Automatically start playing when pressing play
        playTrack();
    }
});

// Navigation buttons
nextBtn.addEventListener('click', nextTrack);
prevBtn.addEventListener('click', prevTrack);

// Volume control
volumeBar.addEventListener('input', () => {
    audio.volume = volumeBar.value;
});

// Update track duration when metadata is loaded
audio.addEventListener('loadedmetadata', () => {
    // Set duration display
    durationElement.textContent = formatTime(audio.duration);
    // Set the max value of the progress bar to the track duration
    progressBar.max = audio.duration;
});

// Update progress bar and current time as song plays
audio.addEventListener('timeupdate', () => {
    progressBar.value = audio.currentTime;
    currentTimeElement.textContent = formatTime(audio.currentTime);
});

// Allow user to seek (drag progress bar)
progressBar.addEventListener('input', () => {
    // When the user drags the bar, update the audio's current time
    audio.currentTime = progressBar.value;
});

// Autoplay feature: If song ends, play the next one
audio.addEventListener('ended', () => {
    nextTrack();
});

// --- 5. Initial Setup (Load the first song) ---
loadTrack(trackIndex);
