"use client";

import { useState } from "react";
import Link from "next/link";

const STATS = [
  { label:"Toplam görüntülenme", value:"1.284",  icon:"👁",  color:"#E6F1FB", textColor:"#0C447C" },
  { label:"Aktif ilan",          value:"4",       icon:"📋",  color:"#E1F5EE", textColor:"#085041" },
  { label:"Bekleyen teklif",     value:"3",       icon:"🤝",  color:"#FAEEDA", textColor:"#633806" },
  { label:"Toplam kazanç",       value:"₺8.450",  icon:"💰",  color:"#EAF3DE", textColor:"#27500A" },
];

const MY_LISTINGS = [
  { id:1, title:"Nike Mercurial Vapor 15 Elite", category:"Krampon", price:1850, views:312, offers:2, status:"aktif",   ini:"NK", bg:"#E1F5EE", tc:"#085041", date:"2 gün önce" },
  { id:2, title:"Wilson Pro Staff RF97 Raket",   category:"Tenis",   price:3200, views:198, offers:1, status:"aktif",   ini:"WL", bg:"#E6F1FB", tc:"#0C447C", date:"5 gün önce" },
  { id:3, title:"Titleist TSR3 Driver",          category:"Golf",    price:4500, views:87,  offers:0, status:"aktif",   ini:"TT", bg:"#EAF3DE", tc:"#27500A", date:"1 hafta önce" },
  { id:4, title:"Adidas Predator Elite FG",      category:"Krampon", price:2100, views:445, offers:0, status:"satildi", ini:"AP", bg:"#FCEBEB", tc:"#791F1F", date:"3 hafta önce" },
];

const OFFERS = [
  { id:1, listing:"Nike Mercurial Vapor 15 Elite", buyer:"Ahmet K.", offer:1600, original:1850, time:"2 saat önce",  avatar:"AK" },
  { id:2, listing:"Nike Mercurial Vapor 15 Elite", buyer:"Zeynep B.", offer:1750, original:1850, time:"5 saat önce",  avatar:"ZB" },
  { id:3, listing:"Wilson Pro Staff RF97 Raket",   buyer:"Emre T.",  offer:2900, original:3200, time:"1 gün önce",  avatar:"ET" },
];

const SALES = [
  { id:1, title:"Trek Domane SL5 Yol Bisikleti", buyer:"Can Y.",  price:28000, date:"15 Mayıs 2025", status:"tamamlandi", ini:"TR", bg:"#FAEEDA" },
  { id:2, title:"Babolat Pure Aero Raket",        buyer:"Selin M.", price:2800,  date:"3 Mayıs 2025",  status:"tamamlandi", ini:"BP", bg:"#FAEEDA" },
];

const TABS = ["Genel Bakış", "İlanlarım", "Teklifler", "Satışlar"];

function StatusBadge({ status }) {
  const map = {
    aktif:       { label:"Aktif",     bg:"#E1F5EE", color:"#085041" },
    satildi:     { label:"Satıldı",   bg:"#F1EFE8", color:"#5F5E5A" },
    tamamlandi:  { label:"Tamamlandı",bg:"#E1F5EE", color:"#085041" },
  };
  const s = map[status] || map.aktif;
  return <span style={{ fontSize:11, fontWeight:600, padding:"3px 10px", borderRadius:20, background:s.bg, color:s.color }}>{s.label}</span>;
}

export default function SaticiPaneliPage() {
  const [tab,          setTab]          = useState(0);
  const [offerActions, setOfferActions] = useState({});

  const handleOffer = (id, action) => setOfferActions(prev => ({ ...prev, [id]: action }));

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        :root{--fd:'Syne',sans-serif;--fb:'DM Sans',sans-serif;--txt:#1a1a1a;--muted:#888780;--border:#e8e6df;--surf:#f7f5f0;--acc:#1D9E75;--acc-dk:#085041;--acc-lt:#E1F5EE;}
        body{font-family:var(--fb);background:#fafaf8;color:var(--txt);}
        a{text-decoration:none;color:inherit;}
        .tab-btn{padding:10px 20px;border:none;background:transparent;cursor:pointer;font-size:14px;font-weight:500;font-family:var(--fb);color:var(--muted);border-bottom:2px solid transparent;transition:all .15s;white-space:nowrap;}
        .tab-btn.active{color:var(--txt);border-bottom-color:var(--txt);font-weight:600;}
        .tab-btn:hover{color:var(--txt);}
        .listing-row{display:flex;align-items:center;gap:14px;padding:16px;background:#fff;border:1px solid var(--border);border-radius:14px;transition:border-color .15s;}
        .listing-row:hover{border-color:#bbb;}
        .offer-card{background:#fff;border:1px solid var(--border);border-radius:14px;padding:18px 20px;}
        .btn-accept{background:var(--acc);color:#fff;border:none;border-radius:9px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;font-family:var(--fb);transition:background .15s;}
        .btn-accept:hover{background:var(--acc-dk);}
        .btn-reject{background:transparent;color:var(--muted);border:1px solid var(--border);border-radius:9px;padding:8px 16px;font-size:13px;cursor:pointer;font-family:var(--fb);transition:border-color .15s;}
        .btn-reject:hover{border-color:var(--txt);color:var(--txt);}
        .sale-row{display:flex;align-items:center;gap:14px;padding:16px;background:#fff;border:1px solid var(--border);border-radius:14px;}
      `}</style>

      {/* navbar */}
      <nav style={{ background:"rgba(250,250,248,.97)", borderBottom:"1px solid var(--border)", padding:"0 24px", position:"sticky", top:0, zIndex:50 }}>
        <div style={{ maxWidth:1200, margin:"0 auto", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <Link href="/" style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:20 }}>
            spor<span style={{ color:"var(--acc)" }}>ikinci</span>
          </Link>
          <div style={{ display:"flex", gap:16, alignItems:"center" }}>
            <Link href="/ilanlar" style={{ fontSize:13, color:"var(--muted)" }}>İlanlar</Link>
            <Link href="/ilan-ver" style={{ fontSize:13, fontWeight:700, color:"#fff", padding:"8px 16px", background:"var(--acc)", borderRadius:9, fontFamily:"var(--fd)" }}>+ İlan ver</Link>
          </div>
        </div>
      </nav>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"32px 24px 80px" }}>

        {/* header */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:32 }}>
          <div style={{ display:"flex", alignItems:"center", gap:14 }}>
            <div style={{ width:52, height:52, borderRadius:"50%", background:"var(--acc-lt)", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"var(--fd)", fontWeight:700, fontSize:18, color:"var(--acc-dk)" }}>
              MA
            </div>
            <div>
              <h1 style={{ fontFamily:"var(--fd)", fontSize:22, fontWeight:800, letterSpacing:-.5, margin:0 }}>Mert A.</h1>
              <p style={{ fontSize:13, color:"var(--muted)", margin:0 }}>Satıcı · Üye: Mart 2022 · ⭐ 4.8</p>
            </div>
          </div>
          <Link href="/ilan-ver" style={{ background:"var(--acc)", color:"#fff", padding:"11px 22px", borderRadius:11, fontSize:14, fontWeight:700, fontFamily:"var(--fd)" }}>
            + Yeni ilan ver
          </Link>
        </div>

        {/* stats */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:32 }}>
          {STATS.map(s => (
            <div key={s.label} style={{ background:s.color, borderRadius:16, padding:"20px 20px" }}>
              <div style={{ fontSize:24, marginBottom:8 }}>{s.icon}</div>
              <p style={{ fontFamily:"var(--fd)", fontSize:26, fontWeight:800, color:s.textColor, margin:"0 0 4px", letterSpacing:-1 }}>{s.value}</p>
              <p style={{ fontSize:12, color:s.textColor, opacity:.7, margin:0 }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* tabs */}
        <div style={{ borderBottom:"1.5px solid var(--border)", marginBottom:24, display:"flex", gap:0, overflowX:"auto" }}>
          {TABS.map((t,i) => (
            <button key={t} className={`tab-btn${tab===i?" active":""}`} onClick={()=>setTab(i)}>
              {t}
              {i===2 && OFFERS.filter(o=>!offerActions[o.id]).length > 0 && (
                <span style={{ marginLeft:6, background:"#E24B4A", color:"#fff", fontSize:10, fontWeight:700, padding:"1px 6px", borderRadius:20 }}>
                  {OFFERS.filter(o=>!offerActions[o.id]).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ── TAB 0: Genel Bakış ── */}
        {tab === 0 && (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
            {/* recent listings */}
            <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:16, padding:"20px 22px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                <h2 style={{ fontFamily:"var(--fd)", fontSize:16, fontWeight:700 }}>Son ilanlar</h2>
                <button onClick={()=>setTab(1)} style={{ fontSize:12, color:"var(--acc)", background:"none", border:"none", cursor:"pointer", fontWeight:500 }}>Tümü →</button>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {MY_LISTINGS.slice(0,3).map(l => (
                  <div key={l.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px", background:"var(--surf)", borderRadius:10 }}>
                    <div style={{ width:36, height:36, background:l.bg, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:800, color:l.tc, fontFamily:"var(--fd)", flexShrink:0 }}>{l.ini}</div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <p style={{ fontSize:13, fontWeight:500, margin:0, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{l.title}</p>
                      <p style={{ fontSize:11, color:"var(--muted)", margin:0 }}>{l.views} görüntülenme · {l.offers} teklif</p>
                    </div>
                    <StatusBadge status={l.status} />
                  </div>
                ))}
              </div>
            </div>

            {/* pending offers */}
            <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:16, padding:"20px 22px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                <h2 style={{ fontFamily:"var(--fd)", fontSize:16, fontWeight:700 }}>Bekleyen teklifler</h2>
                <button onClick={()=>setTab(2)} style={{ fontSize:12, color:"var(--acc)", background:"none", border:"none", cursor:"pointer", fontWeight:500 }}>Tümü →</button>
              </div>
              {OFFERS.filter(o=>!offerActions[o.id]).length === 0 ? (
                <p style={{ fontSize:13, color:"var(--muted)", textAlign:"center", padding:"24px 0" }}>Bekleyen teklif yok</p>
              ) : (
                <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                  {OFFERS.filter(o=>!offerActions[o.id]).slice(0,3).map(o => (
                    <div key={o.id} style={{ padding:"10px 12px", background:"var(--surf)", borderRadius:10 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                        <span style={{ fontSize:12, fontWeight:500 }}>{o.buyer}</span>
                        <span style={{ fontSize:13, fontWeight:700, color:"var(--acc)", fontFamily:"var(--fd)" }}>{o.offer.toLocaleString("tr-TR")} ₺</span>
                      </div>
                      <p style={{ fontSize:11, color:"var(--muted)", margin:0, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{o.listing}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* performance chart placeholder */}
            <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:16, padding:"20px 22px", gridColumn:"1/-1" }}>
              <h2 style={{ fontFamily:"var(--fd)", fontSize:16, fontWeight:700, marginBottom:16 }}>Görüntülenme (son 7 gün)</h2>
              <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:80 }}>
                {[40,65,30,80,55,90,72].map((h,i) => (
                  <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                    <div style={{ width:"100%", height:`${h}%`, background:"var(--acc-lt)", borderRadius:"4px 4px 0 0", border:"1px solid #9FE1CB", transition:"height .3s" }} />
                    <span style={{ fontSize:10, color:"var(--muted)" }}>{["Pzt","Sal","Çar","Per","Cum","Cmt","Paz"][i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 1: İlanlarım ── */}
        {tab === 1 && (
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {MY_LISTINGS.map(l => (
              <div key={l.id} className="listing-row">
                <div style={{ width:56, height:56, background:l.bg, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontWeight:800, color:l.tc, fontFamily:"var(--fd)", flexShrink:0 }}>{l.ini}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <p style={{ fontSize:15, fontWeight:600, margin:"0 0 3px", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{l.title}</p>
                  <p style={{ fontSize:12, color:"var(--muted)", margin:0 }}>{l.category} · {l.date} · {l.views} görüntülenme · {l.offers} teklif</p>
                </div>
                <div style={{ textAlign:"right", flexShrink:0 }}>
                  <p style={{ fontFamily:"var(--fd)", fontSize:18, fontWeight:700, margin:"0 0 4px" }}>{l.price.toLocaleString("tr-TR")} ₺</p>
                  <StatusBadge status={l.status} />
                </div>
                <div style={{ display:"flex", gap:8, flexShrink:0 }}>
                  <Link href={`/ilan/${l.id}`} style={{ fontSize:12, padding:"7px 14px", border:"1px solid var(--border)", borderRadius:8, color:"var(--txt)", background:"#fff", fontWeight:500 }}>Gör</Link>
                  {l.status === "aktif" && (
                    <button style={{ fontSize:12, padding:"7px 14px", border:"1px solid var(--border)", borderRadius:8, color:"var(--muted)", background:"#fff", cursor:"pointer" }}>Düzenle</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── TAB 2: Teklifler ── */}
        {tab === 2 && (
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {OFFERS.map(o => {
              const action = offerActions[o.id];
              const disc   = Math.round((1 - o.offer/o.original)*100);
              return (
                <div key={o.id} className="offer-card">
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div style={{ width:40, height:40, borderRadius:"50%", background:"var(--acc-lt)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"var(--acc-dk)", fontFamily:"var(--fd)" }}>{o.avatar}</div>
                      <div>
                        <p style={{ fontSize:14, fontWeight:600, margin:0 }}>{o.buyer}</p>
                        <p style={{ fontSize:11, color:"var(--muted)", margin:0 }}>{o.time}</p>
                      </div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <p style={{ fontFamily:"var(--fd)", fontSize:22, fontWeight:800, color:"var(--acc)", margin:0 }}>{o.offer.toLocaleString("tr-TR")} ₺</p>
                      <p style={{ fontSize:11, color:"var(--muted)", margin:0 }}>Fiyat: {o.original.toLocaleString("tr-TR")} ₺ · -%{disc}</p>
                    </div>
                  </div>
                  <p style={{ fontSize:13, color:"var(--muted)", marginBottom:14, padding:"8px 12px", background:"var(--surf)", borderRadius:8 }}>
                    📋 {o.listing}
                  </p>
                  {action ? (
                    <div style={{ padding:"10px 14px", borderRadius:9, background: action==="kabul" ? "var(--acc-lt)" : "#F1EFE8", textAlign:"center" }}>
                      <p style={{ fontSize:13, fontWeight:600, color: action==="kabul" ? "var(--acc-dk)" : "var(--muted)", margin:0 }}>
                        {action==="kabul" ? "✅ Teklif kabul edildi" : "❌ Teklif reddedildi"}
                      </p>
                    </div>
                  ) : (
                    <div style={{ display:"flex", gap:10 }}>
                      <button className="btn-accept" style={{ flex:1 }} onClick={()=>handleOffer(o.id,"kabul")}>✓ Kabul et</button>
                      <button className="btn-reject" style={{ flex:1 }} onClick={()=>handleOffer(o.id,"red")}>✕ Reddet</button>
                      <button style={{ padding:"8px 16px", border:"1px solid var(--border)", borderRadius:9, background:"transparent", fontSize:13, cursor:"pointer", color:"var(--txt)", fontFamily:"var(--fb)" }}>💬 Karşı teklif</button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ── TAB 3: Satışlar ── */}
        {tab === 3 && (
          <div>
            <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:24 }}>
              {SALES.map(s => (
                <div key={s.id} className="sale-row">
                  <div style={{ width:52, height:52, background:s.bg, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:800, color:"#633806", fontFamily:"var(--fd)", flexShrink:0 }}>{s.ini}</div>
                  <div style={{ flex:1 }}>
                    <p style={{ fontSize:15, fontWeight:600, margin:"0 0 3px" }}>{s.title}</p>
                    <p style={{ fontSize:12, color:"var(--muted)", margin:0 }}>Alıcı: {s.buyer} · {s.date}</p>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <p style={{ fontFamily:"var(--fd)", fontSize:18, fontWeight:700, margin:"0 0 4px" }}>{s.price.toLocaleString("tr-TR")} ₺</p>
                    <StatusBadge status={s.status} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background:"var(--acc-lt)", border:"1px solid #9FE1CB", borderRadius:14, padding:"18px 22px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <p style={{ fontSize:13, color:"var(--acc-dk)", fontWeight:500, margin:0 }}>Toplam kazanç</p>
                <p style={{ fontFamily:"var(--fd)", fontSize:28, fontWeight:800, color:"var(--acc-dk)", margin:"4px 0 0", letterSpacing:-1 }}>₺{SALES.reduce((a,s)=>a+s.price,0).toLocaleString("tr-TR")}</p>
              </div>
              <div style={{ fontSize:32 }}>💰</div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}