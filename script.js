const startDate = new Date(2026, 10, 16, 0, 0, 0);
const $ = (id) => document.getElementById(id);

// ABRIR O PRESENTE
const envelope = $("envelope");
let giftOpened = false;

const openGift = () => {
  if (giftOpened) return;
  giftOpened = true;

  envelope.classList.add("open");
  $("openGift").disabled = true;
  $("openGift").textContent = "A preparar a surpresa… ♥";

  setTimeout(() => {
    $("giftContent").classList.remove("hidden");
    $("inicio").classList.add("opened");
    $("inicio").style.minHeight = "auto";
    $("inicio").style.paddingBottom = "55px";
    $("openGift").textContent = "O presente foi aberto ♥";
    $("giftContent").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    startHearts();
    updateCounter();
  }, 850);
};

$("openGift").addEventListener("click", openGift);
envelope.addEventListener("click", openGift);

envelope.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openGift();
  }
});

// CONTADOR
function updateCounter() {
  const now = new Date();
  let elapsed = Math.max(0, now - startDate);

  const wholeDays = Math.floor(elapsed / 86400000);
  const remainder = elapsed % 86400000;

  $("days").textContent = wholeDays + 1;
  $("hours").textContent = String(
    Math.floor(remainder / 3600000)
  ).padStart(2, "0");

  $("minutes").textContent = String(
    Math.floor((remainder % 3600000) / 60000)
  ).padStart(2, "0");

  $("seconds").textContent = String(
    Math.floor((remainder % 60000) / 1000)
  ).padStart(2, "0");
}

updateCounter();
setInterval(updateCounter, 1000);

// MÚSICA
const audio = $("ourSong");
const toggle = $("musicToggle");

toggle.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();

      toggle.textContent = "Ⅱ";
      toggle.setAttribute("aria-label", "Pausar música");
      $("musicStatus").textContent = "A tocar… ❤️";
    } catch (err) {
      $("musicStatus").textContent =
        "Não foi possível tocar a música. Verifica o ficheiro musica.mp3.";
    }
  } else {
    audio.pause();

    toggle.textContent = "▶";
    toggle.setAttribute("aria-label", "Tocar música");
    $("musicStatus").textContent = "Música em pausa";
  }
});

audio.addEventListener("ended", () => {
  toggle.textContent = "▶";
  toggle.setAttribute("aria-label", "Tocar música");
  $("musicStatus").textContent = "Música terminada";
});

// GALERIA DE FOTOGRAFIAS
const memories = [
  {
    src: "momento-1.jpg",
    title: "Memórias que guardamos no coração",
    text: "Há momentos simples que ficam connosco muito depois de acontecerem."
  },
  {
    src: "momento-2.jpg",
    title: "Pessoas que levamos para sempre",
    text: "Porque algumas pessoas tornam os dias comuns em lembranças especiais."
  },
  {
    src: "momento-3.jpg",
    title: "A nossa história em pequenos instantes",
    text: "O passado, o presente e tantas razões para sorrir quando penso em nós."
  },
  {
    src: "momento-4.jpg",
    title: "A beleza dos dias inesperados",
    text: "Até os instantes mais simples ganham outro significado quando fazem parte da nossa história."
  },
  {
    src: "momento-5.jpg",
    title: "Um sorriso que fica na memória",
    text: "Há imagens que guardam sentimentos que nenhuma legenda consegue explicar por completo."
  },
  {
    src: "momento-6.jpg",
    title: "Mais capítulos por escrever",
    text: "Ainda há tantos lugares, conversas e momentos bonitos à nossa espera."
  }
];

let current = 0;

function renderMemory() {
  const m = memories[current];
  const img = $("memoryImage");

  img.style.opacity = "0";

  setTimeout(() => {
    img.src = m.src;
    img.alt = m.title;
    img.style.opacity = "1";
  }, 140);

  $("memoryTitle").textContent = m.title;
  $("memoryText").textContent = m.text;

  $("memoryIndex").textContent =
    String(current + 1).padStart(2, "0") +
    " / " +
    String(memories.length).padStart(2, "0");

  [...$("galleryDots").children].forEach((dot, i) => {
    dot.classList.toggle("active", i === current);
  });
}

// PONTOS DA GALERIA
memories.forEach((_, i) => {
  const dot = document.createElement("button");

  dot.className = "dot" + (i === 0 ? " active" : "");
  dot.setAttribute("aria-label", "Ver fotografia " + (i + 1));

  dot.addEventListener("click", () => {
    current = i;
    renderMemory();
  });

  $("galleryDots").appendChild(dot);
});

// BOTÕES ANTERIOR E SEGUINTE
$("prevPhoto").addEventListener("click", () => {
  current = (current - 1 + memories.length) % memories.length;
  renderMemory();
});

$("nextPhoto").addEventListener("click", () => {
  current = (current + 1) % memories.length;
  renderMemory();
});

// DESLIZAR COM O DEDO NO TELEMÓVEL
let touchStart = 0;

$("memoryCard").addEventListener(
  "touchstart",
  (e) => {
    touchStart = e.changedTouches[0].screenX;
  },
  { passive: true }
);

$("memoryCard").addEventListener(
  "touchend",
  (e) => {
    const dx = e.changedTouches[0].screenX - touchStart;

    if (Math.abs(dx) > 45) {
      current =
        (current + (dx < 0 ? 1 : -1) + memories.length) %
        memories.length;

      renderMemory();
    }
  },
  { passive: true }
);

// ANIMAÇÕES AO DESCER A PÁGINA
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => {
  observer.observe(el);
});

// CORAÇÕES A FLUTUAR
function startHearts() {
  const layer = document.querySelector(".floating-hearts");

  setInterval(() => {
    const h = document.createElement("span");

    h.className = "float-heart";
    h.textContent = Math.random() > 0.35 ? "♥" : "♡";
    h.style.left = Math.random() * 100 + "%";
    h.style.fontSize = 10 + Math.random() * 17 + "px";
    h.style.animationDuration = 8 + Math.random() * 7 + "s";

    layer.appendChild(h);

    setTimeout(() => h.remove(), 16000);
  }, 650);
}
