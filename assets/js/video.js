// ── Video Player (multi-instance support) ─────────────────────────────────────

const ICON_PLAY = `
  <svg width="30" height="30" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M40 0C62.0914 0 80 17.9086 80 40C80 62.0914 62.0914 80 40 80C17.9086 80 0 62.0914 0 40C0 17.9086 17.9086 0 40 0ZM30.5 22.4062C28.5 21.2516 26 22.6955 26 25.0049V56.1816C26.0002 58.4909 28.5001 59.934 30.5 58.7793L57.5 43.1914C59.5 42.0367 59.4999 39.1499 57.5 37.9951L30.5 22.4062Z" fill="white" fill-opacity="0.8"/>
  </svg>`;

const ICON_PAUSE = `
  <svg width="30" height="30" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd"
      d="M40 0C62.0914 0 80 17.9086 80 40C80 62.0914 62.0914 80 40 80C17.9086 80 0 62.0914 0 40C0 17.9086 17.9086 0 40 0Z
         M30 24C28.3431 24 27 25.3431 27 27V53C27 54.6569 28.3431 56 30 56H33C34.6569 56 36 54.6569 36 53V27C36 25.3431 34.6569 24 33 24H30Z
         M47 24C45.3431 24 44 25.3431 44 27V53C44 54.6569 45.3431 56 47 56H50C51.6569 56 53 54.6569 53 53V27C53 25.3431 51.6569 24 50 24H47Z"
      fill="white" fill-opacity="0.8"/>
  </svg>`;

const ICON_PAUSE_BIG = `
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd"
      d="M40 0C62.0914 0 80 17.9086 80 40C80 62.0914 62.0914 80 40 80C17.9086 80 0 62.0914 0 40C0 17.9086 17.9086 0 40 0Z
         M30 24C28.3431 24 27 25.3431 27 27V53C27 54.6569 28.3431 56 30 56H33C34.6569 56 36 54.6569 36 53V27C36 25.3431 34.6569 24 33 24H30Z
         M47 24C45.3431 24 44 25.3431 44 27V53C44 54.6569 45.3431 56 47 56H50C51.6569 56 53 54.6569 53 53V27C53 25.3431 51.6569 24 50 24H47Z"
      fill="white" fill-opacity="0.8"/>
  </svg>`;

const ICON_PLAY_BIG = `
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M40 0C62.0914 0 80 17.9086 80 40C80 62.0914 62.0914 80 40 80C17.9086 80 0 62.0914 0 40C0 17.9086 17.9086 0 40 0ZM30.5 22.4062C28.5 21.2516 26 22.6955 26 25.0049V56.1816C26.0002 58.4909 28.5001 59.934 30.5 58.7793L57.5 43.1914C59.5 42.0367 59.4999 39.1499 57.5 37.9951L30.5 22.4062Z" fill="white" fill-opacity="0.8"/>
  </svg>`;

function initVideoPlayer(vpWrap) {
  const vid = vpWrap.querySelector(".contacts-section__video");
  if (!vid) return;

  vid.removeAttribute("controls");

  const bigPlayBtn = vpWrap.querySelector(".contacts-section__play-btn");
  if (bigPlayBtn) {
    bigPlayBtn.innerHTML = `<span class="vp-big-icon">${ICON_PLAY_BIG}</span>`;
  }

  const playerHTML = `
    <div class="vp-bar">
      <div class="vp-progress">
        <div class="vp-buf"></div>
        <div class="vp-fill"></div>
        <div class="vp-thumb"></div>
        <div class="vp-tip">0:00</div>
      </div>

      <div class="vp-controls">

        <button class="vp-btn vp-btn-play" aria-label="Play/Pause">
          <span class="vp-icon">${ICON_PLAY}</span>
        </button>

        <button class="vp-btn vp-btn-back" aria-label="-10 секунд">
          <img width="20" height="20" src="/assets/images/icons/prev-icon.png" alt="Prev">
        </button>

        <button class="vp-btn vp-btn-fwd" aria-label="+10 секунд">
          <img width="20" height="20" src="/assets/images/icons/next-icon.png" alt="Next">
        </button>

        <div class="vp-volume-wrap">
          <button class="vp-btn vp-btn-mute" aria-label="Mute">
            <svg class="vol-full" width="20" height="20" viewBox="0 0 24 24"
                 fill="white" xmlns="http://www.w3.org/2000/svg">
              <path d="M11 5L6 9H2v6h4l5 4V5z"/>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" stroke="white" fill="none" stroke-width="1.8" stroke-linecap="round"/>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" stroke="white" fill="none" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
            <svg class="vol-muted" width="20" height="20" viewBox="0 0 24 24"
                 fill="#00000000" fill-opacity="1" style="display:none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11 5L6 9H2v6h4l5 4V5z"/>
              <line x1="23" y1="9" x2="17" y2="15" stroke="white" stroke-width="1.8" stroke-linecap="round"/>
              <line x1="17" y1="9" x2="23" y2="15" stroke="white" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
          </button>
          <input type="range" class="vp-vol-slider" min="0" max="100" value="100" aria-label="Volume"/>
        </div>

        <span class="vp-time">0:00 / 0:00</span>

        <div class="vp-spacer"></div>

        <span class="vp-speed-btn" role="button" tabindex="0" aria-label="Скорость">1×</span>

        <a class="vp-btn vp-dl" aria-label="Скачать" download>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
               stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7,10 12,15 17,10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
        </a>

        <button class="vp-btn vp-btn-fs" aria-label="Полный экран">
          <svg class="fs-expand" width="20" height="20" viewBox="0 0 24 24" fill="none"
               stroke="white" stroke-width="1.8" stroke-linecap="round">
            <path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>
          </svg>
          <svg class="fs-shrink" width="20" height="20" viewBox="0 0 24 24" fill="none"
               style="display:none" stroke="white" stroke-width="1.8" stroke-linecap="round">
            <path d="M8 3v5H3M21 8h-5V3M3 16h5v5M16 21v-5h5"/>
          </svg>
        </button>

      </div>
    </div>`;

  vpWrap.insertAdjacentHTML("beforeend", playerHTML);

  // ── Refs ──────────────────────────────────────────────────────────────────
  const progEl = vpWrap.querySelector(".vp-progress");
  const fillEl = vpWrap.querySelector(".vp-fill");
  const bufEl = vpWrap.querySelector(".vp-buf");
  const thumbEl = vpWrap.querySelector(".vp-thumb");
  const tipEl = vpWrap.querySelector(".vp-tip");
  const timeEl = vpWrap.querySelector(".vp-time");
  const volSlider = vpWrap.querySelector(".vp-vol-slider");
  const speedBtn = vpWrap.querySelector(".vp-speed-btn");
  const dlBtn = vpWrap.querySelector(".vp-dl");
  const muteBtn = vpWrap.querySelector(".vp-btn-mute");
  const playBtn = vpWrap.querySelector(".vp-btn-play");
  const playIcon = playBtn.querySelector(".vp-icon");
  const fsBtn = vpWrap.querySelector(".vp-btn-fs");

  const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
  let speedIdx = 2;

  // ── Helpers ───────────────────────────────────────────────────────────────
  function fmt(s) {
    s = Math.floor(s || 0);
    const m = Math.floor(s / 60),
      sec = s % 60;
    return m + ":" + String(sec).padStart(2, "0");
  }

  function setPlayState(playing) {
    vpWrap.classList.toggle("vp-playing", playing);
    vpWrap.classList.toggle("vp-paused", !playing);
    playIcon.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
    if (bigPlayBtn) {
      bigPlayBtn.querySelector(".vp-big-icon").innerHTML = playing
        ? ICON_PAUSE_BIG
        : ICON_PLAY_BIG;
      bigPlayBtn.classList.toggle("is-pause", playing);
    }
  }

  function togglePlay() {
    vid.paused ? vid.play() : vid.pause();
  }

  // ── Video events ──────────────────────────────────────────────────────────
  vid.addEventListener("play", () => setPlayState(true));
  vid.addEventListener("pause", () => setPlayState(false));
  vid.addEventListener("ended", () => setPlayState(false));

  vid.addEventListener("timeupdate", () => {
    const d = vid.duration || 0;
    const t = vid.currentTime;
    const pct = d ? (t / d) * 100 : 0;
    fillEl.style.width = pct + "%";
    thumbEl.style.left = pct + "%";
    timeEl.textContent = fmt(t) + " / " + fmt(d);
  });

  vid.addEventListener("progress", () => {
    if (!vid.duration) return;
    for (let i = vid.buffered.length - 1; i >= 0; i--) {
      if (vid.buffered.start(i) <= vid.currentTime) {
        bufEl.style.width = (vid.buffered.end(i) / vid.duration) * 100 + "%";
        break;
      }
    }
  });

  vid.addEventListener("loadedmetadata", () => {
    timeEl.textContent = "0:00 / " + fmt(vid.duration);
    if (dlBtn) dlBtn.href = vid.currentSrc || vid.src;
  });

  // ── Clicks ────────────────────────────────────────────────────────────────
  vid.addEventListener("click", togglePlay);
  playBtn.addEventListener("click", togglePlay);
  if (bigPlayBtn) {
    bigPlayBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlay();
    });
  }

  // ── Skip ──────────────────────────────────────────────────────────────────
  vpWrap.querySelector(".vp-btn-back").addEventListener("click", () => {
    vid.currentTime = Math.max(0, vid.currentTime - 10);
  });
  vpWrap.querySelector(".vp-btn-fwd").addEventListener("click", () => {
    vid.currentTime = Math.min(vid.duration || 0, vid.currentTime + 10);
  });

  // ── Progress seek ─────────────────────────────────────────────────────────
  function seekTo(e) {
    const r = progEl.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    vid.currentTime = x * (vid.duration || 0);
  }

  let seeking = false;
  progEl.addEventListener("mousedown", (e) => {
    seeking = true;
    seekTo(e);
  });
  document.addEventListener("mousemove", (e) => {
    if (seeking) seekTo(e);
  });
  document.addEventListener("mouseup", () => {
    seeking = false;
  });

  progEl.addEventListener("mousemove", (e) => {
    const r = progEl.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    tipEl.textContent = fmt(x * (vid.duration || 0));
    tipEl.style.left = x * 100 + "%";
  });

  // ── Volume ────────────────────────────────────────────────────────────────
  muteBtn.addEventListener("click", () => {
    vid.muted = !vid.muted;
    muteBtn.querySelector(".vol-full").style.display = vid.muted ? "none" : "";
    muteBtn.querySelector(".vol-muted").style.display = vid.muted ? "" : "none";
    if (!vid.muted) volSlider.value = Math.round(vid.volume * 100);
  });

  volSlider.addEventListener("input", () => {
    vid.volume = volSlider.value / 100;
    vid.muted = volSlider.value == 0;
    muteBtn.querySelector(".vol-full").style.display = vid.muted ? "none" : "";
    muteBtn.querySelector(".vol-muted").style.display = vid.muted ? "" : "none";
  });

  // ── Speed ─────────────────────────────────────────────────────────────────
  speedBtn.addEventListener("click", () => {
    speedIdx = (speedIdx + 1) % speeds.length;
    vid.playbackRate = speeds[speedIdx];
    speedBtn.textContent = speeds[speedIdx] + "×";
  });
  speedBtn.addEventListener("keydown", (e) => {
    if (e.code === "Enter" || e.code === "Space") speedBtn.click();
  });

  // ── Fullscreen ────────────────────────────────────────────────────────────
  fsBtn.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      vpWrap.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  });

  document.addEventListener("fullscreenchange", () => {
    const isFs = !!document.fullscreenElement;
    fsBtn.querySelector(".fs-expand").style.display = isFs ? "none" : "";
    fsBtn.querySelector(".fs-shrink").style.display = isFs ? "" : "none";
  });

  // ── Keyboard shortcuts (faqat aktiv/focused video uchun) ─────────────────
  vpWrap.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    switch (e.code) {
      case "Space":
        e.preventDefault();
        togglePlay();
        break;
      case "ArrowLeft":
        vid.currentTime = Math.max(0, vid.currentTime - 5);
        break;
      case "ArrowRight":
        vid.currentTime = Math.min(vid.duration || 0, vid.currentTime + 5);
        break;
      case "KeyM":
        muteBtn.click();
        break;
      case "KeyF":
        fsBtn.click();
        break;
    }
  });

  // ── Initial state ─────────────────────────────────────────────────────────
  setPlayState(false);
}

// ── Barcha videolarni ishga tushirish ─────────────────────────────────────────
document
  .querySelectorAll(".contacts-section__media-item--video")
  .forEach(initVideoPlayer);
