(() => {
  const $ = (id) => document.getElementById(id);

  const yesBtn = $("yesBtn");
  const noBtn = $("noBtn");
  const msg = $("message");

  if (!yesBtn || !noBtn || !msg) {
    console.warn("Missing required elements: yesBtn/noBtn/message.");
    return;
  }

  // Optional date line
  const dateLine = $("dateLine");
  if (dateLine) dateLine.textContent = `Made with love on ${new Date().toLocaleDateString()}`;

  // Love screen
  const loveScreen = $("loveScreen");
  const closeLoveScreen = $("closeLoveScreen");

  function showLoveScreen() {
    if (!loveScreen) return;
    loveScreen.classList.add("show");
    loveScreen.setAttribute("aria-hidden", "false");
  }
  function hideLoveScreen() {
    if (!loveScreen) return;
    loveScreen.classList.remove("show");
    loveScreen.setAttribute("aria-hidden", "true");
  }
  if (closeLoveScreen) closeLoveScreen.addEventListener("click", hideLoveScreen);
  if (loveScreen) loveScreen.addEventListener("click", (e) => {
    if (e.target === loveScreen) hideLoveScreen();
  });

  // YES button
  yesBtn.addEventListener("click", () => {
    msg.innerHTML = `
      <p>YAY!! 💞 I can’t wait. I love you.</p>
      <p style="margin-top:10px;"><strong>Happy Valentine’s Day!</strong> 🌹</p>
    `;
    megaConfetti();
    heartExplosion();
    showLoveScreen();
  });

  // NO button: dodges + changes text
  const noPhrases = ["Are you sure? 🥺", "Think again 👀", "Nice try 😏", "Nope 😜", "Waittttt 😭"];
  let noCount = 0;

  function moveNoButton() {
    const card = document.querySelector(".card");
    const container = document.querySelector(".buttons");
    const boundsEl = container || card || document.body;

    const bounds = boundsEl.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const padding = 10;
    const maxX = Math.max(padding, bounds.width - btnRect.width - padding);
    const maxY = Math.max(padding, bounds.height - btnRect.height - padding);

    const x = padding + Math.random() * (maxX - padding);
    const y = container
      ? padding + Math.random() * Math.min(90, maxY - padding)
      : padding + Math.random() * (maxY - padding);

    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    // change text sometimes
    noCount++;
    if (noCount % 2 === 0) {
      noBtn.textContent = noPhrases[Math.floor(Math.random() * noPhrases.length)];
    }
  }

  noBtn.addEventListener("mouseenter", moveNoButton);
  noBtn.addEventListener("mouseover", moveNoButton);
  noBtn.addEventListener("pointerenter", moveNoButton);
  noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveNoButton();
  });

  // Confetti styles
  const confettiStyleId = "confetti-style";
  if (!document.getElementById(confettiStyleId)) {
    const style = document.createElement("style");
    style.id = confettiStyleId;
    style.textContent = `
      .confetti{
        position:fixed;
        background: hsl(var(--confetti-hue, 320) 90% 60%);
        border-radius: 2px;
        pointer-events:none;
        z-index:9999;
      }
    `;
    document.head.appendChild(style);
  }

  function megaConfetti() {
    const count = 180;
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti";
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.top = "-10px";
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      piece.style.opacity = String(0.6 + Math.random() * 0.4);
      piece.style.width = 6 + Math.random() * 8 + "px";
      piece.style.height = 10 + Math.random() * 14 + "px";
      document.body.appendChild(piece);

      const fall = 1400 + Math.random() * 1600;
      const drift = (Math.random() - 0.5) * 300;

      piece.animate(
        [
          { transform: piece.style.transform, top: "-10px", left: piece.style.left },
          {
            transform: `rotate(${Math.random() * 900}deg)`,
            top: "110vh",
            left: `calc(${piece.style.left} + ${drift}px)`,
          },
        ],
        { duration: fall, easing: "cubic-bezier(.2,.7,.2,1)" }
      );

      setTimeout(() => piece.remove(), fall + 100);
    }
  }

  // Floating hearts background
  const heartsLayer = document.createElement("div");
  heartsLayer.className = "hearts-layer";
  document.body.appendChild(heartsLayer);

  const heartChars = ["💖", "💗", "💘", "💕", "💓", "💞", "❤️"];

  function spawnHeart() {
    const h = document.createElement("div");
    h.className = "heart";
    h.textContent = heartChars[Math.floor(Math.random() * heartChars.length)];

    const startX = Math.random() * 100;
    const size = 14 + Math.random() * 22;
    const duration = 4000 + Math.random() * 4000;
    const drift = (Math.random() - 0.5) * 30;

    h.style.left = `${startX}vw`;
    h.style.fontSize = `${size}px`;
    heartsLayer.appendChild(h);

    h.animate(
      [
        { transform: "translate(0, 0)", opacity: 0 },
        { transform: `translate(${drift}vw, -60vh)`, opacity: 0.9, offset: 0.2 },
        { transform: `translate(${drift * 1.6}vw, -120vh)`, opacity: 0 },
      ],
      { duration, easing: "linear" }
    );

    setTimeout(() => h.remove(), duration);
  }

  setInterval(spawnHeart, 450);
  for (let i = 0; i < 6; i++) setTimeout(spawnHeart, i * 220);

  // Heart explosion on YES
  function heartExplosion() {
    const burst = 26;
    for (let i = 0; i < burst; i++) {
      const h = document.createElement("div");
      h.className = "heart";
      h.textContent = heartChars[Math.floor(Math.random() * heartChars.length)];
      h.style.left = `${50 + (Math.random() - 0.5) * 20}vw`;
      h.style.bottom = "20vh";
      h.style.fontSize = `${18 + Math.random() * 24}px`;
      heartsLayer.appendChild(h);

      const duration = 1200 + Math.random() * 700;
      const driftX = (Math.random() - 0.5) * 40;

      h.animate(
        [
          { transform: "translate(0, 0) scale(1)", opacity: 1 },
          { transform: `translate(${driftX}vw, -60vh) scale(1.25)`, opacity: 0 },
        ],
        { duration, easing: "cubic-bezier(.2,.7,.2,1)" }
      );

      setTimeout(() => h.remove(), duration + 30);
    }
  }

  // Music (tap-to-play)
  const song = $("song");
  const musicBtn = $("musicBtn");
  const musicHint = $("musicHint");

  if (song) song.volume = 0.6;

  if (musicBtn && song) {
    musicBtn.addEventListener("click", async () => {
      try {
        if (song.paused) {
          await song.play();
          musicBtn.classList.add("playing");
          musicBtn.textContent = "⏸️ Tap to pause our song";
          if (musicHint) musicHint.textContent = "playing 💗";
        } else {
          song.pause();
          musicBtn.classList.remove("playing");
          musicBtn.textContent = "▶️ Tap to play our song";
          if (musicHint) musicHint.textContent = "paused";
        }
      } catch (err) {
        console.warn("Audio play failed:", err);
        if (musicHint) musicHint.textContent = "couldn’t play — check the song file name";
      }
    });

    song.addEventListener("ended", () => {
      musicBtn.classList.remove("playing");
      musicBtn.textContent = "▶️ Tap to play our song";
      if (musicHint) musicHint.textContent = "ended";
    });
  }

  console.log("Valentine script loaded ✅");
})();
