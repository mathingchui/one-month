const CONFIG = {
  name: "Emma",
  birthday: "July 15",

  letters: [
    "Thank you for making ordinary days magical.",
    "Your smile deserves its own holiday.",
    "You make life feel softer.",
    "I hope this year gives you everything you dream about.",
    "Happy Birthday, my favorite person."
  ],

  timeline: [
    {
      title: "First Hello",
      date: "Day 1",
      icon: "👋",
      desc: "The start of something special."
    },
    {
      title: "First Call",
      date: "Day 20",
      icon: "📞",
      desc: "Hours felt like minutes."
    },
    {
      title: "First Laugh",
      date: "Day 35",
      icon: "😂",
      desc: "A memory worth keeping."
    },
    {
      title: "Favorite Memory",
      date: "Day 60",
      icon: "💖",
      desc: "One of many beautiful moments."
    },
    {
      title: "Today",
      date: "Birthday",
      icon: "🎂",
      desc: "Celebrating you."
    }
  ],

  reasons: [
    "Your kindness",
    "Your laugh",
    "Your patience",
    "Your dreams",
    "Your heart",
    "The way you care"
  ],

  wishes: [
    "May every dream find its way to you.",
    "May your smile never fade.",
    "May this year be unforgettable.",
    "You deserve happiness every day."
  ]
};

window.scrollToSection = (id) => {
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth"
  });
};

document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initHero();
  initCake();
  initLetters();
  initTimeline();
  initReasons();
  initWishes();
  initMusic();
  initEnding();
});

function initLoader() {
  const hearts = document.getElementById("loaderHearts");

  for (let i = 0; i < 15; i++) {
    const h = document.createElement("div");
    h.className = "loader-heart";
    h.textContent = "❤️";
    h.style.left = Math.random() * 220 + "px";
    h.style.animationDelay = Math.random() * 2 + "s";
    hearts.appendChild(h);
  }

  setTimeout(() => {
    loader.style.display = "none";
    mainContent.classList.remove("hidden");
    mainContent.classList.add("visible");
  }, 2500);
}

function initHero() {
  heroBirthday.textContent = CONFIG.birthday;
  heroHeading.textContent =
    `Happy Birthday, ${CONFIG.name} 🎂`;

  cakeName.textContent = CONFIG.name;
}

let blown = false;

function initCake() {
  candle.addEventListener("click", blowCandle);
  blowBtn.addEventListener("click", blowCandle);
}

function blowCandle() {
  if (blown) return;

  blown = true;
  flame.classList.add("out");

  for (let i = 0; i < 20; i++) {
    const s = document.createElement("div");

    s.className = "sparkle";
    s.textContent = "✨";

    s.style.left = "50%";
    s.style.top = "30%";

    s.style.setProperty(
      "--dx",
      (Math.random() * 200 - 100) + "px"
    );

    s.style.setProperty(
      "--dy",
      (Math.random() * 200 - 100) + "px"
    );

    sparkles.appendChild(s);

    setTimeout(() => {
      s.remove();
    }, 1000);
  }

  wishAccepted.classList.remove("hidden");
}

window.startCakeCutting = function () {
  cuttingSection.classList.remove("hidden-section");
  cuttingSection.classList.add("revealed");

  cuttingSection.scrollIntoView({
    behavior: "smooth"
  });
};

document.addEventListener("click", (e) => {
  if (
    e.target.id === "cutCake" ||
    e.target.closest("#cutCake")
  ) {
    cutCake();
  }
});

let cutDone = false;

function cutCake() {
  if (cutDone) return;

  cutDone = true;

  knifeWrap.classList.remove("hidden");

  setTimeout(() => {
    cakeWhole.classList.add("hidden");
    cakeSliced.classList.remove("hidden");

    cutBurst.classList.remove("hidden");

    for (let i = 0; i < 15; i++) {
      const b = document.createElement("div");

      b.className = "burst-item";
      b.textContent =
        Math.random() > 0.5 ? "❤️" : "🌸";

      b.style.left = "50%";
      b.style.top = "50%";

      b.style.setProperty(
        "--bx",
        (Math.random() * 250 - 125) + "px"
      );

      b.style.setProperty(
        "--by",
        (Math.random() * 250 - 125) + "px"
      );

      cutBurst.appendChild(b);
    }

    setTimeout(() => {
      lettersSection.classList.remove(
        "hidden-section"
      );

      lettersSection.classList.add("revealed");

      lettersSection.scrollIntoView({
        behavior: "smooth"
      });
    }, 1200);

  }, 500);
}
function initLetters() {
  CONFIG.letters.forEach((text, i) => {
    const env = document.createElement("div");

    env.className = "envelope";

    env.innerHTML = `
      <div class="env-body">
        <div class="env-flap"></div>
        <div class="env-seal">💌</div>
        <div class="env-letter">${text}</div>
      </div>

      <div class="env-label">
        Letter ${i + 1}
      </div>
    `;

    env.onclick = () => {
      env.classList.toggle("open");
    };

    envelopesWrap.appendChild(env);
  });
}

function initTimeline() {
  CONFIG.timeline.forEach((item) => {

    const card = document.createElement("div");

    card.className = "t-card";

    card.innerHTML = `
      <div class="t-dot"></div>

      <div class="t-icon">
        ${item.icon}
      </div>

      <div class="t-title">
        ${item.title}
      </div>

      <div class="t-date">
        ${item.date}
      </div>

      <div class="t-desc">
        ${item.desc}
      </div>
    `;

    card.onclick = () => {
      card.classList.toggle("active");
    };

    timelineTrack.appendChild(card);
  });
}

function initReasons() {

  CONFIG.reasons.forEach((reason) => {

    const card = document.createElement("div");

    card.className = "reason-card";

    card.style.setProperty(
      "--dur",
      (3 + Math.random() * 3) + "s"
    );

    card.style.setProperty(
      "--delay",
      (Math.random() * 2) + "s"
    );

    card.textContent = "❤️ " + reason;

    heartsField.appendChild(card);
  });
}

function initWishes() {

  const colors = [
    "#fffacd",
    "#ffd1dc",
    "#f5deb3",
    "#e6e6fa"
  ];

  CONFIG.wishes.forEach((wish) => {

    const note = document.createElement("div");

    note.className = "wish-note";

    note.textContent = wish;

    note.style.setProperty(
      "--rot",
      (Math.random() * 10 - 5) + "deg"
    );

    note.style.setProperty(
      "--wish-color",
      colors[
        Math.floor(
          Math.random() * colors.length
        )
      ]
    );

    wishesBoard.appendChild(note);
  });
}

/* ===========================
   MUSIC PLAYER
=========================== */

const songs = [
  {
    title: "Your Song 1",
    artist: "Artist Name",
    src: ""
  },
  {
    title: "Your Song 2",
    artist: "Artist Name",
    src: ""
  },
  {
    title: "Your Song 3",
    artist: "Artist Name",
    src: ""
  }
];

let currentSong = 0;

function initMusic() {

  renderPlaylist();

  loadSong(0);

  playPauseBtn.onclick = () => {

    if (!audioPlayer.src) return;

    if (audioPlayer.paused) {
      audioPlayer.play();
    } else {
      audioPlayer.pause();
    }
  };

  nextBtn.onclick = () => {
    loadSong(
      (currentSong + 1) % songs.length
    );
  };

  prevBtn.onclick = () => {
    loadSong(
      (currentSong - 1 + songs.length)
      % songs.length
    );
  };

  volumeSlider.oninput = (e) => {

    audioPlayer.volume =
      e.target.value / 100;

    volumeSlider.style.setProperty(
      "--vol",
      e.target.value + "%"
    );
  };

  musicBtn.onclick = () => {
    musicSection.scrollIntoView({
      behavior: "smooth"
    });
  };

  audioPlayer.onplay = () => {
    playPauseBtn.textContent = "⏸";
    vinyl.classList.add("playing");
  };

  audioPlayer.onpause = () => {
    playPauseBtn.textContent = "▶";
    vinyl.classList.remove("playing");
  };

  audioPlayer.onended = () => {
    loadSong(
      (currentSong + 1) % songs.length
    );

    if (audioPlayer.src) {
      audioPlayer.play();
    }
  };
}

function loadSong(index) {

  currentSong = index;

  const song = songs[index];

  songTitle.textContent = song.title;
  songArtist.textContent = song.artist;

  if (song.src) {
    audioPlayer.src = song.src;
  }

  document
    .querySelectorAll(".pl-item")
    .forEach((item, i) => {

      item.classList.toggle(
        "active",
        i === index
      );
    });
}

function renderPlaylist() {

  playlistWrap.innerHTML = "";

  songs.forEach((song, index) => {

    const row =
      document.createElement("div");

    row.className = "pl-item";

    row.innerHTML = `
      <div class="pl-num">
        ${index + 1}
      </div>

      <div class="pl-info">
        <div class="pl-title">
          ${song.title}
        </div>

        <div class="pl-artist">
          ${song.artist}
        </div>
      </div>
    `;

    row.onclick = () => {
      loadSong(index);
    };

    playlistWrap.appendChild(row);
  });
}
/* ===========================
   ENDING SECTION
=========================== */

function initEnding() {

  endLine1.textContent =
    "If I could give you one thing...";

  endLine2.textContent =
    "It would be the ability to see yourself through my eyes.";

  endLine3.textContent =
    `Happy Birthday ${CONFIG.name} ❤️`;

  const observer =
    new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (!entry.isIntersecting)
            return;

          setTimeout(() => {
            endLine1.classList.add(
              "visible"
            );
          }, 300);

          setTimeout(() => {
            endLine2.classList.add(
              "visible"
            );
          }, 1500);

          setTimeout(() => {
            endLine3.classList.add(
              "visible"
            );
          }, 3000);
        });
      },
      {
        threshold: 0.3
      }
    );

  observer.observe(endingSection);

  createStars();
}

/* ===========================
   STAR BACKGROUND
=========================== */

function createStars() {

  const canvas =
    document.getElementById(
      "starsCanvas"
    );

  if (!canvas) return;

  const ctx =
    canvas.getContext("2d");

  function resize() {
    canvas.width =
      canvas.offsetWidth;

    canvas.height =
      canvas.offsetHeight;
  }

  resize();

  window.addEventListener(
    "resize",
    resize
  );

  const stars = [];

  for (let i = 0; i < 150; i++) {

    stars.push({
      x:
        Math.random() *
        canvas.width,

      y:
        Math.random() *
        canvas.height,

      radius:
        Math.random() * 2,

      alpha:
        Math.random(),

      speed:
        Math.random() * 0.01
    });
  }

  function animate() {

    ctx.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    stars.forEach((star) => {

      star.alpha += star.speed;

      if (
        star.alpha >= 1 ||
        star.alpha <= 0
      ) {
        star.speed *= -1;
      }

      ctx.beginPath();

      ctx.arc(
        star.x,
        star.y,
        star.radius,
        0,
        Math.PI * 2
      );

      ctx.fillStyle =
        `rgba(255,255,255,${star.alpha})`;

      ctx.fill();
    });

    requestAnimationFrame(
      animate
    );
  }

  animate();
}

/* ===========================
   OPTIONAL MICROPHONE
=========================== */

async function enableMicBlow() {

  if (
    !navigator.mediaDevices ||
    !navigator.mediaDevices.getUserMedia
  ) {
    return;
  }

  try {

    const stream =
      await navigator
        .mediaDevices
        .getUserMedia({
          audio: true
        });

    const audioContext =
      new AudioContext();

    const analyser =
      audioContext.createAnalyser();

    const mic =
      audioContext
        .createMediaStreamSource(
          stream
        );

    mic.connect(analyser);

    analyser.fftSize = 256;

    const data =
      new Uint8Array(
        analyser.frequencyBinCount
      );

    function checkVolume() {

      if (blown) return;

      analyser.getByteFrequencyData(
        data
      );

      const volume =
        data.reduce(
          (a, b) => a + b,
          0
        ) / data.length;

      if (volume > 60) {
        blowCandle();
        return;
      }

      requestAnimationFrame(
        checkVolume
      );
    }

    checkVolume();

  } catch (err) {

    console.log(
      "Microphone access denied."
    );
  }
}

enableMicBlow();

/* ===========================
   SIMPLE HERO PARTICLES
=========================== */

(function () {

  const canvas =
    document.getElementById(
      "heroCanvas"
    );

  if (!canvas) return;

  const ctx =
    canvas.getContext("2d");

  function resize() {
    canvas.width =
      window.innerWidth;

    canvas.height =
      window.innerHeight;
  }

  resize();

  window.addEventListener(
    "resize",
    resize
  );

  const particles = [];

  for (let i = 0; i < 40; i++) {

    particles.push({
      x:
        Math.random() *
        canvas.width,

      y:
        Math.random() *
        canvas.height,

      size:
        Math.random() * 4 + 1,

      speed:
        Math.random() * 0.5 + 0.2
    });
  }

  function draw() {

    ctx.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    particles.forEach((p) => {

      p.y -= p.speed;

      if (p.y < -10) {
        p.y =
          canvas.height + 10;

        p.x =
          Math.random() *
          canvas.width;
      }

      ctx.beginPath();

      ctx.fillStyle =
        "rgba(248,200,220,0.5)";

      ctx.arc(
        p.x,
        p.y,
        p.size,
        0,
        Math.PI * 2
      );

      ctx.fill();
    });

    requestAnimationFrame(
      draw
    );
  }

  draw();

})();

/* ===========================
   REVEAL ANIMATIONS
=========================== */

const revealObserver =
  new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (
          entry.isIntersecting
        ) {
          entry.target.classList.add(
            "in-view"
          );
        }
      });
    },
    {
      threshold: 0.15
    }
  );

document
  .querySelectorAll(".section")
  .forEach((section) => {

    section.classList.add(
      "reveal"
    );

    revealObserver.observe(
      section
    );
  });

console.log(
  "🎂 Birthday website loaded successfully!"
);