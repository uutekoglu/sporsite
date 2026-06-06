"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

// ─── mock data ───────────────────────────────────────────────
const CATEGORIES = [
  { id: "krampon",  label: "Krampon",       icon: "⚽", count: 284 },
  { id: "tenis",    label: "Tenis",         icon: "🎾", count: 193 },
  { id: "golf",     label: "Golf",          icon: "⛳", count: 97  },
  { id: "bisiklet", label: "Bisiklet",      icon: "🚴", count: 312 },
  { id: "fitness",  label: "Fitness",       icon: "🏋️", count: 441 },
  { id: "yuzme",    label: "Yüzme",         icon: "🏊", count: 118 },
  { id: "kayak",    label: "Kayak",         icon: "⛷️", count: 76  },
  { id: "diger",    label: "Diğer",         icon: "🏅", count: 529 },
];

const LISTINGS = [
  {
    id: 1,
    title: "Nike Mercurial Vapor 15 Elite",
    category: "Krampon",
    price: 1850,
    originalPrice: 3200,
    condition: "İyi",
    conditionColor: "#1D9E75",
    location: "İstanbul",
    image: null,
    initials: "NK",
    color: "#E1F5EE",
    textColor: "#085041",
    seller: "Mert A.",
    sellerRating: 4.8,
    age: "2 gün önce",
  },
  {
    id: 2,
    title: "Wilson Pro Staff RF97 Raket",
    category: "Tenis",
    price: 3200,
    originalPrice: 5800,
    condition: "Az kullanılmış",
    conditionColor: "#378ADD",
    location: "Ankara",
    image: null,
    initials: "WL",
    color: "#E6F1FB",
    textColor: "#0C447C",
    seller: "Selin K.",
    sellerRating: 5.0,
    age: "5 saat önce",
  },
  {
    id: 3,
    title: "Titleist TSR3 Driver",
    category: "Golf",
    price: 4500,
    originalPrice: 9000,
    condition: "İyi",
    conditionColor: "#1D9E75",
    location: "İzmir",
    image: null,
    initials: "TT",
    color: "#EAF3DE",
    textColor: "#27500A",
    seller: "Bora D.",
    sellerRating: 4.6,
    age: "1 gün önce",
  },
  {
    id: 4,
    title: "Trek Domane SL5 Yol Bisikleti",
    category: "Bisiklet",
    price: 28000,
    originalPrice: 52000,
    condition: "İyi",
    conditionColor: "#1D9E75",
    location: "İstanbul",
    image: null,
    initials: "TR",
    color: "#FAEEDA",
    textColor: "#633806",
    seller: "Can Y.",
    sellerRating: 4.9,
    age: "3 saat önce",
  },
  {
    id: 5,
    title: "Technogym Kinesis Personal",
    category: "Fitness",
    price: 12000,
    originalPrice: 24000,
    condition: "Orta",
    conditionColor: "#BA7517",
    location: "Bursa",
    image: null,
    initials: "TG",
    color: "#FAECE7",
    textColor: "#712B13",
    seller: "Hande B.",
    sellerRating: 4.3,
    age: "1 hafta önce",
  },
  {
    id: 6,
    title: "Salomon S/Race GS Pro Kayak",
    category: "Kayak",
    price: 6800,
    originalPrice: 14000,
    condition: "İyi",
    conditionColor: "#1D9E75",
    location: "Erzurum",
    image: null,
    initials: "SL",
    color: "#EEEDFE",
    textColor: "#3C3489",
    seller: "Kerem T.",
    sellerRating: 4.7,
    age: "4 gün önce",
  },
];

const STATS = [
  { value: "12.400+", label: "Aktif ilan" },
  { value: "8.200+", label: "Kayıtlı kullanıcı" },
  { value: "₺2.1M+", label: "Gerçekleşen satış" },
  { value: "4.8★", label: "Ortalama puan" },
];

// ─── sub-components ──────────────────────────────────────────

function StarRating({ value }) {
  return (
    <span style={{ fontSize: 12, color: "#BA7517", letterSpacing: -0.5 }}>
      {"★".repeat(Math.floor(value))}
      <span style={{ color: "#D3D1C7" }}>{"★".repeat(5 - Math.floor(value))}</span>
      <span style={{ marginLeft: 4, color: "#888780", fontSize: 11 }}>{value}</span>
    </span>
  );
}

function ConditionBadge({ label, color }) {
  const bg = color + "22";
  return (
    <span
      style={{
        fontSize: 11,
        fontWeight: 500,
        padding: "2px 8px",
        borderRadius: 20,
        background: bg,
        color: color,
        border: `1px solid ${color}44`,
      }}
    >
      {label}
    </span>
  );
}

function ListingCard({ item }) {
  const [saved, setSaved] = useState(false);
  const discount = Math.round((1 - item.price / item.originalPrice) * 100);

  return (
    <Link href={`/ilan/${item.id}`} style={{ textDecoration: "none" }}>
      <div className="listing-card" style={{
        background: "var(--card-bg)",
        border: "1px solid var(--border)",
        borderRadius: 16,
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform 0.18s, border-color 0.18s",
        position: "relative",
      }}>
        {/* image area */}
        <div style={{
          height: 180,
          background: item.color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}>
          <span style={{ fontSize: 56, fontWeight: 700, color: item.textColor, opacity: 0.18, fontFamily: "var(--font-display)", letterSpacing: -2 }}>
            {item.initials}
          </span>
          {/* discount badge */}
          <div style={{
            position: "absolute",
            top: 12,
            left: 12,
            background: "#E24B4A",
            color: "#fff",
            fontSize: 11,
            fontWeight: 700,
            padding: "3px 8px",
            borderRadius: 6,
          }}>
            -{discount}%
          </div>
          {/* save button */}
          <button
            onClick={(e) => { e.preventDefault(); setSaved(!saved); }}
            style={{
              position: "absolute",
              top: 10,
              right: 10,
              background: "rgba(255,255,255,0.85)",
              border: "none",
              borderRadius: 8,
              width: 32,
              height: 32,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              transition: "transform 0.15s",
            }}
            aria-label="Favoriye ekle"
          >
            {saved ? "❤️" : "🤍"}
          </button>
        </div>

        {/* content */}
        <div style={{ padding: "14px 16px 16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
            <p style={{ fontSize: 13, color: "var(--text-muted)", margin: 0 }}>{item.category}</p>
            <ConditionBadge label={item.condition} color={item.conditionColor} />
          </div>

          <p style={{ fontSize: 15, fontWeight: 600, color: "var(--text)", margin: "0 0 10px", lineHeight: 1.3, fontFamily: "var(--font-body)" }}>
            {item.title}
          </p>

          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 10 }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: "var(--text)", fontFamily: "var(--font-display)" }}>
              {item.price.toLocaleString("tr-TR")} ₺
            </span>
            <span style={{ fontSize: 13, color: "var(--text-muted)", textDecoration: "line-through" }}>
              {item.originalPrice.toLocaleString("tr-TR")} ₺
            </span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border)", paddingTop: 10 }}>
            <div>
              <p style={{ fontSize: 12, fontWeight: 500, color: "var(--text)", margin: 0 }}>{item.seller}</p>
              <StarRating value={item.sellerRating} />
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: 11, color: "var(--text-muted)", margin: 0 }}>{item.location}</p>
              <p style={{ fontSize: 11, color: "var(--text-muted)", margin: 0 }}>{item.age}</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ─── main component ──────────────────────────────────────────

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/ilanlar?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --font-display: 'Syne', sans-serif;
          --font-body: 'DM Sans', sans-serif;
          --text: #1a1a1a;
          --text-muted: #888780;
          --border: #e8e6df;
          --card-bg: #ffffff;
          --surface: #f7f5f0;
          --accent: #1D9E75;
          --accent-dark: #085041;
          --accent-light: #E1F5EE;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: var(--font-body); color: var(--text); background: #fafaf8; }

        .listing-card:hover {
          transform: translateY(-3px);
          border-color: #c0c0b8 !important;
        }

        .cat-chip:hover {
          background: var(--accent) !important;
          color: #fff !important;
          border-color: var(--accent) !important;
        }

        .cta-btn:hover { background: var(--accent-dark) !important; }

        .nav-link:hover { color: var(--accent) !important; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.6s ease both; }
        .fade-up-1 { animation-delay: 0.1s; }
        .fade-up-2 { animation-delay: 0.22s; }
        .fade-up-3 { animation-delay: 0.34s; }
        .fade-up-4 { animation-delay: 0.46s; }

        @keyframes ticker {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .ticker-track {
          display: flex;
          width: max-content;
          animation: ticker 28s linear infinite;
        }
        .ticker-track:hover { animation-play-state: paused; }

        @media (max-width: 768px) {
          .hero-title { font-size: 48px !important; }
          .listings-grid { grid-template-columns: 1fr 1fr !important; }
          .stats-row { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .hero-title { font-size: 36px !important; }
          .listings-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <div style={{ minHeight: "100vh", fontFamily: "var(--font-body)" }}>

        {/* ── navbar ── */}
        <nav style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: scrolled ? "rgba(250,250,248,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
          transition: "all 0.3s ease",
          padding: "0 32px",
        }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Link href="/" style={{ textDecoration: "none" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: "var(--text)", letterSpacing: -0.5 }}>
                spor<span style={{ color: "var(--accent)" }}>ikinci</span>
              </span>
            </Link>

            <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
              {[
                { label: "İlanlar",        href: "/ilanlar" },
                { label: "Kategoriler",    href: "/ilanlar" },
                { label: "Nasıl çalışır?", href: "#nasil-calisir" },
              ].map(l => (
                <Link key={l.label} href={l.href} className="nav-link" style={{ fontSize: 14, color: "var(--text-muted)", textDecoration: "none", transition: "color 0.15s", fontWeight: 500 }}>
                  {l.label}
                </Link>
              ))}
            </div>

            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Link href="/giris" style={{ fontSize: 14, fontWeight: 500, color: "var(--text)", textDecoration: "none", padding: "8px 16px" }}>
                Giriş yap
              </Link>
              <Link href="/ilan-ver" style={{
                fontSize: 14,
                fontWeight: 600,
                color: "#fff",
                textDecoration: "none",
                padding: "8px 18px",
                background: "var(--accent)",
                borderRadius: 10,
                fontFamily: "var(--font-display)",
                transition: "background 0.15s",
              }}>
                + İlan ver
              </Link>
            </div>
          </div>
        </nav>

        {/* ── ticker bar ── */}
        <div style={{ background: "var(--accent)", overflow: "hidden", padding: "9px 0" }}>
          <div className="ticker-track">
            {[...Array(2)].map((_, i) => (
              <span key={i} style={{ display: "flex", gap: 0 }}>
                {["⚽ Krampon", "🎾 Tenis raketi", "⛳ Golf ekipmanı", "🚴 Bisiklet", "🏋️ Fitness aleti", "⛷️ Kayak", "🏊 Yüzme ekipmanı", "🏀 Basketbol"].map(item => (
                  <span key={item} style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#fff",
                    whiteSpace: "nowrap",
                    padding: "0 32px",
                    opacity: 0.9,
                    fontFamily: "var(--font-display)",
                    letterSpacing: 0.3,
                  }}>
                    {item}
                    <span style={{ marginLeft: 32, opacity: 0.4 }}>·</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* ── hero ── */}
        <section ref={heroRef} style={{
          background: "var(--surface)",
          padding: "80px 32px 72px",
          borderBottom: "1px solid var(--border)",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* background grid pattern */}
          <div style={{
            position: "absolute", inset: 0, opacity: 0.035,
            backgroundImage: "repeating-linear-gradient(0deg, #000 0, #000 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #000 0, #000 1px, transparent 1px, transparent 40px)",
          }} />

          <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
            <div className="fade-up" style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "var(--accent-light)",
              color: "var(--accent-dark)",
              padding: "6px 14px",
              borderRadius: 20,
              fontSize: 13,
              fontWeight: 500,
              marginBottom: 24,
              border: "1px solid #9FE1CB",
            }}>
              <span>✦</span>
              Türkiye'nin spor ekipmanı pazarı
            </div>

            <h1 className="hero-title fade-up fade-up-1" style={{
              fontFamily: "var(--font-display)",
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: -3,
              color: "var(--text)",
              marginBottom: 20,
              maxWidth: 720,
            }}>
              Sahadan{" "}
              <span style={{
                color: "var(--accent)",
                display: "inline-block",
                position: "relative",
              }}>
                sana
                <svg style={{ position: "absolute", bottom: -6, left: 0, width: "100%" }} viewBox="0 0 200 12" preserveAspectRatio="none">
                  <path d="M2 8 Q100 2 198 8" stroke="#1D9E75" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
                </svg>
              </span>
              {" "}geliyor.
            </h1>

            <p className="fade-up fade-up-2" style={{
              fontSize: 18,
              color: "var(--text-muted)",
              maxWidth: 480,
              lineHeight: 1.65,
              marginBottom: 36,
              fontWeight: 300,
            }}>
              İkinci el spor ekipmanı al, sat. Krampondan golf sopasına, tenis raketinden bisiklete — hepsi burada.
            </p>

            {/* search */}
            <form className="fade-up fade-up-3" onSubmit={handleSearch} style={{
              display: "flex",
              gap: 0,
              maxWidth: 540,
              background: "#fff",
              border: "1.5px solid var(--border)",
              borderRadius: 14,
              overflow: "hidden",
              boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
            }}>
              <span style={{ padding: "0 14px", display: "flex", alignItems: "center", color: "var(--text-muted)", fontSize: 18 }}>🔍</span>
              <input
                type="text"
                placeholder="Nike krampon, Wilson raket..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  fontSize: 15,
                  fontFamily: "var(--font-body)",
                  color: "var(--text)",
                  background: "transparent",
                  padding: "14px 0",
                }}
              />
              <button
                type="submit"
                className="cta-btn"
                style={{
                  background: "var(--accent)",
                  color: "#fff",
                  border: "none",
                  padding: "0 24px",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "var(--font-display)",
                  transition: "background 0.15s",
                  whiteSpace: "nowrap",
                }}
              >
                Ara
              </button>
            </form>

            <p className="fade-up fade-up-4" style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 12 }}>
              Popüler:{" "}
              {["Nike Air Zoom", "Babolat Pure", "Trek bisiklet", "Fitness bandı"].map((t, i) => (
                <span key={t}>
                  <Link href={`/ilanlar?q=${t}`} style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 500 }}>{t}</Link>
                  {i < 3 && <span style={{ margin: "0 6px", opacity: 0.4 }}>·</span>}
                </span>
              ))}
            </p>
          </div>
        </section>

        {/* ── stats ── */}
        <section style={{ background: "#fff", borderBottom: "1px solid var(--border)", padding: "28px 32px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div className="stats-row" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0 }}>
              {STATS.map((s, i) => (
                <div key={s.label} style={{
                  textAlign: "center",
                  padding: "16px 24px",
                  borderRight: i < 3 ? "1px solid var(--border)" : "none",
                }}>
                  <p style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 800, color: "var(--text)", letterSpacing: -1, margin: 0 }}>
                    {s.value}
                  </p>
                  <p style={{ fontSize: 13, color: "var(--text-muted)", margin: "3px 0 0", fontWeight: 400 }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── categories ── */}
        <section style={{ padding: "56px 32px 0" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24 }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 700, letterSpacing: -1 }}>
                Kategoriler
              </h2>
              <Link href="/kategoriler" style={{ fontSize: 14, color: "var(--accent)", textDecoration: "none", fontWeight: 500 }}>
                Tümünü gör →
              </Link>
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {CATEGORIES.map(cat => (
                <Link key={cat.id} href={`/ilanlar?kategori=${cat.id}`} style={{ textDecoration: "none" }}>
                  <div className="cat-chip" style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "10px 18px",
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 100,
                    cursor: "pointer",
                    transition: "all 0.15s",
                    fontSize: 14,
                    fontWeight: 500,
                    color: "var(--text)",
                  }}>
                    <span>{cat.icon}</span>
                    <span>{cat.label}</span>
                    <span style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 400 }}>({cat.count})</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── featured listings ── */}
        <section style={{ padding: "56px 32px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 28 }}>
              <div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 700, letterSpacing: -1, marginBottom: 4 }}>
                  Öne çıkan ilanlar
                </h2>
                <p style={{ fontSize: 14, color: "var(--text-muted)" }}>Son eklenen ve en çok beğenilenler</p>
              </div>
              <Link href="/ilanlar" style={{ fontSize: 14, color: "var(--accent)", textDecoration: "none", fontWeight: 500 }}>
                Tüm ilanlar →
              </Link>
            </div>

            <div className="listings-grid" style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 20,
            }}>
              {LISTINGS.map(item => <ListingCard key={item.id} item={item} />)}
            </div>
          </div>
        </section>

        {/* ── how it works ── */}
        <section id="nasil-calisir" style={{ padding: "72px 32px", background: "var(--surface)", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 52 }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 800, letterSpacing: -1.5, marginBottom: 12 }}>
                Nasıl çalışır?
              </h2>
              <p style={{ fontSize: 16, color: "var(--text-muted)", fontWeight: 300 }}>
                İki dakikada ilan ver ya da güvenle al
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24 }}>
              {[
                { step: "01", title: "İlan ver", desc: "Ekipmanını fotoğrafla, fiyat belirle, ilan ver. 2 dakika yeter.", icon: "📸" },
                { step: "02", title: "Alıcıyla buluş", desc: "Mesajlaş, teklif al, fiyat üzerinde anlaş.", icon: "💬" },
                { step: "03", title: "Güvenli öde", desc: "Escrow sistemiyle para, kargoya verilince hesabına geçer.", icon: "🔒" },
                { step: "04", title: "Puan kazan", desc: "Her işlem sonrası değerlendirme yap, güven puanı biriktir.", icon: "⭐" },
              ].map((item, i) => (
                <div key={item.step} style={{
                  background: "#fff",
                  border: "1px solid var(--border)",
                  borderRadius: 16,
                  padding: "28px 24px",
                  position: "relative",
                  overflow: "hidden",
                }}>
                  <span style={{
                    position: "absolute",
                    top: 16,
                    right: 20,
                    fontFamily: "var(--font-display)",
                    fontSize: 48,
                    fontWeight: 800,
                    color: "var(--text)",
                    opacity: 0.04,
                    lineHeight: 1,
                  }}>
                    {item.step}
                  </span>
                  <div style={{ fontSize: 32, marginBottom: 16 }}>{item.icon}</div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.6, fontWeight: 300 }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── cta banner ── */}
        <section style={{ padding: "72px 32px", background: "var(--accent)" }}>
          <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: 42,
              fontWeight: 800,
              color: "#fff",
              letterSpacing: -2,
              marginBottom: 16,
              lineHeight: 1.1,
            }}>
              Garda duran ekipman varsa,<br />birisi bekliyor.
            </h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.75)", marginBottom: 32, fontWeight: 300 }}>
              Hemen ilan ver, aynı gün alıcı bul.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/ilan-ver" style={{
                background: "#fff",
                color: "var(--accent)",
                padding: "14px 32px",
                borderRadius: 12,
                fontSize: 15,
                fontWeight: 700,
                textDecoration: "none",
                fontFamily: "var(--font-display)",
                transition: "opacity 0.15s",
              }}>
                İlan ver
              </Link>
              <Link href="/ilanlar" style={{
                background: "transparent",
                color: "#fff",
                padding: "14px 32px",
                borderRadius: 12,
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
                border: "1.5px solid rgba(255,255,255,0.4)",
                fontFamily: "var(--font-display)",
              }}>
                İlanlara bak
              </Link>
            </div>
          </div>
        </section>

        {/* ── footer ── */}
        <footer style={{ background: "#111", padding: "48px 32px 32px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
              <div>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 20, color: "#fff", marginBottom: 12 }}>
                  spor<span style={{ color: "var(--accent)" }}>ikinci</span>
                </p>
                <p style={{ fontSize: 14, color: "#888", lineHeight: 1.6, fontWeight: 300, maxWidth: 260 }}>
                  Türkiye'nin spor ekipmanı ikinci el platformu. Güvenli al, kolay sat.
                </p>
              </div>
              {[
                { title: "Platform", links: ["İlanlar", "Kategoriler", "Satıcılar", "Nasıl çalışır"] },
                { title: "Destek", links: ["Yardım merkezi", "Güvenli alışveriş", "Anlaşmazlık çözme", "Bize ulaş"] },
                { title: "Şirket", links: ["Hakkımızda", "Blog", "Kariyer", "Gizlilik"] },
              ].map(col => (
                <div key={col.title}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "#fff", marginBottom: 14, fontFamily: "var(--font-display)", letterSpacing: 0.5 }}>
                    {col.title}
                  </p>
                  {col.links.map(l => (
                    <p key={l} style={{ marginBottom: 8 }}>
                      <Link href="#" style={{ fontSize: 14, color: "#888", textDecoration: "none", fontWeight: 300 }}>
                        {l}
                      </Link>
                    </p>
                  ))}
                </div>
              ))}
            </div>
            <div style={{ borderTop: "1px solid #222", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <p style={{ fontSize: 13, color: "#555", fontWeight: 300 }}>
                © 2025 sporikinci. Tüm hakları saklıdır.
              </p>
              <p style={{ fontSize: 13, color: "#555", fontWeight: 300 }}>
                🇹🇷 Türkiye
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
