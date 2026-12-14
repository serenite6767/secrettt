/* =========================================================
   Открытка для Насти — интерактив
   ========================================================= */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---------- 1. Падающие лепестки и сердечки ---------- */
  var petalsLayer = document.getElementById("petals");
  var PETAL_CHARS = ["♥", "❀", "✿", "♥", "❀", "♡"];

  function createPetals(count) {
    if (!petalsLayer) return;

    for (var i = 0; i < count; i++) {
      var petal = document.createElement("span");
      var inner = document.createElement("span");
      var isHeart = Math.random() > 0.45;

      petal.className = "petal " + (isHeart ? "petal--heart" : "petal--flower");
      inner.textContent = PETAL_CHARS[Math.floor(Math.random() * PETAL_CHARS.length)];

      var duration = 10 + Math.random() * 12;
      var delay = -Math.random() * duration;

      petal.style.left = (Math.random() * 100).toFixed(1) + "vw";
      petal.style.fontSize = (12 + Math.random() * 20).toFixed(0) + "px";
      petal.style.opacity = (0.25 + Math.random() * 0.45).toFixed(2);
      petal.style.animationDuration = duration.toFixed(1) + "s";
      petal.style.animationDelay = delay.toFixed(1) + "s";
      inner.style.animationDuration = (2.4 + Math.random() * 3).toFixed(1) + "s";

      petal.appendChild(inner);
      petalsLayer.appendChild(petal);
    }
  }

  if (!prefersReducedMotion) {
    createPetals(20);
  }

  /* ---------- 2. Плавное появление блоков при скролле ---------- */
  var revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* ---------- 3. Салют из сердечек ---------- */
  var HEART_CHARS = ["♥", "♡", "❀", "✿"];

  function spawnHearts(count, originX, originY) {
    var x = typeof originX === "number" ? originX : window.innerWidth / 2;
    var y = typeof originY === "number" ? originY : window.innerHeight / 2;

    for (var i = 0; i < count; i++) {
      var heart = document.createElement("span");

      heart.className = "heart-pop";
      heart.textContent = HEART_CHARS[Math.floor(Math.random() * HEART_CHARS.length)];
      heart.style.left = (x + (Math.random() - 0.5) * 90).toFixed(0) + "px";
      heart.style.top = (y + (Math.random() - 0.5) * 40).toFixed(0) + "px";
      heart.style.fontSize = (14 + Math.random() * 16).toFixed(0) + "px";
      heart.style.animationDelay = (Math.random() * 0.25).toFixed(2) + "s";
      heart.style.setProperty(
        "--dx",
        ((Math.random() - 0.5) * 260).toFixed(0) + "px"
      );
      heart.style.setProperty(
        "--rot",
        ((Math.random() - 0.5) * 90).toFixed(0) + "deg"
      );

      document.body.appendChild(heart);
      window.setTimeout(function () {
        heart.remove();
      }, 2000);
    }
  }
  /* ---------- 4. Конверт и письмо ---------- */
  var envelope = document.getElementById("envelope");
  var letterCard = document.getElementById("letterCard");
  var closeLetterBtn = document.getElementById("closeLetter");
  var letterSection = document.getElementById("letter");
  var isOpening = false;

  function openEnvelope() {
    if (!envelope || !letterCard || isOpening || !letterCard.hidden) return;

    isOpening = true;
    envelope.classList.add("is-open");

    var rect = envelope.getBoundingClientRect();
    if (!prefersReducedMotion) {
      spawnHearts(10, rect.left + rect.width / 2, rect.top + rect.height * 0.45);
    }

    window.setTimeout(function () {
      envelope.classList.add("is-hidden");

      window.setTimeout(function () {
        envelope.hidden = true;
        letterCard.hidden = false;
        isOpening = false;
      }, 420);
    }, 950);
  }

  function closeEnvelope() {
    if (!envelope || !letterCard || isOpening) return;

    letterCard.hidden = true;
    envelope.hidden = false;
    envelope.classList.remove("is-hidden");

    window.setTimeout(function () {
      envelope.classList.remove("is-open");
    }, 60);

    if (letterSection) {
      letterSection.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start"
      });
    }
  }

  if (envelope) {
    envelope.addEventListener("click", openEnvelope);
    envelope.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openEnvelope();
      }
    });
  }

  if (closeLetterBtn) {
    closeLetterBtn.addEventListener("click", closeEnvelope);
  }

  /* ---------- 5. Модалка «секрет» ---------- */
  var modal = document.getElementById("secretModal");
  var openSecretBtn = document.getElementById("openSecret");
  var closeSecretBtn = document.getElementById("closeSecret");

  function openModal() {
    if (!modal) return;

    modal.hidden = false;
    document.body.classList.add("modal-open");

    if (closeSecretBtn) {
      closeSecretBtn.focus({ preventScroll: true });
    }

    if (openSecretBtn) {
      var rect = openSecretBtn.getBoundingClientRect();
      spawnHearts(16, rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
  }

  function closeModal() {
    if (!modal || modal.hidden) return;

    modal.hidden = true;
    document.body.classList.remove("modal-open");

    if (openSecretBtn) {
      openSecretBtn.focus({ preventScroll: true });
    }
  }

  if (openSecretBtn) {
    openSecretBtn.addEventListener("click", openModal);
  }

  if (closeSecretBtn) {
    closeSecretBtn.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target.hasAttribute("data-close")) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeModal();
    }
  });

})();
