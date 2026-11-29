    localStorage.setItem("theme", next);
    setIcon();
  });

  // ---------- Mobile menu ----------
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuBtn.innerHTML = navLinks.classList.contains("open")
      ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    })
  );

  // ---------- Navbar shadow, progress bar, active link ----------
  const nav = document.getElementById("nav");
  const progress = document.getElementById("progress");
  const sections = [...document.querySelectorAll("section[id]")];
  const links = [...navLinks.querySelectorAll("a")];
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 30);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    let current = "";
    sections.forEach((s) => { if (y >= s.offsetTop - 120) current = s.id; });
    links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + current));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Reveal on scroll + counters ----------
  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.dec || "0", 10);
    const start = performance.now();
    const dur = 1400;
    const step = (t) => {
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("visible");
        const num = e.target.querySelector("[data-count]");
        if (num && !num.dataset.done) { num.dataset.done = "1"; animateCount(num); }
        io.unobserve(e.target);
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 80 + "ms";
    io.observe(el);
  });

  // ---------- Typing effect ----------
  const phrases = [
    "recombinant protein expression",
    "antimicrobial resistance & biofilms",
    "PET-degrading enzymes",
    "molecular docking & drug design",
    "SNP variant analysis",
  ];
  const typedEl = document.getElementById("typed");
  let pi = 0, ci = 0, deleting = false;
  const type = () => {
    const word = phrases[pi];
    typedEl.textContent = word.slice(0, ci);
    if (!deleting && ci < word.length) { ci++; setTimeout(type, 65); }
    else if (!deleting) { deleting = true; setTimeout(type, 1600); }
    else if (ci > 0) { ci--; setTimeout(type, 30); }
    else { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(type, 300); }
  };
  type();

  // ---------- Publication filter ----------
  document.querySelectorAll(".filter").forEach((btn) =>
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.filter;
      document.querySelectorAll(".pub").forEach((p) =>
        p.classList.toggle("hide", f !== "all" && p.dataset.type !== f)
      );
    })
  );

  // ---------- Copy citation ----------
  const toast = document.getElementById("toast");
  document.querySelectorAll(".copy-cite").forEach((btn) =>
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.cite);
        toast.textContent = "Citation copied";
      } catch (e) {
        toast.textContent = "Could not copy";
      }
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 1800);
    })
  );

  // ---------- Profile photo fallback ----------
  const img = document.getElementById("profileImg");
  const fb = document.getElementById("photoFallback");
  const showFallback = () => { img.style.display = "none"; fb.style.display = "grid"; };
  img.addEventListener("error", showFallback);
  if (img.complete && img.naturalWidth === 0) showFallback();

  // ---------- Footer year ----------
  document.getElementById("year").textContent = new Date().getFullYear();
})();
