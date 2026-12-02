/* =========================================================
   Adota Franca — dados de demonstração
   Os animais, protetores e contatos abaixo são fictícios e
   servem para demonstrar o funcionamento do site.
   ========================================================= */

const PROTETORES = {
  amigoFiel:  { nome: "Lar Temporário Amigo Fiel", tipo: "Lar temporário", regiao: "Zona Norte" },
  focinhos:   { nome: "Coletivo Focinhos do Centro", tipo: "Coletivo de protetores", regiao: "Centro" },
  marcia:     { nome: "Márcia R.", tipo: "Protetora independente", regiao: "Zona Sul" },
  recomeco:   { nome: "Abrigo Recomeço", tipo: "Abrigo", regiao: "Zona Leste" },
};

const PETS_BASE = [
  {
    id: "caramelo", nome: "Caramelo", especie: "cao", sexo: "macho", idade: "2 anos", faixa: "adulto", porte: "medio",
    regiao: "Centro", protetor: "focinhos", vacinado: true, castrado: true, vermifugado: true,
    convive: { criancas: true, caes: true, gatos: false }, energia: "Alta",
    descricao: "Encontrado na praça, o Caramelo é puro coração. Adora passear, aprende comandos rápido e vai te esperar no portão todo dia.",
    cores: { bg: "#f6c26b", fur: "#d98a3d", ear: "#a85f22", muzzle: "#f6dcb8", collar: "#1f4d3a" }, patch: false,
  },
  {
    id: "luna", nome: "Luna", especie: "gato", sexo: "femea", idade: "8 meses", faixa: "filhote", porte: "pequeno",
    regiao: "Zona Norte", protetor: "amigoFiel", vacinado: true, castrado: true, vermifugado: true,
    convive: { criancas: true, caes: false, gatos: true }, energia: "Média",
    descricao: "Luna é curiosa e brincalhona. Gosta de dormir no sol da janela e de bolinhas de papel. Ideal para apartamento telado.",
    cores: { bg: "#b9d7c6", fur: "#3b3433", ear: "#3b3433", muzzle: "#5a504e", collar: "#d9592b", eye: "#9fd36b" }, tabby: false,
  },
  {
    id: "thor", nome: "Thor", especie: "cao", sexo: "macho", idade: "5 anos", faixa: "adulto", porte: "grande",
    regiao: "Zona Leste", protetor: "recomeco", vacinado: true, castrado: true, vermifugado: true,
    convive: { criancas: true, caes: true, gatos: true }, energia: "Média",
    descricao: "Grandão e gentil, o Thor viveu anos acorrentado e hoje só quer carinho. Precisa de quintal e de uma família paciente.",
    cores: { bg: "#c9b8e8", fur: "#4a3426", ear: "#2e1f16", muzzle: "#c9a27e", collar: "#f2b33d" }, patch: false,
  },
  {
    id: "mel", nome: "Mel", especie: "cao", sexo: "femea", idade: "4 meses", faixa: "filhote", porte: "pequeno",
    regiao: "Zona Sul", protetor: "marcia", vacinado: true, castrado: false, vermifugado: true,
    convive: { criancas: true, caes: true, gatos: true }, energia: "Alta",
    descricao: "Mel nasceu em uma ninhada resgatada de um terreno baldio. É doce como o nome e cheia de energia. A castração está garantida pela protetora.",
    cores: { bg: "#f7b7a3", fur: "#f3e2c7", ear: "#d9a66b", muzzle: "#fff6ea", collar: "#d9592b" }, patch: true, patchColor: "#d9a66b",
  },
  {
    id: "frajola", nome: "Frajola", especie: "gato", sexo: "macho", idade: "3 anos", faixa: "adulto", porte: "pequeno",
    regiao: "Centro", protetor: "focinhos", vacinado: true, castrado: true, vermifugado: true,
    convive: { criancas: true, caes: true, gatos: true }, energia: "Baixa",
    descricao: "Frajola é o rei da calma. Ronrona alto, gosta de colo e se dá bem com todo mundo, inclusive com cachorros.",
    cores: { bg: "#f6c26b", fur: "#2b2523", ear: "#2b2523", muzzle: "#ffffff", collar: "#1f4d3a", eye: "#f2c94c" }, tabby: false, tuxedo: true,
  },
  {
    id: "pipoca", nome: "Pipoca", especie: "cao", sexo: "femea", idade: "9 anos", faixa: "idoso", porte: "pequeno",
    regiao: "Zona Norte", protetor: "amigoFiel", vacinado: true, castrado: true, vermifugado: true,
    convive: { criancas: true, caes: true, gatos: true }, energia: "Baixa",
    descricao: "A Pipoca foi devolvida depois que a tutora faleceu. É tranquila, companheira e merece passar a melhor fase da vida num lar cheio de amor.",
    cores: { bg: "#a9cfe0", fur: "#ffffff", ear: "#7a5a46", muzzle: "#ffffff", collar: "#d9592b" }, patch: true, patchColor: "#7a5a46",
  },
  {
    id: "nino", nome: "Nino", especie: "gato", sexo: "macho", idade: "3 meses", faixa: "filhote", porte: "pequeno",
    regiao: "Zona Leste", protetor: "recomeco", vacinado: false, castrado: false, vermifugado: true,
    convive: { criancas: true, caes: false, gatos: true }, energia: "Alta",
    descricao: "Nino é um tigrinho laranja que não para quieto. Vai com a primeira dose da vacina e o termo de castração assinado.",
    cores: { bg: "#c4e3c9", fur: "#e88f3a", ear: "#e88f3a", muzzle: "#fde3c4", collar: "#1f4d3a", eye: "#6bb7d3" }, tabby: true, stripe: "#b86420",
  },
  {
    id: "bolt", nome: "Bolt", especie: "cao", sexo: "macho", idade: "1 ano", faixa: "adulto", porte: "medio",
    regiao: "Zona Sul", protetor: "marcia", vacinado: true, castrado: true, vermifugado: true,
    convive: { criancas: false, caes: true, gatos: false }, energia: "Alta",
    descricao: "Atleta nato, o Bolt precisa de gente ativa que goste de correr no Parque Fernando Costa. Ainda está aprendendo a conviver com crianças.",
    cores: { bg: "#fde7a6", fur: "#ffffff", ear: "#2b2523", muzzle: "#ffffff", collar: "#d9592b" }, patch: true, patchColor: "#2b2523",
  },
  {
    id: "amora", nome: "Amora", especie: "gato", sexo: "femea", idade: "6 anos", faixa: "adulto", porte: "pequeno",
    regiao: "Zona Sul", protetor: "marcia", vacinado: true, castrado: true, vermifugado: true,
    convive: { criancas: false, caes: false, gatos: true }, energia: "Baixa",
    descricao: "Amora é reservada no começo, mas depois que confia vira sombra. Prefere casas tranquilas, sem crianças pequenas.",
    cores: { bg: "#f2c3d0", fur: "#8f8f9a", ear: "#8f8f9a", muzzle: "#d9d9e0", collar: "#1f4d3a", eye: "#f2b33d" }, tabby: true, stripe: "#6a6a75",
  },
  {
    id: "duque", nome: "Duque", especie: "cao", sexo: "macho", idade: "11 anos", faixa: "idoso", porte: "grande",
    regiao: "Centro", protetor: "focinhos", vacinado: true, castrado: true, vermifugado: true,
    convive: { criancas: true, caes: true, gatos: true }, energia: "Baixa",
    descricao: "Focinho grisalho e olhar sábio. O Duque é educado, faz as necessidades no lugar certo e só pede um tapetinho macio.",
    cores: { bg: "#b9d7c6", fur: "#2f2a28", ear: "#1d1918", muzzle: "#9a8f88", collar: "#f2b33d" }, patch: false,
  },
  {
    id: "jade", nome: "Jade", especie: "cao", sexo: "femea", idade: "1 ano", faixa: "adulto", porte: "grande",
    regiao: "Zona Leste", protetor: "recomeco", vacinado: true, castrado: true, vermifugado: true,
    convive: { criancas: true, caes: true, gatos: false }, energia: "Média",
    descricao: "Jade chegou ao abrigo magrinha e hoje está forte e feliz. É obediente, ótima companhia para passeios e muito protetora.",
    cores: { bg: "#fbd2b4", fur: "#b98b5e", ear: "#7c5533", muzzle: "#2b2523", collar: "#1f4d3a" }, patch: false,
  },
  {
    id: "biscoito", nome: "Biscoito", especie: "gato", sexo: "macho", idade: "1 ano", faixa: "adulto", porte: "pequeno",
    regiao: "Zona Norte", protetor: "amigoFiel", vacinado: true, castrado: true, vermifugado: true,
    convive: { criancas: true, caes: true, gatos: true }, energia: "Média",
    descricao: "Biscoito é sociável, adora visitas e vai receber todo mundo na porta. Perfeito para famílias com crianças.",
    cores: { bg: "#a9cfe0", fur: "#f3e2c7", ear: "#f3e2c7", muzzle: "#ffffff", collar: "#d9592b", eye: "#6bb7d3" }, tabby: true, stripe: "#d9b48a",
  },
];

/* ---------- Ilustração SVG de cada animal ---------- */
function petArt(p, opts = {}) {
  const c = p.cores;
  const dark = "#2b211b";
  const uid = p.id + (opts.uid || "");
  const deco = `
    <circle cx="340" cy="60" r="70" fill="#ffffff" opacity=".18"/>
    <circle cx="50" cy="300" r="90" fill="#ffffff" opacity=".14"/>
    <circle cx="70" cy="70" r="10" fill="#ffffff" opacity=".35"/>
    <circle cx="350" cy="250" r="7" fill="#ffffff" opacity=".35"/>`;
  const body = `<ellipse cx="200" cy="380" rx="135" ry="115" fill="${c.fur}"/>`;
  const collar = `
    <path d="M128 262 Q200 300 272 262" stroke="${c.collar}" stroke-width="16" fill="none" stroke-linecap="round"/>
    <circle cx="200" cy="292" r="12" fill="#f2b33d" stroke="#c98a14" stroke-width="3"/>`;
  let face;

  if (p.especie === "gato") {
    const eye = c.eye || "#9fd36b";
    const stripes = p.tabby ? `
      <g stroke="${p.stripe}" stroke-width="7" stroke-linecap="round" fill="none">
        <path d="M200 92 V122"/><path d="M178 96 Q184 110 180 124"/><path d="M222 96 Q216 110 220 124"/>
        <path d="M108 168 H128"/><path d="M110 186 H130"/><path d="M292 168 H272"/><path d="M290 186 H270"/>
      </g>` : "";
    const tux = p.tuxedo ? `<path d="M160 205 Q200 150 240 205 Q240 250 200 252 Q160 250 160 205Z" fill="${c.muzzle}"/>` : "";
    face = `
      ${body}
      ${p.tuxedo ? `<ellipse cx="200" cy="360" rx="55" ry="80" fill="#ffffff"/>` : ""}
      <polygon points="112,140 124,48 188,100" fill="${c.ear}"/>
      <polygon points="288,140 276,48 212,100" fill="${c.ear}"/>
      <polygon points="126,124 132,72 172,104" fill="#f2a7b3"/>
      <polygon points="274,124 268,72 228,104" fill="#f2a7b3"/>
      <ellipse cx="200" cy="175" rx="100" ry="86" fill="${c.fur}"/>
      ${stripes}${tux}
      <ellipse cx="186" cy="214" rx="20" ry="15" fill="${c.muzzle}"/>
      <ellipse cx="214" cy="214" rx="20" ry="15" fill="${c.muzzle}"/>
      <g>
        <ellipse cx="160" cy="168" rx="16" ry="19" fill="${eye}"/>
        <ellipse cx="240" cy="168" rx="16" ry="19" fill="${eye}"/>
        <ellipse cx="160" cy="169" rx="5.5" ry="15" fill="${dark}"/>
        <ellipse cx="240" cy="169" rx="5.5" ry="15" fill="${dark}"/>
        <circle cx="165" cy="161" r="4" fill="#fff"/><circle cx="245" cy="161" r="4" fill="#fff"/>
      </g>
      <path d="M189 198 H211 L200 210Z" fill="#e58a95" stroke-linejoin="round"/>
      <path d="M200 210 Q192 224 180 218 M200 210 Q208 224 220 218" stroke="${dark}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <g stroke="${dark}" stroke-width="2.5" stroke-linecap="round" opacity=".55">
        <path d="M160 212 L100 202"/><path d="M160 220 L102 226"/>
        <path d="M240 212 L300 202"/><path d="M240 220 L298 226"/>
      </g>
      <circle cx="140" cy="204" r="11" fill="#f2a7b3" opacity=".45"/>
      <circle cx="260" cy="204" r="11" fill="#f2a7b3" opacity=".45"/>`;
  } else {
    const patch = p.patch ? `<ellipse cx="162" cy="150" rx="32" ry="36" fill="${p.patchColor}"/>` : "";
    face = `
      ${body}
      <ellipse cx="116" cy="168" rx="38" ry="74" fill="${c.ear}" transform="rotate(22 116 168)"/>
      <ellipse cx="284" cy="168" rx="38" ry="74" fill="${c.ear}" transform="rotate(-22 284 168)"/>
      <ellipse cx="200" cy="170" rx="92" ry="90" fill="${c.fur}"/>
      ${patch}
      <ellipse cx="200" cy="214" rx="54" ry="42" fill="${c.muzzle}"/>
      <circle cx="164" cy="156" r="12" fill="${dark}"/><circle cx="236" cy="156" r="12" fill="${dark}"/>
      <circle cx="168" cy="151" r="4.5" fill="#fff"/><circle cx="240" cy="151" r="4.5" fill="#fff"/>
      <path d="M150 132 Q164 124 176 130 M224 130 Q236 124 250 132" stroke="${dark}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".35"/>
      <ellipse cx="200" cy="192" rx="18" ry="13" fill="${dark}"/>
      <ellipse cx="195" cy="188" rx="5" ry="3" fill="#fff" opacity=".6"/>
      <path d="M200 205 V216 M200 216 Q186 230 172 220 M200 216 Q214 230 228 220" stroke="${dark}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M190 224 Q200 250 210 224Z" fill="#e8737a"/>
      <circle cx="138" cy="196" r="12" fill="#f2a7b3" opacity=".4"/>
      <circle cx="262" cy="196" r="12" fill="#f2a7b3" opacity=".4"/>`;
  }

  return `<svg viewBox="0 0 400 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração de ${p.nome}" preserveAspectRatio="xMidYMid slice">
    <title>${p.nome}</title>
    <rect width="400" height="340" fill="${c.bg}"/>${deco}
    <g id="g-${uid}">${face}${collar}</g>
  </svg>`;
}
