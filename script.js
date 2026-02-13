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

  if (dateLine)
    dateLine.textContent = `Made with love on ${new Date().toLocaleDateString()}`;

  /* ===== Envelope Toggle ===== */

  function hideCard() {
    card.classList.add("is-hidden");
    openCardFab.classList.add("show");
  }

  function showCard() {
    card.classList.remove("is-hidden");
    openCardFab.classList.remove("show");
  }

  toggleCardBtn.addEventListener("click", () => {
    card.classList.contains("is-hidden") ? showCard() : hideCard();
  });

  openCardFab.addEventListener("click", showCard);

  /* ===== Love Screen ===== */

  function showLoveScreen() {
    loveScreen.classList.add("show");
  }

  function hideLoveScreen() {
    loveScreen.classList.remove("show");
  }

  closeLoveScreen.addEventListener("click", hideLoveScreen);
  loveScreen.addEventListener("click", (e) => {
    if (e.target === loveScreen) hideLoveScreen();
  });

  /* ===== YES Button ===== */

  yesBtn.addEventListener("click", () => {
    msg.innerHTML = `
      <p>YAY!! 💞 I can’t wait. I love you.</p>
      <p><strong>Happy Valentine’s Day!</strong> 🌹</p>
    `;
    megaConfetti();
    heartExplosion();
    showLoveScreen();
  });

  /* ===== NO Button Dodge ===== */

  const noPhrases = [
    "Are you sure? 🥺",
    "Think again 👀",
    "Nice try 😏",
    "Nope 😜",
    "Waittttt 😭"
  ];
  let noCount = 0;

  function moveNoButton() {
    const bounds = card.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const padding = 10;
    const maxX = bounds.width - btnRect.width - padding;
    const maxY = bounds.height - btnRect.height - padding;

    const x = padding + Math.random() * maxX;
    const y = padding + Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    noCount++;
    if (noCount % 2 === 0) {
      noBtn.textContent =
        noPhrases[Math.floor(Math.random() * noPhrases.length)];
    }
  }

  noBtn.addEventListener("mouseenter", moveNoButton);
  noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveNoButton();
  });

  /* ===== Confetti ===== */

  function megaConfetti() {
    for (let i = 0; i < 150; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti";
      piece.style.position = "fixed";
      piece.style.width = "6px";
      piece.style.height = "10px";
      piece.style.background =
        `hsl(${Math.random() * 360}, 80%, 60%)`;
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.top = "-10px";
      piece.style.zIndex = 9999;

      document.body.appendChild(piece);

      const duration = 1500 + Math.random() * 1500;

      piece.animate(
        [
          { transform: "translateY(0)" },
          { transform: "translateY(110vh)" }
        ],
        { duration }
      );

      setTimeout(() => piece.remove(), duration);
    }
  }

  /* ===== Floating Hearts ===== */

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

  setInterval(spawnHeart, 500);

  function heartExplosion() {
    for (let i = 0; i < 20; i++) {
      spawnHeart();
    }
  }

  /* ===== Music ===== */

  if (song) song.volume = 0.6;

  musicBtn.addEventListener("click", async () => {
    if (song.paused) {
      await song.play();
      musicBtn.textContent = "⏸️ Tap to pause our song";
      musicHint.textContent = "playing 💗";
    } else {
      song.pause();
      musicBtn.textContent = "▶️ Tap to play our song";
      musicHint.textContent = "paused";
    }
  });

})();
