/* =========================================================
   Adota Franca — comportamento das páginas
   ========================================================= */

/* ---------- Armazenamento local (navegador) ---------- */
const Store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem("adota:" + key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem("adota:" + key, JSON.stringify(value)); } catch { /* modo privado */ }
  },
};

/* Animais de demonstração + animais divulgados pelos visitantes */
function allPets() { return [...Store.get("cadastrados", []), ...PETS_BASE]; }
function findPet(id) { return allPets().find((p) => p.id === id); }

const LABEL = {
  especie: { cao: "Cachorro", gato: "Gato" },
  sexo: { macho: "Macho", femea: "Fêmea" },
  porte: { pequeno: "Pequeno", medio: "Médio", grande: "Grande" },
  faixa: { filhote: "Filhote", adulto: "Adulto", idoso: "Idoso" },
};

/* ---------- Ícones ---------- */
const ICON = {
  paw: `<svg viewBox="0 0 24 24" fill="#fff"><ellipse cx="12" cy="16" rx="5" ry="4.2"/><circle cx="5.5" cy="10.5" r="2.2"/><circle cx="9.3" cy="6.3" r="2.2"/><circle cx="14.7" cy="6.3" r="2.2"/><circle cx="18.5" cy="10.5" r="2.2"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-9.3-9.2C1.4 7.4 3.6 4 7 4c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8C19.5 15.4 12 20 12 20z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  filter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>`,
};

/* ---------- Cabeçalho e rodapé (iguais em todas as páginas) ---------- */
function renderLayout() {
  const page = document.body.dataset.page;
  const link = (href, text, key) => `<a href="${href}" ${page === key ? 'aria-current="page"' : ""}>${text}</a>`;

  document.getElementById("header").innerHTML = `
    <div class="container header__inner">
      <a href="index.html" class="logo" aria-label="Adota Franca — início">
        <span class="logo__mark">${ICON.paw}</span><span>Adota<em>Franca</em></span>
      </a>
      <button class="nav__toggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="nav">${ICON.menu}</button>
      <nav class="nav" id="nav" aria-label="Principal">
        ${link("index.html", "Início", "home")}
        ${link("adotar.html", "Quero adotar", "adotar")}
        ${link("guia.html", "Guia do tutor", "guia")}
        ${link("sobre.html", "Sobre o projeto", "sobre")}
        <a href="divulgar.html" class="btn btn--primary btn--sm">Divulgar um animal</a>
      </nav>
    </div>`;

  document.getElementById("footer").innerHTML = `
    <div class="container">
      <div class="footer__grid">
        <div>
          <a href="index.html" class="logo"><span class="logo__mark">${ICON.paw}</span><span>Adota<em>Franca</em></span></a>
          <p>Conectando quem resgata com quem quer adotar em Franca/SP. Adoção responsável, gratuita e com acompanhamento.</p>
        </div>
        <div><h4>Adoção</h4><ul>
          <li><a href="adotar.html">Animais disponíveis</a></li>
          <li><a href="adotar.html?especie=cao">Cachorros</a></li>
          <li><a href="adotar.html?especie=gato">Gatos</a></li>
          <li><a href="adotar.html?fav=1">Meus favoritos</a></li>
        </ul></div>
        <div><h4>Aprenda</h4><ul>
          <li><a href="guia.html">Guia do tutor</a></li>
          <li><a href="guia.html#checklist">Checklist de adoção</a></li>
          <li><a href="guia.html#faq">Perguntas frequentes</a></li>
        </ul></div>
        <div><h4>Protetores</h4><ul>
          <li><a href="divulgar.html">Divulgar um animal</a></li>
          <li><a href="sobre.html">Sobre o projeto</a></li>
        </ul></div>
      </div>
      <div class="footer__bottom">
        <span>© ${new Date().getFullYear()} Adota Franca · Projeto Interdisciplinar I — Fatec Franca “Dr. Thomaz Novelino”</span>
        <span>Animais e protetores exibidos são dados de demonstração.</span>
      </div>
    </div>`;

  const toggle = document.querySelector(".nav__toggle");
  const nav = document.getElementById("nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });

  const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- Favoritos ---------- */
function isFav(id) { return Store.get("favoritos", []).includes(id); }
function toggleFav(id) {
  const favs = Store.get("favoritos", []);
  const i = favs.indexOf(id);
  i >= 0 ? favs.splice(i, 1) : favs.push(id);
  Store.set("favoritos", favs);
  return i < 0;
}

/* ---------- Card de animal ---------- */
function petCard(p) {
  const tag = p.faixa === "filhote" ? "Filhote" : p.faixa === "idoso" ? "Melhor idade" : LABEL.especie[p.especie];
  return `
    <a class="pet-card" href="animal.html?id=${encodeURIComponent(p.id)}">
      <div class="pet-card__img">
        ${petArt(p, { uid: "-card" })}
        <span class="pet-card__tag">${tag}</span>
        <button class="pet-card__fav ${isFav(p.id) ? "is-on" : ""}" data-fav="${p.id}"
          aria-label="${isFav(p.id) ? "Remover dos" : "Adicionar aos"} favoritos: ${p.nome}">${ICON.heart}</button>
      </div>
      <div class="pet-card__body">
        <div class="pet-card__top">
          <h3 class="pet-card__name">${p.nome}</h3>
          <span class="pet-card__place">${ICON.pin}${p.regiao}</span>
        </div>
        <div class="chips">
          <span class="chip">${LABEL.sexo[p.sexo]}</span>
          <span class="chip">${p.idade}</span>
          <span class="chip">Porte ${LABEL.porte[p.porte].toLowerCase()}</span>
          ${p.castrado ? '<span class="chip chip--green">Castrado(a)</span>' : ""}
        </div>
      </div>
    </a>`;
}

function bindFavButtons(root, onChange) {
  root.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-fav]");
    if (!btn) return;
    e.preventDefault();
    const on = toggleFav(btn.dataset.fav);
    btn.classList.toggle("is-on", on);
    btn.setAttribute("aria-label", `${on ? "Remover dos" : "Adicionar aos"} favoritos`);
    toast(on ? "Adicionado aos favoritos ❤" : "Removido dos favoritos");
    onChange && onChange();
  });
}

/* ---------- Toast ---------- */
function toast(msg) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast"; el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("is-show"), 2600);
}

/* ---------- Animação ao rolar ---------- */
function observeReveal() {
  const els = [...document.querySelectorAll(".reveal:not(.is-visible)")];
  // O que já está na tela aparece na hora; o resto anima ao rolar
  els.forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible"); });
  if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-visible")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}

/* ---------- Validação de formulários ---------- */
function validate(form) {
  let ok = true;
  form.querySelectorAll("[required]").forEach((input) => {
    const field = input.closest(".field") || input.closest(".check-line");
    let valid = input.type === "checkbox" ? input.checked : input.value.trim() !== "";
    if (valid && input.type === "email") valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
    if (valid && input.dataset.phone !== undefined) valid = input.value.replace(/\D/g, "").length >= 10;
    field && field.classList.toggle("has-error", !valid);
    if (!valid && ok) { input.focus(); ok = false; }
  });
  return ok;
}

function maskPhone(input) {
  input.addEventListener("input", () => {
    const d = input.value.replace(/\D/g, "").slice(0, 11);
    let out = d;
    if (d.length > 2) out = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length > 7) out = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
    input.value = out;
  });
}

/* =========================================================
   Páginas
   ========================================================= */

/* ---------- Início ---------- */
function initHome() {
  const pets = allPets();
  const featured = ["caramelo", "luna", "pipoca", "nino"].map(findPet).filter(Boolean);
  document.getElementById("featured").innerHTML = featured.map(petCard).join("");
  bindFavButtons(document.getElementById("featured"));

  document.getElementById("hero-a").innerHTML = petArt(findPet("caramelo"), { uid: "-ha" });
  document.getElementById("hero-b").innerHTML = petArt(findPet("frajola"), { uid: "-hb" });
  document.getElementById("hero-avatars").innerHTML = ["mel", "amora", "thor", "biscoito"]
    .map((id) => `<span>${petArt(findPet(id), { uid: "-av" })}</span>`).join("");

  const protetores = new Set(pets.map((p) => p.protetor));
  setCount("stat-total", pets.length);
  setCount("stat-caes", pets.filter((p) => p.especie === "cao").length);
  setCount("stat-gatos", pets.filter((p) => p.especie === "gato").length);
  setCount("stat-protetores", protetores.size);
}

function setCount(id, value) {
  const el = document.getElementById(id);
  if (!el) return;
  let n = 0;
  const step = Math.max(1, Math.ceil(value / 20));
  const tick = () => { n = Math.min(value, n + step); el.textContent = n; if (n < value) requestAnimationFrame(tick); };
  tick();
}

/* ---------- Adotar (lista com filtros) ---------- */
function initAdotar() {
  const form = document.getElementById("filters");
  const grid = document.getElementById("pet-grid");
  const count = document.getElementById("result-count");
  const search = document.getElementById("q");
  const sort = document.getElementById("sort");
  const params = new URLSearchParams(location.search);

  // Aplica filtros vindos da URL (ex.: adotar.html?especie=gato)
  ["especie", "porte", "faixa", "sexo"].forEach((k) => {
    const v = params.get(k);
    if (v) { const r = form.querySelector(`input[name="${k}"][value="${v}"]`); if (r) r.checked = true; }
  });
  if (params.get("fav")) form.querySelector('input[name="fav"]').checked = true;

  function render() {
    const f = new FormData(form);
    const q = search.value.trim().toLowerCase();
    let list = allPets().filter((p) =>
      ["especie", "porte", "faixa", "sexo"].every((k) => !f.get(k) || f.get(k) === "todos" || p[k] === f.get(k)) &&
      (!f.get("criancas") || p.convive.criancas) &&
      (!f.get("castrado") || p.castrado) &&
      (!f.get("fav") || isFav(p.id)) &&
      (!q || `${p.nome} ${p.regiao} ${p.descricao}`.toLowerCase().includes(q))
    );
    const order = { filhote: 0, adulto: 1, idoso: 2 };
    if (sort.value === "nome") list.sort((a, b) => a.nome.localeCompare(b.nome));
    if (sort.value === "jovens") list.sort((a, b) => order[a.faixa] - order[b.faixa]);
    if (sort.value === "idosos") list.sort((a, b) => order[b.faixa] - order[a.faixa]);

    count.textContent = `${list.length} ${list.length === 1 ? "animal encontrado" : "animais encontrados"}`;
    grid.innerHTML = list.length ? list.map(petCard).join("") : `
      <div class="empty" style="grid-column:1/-1">
        <div>🐾</div><h3>Nenhum animal com esses filtros</h3>
        <p class="lead" style="margin-inline:auto">Tente remover algum filtro. Novos animais chegam toda semana!</p>
        <button class="btn btn--ghost" type="button" data-clear>Limpar filtros</button>
      </div>`;
    observeReveal();
  }

  const clear = () => { form.reset(); search.value = ""; history.replaceState(null, "", "adotar.html"); render(); };
  form.addEventListener("change", render);
  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  document.getElementById("clear").addEventListener("click", clear);
  grid.addEventListener("click", (e) => { if (e.target.closest("[data-clear]")) clear(); });
  bindFavButtons(grid, () => { if (form.querySelector('input[name="fav"]').checked) render(); });

  const toggle = document.querySelector(".filters-toggle");
  toggle.addEventListener("click", () => {
    const open = form.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  render();
}

/* ---------- Página de um animal ---------- */
function initAnimal() {
  const id = new URLSearchParams(location.search).get("id");
  const p = findPet(id);
  const root = document.getElementById("pet");
  if (!p) {
    root.innerHTML = `<div class="empty" style="margin:60px 0"><div>🔎</div><h2>Animal não encontrado</h2>
      <p>Ele pode já ter sido adotado! 🎉</p><a class="btn btn--primary" href="adotar.html">Ver outros animais</a></div>`;
    return;
  }
  document.title = `${p.nome} para adoção · Adota Franca`;
  const prot = PROTETORES[p.protetor] || p.protetorInfo || { nome: "Protetor(a)", tipo: "Independente" };
  const yes = (v, txt) => `<li class="${v ? "" : "no"}">${v ? txt.charAt(0).toUpperCase() + txt.slice(1) : "Ainda não " + txt}</li>`;
  const conv = (v, txt) => `<li class="${v ? "" : "no"}">${v ? "Convive bem com" : "Melhor sem"} ${txt}</li>`;

  root.innerHTML = `
    <nav class="breadcrumb" aria-label="Você está em"><a href="index.html">Início</a> / <a href="adotar.html">Quero adotar</a> / ${p.nome}</nav>
    <div class="pet-detail">
      <div class="pet-detail__art">${petArt(p, { uid: "-detail" })}</div>
      <div>
        <span class="eyebrow">${LABEL.especie[p.especie]} · ${p.regiao}</span>
        <h1>Oi, eu sou ${p.sexo === "femea" ? "a" : "o"} <span class="hl">${p.nome}</span>!</h1>
        <p class="lead">${p.descricao}</p>
        <div class="pet-facts">
          <div><small>Idade</small><b>${p.idade}</b></div>
          <div><small>Porte</small><b>${LABEL.porte[p.porte]}</b></div>
          <div><small>Sexo</small><b>${LABEL.sexo[p.sexo]}</b></div>
        </div>
        <ul class="checks">
          ${yes(p.vacinado, "vacinado(a)")}${yes(p.castrado, "castrado(a)")}${yes(p.vermifugado, "vermifugado(a)")}
          <li>Energia: ${p.energia}</li>
          ${conv(p.convive.criancas, "crianças")}${conv(p.convive.caes, "cães")}${conv(p.convive.gatos, "gatos")}
        </ul>
        <div class="protector">
          <div class="protector__ico">${prot.nome.charAt(0)}</div>
          <div><b>${prot.nome}</b><small>${prot.tipo} · responsável pelo resgate</small></div>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          <a class="btn btn--primary" href="#interesse">Quero adotar ${p.sexo === "femea" ? "a" : "o"} ${p.nome} ${ICON.arrow}</a>
          <button class="btn btn--ghost" id="fav-btn" type="button">${isFav(p.id) ? "❤ Favoritado" : "♡ Favoritar"}</button>
        </div>
      </div>
    </div>

    <section class="split" id="interesse" style="padding-bottom:90px;align-items:start">
      <div>
        <span class="eyebrow">Próximo passo</span>
        <h2>Manifeste seu interesse</h2>
        <p class="lead">Preencha o formulário e ${prot.nome} entra em contato para uma conversa. A adoção é <b>gratuita</b> e inclui um termo de responsabilidade.</p>
        <ul class="problem-list">
          <li><span class="icon-dot" style="background:var(--primary-soft)">💬</span><div><b>Conversa inicial</b><span>Para entender sua rotina e o perfil do animal.</span></div></li>
          <li><span class="icon-dot" style="background:var(--yellow-soft)">🏠</span><div><b>Visita e adaptação</b><span>Conhecer o animal antes de levá-lo pra casa.</span></div></li>
          <li><span class="icon-dot" style="background:var(--green-soft)">📄</span><div><b>Termo de adoção</b><span>Compromisso com cuidado, castração e vacinas.</span></div></li>
        </ul>
      </div>
      <div class="card" id="form-wrap">
        <form class="form" id="interest-form" novalidate>
          <div class="field"><label for="nome">Seu nome completo</label><input id="nome" name="nome" required autocomplete="name"><span class="error">Informe seu nome.</span></div>
          <div class="form-row">
            <div class="field"><label for="tel">WhatsApp</label><input id="tel" name="tel" required data-phone inputmode="tel" placeholder="(16) 90000-0000" autocomplete="tel"><span class="error">Informe um telefone válido.</span></div>
            <div class="field"><label for="email">E-mail</label><input id="email" name="email" type="email" required autocomplete="email"><span class="error">Informe um e-mail válido.</span></div>
          </div>
          <div class="form-row">
            <div class="field"><label for="moradia">Tipo de moradia</label>
              <select id="moradia" name="moradia" required><option value="">Selecione</option><option>Casa com quintal</option><option>Casa sem quintal</option><option>Apartamento</option><option>Chácara/sítio</option></select>
              <span class="error">Selecione uma opção.</span></div>
            <div class="field"><label for="bairro">Bairro</label><input id="bairro" name="bairro" required><span class="error">Informe seu bairro.</span></div>
          </div>
          <div class="field"><label for="msg">Conte um pouco sobre você</label><textarea id="msg" name="msg" placeholder="Quem mora com você, se já tem outros animais, sua rotina…"></textarea></div>
          <label class="check-line"><input type="checkbox" name="termo" required><span>Entendo que adotar é um compromisso para a vida toda do animal.</span></label>
          <button class="btn btn--primary" type="submit">Enviar interesse</button>
        </form>
      </div>
    </section>`;

  document.getElementById("fav-btn").addEventListener("click", (e) => {
    const on = toggleFav(p.id);
    e.currentTarget.textContent = on ? "❤ Favoritado" : "♡ Favoritar";
    toast(on ? "Adicionado aos favoritos ❤" : "Removido dos favoritos");
  });

  const form = document.getElementById("interest-form");
  maskPhone(document.getElementById("tel"));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate(form)) return;
    const data = Object.fromEntries(new FormData(form));
    const list = Store.get("interesses", []);
    list.push({ ...data, pet: p.id, data: new Date().toISOString() });
    Store.set("interesses", list);
    document.getElementById("form-wrap").innerHTML = `
      <div class="success">
        <div class="success__ico">✓</div>
        <h3>Interesse enviado, ${data.nome.split(" ")[0]}!</h3>
        <p class="lead" style="margin-inline:auto">${prot.nome} vai falar com você pelo WhatsApp em até 48h. Enquanto isso, que tal ler o nosso guia?</p>
        <a class="btn btn--ghost" href="guia.html">Ler o guia do tutor</a>
      </div>`;
  });
}

/* ---------- Divulgar um animal ---------- */
function initDivulgar() {
  const form = document.getElementById("pet-form");
  maskPhone(document.getElementById("d-tel"));
  const preview = document.getElementById("preview");
  const palettes = [
    { bg: "#f6c26b", fur: "#d98a3d", ear: "#a85f22", muzzle: "#f6dcb8", collar: "#1f4d3a", eye: "#9fd36b" },
    { bg: "#b9d7c6", fur: "#3b3433", ear: "#2b2523", muzzle: "#6a5f5c", collar: "#d9592b", eye: "#f2c94c" },
    { bg: "#f7b7a3", fur: "#f3e2c7", ear: "#d9a66b", muzzle: "#fff6ea", collar: "#d9592b", eye: "#6bb7d3" },
    { bg: "#a9cfe0", fur: "#8f8f9a", ear: "#6a6a75", muzzle: "#d9d9e0", collar: "#f2b33d", eye: "#f2b33d" },
    { bg: "#c9b8e8", fur: "#ffffff", ear: "#2b2523", muzzle: "#ffffff", collar: "#1f4d3a", eye: "#9fd36b" },
  ];

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  function draft() {
    const f = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, esc(v)]));
    const pal = palettes[Number(f.cor || 0)];
    return {
      id: "novo-" + Date.now().toString(36),
      nome: f.nome?.trim() || "Seu animal",
      especie: f.especie || "cao", sexo: f.sexo || "macho",
      idade: f.idade?.trim() || "—", faixa: f.faixa || "adulto", porte: f.porte || "medio",
      regiao: f.regiao || "Centro", protetor: "",
      protetorInfo: { nome: f.protetor?.trim() || "Protetor(a)", tipo: "Protetor(a) cadastrado(a) no site" },
      vacinado: !!f.vacinado, castrado: !!f.castrado, vermifugado: !!f.vermifugado,
      convive: { criancas: !!f.criancas, caes: !!f.caes, gatos: !!f.gatos }, energia: f.energia || "Média",
      descricao: f.descricao?.trim() || "Conte a história do animal aqui.",
      cores: pal, patch: false, tabby: f.especie === "gato", stripe: pal.ear,
    };
  }

  const update = () => { preview.innerHTML = petCard(draft()); };
  form.addEventListener("input", update);
  form.addEventListener("change", update);
  update();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate(form)) return;
    const pet = draft();
    const list = Store.get("cadastrados", []);
    list.unshift(pet);
    Store.set("cadastrados", list);
    document.getElementById("form-wrap").innerHTML = `
      <div class="success">
        <div class="success__ico">✓</div>
        <h3>${pet.nome} já está no ar!</h3>
        <p class="lead" style="margin-inline:auto">O anúncio foi publicado na lista de adoção. Você será avisado(a) quando alguém demonstrar interesse.</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <a class="btn btn--primary" href="animal.html?id=${pet.id}">Ver anúncio</a>
          <a class="btn btn--ghost" href="divulgar.html">Divulgar outro</a>
        </div>
      </div>`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- Guia (checklist interativo) ---------- */
function initGuia() {
  const boxes = document.querySelectorAll("#checklist input");
  const bar = document.querySelector(".progress div");
  const label = document.getElementById("progress-label");
  const saved = Store.get("checklist", []);
  boxes.forEach((b, i) => { b.checked = saved.includes(i); });
  const update = () => {
    const done = [...boxes].filter((b) => b.checked).length;
    bar.style.width = `${(done / boxes.length) * 100}%`;
    label.textContent = done === boxes.length
      ? "🎉 Você está pronto(a) para adotar!"
      : `${done} de ${boxes.length} itens concluídos`;
    Store.set("checklist", [...boxes].map((b, i) => (b.checked ? i : -1)).filter((i) => i >= 0));
  };
  boxes.forEach((b) => b.addEventListener("change", update));
  update();
}

/* ---------- Inicialização ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderLayout();
  const pages = { home: initHome, adotar: initAdotar, animal: initAnimal, divulgar: initDivulgar, guia: initGuia };
  const init = pages[document.body.dataset.page];
  init && init();
  observeReveal();
});
