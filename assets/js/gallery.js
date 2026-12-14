(() => {
  const CFG = window.SHOWCASE_CONFIG;
  const TPL = window.TEMPLATES;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // Icon helper. Icons referenced here (for tools/build.ps1):
  // #i-eye #i-message-circle #i-check #i-arrow-right
  const icon = (name, size = 16) => `<svg class="i i-${size}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  const money = (n) =>
    new Intl.NumberFormat("es-MX", { style: "currency", currency: CFG.currency, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(n);
  const tierOrder = { basico: 0, profesional: 1, premium: 2 };
  const priceOf = (t) => CFG.tiers[t.tier].price;
  const pathOf = (t) => `templates/${t.id}/index.html`;
  const waLink = (msg) => `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(msg)}`;
  const wantMsg = (t) =>
    `Hola, me interesa la plantilla "${t.name}" (plan ${CFG.tiers[t.tier].label}, ${money(priceOf(t))}). ¿Me das más información?`;

  /* ---------- Theme ---------- */
  const themeBtn = $("#theme");
  const syncThemeLabel = () =>
    themeBtn.setAttribute("aria-label", document.documentElement.dataset.theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    syncThemeLabel();
  });
  syncThemeLabel();

  /* ---------- Brand and copy ---------- */
  $$("[data-brand]").forEach((el) => (el.textContent = CFG.brand));
  $("[data-initials]").textContent = CFG.brand.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  $("[data-tagline]").textContent = CFG.tagline;
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  const mail = $("[data-mail]");
  mail.textContent = CFG.email;
  mail.href = `mailto:${CFG.email}`;
  $$("[data-wa-general]").forEach((a) => (a.href = waLink("Hola, vi tu catálogo de plantillas y quiero una página web.")));
  $("[data-count-templates]").textContent = TPL.length;
  $("[data-count-industries]").textContent = new Set(TPL.map((t) => t.industry)).size;
  $("[data-min-price]").textContent = money(Math.min(...Object.values(CFG.tiers).map((t) => t.price)));
  const days = Object.values(CFG.tiers).flatMap((t) => (t.delivery.match(/\d+/g) || []).map(Number));
  $("[data-delivery]").textContent = days.length ? `${Math.min(...days)}–${Math.max(...days)} días` : "—";

  const reelItem = (t) =>
    `<button class="reel__item" type="button" data-open="${t.id}" tabindex="-1"><img src="templates/${t.id}/img/${t.cover || "hero.jpg"}" alt="" loading="lazy"><span>${t.name}<small>${t.industry}</small></span></button>`;
  $("#reel").innerHTML = TPL.map(reelItem).join("") + TPL.map(reelItem).join("");

  /* ---------- Filters ---------- */
  const state = { q: "", industry: "all", style: "all", tier: "all", sort: "default" };
  const count = (fn) => TPL.filter(fn).length;

  function match(t, key, v) {
    if (v === "all") return true;
    if (key === "industry") return t.industry === v;
    if (key === "style") return t.styles.includes(v);
    if (key === "tier") return t.tier === v;
    return true;
  }
  function buildChips(container, key, values, labelFn = (v) => v) {
    const all = [{ v: "all", label: "Todos", n: TPL.length }].concat(
      values.map((v) => ({ v, label: labelFn(v), n: count((t) => match(t, key, v)) }))
    );
    container.innerHTML = all
      .map((o) => `<button class="chip${o.v === state[key] ? " is-active" : ""}" type="button" aria-pressed="${o.v === state[key]}" data-key="${key}" data-v="${o.v}">${o.label} <small>${o.n}</small></button>`)
      .join("");
  }

  const industries = [...new Set(TPL.map((t) => t.industry))].sort((a, b) => a.localeCompare(b, "es"));
  const styles = [...new Set(TPL.flatMap((t) => t.styles))].sort((a, b) => a.localeCompare(b, "es"));
  const tiers = Object.keys(CFG.tiers);

  function renderChips() {
    buildChips($("#f-industry"), "industry", industries);
    buildChips($("#f-style"), "style", styles);
    buildChips($("#f-tier"), "tier", tiers, (k) => `${CFG.tiers[k].label} · ${money(CFG.tiers[k].price)}`);
  }

  document.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    state[chip.dataset.key] = chip.dataset.v;
    renderChips();
    renderGrid();
  });
  $("#q").addEventListener("input", (e) => { state.q = e.target.value.trim(); renderGrid(); });
  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; renderGrid(); });
  const clear = () => {
    Object.assign(state, { q: "", industry: "all", style: "all", tier: "all" });
    $("#q").value = "";
    renderChips();
    renderGrid();
  };
  $("#clear").addEventListener("click", clear);
  $("#clear2").addEventListener("click", clear);

  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  function filtered() {
    const q = norm(state.q);
    const list = TPL.filter((t) =>
      match(t, "industry", state.industry) &&
      match(t, "style", state.style) &&
      match(t, "tier", state.tier) &&
      (!q || norm([t.name, t.industry, t.description, ...t.styles, ...t.sections].join(" ")).includes(q))
    );
    if (state.sort === "price-asc") list.sort((a, b) => tierOrder[a.tier] - tierOrder[b.tier]);
    if (state.sort === "price-desc") list.sort((a, b) => tierOrder[b.tier] - tierOrder[a.tier]);
    if (state.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "es"));
    return list;
  }

  /* ---------- Cards ---------- */
  function renderGrid() {
    const list = filtered();
    $("#result-count").textContent = `${list.length} de ${TPL.length} plantillas`;
    $("#empty").hidden = list.length > 0;
    $("#grid").innerHTML = list.map((t) => `
      <article class="card">
        <div class="thumb" tabindex="0" role="button" data-open="${t.id}" aria-label="Vista previa de ${t.name}">
          <iframe src="${pathOf(t)}" loading="lazy" tabindex="-1" title="${t.name}" scrolling="no" aria-hidden="true"></iframe>
          <div class="thumb__overlay"><span>${icon("eye")}Vista previa</span></div>
        </div>
        <div class="card__body">
          <div class="card__head">
            <div>
              <h3 class="card__title">${t.name}</h3>
              <p class="label card__industry">${t.industry}</p>
            </div>
            <p class="price"><small>Desde</small>${money(priceOf(t))}</p>
          </div>
          <p class="card__desc">${t.description}</p>
          <div class="meta">
            <span class="tier" data-tier="${t.tier}">${CFG.tiers[t.tier].label}</span>
            <span>${t.styles.join(" · ")}</span>
            <span>${t.sections.length} secciones</span>
            <span class="swatches" aria-label="Paleta">${t.colors.map((c) => `<i style="background:${c}"></i>`).join("")}</span>
          </div>
          <div class="card__foot">
            <button class="btn btn--ghost btn--sm" type="button" data-open="${t.id}">${icon("eye")}Vista previa</button>
            <a class="btn btn--accent btn--sm" href="${waLink(wantMsg(t))}" target="_blank" rel="noopener">${icon("message-circle")}La quiero</a>
          </div>
        </div>
      </article>`).join("");
    $$(".thumb").forEach((el) => {
      ro.observe(el);
      el.querySelector("iframe").addEventListener("load", () => el.classList.add("is-loaded"), { once: true });
    });
  }

  // Scale the 1280px-wide iframes to the real thumbnail width
  const ro = new ResizeObserver((entries) => {
    for (const e of entries) {
      const f = e.target.querySelector("iframe");
      if (f) f.style.transform = `scale(${e.contentRect.width / 1280})`;
    }
  });

  /* ---------- Plans ---------- */
  $("#plans").innerHTML = tiers.map((k) => {
    const t = CFG.tiers[k];
    const featured = k === "profesional";
    return `
      <div class="plan${featured ? " plan--featured" : ""}">
        <div class="plan__top"><h3>${t.label}</h3>${featured ? `<span class="plan__tag">Más elegido</span>` : ""}</div>
        <p class="plan__price">${money(t.price)} <small>pago único</small></p>
        <p class="plan__meta">Entrega en ${t.delivery} · ${count((x) => x.tier === k)} plantillas</p>
        <ul>${t.features.map((f) => `<li>${icon("check")}<span>${f}</span></li>`).join("")}</ul>
        <button class="btn ${featured ? "btn--accent" : "btn--ghost"}" type="button" data-plan="${k}">Ver plantillas ${t.label}${icon("arrow-right")}</button>
      </div>`;
  }).join("");
  $("#plans").addEventListener("click", (e) => {
    const b = e.target.closest("[data-plan]");
    if (!b) return;
    state.tier = b.dataset.plan;
    renderChips();
    renderGrid();
    $("#catalogo").scrollIntoView();
  });

  /* ---------- Preview modal ---------- */
  const modal = $("#modal");
  const frame = $("#m-frame");
  const frameWrap = $("#m-frame-wrap");
  let current = null;
  let lastFocus = null;

  function openPreview(id, push = true) {
    const t = TPL.find((x) => x.id === id);
    if (!t) return;
    current = t;
    lastFocus = document.activeElement;
    $("#m-name").textContent = t.name;
    $("#m-meta").textContent = `${t.industry} · ${t.styles.join(", ")} · ${CFG.tiers[t.tier].label} ${money(priceOf(t))}`;
    $("#m-open").href = pathOf(t);
    $("#m-want").href = waLink(wantMsg(t));
    frame.src = pathOf(t);
    setDevice("desktop");
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    $("#m-close").focus();
    if (push) history.replaceState(null, "", `#plantilla=${t.id}`);
  }
  function closePreview() {
    modal.hidden = true;
    frame.src = "about:blank";
    document.body.classList.remove("no-scroll");
    history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus) lastFocus.focus();
  }
  function setDevice(d) {
    frameWrap.dataset.device = d;
    $$(".devices button").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.device === d);
      b.setAttribute("aria-pressed", String(b.dataset.device === d));
    });
  }

  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]");
    if (o) openPreview(o.dataset.open);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closePreview();
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".thumb")) { e.preventDefault(); openPreview(e.target.dataset.open); }
  });
  $("#m-close").addEventListener("click", closePreview);
  $$(".devices button").forEach((b) => b.addEventListener("click", () => setDevice(b.dataset.device)));
  $("#m-share").addEventListener("click", async () => {
    const url = `${location.origin}${location.pathname}#plantilla=${current.id}`;
    try { await navigator.clipboard.writeText(url); toast("Enlace copiado"); }
    catch { prompt("Copia este enlace:", url); }
  });

  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(() => (el.hidden = true), 1800);
  }

  /* ---------- Init ---------- */
  renderChips();
  renderGrid();
  const m = location.hash.match(/plantilla=([\w-]+)/);
  if (m) openPreview(m[1], false);
})();
