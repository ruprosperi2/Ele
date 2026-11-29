(() => {
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const progressFill = document.getElementById("progress-fill");
  const progressPercent = document.getElementById("progress-percent");
  const targetDateLabel = document.getElementById("target-date-label");
  const subtitleText = document.getElementById("subtitle-text");
  const lockTitle = document.getElementById("lock-title");
  const lockSub = document.getElementById("lock-sub");
  const peekBtn = document.getElementById("peek-btn");
  const eleAvatar = document.getElementById("ele-avatar");
  const polaroidCard = document.getElementById("polaroid-card");
  const toastEl = document.getElementById("toast");

  const pad = (n) => String(n).padStart(2, "0");

  // Calcula el próximo 2 de noviembre (mes 10 en JS porque enero es 0)
  function getNextBirthdayInfo(now) {
    const year = now.getFullYear();
    const isBirthdayToday = now.getMonth() === 10 && now.getDate() === 2;

    let target = new Date(year, 10, 2, 0, 0, 0, 0);
    let previous = new Date(year - 1, 10, 2, 0, 0, 0, 0);

    if (!isBirthdayToday && now >= target) {
      previous = target;
      target = new Date(year + 1, 10, 2, 0, 0, 0, 0);
    }

    return { target, previous, isBirthdayToday };
  }

  let currentDaysLeft = 0;
  let birthdayMode = false;

  function updateCountdown() {
    const now = new Date();
    const { target, previous, isBirthdayToday } = getNextBirthdayInfo(now);

    if (isBirthdayToday) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      progressFill.style.width = "100%";
      progressPercent.textContent = "100%";
      targetDateLabel.textContent = "¡Hoy es 2 de noviembre! 🎂";

      if (!birthdayMode) {
        birthdayMode = true;
        subtitleText.textContent =
          "¡Llegó el 2 de noviembre! Feliz cumple para mí… y ahora sí, Ele, toca cobrar oficialmente ese regalo 📸✨";
        lockTitle.textContent = "¡Promesa desbloqueada!";
        lockSub.textContent = "Ele, hoy toca enviar ese regalo 🎁";
        peekBtn.textContent = "Celebrar ✨";
      }
      return;
    }

    const diff = Math.max(0, target - now);
    const totalSeconds = Math.floor(diff / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    currentDaysLeft = days;

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);

    targetDateLabel.textContent = `Promesa oficial · 2 de noviembre de ${target.getFullYear()}`;

    const totalSpan = target - previous;
    const elapsed = now - previous;
    const percent = Math.min(100, Math.max(0, (elapsed / totalSpan) * 100));

    progressFill.style.width = `${percent.toFixed(1)}%`;
    progressPercent.textContent = `${percent.toFixed(1)}%`;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Mensajes divertidos al tocar el botón de espiar
  let toastTimer = null;
  let clickCount = 0;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3000);
  }

  peekBtn.addEventListener("click", () => {
    if (birthdayMode) {
      showToast("¡Feliz cumpleaños! Ele, ya no hay excusas para ese regalo 🎂📸");
      burstSparkles();
      return;
    }

    const messages = [
      "¿En serio me la vas a adelantar? 👀 No juegues con mi corazón, Ele",
      "Acepto adelantos sin quejas, eh… tú solo di cuándo 😌✨",
      "Si tocaste este botón es porque te dieron ganas de mandármela antes 🤭",
      `Tranquila, yo sé esperar… (más o menos, aún faltan ${currentDaysLeft} días) 💫`,
      "Promesa es promesa, pero si cambias de opinión mi chat está abierto 😉"
    ];

    const msg = messages[clickCount % messages.length];
    clickCount += 1;

    polaroidCard.classList.remove("shake");
    void polaroidCard.offsetWidth;
    polaroidCard.classList.add("shake");

    showToast(msg);
  });

  // Interacción al tocar el retrato de Ele
  if (eleAvatar) {
    let avatarClicks = 0;
    const avatarMessages = [
      "La protagonista oficial de esta cuenta regresiva ✨",
      "Con esos lentes y esa sonrisa, imposible olvidarse del 2 de nov 😉",
      "Eleirys, aquí se cuenta cada segundo 💫"
    ];

    eleAvatar.addEventListener("click", () => {
      const msg = avatarMessages[avatarClicks % avatarMessages.length];
      avatarClicks += 1;
      showToast(msg);
      burstSparkles();
    });
  }

  // Fondo animado sutil con destellos
  const canvas = document.getElementById("sparkles-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = Math.min(55, Math.floor((window.innerWidth * window.innerHeight) / 22000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -Math.random() * 0.28 - 0.08,
      alpha: Math.random() * 0.6 + 0.2,
      phase: Math.random() * Math.PI * 2,
      hue: Math.random() > 0.4 ? "255, 200, 220" : "244, 211, 176"
    }));
  }

  function burstSparkles() {
    for (let i = 0; i < 24; i += 1) {
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 140,
        y: canvas.height / 2 + (Math.random() - 0.5) * 80,
        r: Math.random() * 2.6 + 1.2,
        vx: (Math.random() - 0.5) * 2.4,
        vy: -Math.random() * 2.4 - 0.5,
        alpha: 0.95,
        phase: Math.random() * Math.PI * 2,
        hue: Math.random() > 0.5 ? "255, 138, 180" : "244, 211, 176"
      });
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.phase += 0.02;

      if (p.y < -10) {
        p.y = canvas.height + 10;
        p.x = Math.random() * canvas.width;
      }
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;

      const twinkle = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, ${twinkle.toFixed(3)})`;
      ctx.fill();
    }

    requestAnimationFrame(animateParticles);
  }

  resizeCanvas();
  createParticles();
  animateParticles();

  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
  });
})();
