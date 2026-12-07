/* ПОСЛЕ ТЕБЯ — главная: подборка, тест, параллакс, подписка. */
(function () {
  "use strict";
  const PT = window.PT;
  if (!PT) return;
  const { $, $$, byId, renderProducts, bottleSVG, collectionOf, formatPrice, toast } = PT;

  function initFeatured() {
    const grid = $("#featured-grid");
    if (!grid) return;
    renderProducts(grid, [byId("apres-minuit"), byId("silk-no-2"), byId("eclipse")]);
  }

  function initQuiz() {
    const card = $("#quiz-card");
    if (!card) return;
    const steps = $$(".quiz-step", card);
    const result = $("#quiz-result");
    const bar = $("#quiz-bar");
    const count = $("#quiz-count");
    const back = $("#quiz-back");
    const answers = [null, null, null];
    let step = 0;

    function paint() {
      steps.forEach((s, i) => s.classList.toggle("is-active", i === step));
      count.textContent = `0${step + 1} / 03`;
      bar.style.transform = `scaleX(${(step + 1) / 3})`;
      back.hidden = step === 0;
      result.classList.remove("is-active");
    }

    function score() {
      const scores = window.PRODUCTS.map((p) => {
        let s = 0;
        if (p.collection === answers[0]) s += 4;
        if (p.mood.indexOf(answers[1]) > -1) s += 3;
        if (p.mood.indexOf(answers[2]) > -1) s += 2;
        if (p.mood.indexOf(answers[0]) > -1) s += 1;
        return { p, s };
      });
      scores.sort((a, b) => b.s - a.s || b.p.year - a.p.year);
      return scores[0].p;
    }

    function showResult() {
      const p = score();
      const c = collectionOf(p);
      steps.forEach((s) => s.classList.remove("is-active"));
      back.hidden = true;
      count.textContent = "Ваш след";
      bar.style.transform = "scaleX(1)";
      result.style.setProperty("--bg", p.bottle.bg);
      result.style.setProperty("--glow", p.bottle.glow);
      result.innerHTML = `
        <div class="quiz-result-visual">${p.photo ? `<img class="quiz-photo" src="${p.photo}" alt="${PT.esc(p.photoAlt || p.name)}" style="object-position:${p.photoPos || "50% 50%"}">` : bottleSVG(p, "result-bottle")}</div>
        <div>
          <p class="eyebrow">${PT.esc(c.roman)} · ${PT.esc(c.name)}</p>
          <h3>${PT.esc(p.name)}</h3>
          <p class="qtag">${PT.esc(p.tagline)} · ${formatPrice(p.price100)} / 100 мл</p>
          <p class="qdesc">${PT.esc(p.desc)}</p>
          <div class="qactions">
            <button class="btn btn-solid" type="button" data-open-product="${p.id}">Открыть аромат</button>
            <button class="link-underline" type="button" id="quiz-reset">Пройти заново</button>
          </div>
        </div>`;
      result.classList.add("is-active");
      $("#quiz-reset").addEventListener("click", () => {
        answers.fill(null);
        $$(".quiz-opt", card).forEach((b) => { b.classList.remove("is-picked"); b.setAttribute("aria-pressed", "false"); });
        step = 0;
        result.classList.remove("is-active");
        paint();
      });
    }

    $$(".quiz-opt", card).forEach((btn) => btn.addEventListener("click", () => {
      const q = Number(btn.dataset.q);
      answers[q] = btn.dataset.v;
      $$(`.quiz-opt[data-q="${q}"]`, card).forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-picked", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      if (q < 2) setTimeout(() => { step = q + 1; paint(); }, 240);
      else setTimeout(showResult, 300);
    }));
    back.addEventListener("click", () => { if (step > 0) { step--; paint(); } });

    paint();
  }

  function initNewsletter() {
    const form = $("#newsletter-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      if (!input.checkValidity()) { input.reportValidity(); return; }
      form.hidden = true;
      $("#newsletter-ok").hidden = false;
      toast("Подписка оформлена — это демо");
    });
  }

  function initConsult() {
    $$("[data-consult]").forEach((btn) => btn.addEventListener("click", () => {
      toast("Заявка на консультацию — демо. Позвоните: +7 812 123-45-67");
    }));
  }

  function initParallax() {
    const img = $(".hero-bg img");
    if (!img || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = null;
    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        img.style.transform = `translate3d(0, ${y * 0.12}px, 0) scale(1.04)`;
        raf = null;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  initFeatured();
  initQuiz();
  initNewsletter();
  initConsult();
  initParallax();
})();
