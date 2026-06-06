"use client";

import { useState } from "react";
import Link from "next/link";

// ─── mock data ───────────────────────────────────────────────
const LISTINGS = {
  1:  { id:1,  title:"Nike Mercurial Vapor 15 Elite",   category:"Krampon",  brand:"Nike",      price:1850,  orig:3200,  condition:"iyi",  condLabel:"İyi",            condColor:"#1D9E75", location:"İstanbul", seller:"Mert A.",   sellerRating:4.8, sellerSales:34, sellerJoined:"Mart 2022", ini:"NK", bg:"#E1F5EE", tc:"#085041", desc:"Nike Mercurial Vapor 15 Elite krampon, sadece 8 maçta giyildi. Tabanda ve üst kısımda herhangi bir yırtık ya da hasar yok. Orijinal kutusuyla birlikte satılıyor. 42 numara. Zemin tipi: çim (FG). Kargoya özenle paketlenecektir.", specs:[{k:"Numara",v:"42"},{k:"Zemin",v:"Çim (FG)"},{k:"Renk",v:"Mavi/Beyaz"},{k:"Kullanım",v:"8 maç"},{k:"Orijinal kutu",v:"Var"}] },
  2:  { id:2,  title:"Wilson Pro Staff RF97 Raket",     category:"Tenis",    brand:"Wilson",    price:3200,  orig:5800,  condition:"az",   condLabel:"Az kullanılmış", condColor:"#378ADD", location:"Ankara",   seller:"Selin K.",  sellerRating:5.0, sellerSales:12, sellerJoined:"Ocak 2023", ini:"WL", bg:"#E6F1FB", tc:"#0C447C", desc:"Wilson Pro Staff RF97, Roger Federer iş birliğiyle üretilmiş efsane raket. Yalnızca antrenman seanslarında kullanıldı, turnuvada çıkmadı. Grip değiştirildi, kafes mükemmel durumda. Çantasıyla birlikte.", specs:[{k:"Ağırlık",v:"340g"},{k:"Kafa",v:"97 sq in"},{k:"Denge",v:"Baş ağır"},{k:"Grip",v:"L3"},{k:"Kılıf",v:"Var"}] },
  3:  { id:3,  title:"Titleist TSR3 Driver",            category:"Golf",     brand:"Titleist",  price:4500,  orig:9000,  condition:"iyi",  condLabel:"İyi",            condColor:"#1D9E75", location:"İzmir",    seller:"Bora D.",   sellerRating:4.6, sellerSales:8,  sellerJoined:"Haziran 2023", ini:"TT", bg:"#EAF3DE", tc:"#27500A", desc:"Titleist TSR3 Driver, 9 derece loft. Yaklaşık 1 sezon kullanıldı. Kafa üzerinde küçük bir contact izi var, görsel olarak normal. Shaft: Mitsubishi Tensei AV Blue 65S. Headcover dahil.", specs:[{k:"Loft",v:"9°"},{k:"Shaft",v:"Tensei AV Blue 65S"},{k:"El",v:"Sağ"},{k:"Headcover",v:"Var"},{k:"Kullanım",v:"1 sezon"}] },
  4:  { id:4,  title:"Trek Domane SL5 Yol Bisikleti",  category:"Bisiklet", brand:"Trek",      price:28000, orig:52000, condition:"iyi",  condLabel:"İyi",            condColor:"#1D9E75", location:"İstanbul", seller:"Can Y.",    sellerRating:4.9, sellerSales:5,  sellerJoined:"Şubat 2022", ini:"TR", bg:"#FAEEDA", tc:"#633806", desc:"Trek Domane SL5, 2022 model. Shimano 105 R7000 vites grubu, karbon fork. Toplam 3.200 km'de. Zincir ve ön dişli geçen ay değiştirildi. 54cm çerçeve. Şehir ve uzun tur için mükemmel.", specs:[{k:"Çerçeve",v:"54cm"},{k:"Vites",v:"Shimano 105"},{k:"Kilometre",v:"3.200 km"},{k:"Model",v:"2022"},{k:"Fork",v:"Karbon"}] },
};

const RELATED = [
  { id:7,  title:"Babolat Pure Aero Raket", price:2800, orig:4900, ini:"BP", bg:"#FAEEDA", tc:"#633806", category:"Tenis" },
  { id:11, title:"Head Speed MP Raket",     price:1900, orig:3400, ini:"HS", bg:"#EEEDFE", tc:"#3C3489", category:"Tenis" },
  { id:8,  title:"Adidas Predator Elite",   price:2100, orig:3800, ini:"AP", bg:"#FCEBEB", tc:"#791F1F", category:"Krampon" },
];

function Stars({ rating }) {
  return (
    <span>
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ color: i <= Math.floor(rating) ? "#BA7517" : "#D3D1C7", fontSize:14 }}>★</span>
      ))}
      <span style={{ fontSize:13, color:"#888780", marginLeft:4 }}>{rating}</span>
    </span>
  );
}

export default function IlanDetayPage({ params }) {
  const id = Number(params?.id) || 1;
  const item = LISTINGS[id] || LISTINGS[1];
  const disc = Math.round((1 - item.price / item.orig) * 100);

  const [saved,      setSaved]      = useState(false);
  const [activeImg,  setActiveImg]  = useState(0);
  const [showMsg,    setShowMsg]    = useState(false);
  const [showOffer,  setShowOffer]  = useState(false);
  const [msg,        setMsg]        = useState("");
  const [offer,      setOffer]      = useState("");
  const [sent,       setSent]       = useState(false);

  // fake image slots
  const images = [0,1,2,3];

  const handleSend = () => { setSent(true); setTimeout(()=>{ setShowMsg(false); setShowOffer(false); setSent(false); setMsg(""); setOffer(""); }, 1800); };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        :root{
          --fd:'Syne',sans-serif; --fb:'DM Sans',sans-serif;
          --txt:#1a1a1a; --muted:#888780; --border:#e8e6df;
          --surf:#f7f5f0; --acc:#1D9E75; --acc-dk:#085041; --acc-lt:#E1F5EE;
        }
        body{font-family:var(--fb);background:#fafaf8;color:var(--txt);}
        a{text-decoration:none;color:inherit;}
        .thumb{border:2px solid transparent;border-radius:10px;cursor:pointer;overflow:hidden;transition:border-color .15s;}
        .thumb.active{border-color:var(--acc);}
        .btn-primary{background:var(--acc);color:#fff;border:none;border-radius:11px;padding:14px 0;font-size:15px;font-weight:700;cursor:pointer;font-family:var(--fd);width:100%;transition:background .15s;}
        .btn-primary:hover{background:var(--acc-dk);}
        .btn-secondary{background:transparent;color:var(--txt);border:1.5px solid var(--border);border-radius:11px;padding:13px 0;font-size:15px;font-weight:600;cursor:pointer;font-family:var(--fb);width:100%;transition:border-color .15s;}
        .btn-secondary:hover{border-color:var(--txt);}
        .spec-row:nth-child(odd){background:var(--surf);}
        .overlay{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:200;display:flex;align-items:center;justify-content:center;padding:24px;}
        .modal{background:#fff;border-radius:20px;padding:32px;width:100%;max-width:440px;}
        .rel-card{background:#fff;border:1px solid var(--border);border-radius:12px;overflow:hidden;cursor:pointer;transition:transform .18s;}
        .rel-card:hover{transform:translateY(-2px);}
        .tag{display:inline-block;font-size:11px;padding:3px 10px;border-radius:20px;font-weight:500;}
      `}</style>

      {/* navbar */}
      <nav style={{ background:"rgba(250,250,248,.97)", borderBottom:"1px solid var(--border)", padding:"0 24px", position:"sticky", top:0, zIndex:100 }}>
        <div style={{ maxWidth:1200, margin:"0 auto", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <Link href="/" style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:20, letterSpacing:"-.5px" }}>
            spor<span style={{ color:"var(--acc)" }}>ikinci</span>
          </Link>
          <div style={{ display:"flex", gap:8 }}>
            <Link href="/giris" style={{ fontSize:13, fontWeight:500, padding:"7px 14px", color:"var(--txt)" }}>Giriş yap</Link>
            <Link href="/ilan-ver" style={{ fontSize:13, fontWeight:700, color:"#fff", padding:"8px 16px", background:"var(--acc)", borderRadius:9, fontFamily:"var(--fd)" }}>+ İlan ver</Link>
          </div>
        </div>
      </nav>

      {/* breadcrumb */}
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"16px 24px" }}>
        <p style={{ fontSize:13, color:"var(--muted)" }}>
          <Link href="/" style={{ color:"var(--muted)" }}>Ana sayfa</Link>
          <span style={{ margin:"0 6px" }}>›</span>
          <Link href="/ilanlar" style={{ color:"var(--muted)" }}>İlanlar</Link>
          <span style={{ margin:"0 6px" }}>›</span>
          <span style={{ color:"var(--txt)", fontWeight:500 }}>{item.title}</span>
        </p>
      </div>

      {/* main grid */}
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px 64px", display:"grid", gridTemplateColumns:"1fr 380px", gap:40, alignItems:"start" }}>

        {/* LEFT — images + details */}
        <div>
          {/* main image */}
          <div style={{ background:item.bg, borderRadius:20, height:420, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:12, position:"relative", overflow:"hidden" }}>
            <span style={{ fontSize:100, fontWeight:800, color:item.tc, opacity:.12, fontFamily:"var(--fd)", letterSpacing:-4 }}>{item.ini}</span>
            <div style={{ position:"absolute", top:16, left:16, background:"#E24B4A", color:"#fff", fontSize:13, fontWeight:700, padding:"4px 10px", borderRadius:7 }}>-%{disc}</div>
            <button onClick={()=>setSaved(!saved)} style={{ position:"absolute", top:14, right:14, background:"rgba(255,255,255,.85)", border:"none", borderRadius:10, width:38, height:38, cursor:"pointer", fontSize:20 }}>
              {saved ? "❤️" : "🤍"}
            </button>
          </div>

          {/* thumbnails */}
          <div style={{ display:"flex", gap:10 }}>
            {images.map(i => (
              <div key={i} className={`thumb${activeImg===i?" active":""}`} onClick={()=>setActiveImg(i)}
                style={{ flex:1, height:80, background:item.bg, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <span style={{ fontSize:22, fontWeight:800, color:item.tc, opacity:.2, fontFamily:"var(--fd)" }}>{item.ini}</span>
              </div>
            ))}
          </div>

          {/* description */}
          <div style={{ marginTop:36 }}>
            <h2 style={{ fontFamily:"var(--fd)", fontSize:20, fontWeight:700, marginBottom:14 }}>Açıklama</h2>
            <p style={{ fontSize:15, lineHeight:1.75, color:"#333", fontWeight:300 }}>{item.desc}</p>
          </div>

          {/* specs */}
          <div style={{ marginTop:32 }}>
            <h2 style={{ fontFamily:"var(--fd)", fontSize:20, fontWeight:700, marginBottom:14 }}>Özellikler</h2>
            <div style={{ border:"1px solid var(--border)", borderRadius:12, overflow:"hidden" }}>
              {item.specs.map((s,i) => (
                <div key={i} className="spec-row" style={{ display:"flex", justifyContent:"space-between", padding:"12px 18px" }}>
                  <span style={{ fontSize:14, color:"var(--muted)" }}>{s.k}</span>
                  <span style={{ fontSize:14, fontWeight:500 }}>{s.v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* seller detail (mobile-style) */}
          <div style={{ marginTop:32, background:"#fff", border:"1px solid var(--border)", borderRadius:16, padding:"20px 24px" }}>
            <h2 style={{ fontFamily:"var(--fd)", fontSize:18, fontWeight:700, marginBottom:16 }}>Satıcı hakkında</h2>
            <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:14 }}>
              <div style={{ width:48, height:48, borderRadius:"50%", background:"var(--acc-lt)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:16, color:"var(--acc-dk)", fontFamily:"var(--fd)" }}>
                {item.seller.split(" ").map(w=>w[0]).join("")}
              </div>
              <div>
                <p style={{ fontWeight:600, fontSize:15, margin:0 }}>{item.seller}</p>
                <Stars rating={item.sellerRating} />
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
              {[
                { label:"Satış", value:item.sellerSales },
                { label:"Puan", value:item.sellerRating+"★" },
                { label:"Üye", value:item.sellerJoined },
              ].map(s => (
                <div key={s.label} style={{ background:"var(--surf)", borderRadius:10, padding:"10px 12px", textAlign:"center" }}>
                  <p style={{ fontFamily:"var(--fd)", fontSize:18, fontWeight:700, margin:0 }}>{s.value}</p>
                  <p style={{ fontSize:11, color:"var(--muted)", margin:"2px 0 0" }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — sticky panel */}
        <div style={{ position:"sticky", top:80 }}>
          <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:20, padding:"28px 24px" }}>
            {/* category + condition */}
            <div style={{ display:"flex", gap:8, marginBottom:14 }}>
              <span className="tag" style={{ background:"var(--surf)", color:"var(--muted)", border:"1px solid var(--border)" }}>{item.category}</span>
              <span className="tag" style={{ background:item.condColor+"22", color:item.condColor, border:`1px solid ${item.condColor}44` }}>{item.condLabel}</span>
            </div>

            {/* title */}
            <h1 style={{ fontFamily:"var(--fd)", fontSize:22, fontWeight:800, lineHeight:1.2, letterSpacing:-.5, marginBottom:20 }}>{item.title}</h1>

            {/* price */}
            <div style={{ marginBottom:24 }}>
              <div style={{ display:"flex", alignItems:"baseline", gap:10, marginBottom:4 }}>
                <span style={{ fontFamily:"var(--fd)", fontSize:32, fontWeight:800, color:"var(--txt)" }}>{item.price.toLocaleString("tr-TR")} ₺</span>
                <span style={{ fontSize:16, color:"var(--muted)", textDecoration:"line-through" }}>{item.orig.toLocaleString("tr-TR")} ₺</span>
              </div>
              <span style={{ fontSize:13, color:"#E24B4A", fontWeight:600 }}>%{disc} indirim · {(item.orig - item.price).toLocaleString("tr-TR")} ₺ tasarruf</span>
            </div>

            {/* seller mini */}
            <div style={{ display:"flex", alignItems:"center", gap:10, padding:"12px 14px", background:"var(--surf)", borderRadius:12, marginBottom:20 }}>
              <div style={{ width:36, height:36, borderRadius:"50%", background:"var(--acc-lt)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"var(--acc-dk)", fontFamily:"var(--fd)" }}>
                {item.seller.split(" ").map(w=>w[0]).join("")}
              </div>
              <div style={{ flex:1 }}>
                <p style={{ fontSize:13, fontWeight:600, margin:0 }}>{item.seller}</p>
                <Stars rating={item.sellerRating} />
              </div>
              <span style={{ fontSize:11, color:"var(--muted)" }}>{item.location}</span>
            </div>

            {/* actions */}
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              <button className="btn-primary" onClick={()=>setShowMsg(true)}>💬 Mesaj gönder</button>
              <button className="btn-secondary" onClick={()=>setShowOffer(true)}>🤝 Teklif ver</button>
            </div>

            {/* safety note */}
            <div style={{ marginTop:18, padding:"12px 14px", background:"var(--acc-lt)", borderRadius:10, border:"1px solid #9FE1CB" }}>
              <p style={{ fontSize:12, color:"var(--acc-dk)", lineHeight:1.6, margin:0 }}>
                🔒 <strong>Güvenli alışveriş:</strong> Ödemen kargoya verildiğinde satıcıya aktarılır.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* related */}
      <div style={{ background:"var(--surf)", borderTop:"1px solid var(--border)", padding:"48px 24px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <h2 style={{ fontFamily:"var(--fd)", fontSize:24, fontWeight:700, letterSpacing:-.5, marginBottom:20 }}>Benzer ilanlar</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:16 }}>
            {RELATED.map(r => {
              const d = Math.round((1 - r.price/r.orig)*100);
              return (
                <Link key={r.id} href={`/ilan/${r.id}`}>
                  <div className="rel-card">
                    <div style={{ height:120, background:r.bg, display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
                      <span style={{ fontSize:32, fontWeight:800, color:r.tc, opacity:.15, fontFamily:"var(--fd)" }}>{r.ini}</span>
                      <div style={{ position:"absolute", top:8, left:8, background:"#E24B4A", color:"#fff", fontSize:10, fontWeight:700, padding:"2px 6px", borderRadius:5 }}>-{d}%</div>
                    </div>
                    <div style={{ padding:"12px 14px" }}>
                      <p style={{ fontSize:11, color:"var(--muted)", marginBottom:3 }}>{r.category}</p>
                      <p style={{ fontSize:13, fontWeight:600, marginBottom:6, lineHeight:1.3 }}>{r.title}</p>
                      <p style={{ fontSize:16, fontWeight:700, fontFamily:"var(--fd)" }}>{r.price.toLocaleString("tr-TR")} ₺</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* message modal */}
      {showMsg && (
        <div className="overlay" onClick={e=>{ if(e.target===e.currentTarget) setShowMsg(false); }}>
          <div className="modal">
            {sent ? (
              <div style={{ textAlign:"center", padding:"20px 0" }}>
                <div style={{ fontSize:48, marginBottom:12 }}>✅</div>
                <p style={{ fontFamily:"var(--fd)", fontSize:20, fontWeight:700 }}>Mesajın gönderildi!</p>
                <p style={{ fontSize:14, color:"var(--muted)", marginTop:6 }}>{item.seller} sana kısa süre içinde dönecek.</p>
              </div>
            ) : (
              <>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
                  <h2 style={{ fontFamily:"var(--fd)", fontSize:20, fontWeight:700 }}>{item.seller}'e mesaj</h2>
                  <button onClick={()=>setShowMsg(false)} style={{ background:"none", border:"none", fontSize:22, cursor:"pointer", color:"var(--muted)" }}>×</button>
                </div>
                <p style={{ fontSize:13, color:"var(--muted)", marginBottom:16 }}>İlan: <strong style={{ color:"var(--txt)" }}>{item.title}</strong></p>
                <textarea value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Merhaba, ilan hakkında sormak istediğim birkaç şey var..." rows={5}
                  style={{ width:"100%", padding:"12px 14px", border:"1px solid var(--border)", borderRadius:10, fontSize:14, fontFamily:"var(--fb)", outline:"none", resize:"none", color:"var(--txt)", background:"var(--surf)" }} />
                <button className="btn-primary" style={{ marginTop:12 }} onClick={handleSend} disabled={!msg.trim()}>Gönder</button>
              </>
            )}
          </div>
        </div>
      )}

      {/* offer modal */}
      {showOffer && (
        <div className="overlay" onClick={e=>{ if(e.target===e.currentTarget) setShowOffer(false); }}>
          <div className="modal">
            {sent ? (
              <div style={{ textAlign:"center", padding:"20px 0" }}>
                <div style={{ fontSize:48, marginBottom:12 }}>🤝</div>
                <p style={{ fontFamily:"var(--fd)", fontSize:20, fontWeight:700 }}>Teklifin iletildi!</p>
                <p style={{ fontSize:14, color:"var(--muted)", marginTop:6 }}>{item.seller} teklifini inceleyecek.</p>
              </div>
            ) : (
              <>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
                  <h2 style={{ fontFamily:"var(--fd)", fontSize:20, fontWeight:700 }}>Teklif ver</h2>
                  <button onClick={()=>setShowOffer(false)} style={{ background:"none", border:"none", fontSize:22, cursor:"pointer", color:"var(--muted)" }}>×</button>
                </div>
                <p style={{ fontSize:13, color:"var(--muted)", marginBottom:8 }}>İstediğin fiyatı gir</p>
                <div style={{ position:"relative", marginBottom:8 }}>
                  <input type="number" value={offer} onChange={e=>setOffer(e.target.value)} placeholder={item.price.toString()}
                    style={{ width:"100%", padding:"14px 40px 14px 14px", border:"1.5px solid var(--border)", borderRadius:10, fontSize:18, fontFamily:"var(--fd)", fontWeight:700, outline:"none", color:"var(--txt)" }} />
                  <span style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)", fontSize:16, color:"var(--muted)" }}>₺</span>
                </div>
                {offer && Number(offer) < item.price && (
                  <p style={{ fontSize:12, color:"#BA7517", marginBottom:12 }}>
                    ℹ️ Satıcı fiyatından %{Math.round((1-Number(offer)/item.price)*100)} daha düşük teklif veriyorsun.
                  </p>
                )}
                <div style={{ background:"var(--surf)", borderRadius:10, padding:"10px 14px", marginBottom:16 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:13 }}>
                    <span style={{ color:"var(--muted)" }}>Satıcı fiyatı</span>
                    <span>{item.price.toLocaleString("tr-TR")} ₺</span>
                  </div>
                </div>
                <button className="btn-primary" onClick={handleSend} disabled={!offer}>Teklifi gönder</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
