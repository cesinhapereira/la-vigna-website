import "../styles/Wines.css";

// Cores do vinho e do vidro de cada tipo
const TIPOS = {
  tinto: { vinho: "#5a0f1e", vidro: "#1d2a1d", nome: "Tinto" },
  rose: { vinho: "#e8899a", vidro: "#f3d6dc", nome: "Rosé" },
  branco: { vinho: "#e9d77a", vidro: "#dfe8c9", nome: "Branco" },
};

const VINHOS_ITALIA = [
  { nome: "Chianti Classico", regiao: "Toscana", tipo: "tinto", uvas: "Sangiovese", prato: "Tagliatelle al Ragù" },
  { nome: "Montepulciano d'Abruzzo", regiao: "Abruzzo", tipo: "tinto", uvas: "Montepulciano", prato: "Pizza La Vigna" },
  { nome: "Bardolino Chiaretto", regiao: "Vêneto", tipo: "rose", uvas: "Corvina e Rondinella", prato: "Burrata con Pomodorini" },
  { nome: "Pinot Grigio", regiao: "Delle Venezie", tipo: "branco", uvas: "Pinot Grigio", prato: "Insalata Caprese" },
];

const VINHOS_BRASIL = [
  { nome: "Miolo Lote 43", regiao: "Vale dos Vinhedos (RS)", tipo: "tinto", uvas: "Cabernet Sauvignon e Merlot (blend)", prato: "Osso Buco alla Milanese" },
  { nome: "Salton Talento", regiao: "Campanha Gaúcha (RS)", tipo: "tinto", uvas: "Cabernet Sauvignon, Merlot e Tannat (blend)", prato: "Lasagna della Casa" },
  { nome: "Cave Geisse Brut Rosé", regiao: "Pinto Bandeira (RS)", tipo: "rose", uvas: "Pinot Noir (espumante)", prato: "Arancini Siciliani" },
  { nome: "Casa Valduga Raízes Chardonnay", regiao: "Vale dos Vinhedos (RS)", tipo: "branco", uvas: "Chardonnay", prato: "Risotto ai Funghi" },
];

// Ilustração de uma garrafa, com rótulo dourado
function Garrafa({ tipo, nome }) {
  const cor = TIPOS[tipo];
  return (
    <svg className="garrafa" viewBox="0 0 80 240" role="img" aria-label={`Garrafa de ${nome}`}>
      {/* cápsula */}
      <rect x="31" y="4" width="18" height="40" rx="3" fill="#d4af37" />
      {/* garrafa */}
      <path
        d="M33 44 H47 V78 C47 96 70 104 70 130 V226 C70 232 66 236 60 236 H20 C14 236 10 232 10 226 V130 C10 104 33 96 33 78 Z"
        fill={cor.vidro}
        stroke="rgba(255,255,255,.25)"
        strokeWidth="1"
      />
      {/* vinho */}
      <path
        d="M12 150 H68 V226 C68 231 65 234 60 234 H20 C15 234 12 231 12 226 Z"
        fill={cor.vinho}
        opacity="0.85"
      />
      {/* brilho */}
      <rect x="16" y="126" width="5" height="96" rx="2.5" fill="rgba(255,255,255,.28)" />
      {/* rótulo */}
      <rect x="16" y="150" width="48" height="58" rx="3" fill="#111" stroke="#d4af37" strokeWidth="1.5" />
      <text x="40" y="172" textAnchor="middle" fontFamily="'Great Vibes', cursive" fontSize="15" fill="#d4af37">
        {cor.nome}
      </text>
      <line x1="24" y1="181" x2="56" y2="181" stroke="#d4af37" strokeWidth=".8" />
      <circle cx="40" cy="194" r="3" fill="#d4af37" />
      <circle cx="35" cy="194" r="3" fill="#d4af37" />
      <circle cx="45" cy="194" r="3" fill="#d4af37" />
      <circle cx="37.5" cy="199" r="3" fill="#d4af37" />
      <circle cx="42.5" cy="199" r="3" fill="#d4af37" />
      <circle cx="40" cy="204" r="3" fill="#d4af37" />
    </svg>
  );
}

function ListaVinhos({ titulo, vinhos }) {
  return (
    <div className="wines-group">
      <h3 className="menu-category">{titulo}</h3>
      <div className="wines-grid">
        {vinhos.map((v) => (
          <figure className="wine" key={v.nome}>
            <Garrafa tipo={v.tipo} nome={v.nome} />
            <figcaption>
              <span className="wine-name">{v.nome}</span>
              <span className="wine-info">
                {TIPOS[v.tipo].nome} · {v.regiao}
              </span>
              <span className="wine-detail">
                <strong>Uvas:</strong> {v.uvas}
              </span>
              <span className="wine-detail">
                <strong>Acompanhamento:</strong> {v.prato}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export default function Wines() {
  return (
    <section id="vinhos" className="wines">
      <h2>Carta de Vinhos</h2>

      <p className="wines-description">
        Em nosso restaurante não prestigiamos apenas o trabalho e a cultura
        italiana, mas também a do nosso querido Brasil. Por isso, temos uma
        seleção de vinhos produzidos na Itália e outros produzidos em território
        nacional. Temos ainda algumas garrafas de outras origens: consulte
        nossa equipe.
      </p>

      <ListaVinhos titulo="Vinhos Italianos" vinhos={VINHOS_ITALIA} />
      <ListaVinhos titulo="Vinhos Brasileiros" vinhos={VINHOS_BRASIL} />
    </section>
  );
}
