(() => {
  const $ = (id) => document.getElementById(id);

  const yesBtn = $("yesBtn");
  const noBtn = $("noBtn");
  const msg = $("message");
  const card = document.querySelector(".card");
  const toggleCardBtn = $("toggleCardBtn");
  const openCardFab = $("openCardFab");
  const dateLine = $("dateLine");

  const loveScreen = $("loveScreen");
  const closeLoveScreen = $("closeLoveScreen");

  const song = $("song");
  const musicBtn = $("musicBtn");
  const musicHint = $("musicHint");

  // Hard guard: if anything essential is missing, do nothing (prevents page-breaking errors)
  if (!yesBtn || !noBtn || !msg || !card || !toggleCardBtn || !openCardFab || !loveScreen || !closeLoveScreen || !musicBtn) {
    return;
  }

  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

  if (dateLine) {
    dateLine.textContent = `Made with love on ${new Date().toLocaleDateString()}`;
  }

  /* =========================
     Envelope Toggle
  ========================= */

  function hideCard() {
    card.classList.add("is-hidden");
    openCardFab.classList.add("show");

    toggleCardBtn.setAttribute("aria-expanded", "false");
    toggleCardBtn.setAttribute("aria-label", "Show card");
  }

  function showCard() {
    card.classList.remove("is-hidden");
    openCardFab.classList.remove("show");

    toggleCardBtn.setAttribute("aria-expanded", "true");
    toggleCardBtn.setAttribute("aria-label", "Hide card");
  }

  toggleCardBtn.addEventListener("click", () => {
    card.classList.contains("is-hidden") ? showCard() : hideCard();
  });

  openCardFab.addEventListener("click", () => {
    showCard();
    // Put focus somewhere sensible when reopened
    yesBtn.focus();
  });

  /* =========================
     Love Screen (Modal)
  ========================= */

  let lastFocusEl = null;

  function showLoveScreen() {
    lastFocusEl = document.activeElement;

    loveScreen.classList.add("show");
    loveScreen.setAttribute("aria-hidden", "false");

    // Move focus into modal
    closeLoveScreen.focus();
  }

  function hideLoveScreen() {
    loveScreen.classList.remove("show");
    loveScreen.setAttribute("aria-hidden", "true");

    // Restore focus
    if (lastFocusEl && typeof lastFocusEl.focus === "function") {
      lastFocusEl.focus();
    } else {
      yesBtn.focus();
    }
  }

  closeLoveScreen.addEventListener("click", hideLoveScreen);

  loveScreen.addEventListener("click", (e) => {
    if (e.target === loveScreen) hideLoveScreen();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && loveScreen.classList.contains("show")) {
      hideLoveScreen();
    }
  });

  /* =========================
     YES Button
  ========================= */

  yesBtn.addEventListener("click", () => {
    msg.innerHTML = `
      <p>YAY!! 💞 I can’t wait. I love you.</p>
      <p><strong>Happy Valentine’s Day!</strong> 🌹</p>
    `;

    if (!prefersReducedMotion) {
      megaConfetti();
      heartExplosion();
    }
    showLoveScreen();
  });

  /* =========================
     NO Button Dodge (Desktop + Phones)
  ========================= */

   /* =========================
     NO Button Dodge (Desktop + Phones)
  ========================= */

  const noPhrases = [
    "Are you sure? 🥺",
    "Think again 👀",
    "Nice try 😏",
    "Nope 😜",
    "Waittttt 😭"
  ];
  let noCount = 0;

  const buttonsArea = document.getElementById("buttonsArea");

  function moveNoButton() {
    if (!buttonsArea) return;

    const areaRect = buttonsArea.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const padding = 8;

    const maxX = Math.max(0, areaRect.width - btnRect.width - padding * 2);
    const maxY = Math.max(0, areaRect.height - btnRect.height - padding * 2);

    const x = padding + Math.random() * maxX;
    const y = padding + Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    noCount++;
    if (noCount % 2 === 0) {
      noBtn.textContent = noPhrases[Math.floor(Math.random() * noPhrases.length)];
    }
  }

  // Desktop “hover”
  noBtn.addEventListener("pointerenter", moveNoButton);

  // Phones/tablets: run away when they try to tap it
  noBtn.addEventListener(
    "pointerdown",
    (e) => {
      e.preventDefault();
      moveNoButton();
    },
    { passive: false }
  );

  // Also block click just in case
  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    moveNoButton();
  });


  /* =========================
     Confetti
  ========================= */

  function megaConfetti() {
    for (let i = 0; i < 150; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti";
      piece.style.position = "fixed";
      piece.style.width = "6px";
      piece.style.height = "10px";
      piece.style.background = `hsl(${Math.random() * 360}, 80%, 60%)`;
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.top = "-10px";
      piece.style.zIndex = 9999;

      document.body.appendChild(piece);

      const duration = 1500 + Math.random() * 1500;

      piece.animate(
        [{ transform: "translateY(0)" }, { transform: "translateY(110vh)" }],
        { duration }
      );

      setTimeout(() => piece.remove(), duration);
    }
  }

  /* =========================
     Floating Hearts (Paused when tab hidden)
  ========================= */

  const heartsLayer = document.createElement("div");
  heartsLayer.className = "hearts-layer";
  document.body.appendChild(heartsLayer);

  const heartChars = ["💖","💗","💘","💕","💓","💞","❤️"];

  function spawnHeart() {
    const h = document.createElement("div");
    h.className = "heart";
    h.textContent = heartChars[Math.floor(Math.random() * heartChars.length)];

    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = 14 + Math.random() * 20 + "px";

    heartsLayer.appendChild(h);

    const duration = 4000 + Math.random() * 4000;

    h.animate(
      [
        { transform: "translateY(0)", opacity: 0 },
        { transform: "translateY(-120vh)", opacity: 1 }
      ],
      { duration, easing: "linear" }
    );

    setTimeout(() => h.remove(), duration);
  }

  let heartTimer = null;

  function startHearts() {
    if (prefersReducedMotion) return;
    if (heartTimer) return;
    heartTimer = setInterval(spawnHeart, 500);
  }

  function stopHearts() {
    if (!heartTimer) return;
    clearInterval(heartTimer);
    heartTimer = null;
  }

  function heartExplosion() {
    for (let i = 0; i < 20; i++) spawnHeart();
  }

  // Start by default
  startHearts();

  // Pause when tab/app is not visible (mobile battery saver)
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopHearts();
    else startHearts();
  });

  /* =========================
     Music
  ========================= */

  if (song) {
    song.volume = 0.6;
  }

  musicBtn.addEventListener("click", async () => {
    if (!song) {
      musicHint.textContent = "missing song file";
      return;
    }

    if (song.paused) {
      try {
        await song.play();
        musicBtn.textContent = "⏸️ Tap to pause our song";
        musicBtn.classList.add("playing");
        musicHint.textContent = "playing 💗";
      } catch (err) {
        // Common on mobile if codec/file/path is wrong
        musicHint.textContent = "can't play on this device 😭";
      }
    } else {
      song.pause();
      musicBtn.textContent = "▶️ Tap to play our song";
      musicBtn.classList.remove("playing");
      musicHint.textContent = "paused";
    }
  });
})();
