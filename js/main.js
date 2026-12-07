/* Portfolio Joan Flatres — script unique (chargé avec defer) */
(() => {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Menu mobile ---------- */
  const burger = document.querySelector(".burger");
  const menu = document.getElementById("main-menu");
  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  };
  if (burger && menu) {
    burger.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); burger.focus(); }
    });
    // un clic en dehors du menu le referme
    document.addEventListener("click", (e) => {
      if (menu.classList.contains("is-open") && !menu.contains(e.target) && !burger.contains(e.target)) setMenu(false);
    });
    window.matchMedia("(min-width: 761px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });
  }

  /* ---------- Lien de menu actif selon la section visible ---------- */
  const links = [...document.querySelectorAll('.nav-menu a[href^="#"]')];
  const targets = links.length ? [...document.querySelectorAll("main > section")] : [];
  if (targets.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        // section sans lien dans le menu (accueil, services) : aucun lien actif
        links.forEach((a) => {
          if (a.hash === "#" + entry.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    targets.forEach((t) => io.observe(t));
  }

  /* ---------- L'œil de l'accueil : il suit le pointeur et cligne ---------- */
  const eye = document.querySelector(".eye");
  if (eye) {
    const iris = eye.querySelector(".eye__iris");
    const art = eye.closest("svg");
    const MAX_X = 24, MAX_Y = 12;           // amplitude en unités du dessin
    let frame = null;

    const look = (clientX, clientY) => {
      const box = eye.getBoundingClientRect();
      const cx = box.left + box.width / 2;
      const cy = box.top + box.height / 2;
      const dx = clientX - cx, dy = clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, dist / 260);
      iris.setAttribute("transform", `translate(${(dx / dist) * MAX_X * reach} ${(dy / dist) * MAX_Y * reach})`);
    };
    window.addEventListener("pointermove", (e) => {
      if (frame) return;
      frame = requestAnimationFrame(() => { look(e.clientX, e.clientY); frame = null; });
    }, { passive: true });

    const blink = () => {
      eye.classList.remove("is-blinking");
      void eye.getBoundingClientRect();     // relance l'animation
      eye.classList.add("is-blinking");
    };
    eye.addEventListener("animationend", () => eye.classList.remove("is-blinking"));
    art.addEventListener("click", blink);

    if (!reduceMotion) {
      const schedule = () => setTimeout(() => {
        if (!document.hidden) blink();
        schedule();
      }, 3500 + Math.random() * 4000);
      schedule();
    }
  }

  /* ---------- Visionneuse d'images (études de cas) ---------- */
  const zoomables = document.querySelectorAll(".zoomable");
  if (zoomables.length && typeof HTMLDialogElement === "function") {
    const dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.setAttribute("aria-label", "Image agrandie");
    dialog.innerHTML = '<button type="button" class="lightbox__close" aria-label="Fermer">×</button><img alt="">';
    document.body.appendChild(dialog);
    const big = dialog.querySelector("img");
    zoomables.forEach((btn) => btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      dialog.showModal();
    }));
    dialog.querySelector(".lightbox__close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  }

  /* ---------- Formulaire de contact (Web3Forms) ---------- */
  const form = document.getElementById("contact-form");
  if (form) {
    const status = form.querySelector(".form__status");
    const submit = form.querySelector('button[type="submit"]');
    const key = form.querySelector('input[name="access_key"]');
    const EMAIL = "flatresjoan@gmail.com";

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);

      // Clé Web3Forms pas encore configurée : on ouvre la messagerie du visiteur
      if (!key || key.value.startsWith("REMPLACER")) {
        const body = `${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`;
        status.textContent = `Votre messagerie s'ouvre. Si rien ne se passe, écrivez à ${EMAIL}.`;
        location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Contact depuis le portfolio")}&body=${encodeURIComponent(body)}`;
        return;
      }

      submit.disabled = true;
      submit.textContent = "Envoi…";
      status.textContent = "";
      try {
        const res = await fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: data });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || json.success === false) throw new Error(json.message || res.status);
        form.reset();
        status.textContent = "Message envoyé. Je vous réponds au plus vite.";
      } catch {
        status.textContent = `Le message n'est pas parti. Écrivez-moi directement à ${EMAIL}.`;
      } finally {
        submit.disabled = false;
        submit.textContent = "Envoyer le message";
      }
    });
  }

  /* ---------- Année du pied de page ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
