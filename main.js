// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Resume viewer ----------
(() => {
  const dlg = document.getElementById("cvDialog");
  if (!dlg || typeof dlg.showModal !== "function") return; // old browsers: the link opens the PDF
  document.querySelectorAll("[data-cv]").forEach((el) =>
    el.addEventListener("click", (e) => {
      e.preventDefault();
      dlg.showModal();
    })
  );
  document.getElementById("cvClose").addEventListener("click", () => dlg.close());
  // Click on the dark area outside the panel closes it.
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
})();

// ---------- Typed phrases in the hero ----------
(() => {
  const el = document.getElementById("typed");
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const words = JSON.parse(el.dataset.words);
  let w = 0, i = words[0].length, deleting = true;
  const tick = () => {
    if (deleting) {
      i--;
      if (i <= 0) { el.textContent = ""; deleting = false; w = (w + 1) % words.length; return setTimeout(tick, 350); }
    } else {
      i++;
      if (i >= words[w].length) { deleting = true; el.textContent = words[w]; return setTimeout(tick, 2200); }
    }
    el.textContent = words[w].slice(0, i);
    setTimeout(tick, deleting ? 35 : 70);
  };
  setTimeout(tick, 2200);
})();

// ---------- Copy email ----------
(() => {
  const btn = document.getElementById("copyEmail");
  const addr = document.getElementById("emailAddr");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    const text = addr.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback: select the address so the visitor can press Ctrl/Cmd+C.
      const r = document.createRange(); r.selectNodeContents(addr);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      try { document.execCommand("copy"); } catch {}
    }
    btn.textContent = "Copied";
    btn.classList.add("is-done");
    setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("is-done"); }, 1800);
  });
})();

// ---------- Nav: border on scroll, mobile menu, active link ----------
const nav = document.getElementById("nav");
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");

addEventListener("scroll", () => nav.classList.toggle("is-scrolled", scrollY > 8), { passive: true });

toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  links.classList.toggle("is-open", !open);
});
links.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    toggle.setAttribute("aria-expanded", "false");
    links.classList.remove("is-open");
  }
});

const navMap = new Map(
  [...links.querySelectorAll('a[href^="#"]')].map((a) => [a.getAttribute("href").slice(1), a])
);
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        navMap.forEach((a) => a.classList.remove("is-active"));
        navMap.get(en.target.id)?.classList.add("is-active");
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
navMap.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

// ---------- Hero: drifting node network (cluster / neural net) ----------
(() => {
  const canvas = document.getElementById("net");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointer = { x: -9999, y: -9999 };
  let w, h, dpr, nodes = [], raf;

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(90, (w * h) / 14000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.6 + 1,
      hub: Math.random() < 0.12,
    }));
  }

  const LINK = 140;
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d = Math.hypot(dx, dy);
        if (d < LINK) {
          ctx.strokeStyle = `rgba(122,162,255,${(1 - d / LINK) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
      if (pd < 180) {
        ctx.strokeStyle = `rgba(94,234,212,${(1 - pd / 180) * 0.5})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
      }
    }
    for (const n of nodes) {
      ctx.fillStyle = n.hub ? "rgba(94,234,212,.9)" : "rgba(170,190,255,.7)";
      ctx.beginPath(); ctx.arc(n.x, n.y, n.hub ? n.r + 1.2 : n.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduce) raf = requestAnimationFrame(draw);
  }

  const hero = canvas.parentElement;
  hero.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
  });
  hero.addEventListener("pointerleave", () => { pointer.x = pointer.y = -9999; });

  // Pause when the hero is off screen.
  new IntersectionObserver(([en]) => {
    cancelAnimationFrame(raf);
    if (en.isIntersecting) draw();
  }).observe(canvas);

  addEventListener("resize", () => { resize(); if (reduce) draw(); });
  resize();
  draw();
})();
