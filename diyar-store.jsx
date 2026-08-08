import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Menu,
  Check,
  ArrowRight,
  ArrowLeft,
  Lock,
  Trash2,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  DATA — swap this out with real products / images whenever ready   */
/* ------------------------------------------------------------------ */

const PRODUCTS = [
  {
    id: "diyar-noir",
    name: "Diyar Noir",
    tagline: "Oud & Black Leather",
    family: "Woody",
    tint: "#241F1A",
    story:
      "The house signature. A dark, resinous oud wrapped in leather and smoke — the scent of a door closing behind you as you step into somewhere familiar.",
    notes: {
      top: ["Bergamot", "Black Pepper"],
      heart: ["Oud", "Leather"],
      base: ["Amber", "Musk"],
    },
    prices: { "50ml": 98, "100ml": 150 },
  },
  {
    id: "zar",
    name: "Zar",
    tagline: "Saffron & Gold",
    family: "Oriental",
    tint: "#C7A25C",
    story:
      "Zar means gold. Saffron threads and rose steeped in amber, worn the way gold is worn at a wedding — a little too much, entirely on purpose.",
    notes: {
      top: ["Saffron", "Cardamom"],
      heart: ["Rose", "Oud"],
      base: ["Amber", "Vanilla"],
    },
    prices: { "50ml": 105, "100ml": 160 },
  },
  {
    id: "shabnam",
    name: "Shabnam",
    tagline: "Morning Dew",
    family: "Fresh",
    tint: "#8FA073",
    story:
      "Shabnam is the dew that settles before the rest of the house wakes. Green tea and mint over damp jasmine — quiet, and gone by noon.",
    notes: {
      top: ["Bergamot", "Mint"],
      heart: ["Green Tea", "Jasmine"],
      base: ["White Musk", "Cedar"],
    },
    prices: { "50ml": 85, "100ml": 130 },
  },
  {
    id: "resham",
    name: "Resham",
    tagline: "Silk & Rose",
    family: "Floral",
    tint: "#C6A0A0",
    story:
      "Resham is silk — the fabric kept for the days that matter. Rose and peony over soft musk, worn close to the skin like a good dupatta.",
    notes: {
      top: ["Pink Pepper", "Litchi"],
      heart: ["Rose", "Peony"],
      base: ["Musk", "Sandalwood"],
    },
    prices: { "50ml": 92, "100ml": 140 },
  },
  {
    id: "sandal",
    name: "Sandal",
    tagline: "Warm Sandalwood",
    family: "Woody",
    tint: "#B48A54",
    story:
      "Creamy sandalwood, the kind kept in a grandmother's almirah. Iris and cinnamon soften it; vanilla and tonka keep it close to the skin all day.",
    notes: {
      top: ["Bergamot", "Cinnamon"],
      heart: ["Sandalwood", "Iris"],
      base: ["Vanilla", "Tonka Bean"],
    },
    prices: { "50ml": 95, "100ml": 145 },
  },
  {
    id: "anaar",
    name: "Anaar",
    tagline: "Pomegranate Bloom",
    family: "Fruity",
    tint: "#8C3F3F",
    story:
      "Anaar is pomegranate — bright and a little stubborn. Blood orange and rose open into amber and cedar, like fruit trees against an old brick wall.",
    notes: {
      top: ["Pomegranate", "Blood Orange"],
      heart: ["Rose", "Freesia"],
      base: ["Amber", "Cedar"],
    },
    prices: { "50ml": 88, "100ml": 135 },
  },
];

const FAMILIES = ["All", "Woody", "Oriental", "Fresh", "Floral", "Fruity"];

const money = (n) => `$${n.toFixed(2)}`;

/* ------------------------------------------------------------------ */
/*  GLOBAL STYLE — tokens, type, and the "gold thread" motif          */
/* ------------------------------------------------------------------ */

const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500;600&display=swap');

    .diyar {
      --ink: #0E0D0C;
      --ink-soft: #171511;
      --charcoal: #26221C;
      --ivory: #F7F3EA;
      --paper: #FCFAF6;
      --gold: #C7A25C;
      --gold-light: #E7CD93;
      --gold-deep: #8B6A34;
      --line: rgba(199,162,92,0.28);
      --muted-dark: #948C7C;
      --muted-light: #C7C0AF;
      background: var(--ivory);
      color: var(--ink);
      font-family: 'Jost', sans-serif;
      min-height: 100vh;
      position: relative;
      overflow-x: hidden;
    }
    .diyar * { box-sizing: border-box; }
    .diyar .display {
      font-family: 'Cormorant Garamond', serif;
      font-weight: 400;
      letter-spacing: 0.01em;
    }
    .diyar .eyebrow {
      font-family: 'Jost', sans-serif;
      font-size: 0.7rem;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: var(--gold-deep);
      font-weight: 500;
    }
    .diyar .eyebrow.on-dark { color: var(--gold-light); }
    .diyar .muted { color: var(--muted-dark); }
    .diyar .btn {
      font-family: 'Jost', sans-serif;
      font-size: 0.78rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      cursor: pointer;
      border: none;
      transition: all 0.25s ease;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }
    .diyar .btn-gold {
      background: linear-gradient(135deg, var(--gold-light), var(--gold) 55%, var(--gold-deep));
      color: var(--ink);
      padding: 0.95rem 2.2rem;
    }
    .diyar .btn-gold:hover { filter: brightness(1.08); transform: translateY(-1px); }
    .diyar .btn-gold:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
    .diyar .btn-dark {
      background: var(--ink);
      color: var(--ivory);
      padding: 0.95rem 2.2rem;
      border: 1px solid var(--ink);
    }
    .diyar .btn-dark:hover { background: var(--charcoal); }
    .diyar .btn-outline {
      background: transparent;
      color: var(--ink);
      padding: 0.9rem 2rem;
      border: 1px solid rgba(14,13,12,0.35);
    }
    .diyar .btn-outline:hover { border-color: var(--ink); }
    .diyar .btn-outline.on-dark { color: var(--ivory); border-color: rgba(247,243,234,0.35); }
    .diyar .btn-outline.on-dark:hover { border-color: var(--gold-light); color: var(--gold-light); }
    .diyar .link-underline {
      position: relative;
      text-decoration: none;
      cursor: pointer;
    }
    .diyar .link-underline::after {
      content: '';
      position: absolute;
      left: 0; right: 100%;
      bottom: -3px;
      height: 1px;
      background: var(--gold);
      transition: right 0.3s ease;
    }
    .diyar .link-underline:hover::after { right: 0; }

    .diyar .thread-divider {
      position: relative;
      height: 1px;
      width: 100%;
      background: linear-gradient(90deg, transparent, var(--line) 20%, var(--line) 80%, transparent);
      overflow: visible;
    }
    .diyar .thread-divider::before {
      content: '';
      position: absolute;
      top: -3px; left: 50%;
      width: 7px; height: 7px;
      transform: translateX(-50%) rotate(45deg);
      background: var(--gold);
    }
    .diyar .thread-shimmer {
      position: relative;
      overflow: hidden;
    }
    .diyar .thread-shimmer::after {
      content: '';
      position: absolute;
      top: 0; left: -40%;
      width: 40%; height: 100%;
      background: linear-gradient(90deg, transparent, rgba(231,205,147,0.9), transparent);
      animation: shimmerMove 3.2s ease-in-out infinite;
    }
    @keyframes shimmerMove {
      0% { left: -40%; }
      60% { left: 110%; }
      100% { left: 110%; }
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(18px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .diyar .fade-up { animation: fadeUp 0.9s ease both; }
    .diyar .fade-up-1 { animation-delay: 0.1s; }
    .diyar .fade-up-2 { animation-delay: 0.25s; }
    .diyar .fade-up-3 { animation-delay: 0.4s; }

    @keyframes drawLine {
      to { stroke-dashoffset: 0; }
    }
    .diyar .draw-thread {
      stroke-dasharray: 480;
      stroke-dashoffset: 480;
      animation: drawLine 1.8s ease forwards 0.3s;
    }

    .diyar input, .diyar select {
      font-family: 'Jost', sans-serif;
      background: transparent;
      border: 1px solid rgba(14,13,12,0.22);
      color: var(--ink);
      padding: 0.85rem 1rem;
      font-size: 0.92rem;
      width: 100%;
      outline: none;
      transition: border-color 0.2s ease;
    }
    .diyar input::placeholder { color: var(--muted-dark); }
    .diyar input:focus, .diyar select:focus { border-color: var(--gold-deep); }
    .diyar input.err { border-color: #A3453D; }
    .diyar label.field-label {
      font-size: 0.72rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--muted-dark);
      display: block;
      margin-bottom: 0.4rem;
    }

    .diyar .card-hover { transition: transform 0.4s ease, box-shadow 0.4s ease; }
    .diyar .card-hover:hover { transform: translateY(-4px); }

    .diyar .scrollbar-thin::-webkit-scrollbar { width: 6px; }
    .diyar .scrollbar-thin::-webkit-scrollbar-thumb { background: rgba(199,162,92,0.4); }

    @media (prefers-reduced-motion: reduce) {
      .diyar .fade-up, .diyar .draw-thread, .diyar .thread-shimmer::after { animation: none !important; }
    }
  `}</style>
);

/* ------------------------------------------------------------------ */
/*  BOTTLE GLYPH — placeholder artwork until real photography lands   */
/* ------------------------------------------------------------------ */

const BottleGlyph = ({ tint = "#C7A25C", size = 220 }) => (
  <svg
    width="100%"
    viewBox="0 0 160 240"
    style={{ maxWidth: size, display: "block", margin: "0 auto" }}
  >
    <defs>
      <linearGradient id={`glass-${tint}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
        <stop offset="50%" stopColor="#ffffff" stopOpacity="0.05" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0.12" />
      </linearGradient>
      <linearGradient id={`cap-${tint}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#E7CD93" />
        <stop offset="50%" stopColor="#C7A25C" />
        <stop offset="100%" stopColor="#8B6A34" />
      </linearGradient>
    </defs>
    <rect x="62" y="14" width="36" height="26" rx="3" fill={`url(#cap-${tint})`} />
    <rect x="70" y="4" width="20" height="14" rx="2" fill={`url(#cap-${tint})`} />
    <rect x="72" y="40" width="16" height="18" fill="#D9D2C2" opacity="0.5" />
    <path
      d="M46 58 H114 C120 58 124 64 124 72 V206 C124 218 116 226 104 226 H56 C44 226 36 218 36 206 V72 C36 64 40 58 46 58 Z"
      fill={tint}
      opacity="0.92"
    />
    <path
      d="M46 58 H114 C120 58 124 64 124 72 V206 C124 218 116 226 104 226 H56 C44 226 36 218 36 206 V72 C36 64 40 58 46 58 Z"
      fill={`url(#glass-${tint})`}
    />
    <line x1="40" y1="96" x2="120" y2="96" stroke="#00000022" strokeWidth="1" />
    <rect x="36" y="140" width="88" height="30" fill="#0E0D0C" opacity="0.82" />
    <line x1="36" y1="140" x2="124" y2="140" stroke="#C7A25C" strokeWidth="1" />
    <line x1="36" y1="170" x2="124" y2="170" stroke="#C7A25C" strokeWidth="1" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  HEADER                                                             */
/* ------------------------------------------------------------------ */

const Header = ({ page, goTo, cartCount, openCart, scrolled }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [
    { key: "home", label: "Home" },
    { key: "shop", label: "Shop" },
    { key: "story", label: "The House" },
  ];
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        background: scrolled ? "rgba(14,13,12,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        transition: "background 0.35s ease",
        borderBottom: scrolled ? "1px solid rgba(199,162,92,0.2)" : "1px solid transparent",
      }}
    >
      <div
        style={{ maxWidth: 1280, margin: "0 auto" }}
        className="flex items-center justify-between px-6 md:px-10 py-5"
      >
        <button
          onClick={() => goTo("home")}
          className="display"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "1.7rem",
            letterSpacing: "0.12em",
            color: "#F7F3EA",
          }}
        >
          DIYAR
        </button>

        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => goTo(item.key === "story" ? "story" : item.key)}
              className="link-underline"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: page === item.key ? "#E7CD93" : "#F7F3EA",
                fontSize: "0.82rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={openCart}
            style={{ background: "none", border: "none", cursor: "pointer", position: "relative", color: "#F7F3EA" }}
            aria-label="Open cart"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: -8,
                  right: -10,
                  background: "#C7A25C",
                  color: "#0E0D0C",
                  fontSize: "0.65rem",
                  width: 17,
                  height: 17,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 600,
                }}
              >
                {cartCount}
              </span>
            )}
          </button>
          <button
            className="md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            style={{ background: "none", border: "none", cursor: "pointer", color: "#F7F3EA" }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col px-6 pb-6 gap-4" style={{ background: "rgba(14,13,12,0.98)" }}>
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => {
                goTo(item.key === "story" ? "story" : item.key);
                setMenuOpen(false);
              }}
              style={{
                background: "none",
                border: "none",
                textAlign: "left",
                color: "#F7F3EA",
                fontSize: "0.9rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: "0.4rem 0",
                cursor: "pointer",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

/* ------------------------------------------------------------------ */
/*  HOME PAGE                                                          */
/* ------------------------------------------------------------------ */

const Hero = ({ goTo }) => (
  <section style={{ background: "#0E0D0C", color: "#F7F3EA", position: "relative" }}>
    <div
      style={{ maxWidth: 1280, margin: "0 auto" }}
      className="grid md:grid-cols-2 gap-10 items-center px-6 md:px-10 pt-16 pb-20 md:pt-24 md:pb-28"
    >
      <div className="fade-up">
        <p className="eyebrow on-dark mb-5">House of Diyar &nbsp;·&nbsp; Est. Parfum</p>
        <h1 className="display" style={{ fontSize: "clamp(2.6rem, 6vw, 4.4rem)", lineHeight: 1.05, marginBottom: "1.5rem" }}>
          Scents of a<br />
          <span style={{ color: "#E7CD93", fontStyle: "italic" }}>Homeland.</span>
        </h1>
        <p className="muted" style={{ maxWidth: 440, fontSize: "0.98rem", lineHeight: 1.75, marginBottom: "2.2rem" }}>
          Diyar — دیار — means homeland, the land one belongs to. Every fragrance we
          bottle is a return: to a doorway, a courtyard, a room that still smells of
          someone you love.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="btn btn-gold" onClick={() => goTo("shop")}>
            Explore the Collection <ArrowRight size={15} />
          </button>
          <button className="btn btn-outline on-dark" onClick={() => goTo("story")}>
            Our Story
          </button>
        </div>
      </div>

      <div className="fade-up fade-up-2" style={{ position: "relative" }}>
        <svg viewBox="0 0 400 200" style={{ position: "absolute", top: "-10%", left: "-5%", width: "110%", opacity: 0.55 }}>
          <path
            d="M10 150 C 90 40, 180 260, 260 90 S 380 20, 390 60"
            fill="none"
            stroke="#C7A25C"
            strokeWidth="1.2"
            className="draw-thread"
          />
        </svg>
        <div style={{ position: "relative", zIndex: 2 }}>
          <BottleGlyph tint="#C7A25C" size={260} />
        </div>
      </div>
    </div>
  </section>
);

const BrandStrip = () => (
  <section style={{ background: "#0E0D0C" }}>
    <div className="thread-divider" style={{ maxWidth: 1280, margin: "0 auto" }} />
    <div
      style={{ maxWidth: 1280, margin: "0 auto", color: "#C7C0AF" }}
      className="grid grid-cols-1 sm:grid-cols-3 gap-8 px-6 md:px-10 py-10 text-center"
    >
      <div>
        <p className="eyebrow on-dark mb-2">Composed Slowly</p>
        <p style={{ fontSize: "0.85rem", lineHeight: 1.6 }}>Every blend rests for months before it's bottled.</p>
      </div>
      <div>
        <p className="eyebrow on-dark mb-2">Rooted in Heritage</p>
        <p style={{ fontSize: "0.85rem", lineHeight: 1.6 }}>Oud, saffron, and sandalwood sourced with care.</p>
      </div>
      <div>
        <p className="eyebrow on-dark mb-2">Made to Last</p>
        <p style={{ fontSize: "0.85rem", lineHeight: 1.6 }}>Concentrated oils, built for warmth and time.</p>
      </div>
    </div>
  </section>
);

const ProductCard = ({ product, goTo }) => (
  <button
    onClick={() => goTo("product", product.id)}
    className="card-hover"
    style={{
      background: "#FCFAF6",
      border: "1px solid rgba(14,13,12,0.08)",
      textAlign: "left",
      cursor: "pointer",
      padding: "2.2rem 1.6rem 1.6rem",
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
    }}
  >
    <div style={{ background: "linear-gradient(180deg, rgba(199,162,92,0.08), transparent)", padding: "1rem 0" }}>
      <BottleGlyph tint={product.tint} size={150} />
    </div>
    <div>
      <p className="eyebrow mb-2">{product.family}</p>
      <h3 className="display" style={{ fontSize: "1.5rem" }}>{product.name}</h3>
      <p className="muted" style={{ fontSize: "0.85rem", marginTop: "0.2rem" }}>{product.tagline}</p>
    </div>
    <p style={{ fontSize: "0.9rem", letterSpacing: "0.04em", color: "#8B6A34" }}>
      From {money(product.prices["50ml"])}
    </p>
  </button>
);

const FeaturedGrid = ({ goTo }) => (
  <section style={{ background: "var(--ivory)" }} className="px-6 md:px-10 py-20">
    <div style={{ maxWidth: 1280, margin: "0 auto" }}>
      <div className="text-center mb-14">
        <p className="eyebrow mb-3">The Collection</p>
        <h2 className="display" style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>Six Rooms, Six Fragrances</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PRODUCTS.slice(0, 3).map((p) => (
          <ProductCard key={p.id} product={p} goTo={goTo} />
        ))}
      </div>
      <div className="text-center mt-12">
        <button className="btn btn-dark" onClick={() => goTo("shop")}>
          View Full Collection <ArrowRight size={15} />
        </button>
      </div>
    </div>
  </section>
);

const HomePage = ({ goTo }) => (
  <>
    <Hero goTo={goTo} />
    <BrandStrip />
    <FeaturedGrid goTo={goTo} />
  </>
);

/* ------------------------------------------------------------------ */
/*  STORY PAGE                                                        */
/* ------------------------------------------------------------------ */

const StoryPage = () => (
  <section style={{ background: "var(--ivory)" }} className="px-6 md:px-10 py-24">
    <div style={{ maxWidth: 760, margin: "0 auto" }} className="text-center">
      <p className="eyebrow mb-4">The House</p>
      <h1 className="display" style={{ fontSize: "clamp(2rem, 5vw, 3rem)", marginBottom: "1.8rem" }}>
        A word for the place you belong.
      </h1>
      <p className="muted" style={{ fontSize: "1rem", lineHeight: 1.9, marginBottom: "1.4rem" }}>
        Diyar — دیار — is an old word, carried through Urdu, Persian, and Arabic. It
        means homeland, abode, the land where one's people are from. It's the word
        used for the place you return to, even after you've built a life somewhere
        else entirely.
      </p>
      <p className="muted" style={{ fontSize: "1rem", lineHeight: 1.9, marginBottom: "1.4rem" }}>
        We started this house on the idea that scent is the fastest way home. A note
        of oud can put you back in your grandfather's study; a trace of rosewater,
        back in your mother's kitchen. Each fragrance we make is built the way a
        room is built — top notes for the doorway, a heart for the room itself, and
        a base that lingers the way memory does.
      </p>
      <p className="muted" style={{ fontSize: "1rem", lineHeight: 1.9 }}>
        Nothing here is rushed. Our blends rest for months before they're bottled,
        and every batch is small enough to still feel like it came from somewhere,
        not something.
      </p>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  SHOP PAGE                                                          */
/* ------------------------------------------------------------------ */

const ShopPage = ({ goTo }) => {
  const [family, setFamily] = useState("All");
  const filtered = useMemo(
    () => (family === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.family === family)),
    [family]
  );

  return (
    <section style={{ background: "var(--ivory)" }} className="px-6 md:px-10 py-16">
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="mb-10 text-center">
          <p className="eyebrow mb-3">Shop</p>
          <h1 className="display" style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)" }}>The Full Collection</h1>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {FAMILIES.map((f) => (
            <button
              key={f}
              onClick={() => setFamily(f)}
              className="btn"
              style={{
                padding: "0.55rem 1.3rem",
                background: family === f ? "#0E0D0C" : "transparent",
                color: family === f ? "#F7F3EA" : "#0E0D0C",
                border: "1px solid " + (family === f ? "#0E0D0C" : "rgba(14,13,12,0.25)"),
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} goTo={goTo} />
          ))}
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  PRODUCT PAGE                                                       */
/* ------------------------------------------------------------------ */

const ProductPage = ({ productId, goTo, addToCart }) => {
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
  const sizes = Object.keys(product.prices);
  const [size, setSize] = useState(sizes[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setSize(sizes[0]);
    setQty(1);
    setAdded(false);
  }, [productId]);

  const handleAdd = () => {
    addToCart(product.id, size, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section style={{ background: "var(--ivory)" }} className="px-6 md:px-10 py-14">
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <button
          onClick={() => goTo("shop")}
          className="link-underline flex items-center gap-2 mb-10"
          style={{ background: "none", border: "none", cursor: "pointer", fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase" }}
        >
          <ArrowLeft size={14} /> Back to Shop
        </button>

        <div className="grid md:grid-cols-2 gap-14">
          <div style={{ background: "#FCFAF6", border: "1px solid rgba(14,13,12,0.08)", padding: "3.5rem 2rem" }}>
            <BottleGlyph tint={product.tint} size={280} />
          </div>

          <div>
            <p className="eyebrow mb-3">{product.family}</p>
            <h1 className="display" style={{ fontSize: "clamp(2.2rem, 4vw, 3rem)" }}>{product.name}</h1>
            <p className="muted" style={{ fontSize: "1rem", marginBottom: "1.6rem" }}>{product.tagline}</p>
            <p style={{ fontSize: "0.98rem", lineHeight: 1.85, color: "#3A362E", marginBottom: "2rem" }}>{product.story}</p>

            <div className="thread-divider mb-6" />

            <div className="grid grid-cols-3 gap-4 mb-8">
              {["top", "heart", "base"].map((k) => (
                <div key={k}>
                  <p className="eyebrow mb-2" style={{ fontSize: "0.62rem" }}>{k}</p>
                  <p style={{ fontSize: "0.85rem", lineHeight: 1.6 }}>{product.notes[k].join(", ")}</p>
                </div>
              ))}
            </div>

            <p className="field-label">Size</p>
            <div className="flex gap-3 mb-6">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className="btn"
                  style={{
                    padding: "0.7rem 1.4rem",
                    background: size === s ? "#0E0D0C" : "transparent",
                    color: size === s ? "#F7F3EA" : "#0E0D0C",
                    border: "1px solid " + (size === s ? "#0E0D0C" : "rgba(14,13,12,0.25)"),
                  }}
                >
                  {s} — {money(product.prices[s])}
                </button>
              ))}
            </div>

            <p className="field-label">Quantity</p>
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center border" style={{ borderColor: "rgba(14,13,12,0.25)" }}>
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  style={{ background: "none", border: "none", padding: "0.6rem 0.9rem", cursor: "pointer" }}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span style={{ padding: "0 0.9rem", minWidth: 28, textAlign: "center" }}>{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  style={{ background: "none", border: "none", padding: "0.6rem 0.9rem", cursor: "pointer" }}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>
              <span className="muted" style={{ fontSize: "0.85rem" }}>
                {money(product.prices[size] * qty)} total
              </span>
            </div>

            <button className="btn btn-gold" style={{ width: "100%" }} onClick={handleAdd}>
              {added ? (
                <>
                  <Check size={15} /> Added to Cart
                </>
              ) : (
                <>Add to Cart</>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  CART DRAWER                                                        */
/* ------------------------------------------------------------------ */

const CartDrawer = ({ open, close, cart, updateQty, removeItem, subtotal, goTo }) => {
  return (
    <>
      <div
        onClick={close}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(14,13,12,0.5)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease",
          zIndex: 50,
        }}
      />
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100%",
          width: "min(420px, 100%)",
          background: "#FCFAF6",
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.35s ease",
          zIndex: 51,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid rgba(14,13,12,0.1)" }}>
          <h2 className="display" style={{ fontSize: "1.4rem" }}>Your Bag</h2>
          <button onClick={close} style={{ background: "none", border: "none", cursor: "pointer" }} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        <div className="scrollbar-thin" style={{ flex: 1, overflowY: "auto", padding: "1.2rem 1.5rem" }}>
          {cart.length === 0 ? (
            <p className="muted" style={{ fontSize: "0.9rem", textAlign: "center", marginTop: "3rem" }}>
              Your bag is empty. A scent is waiting for you.
            </p>
          ) : (
            cart.map((item) => {
              const product = PRODUCTS.find((p) => p.id === item.productId);
              return (
                <div key={item.cartId} className="flex gap-4 mb-6 items-center">
                  <div style={{ width: 64, flexShrink: 0 }}>
                    <BottleGlyph tint={product.tint} size={64} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: "0.95rem", fontWeight: 500 }}>{product.name}</p>
                    <p className="muted" style={{ fontSize: "0.78rem", marginBottom: "0.4rem" }}>{item.size}</p>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border" style={{ borderColor: "rgba(14,13,12,0.2)" }}>
                        <button
                          onClick={() => updateQty(item.cartId, -1)}
                          style={{ background: "none", border: "none", padding: "0.3rem 0.6rem", cursor: "pointer" }}
                        >
                          <Minus size={11} />
                        </button>
                        <span style={{ fontSize: "0.8rem", padding: "0 0.5rem" }}>{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.cartId, 1)}
                          style={{ background: "none", border: "none", padding: "0.3rem 0.6rem", cursor: "pointer" }}
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.cartId)}
                        style={{ background: "none", border: "none", cursor: "pointer", color: "#948C7C" }}
                        aria-label="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <p style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                    {money(product.prices[item.size] * item.qty)}
                  </p>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div style={{ padding: "1.4rem 1.5rem", borderTop: "1px solid rgba(14,13,12,0.1)" }}>
            <div className="flex justify-between mb-4" style={{ fontSize: "0.95rem" }}>
              <span>Subtotal</span>
              <span>{money(subtotal)}</span>
            </div>
            <button
              className="btn btn-gold"
              style={{ width: "100%" }}
              onClick={() => {
                close();
                goTo("checkout");
              }}
            >
              Checkout <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>
    </>
  );
};

/* ------------------------------------------------------------------ */
/*  CHECKOUT PAGE                                                      */
/* ------------------------------------------------------------------ */

const StepTracker = ({ step }) => {
  const steps = ["Shipping", "Payment", "Confirmation"];
  const idx = { shipping: 0, payment: 1, confirmation: 2 }[step];
  return (
    <div className="flex items-center justify-center gap-3 mb-12">
      {steps.map((s, i) => (
        <React.Fragment key={s}>
          <div className="flex items-center gap-2">
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.7rem",
                background: i <= idx ? "#0E0D0C" : "transparent",
                color: i <= idx ? "#E7CD93" : "#948C7C",
                border: "1px solid " + (i <= idx ? "#0E0D0C" : "rgba(14,13,12,0.25)"),
              }}
            >
              {i < idx ? <Check size={12} /> : i + 1}
            </div>
            <span
              style={{
                fontSize: "0.78rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: i <= idx ? "#0E0D0C" : "#948C7C",
              }}
            >
              {s}
            </span>
          </div>
          {i < steps.length - 1 && <div style={{ width: 32, height: 1, background: "rgba(14,13,12,0.2)" }} />}
        </React.Fragment>
      ))}
    </div>
  );
};

const OrderSummary = ({ cart, subtotal, shippingCost }) => (
  <div style={{ background: "#FCFAF6", border: "1px solid rgba(14,13,12,0.08)", padding: "1.8rem" }}>
    <h3 className="display" style={{ fontSize: "1.3rem", marginBottom: "1.2rem" }}>Order Summary</h3>
    <div className="scrollbar-thin" style={{ maxHeight: 260, overflowY: "auto", marginBottom: "1.2rem" }}>
      {cart.map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        return (
          <div key={item.cartId} className="flex justify-between items-center mb-3" style={{ fontSize: "0.85rem" }}>
            <span className="muted">
              {product.name} <span style={{ opacity: 0.7 }}>({item.size} × {item.qty})</span>
            </span>
            <span>{money(product.prices[item.size] * item.qty)}</span>
          </div>
        );
      })}
    </div>
    <div className="thread-divider mb-4" />
    <div className="flex justify-between mb-2" style={{ fontSize: "0.85rem" }}>
      <span className="muted">Subtotal</span>
      <span>{money(subtotal)}</span>
    </div>
    <div className="flex justify-between mb-3" style={{ fontSize: "0.85rem" }}>
      <span className="muted">Shipping</span>
      <span>{shippingCost === 0 ? "Complimentary" : money(shippingCost)}</span>
    </div>
    <div className="flex justify-between" style={{ fontSize: "1.05rem", fontWeight: 500 }}>
      <span>Total</span>
      <span>{money(subtotal + shippingCost)}</span>
    </div>
  </div>
);

const CheckoutPage = ({ cart, subtotal, goTo, clearCart }) => {
  const [step, setStep] = useState(cart.length === 0 ? "empty" : "shipping");
  const [shipping, setShipping] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    phone: "",
  });
  const [payment, setPayment] = useState({ cardName: "", cardNumber: "", expiry: "", cvc: "" });
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const shippingCost = subtotal > 150 || subtotal === 0 ? 0 : 12;

  const setShip = (k, v) => setShipping((s) => ({ ...s, [k]: v }));
  const setPay = (k, v) => setPayment((s) => ({ ...s, [k]: v }));

  const formatCardNumber = (v) =>
    v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = (v) => {
    const digits = v.replace(/\D/g, "").slice(0, 4);
    if (digits.length < 3) return digits;
    return digits.slice(0, 2) + " / " + digits.slice(2);
  };

  const validateShipping = () => {
    const req = ["fullName", "email", "address", "city", "postalCode", "country"];
    const errs = {};
    req.forEach((k) => {
      if (!shipping[k].trim()) errs[k] = true;
    });
    if (shipping.email && !/\S+@\S+\.\S+/.test(shipping.email)) errs.email = true;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validatePayment = () => {
    const errs = {};
    if (!payment.cardName.trim()) errs.cardName = true;
    if (payment.cardNumber.replace(/\s/g, "").length < 16) errs.cardNumber = true;
    if (payment.expiry.replace(/\s/g, "").length < 5) errs.expiry = true;
    if (payment.cvc.length < 3) errs.cvc = true;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePay = () => {
    if (!validatePayment()) return;
    setProcessing(true);
    setTimeout(() => {
      const num = "DYR-" + Math.floor(100000 + Math.random() * 900000);
      setOrderNumber(num);
      setProcessing(false);
      setStep("confirmation");
      clearCart();
    }, 1600);
  };

  if (step === "empty") {
    return (
      <section style={{ background: "var(--ivory)" }} className="px-6 py-24 text-center">
        <p className="eyebrow mb-4">Checkout</p>
        <h1 className="display" style={{ fontSize: "2rem", marginBottom: "1.5rem" }}>Your bag is empty</h1>
        <button className="btn btn-dark" onClick={() => goTo("shop")}>Browse the Collection</button>
      </section>
    );
  }

  if (step === "confirmation") {
    return (
      <section style={{ background: "var(--ivory)" }} className="px-6 py-24">
        <div style={{ maxWidth: 560, margin: "0 auto" }} className="text-center">
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: "#0E0D0C",
              color: "#E7CD93",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 1.6rem",
            }}
          >
            <Check size={24} />
          </div>
          <p className="eyebrow mb-3">Order Confirmed</p>
          <h1 className="display" style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)", marginBottom: "1rem" }}>
            Thank you, {shipping.fullName.split(" ")[0] || "friend"}.
          </h1>
          <p className="muted" style={{ fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "1.6rem" }}>
            Your order <strong style={{ color: "#0E0D0C" }}>{orderNumber}</strong> has been placed.
            This was a simulated payment — no card was actually charged. A confirmation
            would normally be sent to <strong style={{ color: "#0E0D0C" }}>{shipping.email}</strong>.
          </p>
          <div className="thread-divider mb-8" />
          <button className="btn btn-gold" onClick={() => goTo("home")}>
            Continue Shopping <ArrowRight size={15} />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section style={{ background: "var(--ivory)" }} className="px-6 md:px-10 py-16">
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p className="eyebrow text-center mb-3">Checkout</p>
        <h1 className="display text-center" style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)", marginBottom: "2.5rem" }}>
          Complete Your Order
        </h1>

        <StepTracker step={step} />

        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            {step === "shipping" && (
              <div>
                <h3 className="display" style={{ fontSize: "1.4rem", marginBottom: "1.5rem" }}>Shipping Details</h3>
                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="field-label">Full Name</label>
                    <input
                      className={errors.fullName ? "err" : ""}
                      value={shipping.fullName}
                      onChange={(e) => setShip("fullName", e.target.value)}
                      placeholder="Amina Khan"
                    />
                  </div>
                  <div>
                    <label className="field-label">Email</label>
                    <input
                      className={errors.email ? "err" : ""}
                      value={shipping.email}
                      onChange={(e) => setShip("email", e.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                <div className="mb-5">
                  <label className="field-label">Address</label>
                  <input
                    className={errors.address ? "err" : ""}
                    value={shipping.address}
                    onChange={(e) => setShip("address", e.target.value)}
                    placeholder="Street address"
                  />
                </div>
                <div className="grid sm:grid-cols-3 gap-5 mb-5">
                  <div>
                    <label className="field-label">City</label>
                    <input
                      className={errors.city ? "err" : ""}
                      value={shipping.city}
                      onChange={(e) => setShip("city", e.target.value)}
                      placeholder="City"
                    />
                  </div>
                  <div>
                    <label className="field-label">Postal Code</label>
                    <input
                      className={errors.postalCode ? "err" : ""}
                      value={shipping.postalCode}
                      onChange={(e) => setShip("postalCode", e.target.value)}
                      placeholder="00000"
                    />
                  </div>
                  <div>
                    <label className="field-label">Country</label>
                    <input
                      className={errors.country ? "err" : ""}
                      value={shipping.country}
                      onChange={(e) => setShip("country", e.target.value)}
                      placeholder="Country"
                    />
                  </div>
                </div>
                <div className="mb-8">
                  <label className="field-label">Phone (optional)</label>
                  <input
                    value={shipping.phone}
                    onChange={(e) => setShip("phone", e.target.value)}
                    placeholder="+1 234 567 8900"
                  />
                </div>
                <div className="flex justify-between">
                  <button className="btn btn-outline" onClick={() => goTo("shop")}>
                    <ArrowLeft size={14} /> Back to Shop
                  </button>
                  <button
                    className="btn btn-dark"
                    onClick={() => validateShipping() && setStep("payment")}
                  >
                    Continue to Payment <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            )}

            {step === "payment" && (
              <div>
                <h3 className="display flex items-center gap-2" style={{ fontSize: "1.4rem", marginBottom: "0.5rem" }}>
                  Payment <Lock size={15} color="#948C7C" />
                </h3>
                <p className="muted" style={{ fontSize: "0.82rem", marginBottom: "1.5rem" }}>
                  This is a simulated checkout for demonstration — no real card will be charged.
                </p>
                <div className="mb-5">
                  <label className="field-label">Name on Card</label>
                  <input
                    className={errors.cardName ? "err" : ""}
                    value={payment.cardName}
                    onChange={(e) => setPay("cardName", e.target.value)}
                    placeholder="Amina Khan"
                  />
                </div>
                <div className="mb-5">
                  <label className="field-label">Card Number</label>
                  <input
                    className={errors.cardNumber ? "err" : ""}
                    value={payment.cardNumber}
                    onChange={(e) => setPay("cardNumber", formatCardNumber(e.target.value))}
                    placeholder="4242 4242 4242 4242"
                    inputMode="numeric"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-5 mb-8">
                  <div>
                    <label className="field-label">Expiry</label>
                    <input
                      className={errors.expiry ? "err" : ""}
                      value={payment.expiry}
                      onChange={(e) => setPay("expiry", formatExpiry(e.target.value))}
                      placeholder="MM / YY"
                      inputMode="numeric"
                    />
                  </div>
                  <div>
                    <label className="field-label">CVC</label>
                    <input
                      className={errors.cvc ? "err" : ""}
                      value={payment.cvc}
                      onChange={(e) => setPay("cvc", e.target.value.replace(/\D/g, "").slice(0, 4))}
                      placeholder="123"
                      inputMode="numeric"
                    />
                  </div>
                </div>
                <div className="flex justify-between">
                  <button className="btn btn-outline" onClick={() => setStep("shipping")}>
                    <ArrowLeft size={14} /> Back
                  </button>
                  <button className="btn btn-gold thread-shimmer" disabled={processing} onClick={handlePay}>
                    {processing ? "Processing…" : `Pay ${money(subtotal + shippingCost)}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div>
            <OrderSummary cart={cart} subtotal={subtotal} shippingCost={shippingCost} />
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  FOOTER                                                             */
/* ------------------------------------------------------------------ */

const Footer = ({ goTo }) => (
  <footer style={{ background: "#0E0D0C", color: "#C7C0AF" }} className="px-6 md:px-10 pt-16 pb-8">
    <div style={{ maxWidth: 1280, margin: "0 auto" }}>
      <div className="grid sm:grid-cols-3 gap-10 mb-12">
        <div>
          <p className="display" style={{ fontSize: "1.5rem", color: "#F7F3EA", letterSpacing: "0.1em", marginBottom: "0.8rem" }}>
            DIYAR
          </p>
          <p style={{ fontSize: "0.85rem", lineHeight: 1.7 }}>
            Fragrances inspired by home — composed slowly, worn close.
          </p>
        </div>
        <div>
          <p className="eyebrow on-dark mb-4">Shop</p>
          <div className="flex flex-col gap-2" style={{ fontSize: "0.85rem" }}>
            <button onClick={() => goTo("shop")} className="link-underline" style={{ background: "none", border: "none", color: "#C7C0AF", textAlign: "left", cursor: "pointer" }}>
              Full Collection
            </button>
            <button onClick={() => goTo("story")} className="link-underline" style={{ background: "none", border: "none", color: "#C7C0AF", textAlign: "left", cursor: "pointer" }}>
              The House
            </button>
          </div>
        </div>
        <div>
          <p className="eyebrow on-dark mb-4">Stay in Touch</p>
          <p style={{ fontSize: "0.85rem", marginBottom: "0.8rem" }}>New scents, before anyone else.</p>
          <div className="flex" style={{ maxWidth: 280 }}>
            <input
              placeholder="Email address"
              style={{ borderColor: "rgba(199,192,175,0.3)", color: "#F7F3EA", fontSize: "0.82rem" }}
            />
          </div>
        </div>
      </div>
      <div className="thread-divider mb-6" />
      <p style={{ fontSize: "0.72rem", letterSpacing: "0.05em", opacity: 0.6, textAlign: "center" }}>
        © 2026 Diyar Parfum House. All rights reserved.
      </p>
    </div>
  </footer>
);

/* ------------------------------------------------------------------ */
/*  APP ROOT                                                           */
/* ------------------------------------------------------------------ */

export default function DiyarStore() {
  const [page, setPage] = useState("home");
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const rootRef = useRef(null);

  const goTo = (nextPage, productId = null) => {
    setPage(nextPage);
    if (productId) setSelectedProductId(productId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const addToCart = (productId, size, qty) => {
    setCart((prev) => {
      const cartId = `${productId}-${size}`;
      const existing = prev.find((i) => i.cartId === cartId);
      if (existing) {
        return prev.map((i) => (i.cartId === cartId ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { cartId, productId, size, qty }];
    });
    setCartOpen(true);
  };

  const updateQty = (cartId, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.cartId === cartId ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const removeItem = (cartId) => setCart((prev) => prev.filter((i) => i.cartId !== cartId));
  const clearCart = () => setCart([]);

  const subtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        return sum + product.prices[item.size] * item.qty;
      }, 0),
    [cart]
  );
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="diyar" ref={rootRef}>
      <GlobalStyle />

      <Header page={page} goTo={goTo} cartCount={cartCount} openCart={() => setCartOpen(true)} scrolled={scrolled || page !== "home"} />

      {page === "home" && <HomePage goTo={goTo} />}
      {page === "story" && <StoryPage />}
      {page === "shop" && <ShopPage goTo={goTo} />}
      {page === "product" && <ProductPage productId={selectedProductId} goTo={goTo} addToCart={addToCart} />}
      {page === "checkout" && <CheckoutPage cart={cart} subtotal={subtotal} goTo={goTo} clearCart={clearCart} />}

      <Footer goTo={goTo} />

      <CartDrawer
        open={cartOpen}
        close={() => setCartOpen(false)}
        cart={cart}
        updateQty={updateQty}
        removeItem={removeItem}
        subtotal={subtotal}
        goTo={goTo}
      />
    </div>
  );
}
