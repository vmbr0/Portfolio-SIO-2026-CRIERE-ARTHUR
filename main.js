/* Portfolio Arthur CRIERE — interactions et animations.
   Le contenu est visible par défaut : les états de départ des animations ne sont posés que par ce script. */
(() => {
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined";
  const animate = hasGsap && !reduce;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const isHome = document.body.classList.contains("page-home");

  if (hasGsap) {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    gsap.defaults({ ease: "expo.out" });
  }

  /* ---------- Défilement doux ---------- */
  let lenis = null;
  if (animate && window.Lenis) {
    lenis = new Lenis({ lerp: 0.11, anchors: { offset: -80 } });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$("[data-top]").forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      $("#main")?.focus({ preventScroll: true });
    }),
  );

  /* ---------- Barre de progression de lecture ---------- */
  const header = $(".site-header");
  const updateProgress = () => {
    const max = root.scrollHeight - innerHeight;
    header?.style.setProperty("--progress", max > 0 ? (scrollY / max).toFixed(4) : 0);
  };
  addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  /* ---------- Transition de titre entre l'accueil et une fiche ---------- */
  addEventListener("pageswap", (e) => {
    const url = e.activation?.entry?.url;
    $$(".unit-link").forEach((a) => {
      $(".unit-title", a).style.viewTransitionName = a.href === url ? "project-title" : "none";
    });
  });
  addEventListener("pagereveal", () => {
    const from = window.navigation?.activation?.from?.url;
    $$(".unit-link").forEach((a) => {
      $(".unit-title", a).style.viewTransitionName = a.href === from ? "project-title" : "none";
    });
  });

  /* ---------- Titres découpés (SplitText) ---------- */
  const splitReveal = (el, opts = {}) => {
    if (!animate) return null;
    const split = SplitText.create(el, { type: "lines,words", mask: "lines", linesClass: "split-line" });
    return gsap.from(split.words, {
      yPercent: 110,
      duration: 1.1,
      stagger: 0.06,
      ...opts,
    });
  };

  /* ---------- Révélations génériques ---------- */
  const reveal = () => {
    if (!animate) return;
    $$("[data-split]").forEach((el) => {
      if (el.closest(".hero") || el.closest(".detail-hero") || el.closest(".notfound")) return;
      splitReveal(el, { scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });
    gsap.set("[data-reveal]", { autoAlpha: 0, y: 28 });
    ScrollTrigger.batch("[data-reveal]", {
      start: "top 92%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, stagger: { each: 0.07, from: "start" }, overwrite: true }),
    });
    $$("[data-prose]").forEach((prose) => {
      const items = [...prose.children];
      gsap.set(items, { autoAlpha: 0, y: 22 });
      ScrollTrigger.batch(items, {
        start: "top 92%",
        once: true,
        onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.06, overwrite: true }),
      });
    });
    // Pied de page : la plaque se grave en entrant
    const fname = $(".footer-name");
    if (fname) {
      gsap.fromTo(
        fname,
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: fname, start: "top 92%", once: true } },
      );
    }
  };

  /* ---------- Accueil : héros ---------- */
  const visual = $("[data-visual]");
  let runTrace = () => {};
  if (visual) {
    const expandButton = $(".explode", visual);
    expandButton.addEventListener("click", () => {
      const expanded = visual.classList.toggle("expanded");
      expandButton.setAttribute("aria-pressed", String(expanded));
    });
    visual.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || reduce) return;
      const r = visual.getBoundingClientRect();
      visual.style.setProperty("--tilt-y", ((e.clientX - r.left) / r.width - 0.5) * 10 + "deg");
      visual.style.setProperty("--tilt-x", (0.5 - (e.clientY - r.top) / r.height) * 7 + "deg");
    });
    visual.addEventListener("pointerleave", () => {
      visual.style.removeProperty("--tilt-x");
      visual.style.removeProperty("--tilt-y");
    });

    const traceButton = $(".trace", visual);
    const traceStatus = $(".trace-status", visual);
    let timers = [];
    runTrace = () => {
      timers.forEach(clearTimeout);
      timers = [];
      visual.classList.remove("tracing");
      if (reduce) {
        traceStatus.textContent = "DNS résolu · connexion HTTPS établie · réponse HTTP 200 (simulation)";
        return;
      }
      void visual.offsetWidth;
      visual.classList.add("tracing");
      $("#sendpacket", visual)?.beginElement();
      traceStatus.textContent = "Simulation · résolution du nom par DNS";
      [
        [800, "Simulation · connexion HTTPS au serveur web"],
        [1700, "Simulation · traitement de la requête"],
        [2500, "Simulation terminée · réponse HTTP 200 OK"],
      ].forEach(([delay, msg]) =>
        timers.push(
          setTimeout(() => {
            traceStatus.textContent = msg;
            if (delay === 2500) visual.classList.remove("tracing");
          }, delay),
        ),
      );
    };
    traceButton.addEventListener("click", runTrace);
  }

  const heroIntro = () => {
    const hero = $(".hero");
    if (!hero) return;
    if (!animate) return;
    const title = $("h1", hero);
    const split = SplitText.create(title, { type: "chars", mask: "chars" });
    const tl = gsap.timeline({ delay: 0.15 });
    tl.from(split.chars, { yPercent: 120, duration: 1.2, stagger: 0.035 })
      .from("[data-intro]", { autoAlpha: 0, y: 24, duration: 1, stagger: 0.09 }, 0.35)
      .from(visual, { clipPath: "inset(0 0 100% 0 round 20px)", duration: 1.3, ease: "expo.inOut" }, 0.1)
      .from(
        $$(".unit .assembly", visual).reverse(),
        { y: -70, autoAlpha: 0, duration: 1.1, stagger: 0.14 },
        0.75,
      )
      .from($$("polyline:not(.pulse)", $(".machine", visual)).slice(0, 24), { autoAlpha: 0, duration: 0.6, stagger: 0.015 }, 0.9)
      .from($$(".visual-head, .visual-foot", visual), { autoAlpha: 0, duration: 0.6 }, 1.2)
      .add(() => runTrace(), 2.0);

    // En quittant le héros, la baie s'éclate et s'éloigne
    gsap
      .timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.8 } })
      .to($(".u2 .assembly", visual), { y: -40 }, 0)
      .to($(".u0 .assembly", visual), { y: 36 }, 0)
      .to(visual, { yPercent: 12, scale: 0.94, autoAlpha: 0.35, ease: "none" }, 0)
      .to($(".hero-text"), { yPercent: -10, autoAlpha: 0.2, ease: "none" }, 0);
  };

  /* ---------- Détail : entrée ---------- */
  const detailIntro = () => {
    const dh = $(".detail-hero") || $(".notfound");
    if (!dh || !animate) return;
    const title = $("h1", dh);
    const split = SplitText.create(title, { type: "lines,words", mask: "lines" });
    const tl = gsap.timeline({ delay: 0.1 });
    tl.from(split.words, { yPercent: 115, duration: 1.1, stagger: 0.05 })
      .from($$("[data-intro], .backlink, .code, .terminal, .lede, .hero-actions", dh), { autoAlpha: 0, y: 20, duration: 0.9, stagger: 0.08 }, 0.25);
    const lab = $("[data-reveal-lab]");
    if (lab) {
      tl.from(lab, { clipPath: "inset(0 0 100% 0 round 16px)", y: 30, duration: 1.2, ease: "expo.inOut" }, 0.45);
    }
  };

  /* ---------- Filtre des projets ---------- */
  const filterButtons = $$("[data-filter]");
  const items = $$(".rack > li");
  const filterStatus = $("#filter-status");
  filterButtons.forEach((button) =>
    button.addEventListener("click", () => {
      const f = button.dataset.filter;
      filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      let shown = 0;
      const visible = [];
      items.forEach((li) => {
        li.hidden = f !== "Tous" && f !== li.dataset.type;
        if (!li.hidden) {
          shown++;
          visible.push(li);
        }
      });
      if (filterStatus) filterStatus.textContent = `${shown} projet${shown > 1 ? "s" : ""} affiché${shown > 1 ? "s" : ""}`;
      if (animate) {
        gsap.fromTo(visible, { autoAlpha: 0, x: -16 }, { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.05, overwrite: true });
        ScrollTrigger.refresh();
      }
      const first = visible[0] && $(".unit-link", visible[0]);
      if (first) showPreview(first);
    }),
  );

  /* ---------- Console d'aperçu ---------- */
  const consoleView = $("[data-console]");
  const consoleId = $("[data-console-id]");
  let currentPreview = "p-0";
  const showPreview = (link) => {
    if (!consoleView) return;
    const id = link.dataset.preview;
    $$(".unit-link").forEach((a) => a.classList.toggle("is-active", a === link));
    if (id === currentPreview) return;
    currentPreview = id;
    const tpl = document.getElementById(id);
    if (!tpl) return;
    const n = String(Number(id.slice(2)) + 1).padStart(2, "0");
    if (consoleId) consoleId.textContent = `unité ${n}`;
    const swap = () => {
      consoleView.replaceChildren(tpl.content.cloneNode(true));
      if (animate) {
        gsap.fromTo($(".console-screen", consoleView), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.7, ease: "expo.inOut" });
        gsap.from($(".console-body", consoleView).children, { autoAlpha: 0, y: 12, duration: 0.6, stagger: 0.04, delay: 0.15 });
      }
    };
    if (animate) {
      gsap.killTweensOf(consoleView.querySelectorAll("*"));
      gsap.to(consoleView, { autoAlpha: 0.25, duration: 0.12, onComplete: () => { swap(); gsap.to(consoleView, { autoAlpha: 1, duration: 0.2 }); } });
    } else swap();
  };
  if (consoleView && matchMedia("(min-width: 981px)").matches) {
    $$(".unit-link").forEach((a) => {
      a.addEventListener("pointerenter", () => showPreview(a));
      a.addEventListener("focus", () => showPreview(a));
    });
  }

  /* ---------- Matrice : les ports s'allument ---------- */
  const matrix = $(".matrix");
  if (matrix && animate) {
    matrix.classList.add("is-booting");
    const rows = $$("tbody tr", matrix);
    ScrollTrigger.create({
      trigger: matrix,
      start: "top 75%",
      once: true,
      onEnter: () => {
        matrix.classList.remove("is-booting");
        rows.forEach((tr, r) =>
          $$(".yes .port", tr).forEach((p, c) => setTimeout(() => p.classList.add("on"), r * 110 + c * 45)),
        );
        gsap.from(rows, { autoAlpha: 0.3, duration: 0.8, stagger: 0.08 });
      },
    });
  }

  /* ---------- Câbles du parcours ---------- */
  if (animate) {
    $$(".cable").forEach((cable) => {
      const wire = $(".wire", cable);
      const vertical = matchMedia("(max-width: 760px)").matches;
      gsap.fromTo(
        wire,
        { [vertical ? "scaleY" : "scaleX"]: 0 },
        { [vertical ? "scaleY" : "scaleX"]: 1, ease: "none", scrollTrigger: { trigger: cable, start: "top 80%", end: "bottom 60%", scrub: 0.6 } },
      );
    });
  }

  /* ---------- Rail traceroute ---------- */
  const rail = $(".trace-rail");
  if (rail && hasGsap) {
    const links = $$("a", rail);
    const sections = links.map((a) => $(a.getAttribute("href")));
    const fill = $(".rail-fill", rail);
    let current = -1;
    const setCurrent = () => {
      const line = innerHeight * 0.55;
      let i = -1;
      sections.forEach((sec, j) => {
        if (sec.getBoundingClientRect().top <= line) i = j;
      });
      if (root.scrollHeight - innerHeight - scrollY < 4) i = sections.length - 1;
      if (i === current) return;
      current = i;
      links.forEach((l, j) => {
        l.classList.toggle("is-current", j === i);
        l.classList.toggle("is-passed", j < i);
        if (j === i) l.setAttribute("aria-current", "location");
        else l.removeAttribute("aria-current");
      });
    };
    addEventListener("scroll", setCurrent, { passive: true });
    setCurrent();
    ScrollTrigger.create({
      trigger: sections[0],
      endTrigger: sections[sections.length - 1],
      start: "top 55%",
      end: "top 55%",
      onUpdate: (self) => fill.style.setProperty("--rail", self.progress.toFixed(3)),
    });
    gsap.set(rail, { autoAlpha: 0 });
    ScrollTrigger.create({
      trigger: sections[0],
      start: "top 85%",
      onEnter: () => gsap.to(rail, { autoAlpha: 1, duration: 0.6 }),
      onLeaveBack: () => gsap.to(rail, { autoAlpha: 0, duration: 0.3 }),
    });
  }

  /* ---------- Bandeau : glisse avec le défilement ---------- */
  const ticker = $(".ticker");
  if (ticker && animate) {
    const track = $(".ticker-track", ticker);
    gsap.fromTo(
      track,
      { x: 0 },
      { x: () => -(track.scrollWidth / 2 - ticker.clientWidth * 0.2), ease: "none", scrollTrigger: { trigger: ticker, start: "top bottom", end: "bottom top", scrub: 0.8, invalidateOnRefresh: true } },
    );
  }

  /* ---------- Lancement ---------- */
  const start = () => {
    root.classList.remove("preload");
    if (isHome) heroIntro();
    else detailIntro();
    reveal();
    if (hasGsap) ScrollTrigger.refresh();
  };
  if (document.fonts?.ready) document.fonts.ready.then(start);
  else start();
})();
