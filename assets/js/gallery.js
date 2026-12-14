(() => {
  const CFG = window.SHOWCASE_CONFIG;
  const TPL = window.TEMPLATES;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const money = (n) =>
    new Intl.NumberFormat("es-MX", { style: "currency", currency: CFG.currency, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(n);
  const tierOrder = { basico: 0, profesional: 1, premium: 2 };
  const priceOf = (t) => CFG.tiers[t.tier].price;
  const pathOf = (t) => `templates/${t.id}/index.html`;
  const waLink = (msg) => `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(msg)}`;
  const wantMsg = (t) =>
    `Hola, me interesa la plantilla "${t.name}" (plan ${CFG.tiers[t.tier].label}, ${money(priceOf(t))}). ¿Me das más información?`;

  /* ---------- Marca y textos ---------- */
  $$("[data-brand]").forEach((el) => (el.textContent = CFG.brand));
  $("[data-tagline]").textContent = CFG.tagline;
  $("[data-year]").textContent = new Date().getFullYear();
  const mail = $("[data-mail]");
  mail.textContent = CFG.email;
  mail.href = `mailto:${CFG.email}`;
  $$("[data-wa-general]").forEach((a) => (a.href = waLink(`Hola, vi tu catálogo de plantillas y quiero una página web.`)));
  const reelItem = (t) => `<button class="reel__item" data-open="${t.id}"><img src="templates/${t.id}/img/${t.cover || "hero.jpg"}" alt="" loading="lazy"><span>${t.name}<small>${t.industry}</small></span></button>`;
  $("#reel").innerHTML = TPL.map(reelItem).join("") + TPL.map(reelItem).join("");
  $("[data-count-templates]").textContent = TPL.length;
  $("[data-count-industries]").textContent = new Set(TPL.map((t) => t.industry)).size;
  $("[data-min-price]").textContent = money(Math.min(...Object.values(CFG.tiers).map((t) => t.price)));

  /* ---------- Filtros ---------- */
  const state = { q: "", industry: "all", style: "all", tier: "all", sort: "default" };
  const count = (fn) => TPL.filter(fn).length;

  function buildChips(container, key, values, labelFn = (v) => v) {
    const all = [{ v: "all", label: "Todos", n: TPL.length }].concat(
      values.map((v) => ({ v, label: labelFn(v), n: count((t) => match(t, key, v)) }))
    );
    container.innerHTML = all
      .map((o) => `<button class="chip${o.v === state[key] ? " is-active" : ""}" data-key="${key}" data-v="${o.v}">${o.label} <small>${o.n}</small></button>`)
      .join("");
  }
  function match(t, key, v) {
    if (v === "all") return true;
    if (key === "industry") return t.industry === v;
    if (key === "style") return t.styles.includes(v);
    if (key === "tier") return t.tier === v;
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
  $("#q").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); renderGrid(); });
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
    let list = TPL.filter((t) =>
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

  /* ---------- Tarjetas ---------- */
  function renderGrid() {
    const list = filtered();
    $("#result-count").textContent = `${list.length} de ${TPL.length} plantillas`;
    $("#empty").hidden = list.length > 0;
    $("#grid").innerHTML = list.map((t) => `
      <article class="card">
        <div class="thumb" tabindex="0" data-open="${t.id}" aria-label="Ver ${t.name}">
          <span class="tier-badge" data-tier="${t.tier}">${CFG.tiers[t.tier].label}</span>
          <iframe src="${pathOf(t)}" loading="lazy" tabindex="-1" title="${t.name}" scrolling="no"></iframe>
          <div class="thumb__overlay"><span>Vista previa</span></div>
        </div>
        <div class="card__body">
          <div class="card__head">
            <div>
              <h3 class="card__title">${t.name}</h3>
              <div class="card__industry">${t.industry}</div>
            </div>
            <div class="card__price"><small>desde</small><strong>${money(priceOf(t))}</strong></div>
          </div>
          <p class="card__desc">${t.description}</p>
          <div class="swatches">${t.colors.map((c) => `<i style="background:${c}" title="${c}"></i>`).join("")}</div>
          <div class="tags">${t.styles.map((s) => `<span class="tag">${s}</span>`).join("")}<span class="tag">${t.sections.length} secciones</span></div>
          <div class="card__foot">
            <button class="btn btn--ghost btn--sm" data-open="${t.id}">Vista previa</button>
            <a class="btn btn--sm" href="${waLink(wantMsg(t))}" target="_blank" rel="noopener">La quiero</a>
          </div>
        </div>
      </article>`).join("");
    scaleThumbs();
  }

  // Escala los iframes (renderizados a 1280px) al ancho real de la miniatura
  const ro = new ResizeObserver((entries) => {
    for (const e of entries) {
      const f = e.target.querySelector("iframe");
      if (f) f.style.transform = `scale(${e.contentRect.width / 1280})`;
    }
  });
  function scaleThumbs() { $$(".thumb").forEach((el) => ro.observe(el)); }

  /* ---------- Planes ---------- */
  $("#plans").innerHTML = tiers.map((k) => {
    const t = CFG.tiers[k];
    const featured = k === "profesional";
    return `
      <div class="plan${featured ? " plan--featured" : ""}">
        ${featured ? `<span class="plan__pop">Más elegido</span>` : ""}
        <h3>${t.label}</h3>
        <div class="plan__price">${money(t.price)} <small>pago único</small></div>
        <div class="plan__meta">Entrega: ${t.delivery} · ${count((x) => x.tier === k)} plantillas</div>
        <ul>${t.features.map((f) => `<li>${f}</li>`).join("")}</ul>
        <button class="btn${featured ? "" : " btn--ghost"}" data-plan="${k}">Ver plantillas ${t.label}</button>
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

  /* ---------- Modal de vista previa ---------- */
  const modal = $("#modal");
  const frame = $("#m-frame");
  const frameWrap = $("#m-frame-wrap");
  let current = null;

  function openPreview(id, push = true) {
    const t = TPL.find((x) => x.id === id);
    if (!t) return;
    current = t;
    $("#m-name").textContent = t.name;
    $("#m-meta").textContent = `${t.industry} · ${t.styles.join(", ")} · ${CFG.tiers[t.tier].label} ${money(priceOf(t))}`;
    $("#m-open").href = pathOf(t);
    $("#m-want").href = waLink(wantMsg(t));
    frame.src = pathOf(t);
    setDevice("desktop");
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    if (push) history.replaceState(null, "", `#plantilla=${t.id}`);
  }
  function closePreview() {
    modal.hidden = true;
    frame.src = "about:blank";
    document.body.classList.remove("no-scroll");
    history.replaceState(null, "", location.pathname + location.search);
  }
  function setDevice(d) {
    frameWrap.dataset.device = d;
    $$(".devices button").forEach((b) => b.classList.toggle("is-active", b.dataset.device === d));
  }

  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]");
    if (o) openPreview(o.dataset.open);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closePreview();
    if (e.key === "Enter" && e.target.matches(".thumb")) openPreview(e.target.dataset.open);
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

  /* ---------- Inicio ---------- */
  renderChips();
  renderGrid();
  const m = location.hash.match(/plantilla=([\w-]+)/);
  if (m) openPreview(m[1], false);
})();

