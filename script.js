// ==============================
// SONG DATA — Add your own songs
// ==============================
const songs = [
  {
    title: "Sita Ramam (2022)",
    artist: "S.P. Charan. ",
    src: "assets/songs/song1.mp3",
    cover: "assets/covers/cover1.jpg",
  },
  {
    title: "Shape of You",
    artist: "Ed Sheeran",
    src: "assets/songs/song2.mp3",
    cover: "assets/covers/cover2.jpg",
  },
  {
    title: "Levitating",
    artist: "Dua Lipa",
    src: "assets/songs/song3.mp3",
    cover: "assets/covers/cover3.jpg",
  },
];

// ==============================
// STATE
// ==============================
let currentIndex = 0;
let isPlaying = false;
let isRepeat = false;
let isShuffle = false;
const audio = new Audio();

// ==============================
// DOM ELEMENTS
// ==============================
const btnPlay = document.getElementById("btn-play");
const btnNext = document.getElementById("btn-next");
const btnPrev = document.getElementById("btn-prev");
const progressBar = document.getElementById("progress-bar");
const currentTime = document.getElementById("current-time");
const totalTime = document.getElementById("total-time");
const volumeBar = document.getElementById("volume-bar");
const playerCover = document.getElementById("player-cover");
const playerTitle = document.getElementById("player-title");
const playerArtist = document.getElementById("player-artist");
const songGrid = document.getElementById("song-grid");
const playlist = document.getElementById("playlist");

// ==============================
// LOAD SONG
// ==============================
function loadSong(index) {
  const song = songs[index];
  audio.src = song.src;
  playerCover.src = song.cover;
  playerTitle.textContent = song.title;
  playerArtist.textContent = song.artist;

  // Highlight active card
  document.querySelectorAll(".song-card").forEach((card, i) => {
    card.classList.toggle("active", i === index);
  });

  // Highlight active playlist item
  document.querySelectorAll("#playlist li").forEach((item, i) => {
    item.style.color = i === index ? "#1db954" : "";
  });
}

// ==============================
// PLAY / PAUSE
// ==============================
function playSong() {
  audio.play();
  isPlaying = true;
  btnPlay.classList.replace("fa-circle-play", "fa-circle-pause");
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  btnPlay.classList.replace("fa-circle-pause", "fa-circle-play");
}

function togglePlay() {
  isPlaying ? pauseSong() : playSong();
}

// ==============================
// NEXT / PREV
// ==============================
function nextSong() {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
  playSong();
}

function prevSong() {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  playSong();
}

// ==============================
// PROGRESS BAR UPDATE
// ==============================
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const percent = (audio.currentTime / audio.duration) * 100;
  progressBar.value = percent;
  progressBar.style.background = `linear-gradient(to right, #1db954 ${percent}%, #535353 ${percent}%)`;
  currentTime.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
  totalTime.textContent = formatTime(audio.duration);
});

// When user drags the progress bar
progressBar.addEventListener("input", () => {
  const value = progressBar.value;
  progressBar.style.background = `linear-gradient(to right, #1db954 ${value}%, #535353 ${value}%)`;
  audio.currentTime = (value / 100) * audio.duration;
});

//  no Auto play next song when current ends
audio.addEventListener("ended", () => {
  if (isRepeat) {
    // Replay same song
    audio.currentTime = 0;
    playSong();
  } else if (isShuffle) {
    // Play a random song
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * songs.length);
    } while (randomIndex === currentIndex); // avoid same song
    currentIndex = randomIndex;
    loadSong(currentIndex);
    playSong();
  } else {
    // Default: play next song
   pauseSong();
    audio.currentTime = 0;
    progressBar.value = 0;
    progressBar.style.background = "#535353";
  }
});

// ==============================
// VOLUME
// ==============================
audio.volume = volumeBar.value / 100;
volumeBar.addEventListener("input", () => {
  audio.volume = volumeBar.value / 100;
});

// ==============================
// FORMAT TIME HELPER
// ==============================
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${mins}:${secs}`;
}

// ==============================
// BUILD SONG CARDS & PLAYLIST
// ==============================
songs.forEach((song, index) => {
  // Song Grid Card
  const card = document.createElement("div");
  card.classList.add("song-card");
  card.innerHTML = `
    <img src="${song.cover}" alt="${song.title}" />
    <div class="card-play-btn"><i class="fa fa-play"></i></div>
    <h4>${song.title}</h4>
    <p>${song.artist}</p>
  `;
  card.addEventListener("click", () => {
    currentIndex = index;
    loadSong(index);
    playSong();
  });
  songGrid.appendChild(card);

  // Sidebar Playlist
  const li = document.createElement("li");
  li.textContent = song.title;
  li.addEventListener("click", () => {
    currentIndex = index;
    loadSong(index);
    playSong();
  });
  playlist.appendChild(li);
});

// ==============================
// BUTTON EVENTS
// ==============================
btnPlay.addEventListener("click", togglePlay);
btnNext.addEventListener("click", nextSong);
btnPrev.addEventListener("click", prevSong);
document.getElementById("btn-repeat").addEventListener("click", () => {
  isRepeat = !isRepeat;
  isShuffle = false; // turn off shuffle if repeat is on
  document.getElementById("btn-repeat").style.color = isRepeat
    ? "#1db954"
    : "#b3b3b3";
  document.getElementById("btn-shuffle").style.color = "#b3b3b3";
});

document.getElementById("btn-shuffle").addEventListener("click", () => {
  isShuffle = !isShuffle;
  isRepeat = false; // turn off repeat if shuffle is on
  document.getElementById("btn-shuffle").style.color = isShuffle
    ? "#1db954"
    : "#b3b3b3";
  document.getElementById("btn-repeat").style.color = "#b3b3b3";
});

// ==============================
// INITIAL LOAD
// ==============================
loadSong(currentIndex);

// ==============================
// CHATBOT
// ==============================
const chatBtn      = document.getElementById("chat-btn");
const chatbot      = document.getElementById("chatbot");
const chatClose    = document.getElementById("chat-close");
const chatInput    = document.getElementById("chat-input");
const chatSend     = document.getElementById("chat-send");
const chatMessages = document.getElementById("chat-messages");

// Open / Close
chatBtn.addEventListener("click", () => chatbot.classList.toggle("open"));
chatClose.addEventListener("click", () => chatbot.classList.remove("open"));

// Add message bubble
function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("msg", sender);
  msg.textContent = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight; // auto scroll
}

// Bot Reply Logic
function botReply(input) {
  const text = input.toLowerCase().trim();

  // Play by song name
  const playMatch = text.match(/play (.+)/);
  if (playMatch) {
    const query = playMatch[1].toLowerCase();
    const index = songs.findIndex(s =>
      s.title.toLowerCase().includes(query) ||
      s.artist.toLowerCase().includes(query)
    );
    if (index !== -1) {
      currentIndex = index;
      loadSong(currentIndex);
      playSong();
      return `▶ Playing "${songs[index].title}" by ${songs[index].artist}!`;
    } else {
      return `❌ Sorry, I couldn't find "${playMatch[1]}" in the playlist.`;
    }
  }

  // Controls
  if (text.includes("next"))         { nextSong(); return `⏭ Playing next: "${songs[currentIndex].title}"`; }
  if (text.includes("prev") || text.includes("previous") || text.includes("back")) {
    prevSong(); return `⏮ Playing previous: "${songs[currentIndex].title}"`;
  }
  if (text.includes("pause") || text.includes("stop")) { pauseSong(); return "⏸ Paused!"; }
  if (text.includes("resume") || text.includes("play") && text.length < 6) { playSong(); return "▶ Resumed!"; }
  if (text.includes("shuffle")) {
    document.getElementById("btn-shuffle").click();
    return isShuffle ? "🔀 Shuffle is ON!" : "🔀 Shuffle is OFF!";
  }
  if (text.includes("repeat")) {
    document.getElementById("btn-repeat").click();
    return isRepeat ? "🔁 Repeat is ON!" : "🔁 Repeat is OFF!";
  }

  // List songs
  if (text.includes("list") || text.includes("songs") || text.includes("what")) {
    const list = songs.map((s, i) => `${i + 1}. ${s.title}`).join("\n");
    return `🎵 Songs available:\n${list}`;
  }

  // Current song
  if (text.includes("current") || text.includes("playing now") || text.includes("what song")) {
    return `🎵 Currently: "${songs[currentIndex].title}" by ${songs[currentIndex].artist}`;
  }

  // Volume
  if (text.includes("volume up"))   { audio.volume = Math.min(1, audio.volume + 0.2); return `🔊 Volume up!`; }
  if (text.includes("volume down")) { audio.volume = Math.max(0, audio.volume - 0.2); return `🔉 Volume down!`; }
  if (text.includes("mute"))        { audio.volume = 0; return "🔇 Muted!"; }

  // Greetings
  if (text.includes("hi") || text.includes("hello") || text.includes("hey")) {
    return "Hey there! 😊 Say 'play [song name]' or ask me to next, pause, shuffle!";
  }

  return "🤔 I didn't get that. Try: 'play Sita Ramam', 'next', 'pause', 'list songs'";
}

// Send message
function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;
  addMessage(text, "user");
  chatInput.value = "";
  setTimeout(() => addMessage(botReply(text), "bot"), 400); // small delay feels natural
}

chatSend.addEventListener("click", sendMessage);
chatInput.addEventListener("keydown", e => {
  if (e.key === "Enter") sendMessage();
});
