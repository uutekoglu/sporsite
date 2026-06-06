"use client";

import { useState } from "react";
import Link from "next/link";

const CATEGORIES = [
  { id:"krampon",  label:"Krampon",  icon:"⚽" },
  { id:"tenis",    label:"Tenis",    icon:"🎾" },
  { id:"golf",     label:"Golf",     icon:"⛳" },
  { id:"bisiklet", label:"Bisiklet", icon:"🚴" },
  { id:"fitness",  label:"Fitness",  icon:"🏋️" },
  { id:"kayak",    label:"Kayak",    icon:"⛷️" },
  { id:"yuzme",    label:"Yüzme",    icon:"🏊" },
  { id:"diger",    label:"Diğer",    icon:"🏅" },
];

const CONDITIONS = [
  { id:"yeni",  label:"Sıfır gibi",       desc:"Hiç kullanılmadı veya 1-2 kez denendi.",   color:"#378ADD" },
  { id:"az",    label:"Az kullanılmış",   desc:"Birkaç kez kullanıldı, kusuru yok.",        color:"#1D9E75" },
  { id:"iyi",   label:"İyi durumda",      desc:"Normal kullanım izleri var, işlevsel.",     color:"#639922" },
  { id:"orta",  label:"Orta",             desc:"Gözle görülür yıpranma var, çalışıyor.",    color:"#BA7517" },
];

const STEPS = ["Kategori", "Bilgiler", "Fotoğraflar", "Fiyat", "Önizleme"];

export default function IlanVerPage() {
  const [step,      setStep]      = useState(0);
  const [category,  setCategory]  = useState("");
  const [condition, setCondition] = useState("");
  const [title,     setTitle]     = useState("");
  const [brand,     setBrand]     = useState("");
  const [desc,      setDesc]      = useState("");
  const [location,  setLocation]  = useState("");
  const [price,     setPrice]     = useState("");
  const [photos,    setPhotos]    = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const canNext = () => {
    if (step === 0) return !!category;
    if (step === 1) return !!title && !!condition && !!location;
    if (step === 2) return true;
    if (step === 3) return !!price;
    return true;
  };

  const handlePhoto = (e) => {
    const files = Array.from(e.target.files);
    const urls  = files.map(f => URL.createObjectURL(f));
    setPhotos(prev => [...prev, ...urls].slice(0, 6));
  };

  const removePhoto = (i) => setPhotos(prev => prev.filter((_,idx) => idx !== i));

  const handleSubmit = () => setSubmitted(true);

  const catObj  = CATEGORIES.find(c => c.id === category);
  const condObj = CONDITIONS.find(c => c.id === condition);

  if (submitted) {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
          *{box-sizing:border-box;margin:0;padding:0;}
          :root{ --fd:'Syne',sans-serif; --fb:'DM Sans',sans-serif; --txt:#1a1a1a; --muted:#888780; --border:#e8e6df; --surf:#f7f5f0; --acc:#1D9E75; --acc-dk:#085041; --acc-lt:#E1F5EE; }
          body{font-family:var(--fb);background:#fafaf8;color:var(--txt);}
          a{text-decoration:none;color:inherit;}
        `}</style>
        <nav style={{ background:"rgba(250,250,248,.97)", borderBottom:"1px solid var(--border)", padding:"0 24px", position:"sticky", top:0, zIndex:50 }}>
          <div style={{ maxWidth:1200, margin:"0 auto", height:58, display:"flex", alignItems:"center" }}>
            <Link href="/" style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:20 }}>spor<span style={{ color:"var(--acc)" }}>ikinci</span></Link>
          </div>
        </nav>
        <div style={{ maxWidth:480, margin:"120px auto", padding:"0 24px", textAlign:"center" }}>
          <div style={{ fontSize:64, marginBottom:20 }}>🎉</div>
          <h1 style={{ fontFamily:"var(--fd)", fontSize:32, fontWeight:800, letterSpacing:-1, marginBottom:12 }}>İlanın yayında!</h1>
          <p style={{ fontSize:16, color:"var(--muted)", fontWeight:300, lineHeight:1.7, marginBottom:32 }}>
            <strong style={{ color:"var(--txt)" }}>{title}</strong> ilanın incelemeye alındı. Onaylandıktan sonra alıcılar sana ulaşabilecek.
          </p>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            <Link href="/ilanlar" style={{ background:"var(--acc)", color:"#fff", padding:"14px 24px", borderRadius:12, fontSize:15, fontWeight:700, fontFamily:"var(--fd)" }}>İlanlara göz at</Link>
            <button onClick={()=>{ setSubmitted(false); setStep(0); setCategory(""); setCondition(""); setTitle(""); setBrand(""); setDesc(""); setLocation(""); setPrice(""); setPhotos([]); }}
              style={{ background:"transparent", color:"var(--txt)", border:"1.5px solid var(--border)", padding:"13px 24px", borderRadius:12, fontSize:15, cursor:"pointer", fontFamily:"var(--fb)" }}>
              Yeni ilan ver
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        :root{ --fd:'Syne',sans-serif; --fb:'DM Sans',sans-serif; --txt:#1a1a1a; --muted:#888780; --border:#e8e6df; --surf:#f7f5f0; --acc:#1D9E75; --acc-dk:#085041; --acc-lt:#E1F5EE; }
        body{font-family:var(--fb);background:#fafaf8;color:var(--txt);}
        a{text-decoration:none;color:inherit;}
        input,textarea,select{font-family:var(--fb);color:var(--txt);}
        input:focus,textarea:focus,select:focus{outline:2px solid var(--acc);outline-offset:0;}
        .cat-card{border:1.5px solid var(--border);border-radius:14px;padding:18px 16px;cursor:pointer;text-align:center;transition:all .15s;background:#fff;}
        .cat-card:hover{border-color:var(--acc);background:var(--acc-lt);}
        .cat-card.selected{border-color:var(--acc);background:var(--acc-lt);}
        .cond-card{border:1.5px solid var(--border);border-radius:12px;padding:14px 16px;cursor:pointer;transition:all .15s;background:#fff;}
        .cond-card:hover{border-color:var(--acc);}
        .cond-card.selected{border-color:var(--acc);background:var(--acc-lt);}
        .field{display:flex;flex-direction:column;gap:6px;margin-bottom:18px;}
        .field label{font-size:13px;font-weight:500;color:var(--txt);}
        .field input,.field textarea,.field select{padding:11px 14px;border:1.5px solid var(--border);border-radius:10px;font-size:14px;background:#fff;}
        .btn-primary{background:var(--acc);color:#fff;border:none;border-radius:11px;padding:13px 28px;font-size:15px;font-weight:700;cursor:pointer;font-family:var(--fd);transition:background .15s;}
        .btn-primary:hover{background:var(--acc-dk);}
        .btn-primary:disabled{opacity:.4;cursor:not-allowed;}
        .btn-ghost{background:transparent;color:var(--muted);border:1.5px solid var(--border);border-radius:11px;padding:12px 24px;font-size:14px;cursor:pointer;font-family:var(--fb);transition:border-color .15s;}
        .btn-ghost:hover{border-color:var(--txt);color:var(--txt);}
        .photo-slot{border:2px dashed var(--border);border-radius:12px;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;transition:border-color .15s;background:#fff;position:relative;overflow:hidden;}
        .photo-slot:hover{border-color:var(--acc);}
        .step-dot{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;transition:all .2s;}
      `}</style>

      {/* navbar */}
      <nav style={{ background:"rgba(250,250,248,.97)", borderBottom:"1px solid var(--border)", padding:"0 24px", position:"sticky", top:0, zIndex:50 }}>
        <div style={{ maxWidth:1200, margin:"0 auto", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <Link href="/" style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:20 }}>spor<span style={{ color:"var(--acc)" }}>ikinci</span></Link>
          <Link href="/ilanlar" style={{ fontSize:13, color:"var(--muted)" }}>Vazgeç</Link>
        </div>
      </nav>

      <div style={{ maxWidth:680, margin:"0 auto", padding:"40px 24px 80px" }}>

        {/* step indicator */}
        <div style={{ display:"flex", alignItems:"center", marginBottom:40 }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ display:"flex", alignItems:"center", flex: i < STEPS.length-1 ? 1 : "none" }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                <div className="step-dot" style={{
                  background: i < step ? "var(--acc)" : i === step ? "var(--txt)" : "var(--border)",
                  color: i <= step ? "#fff" : "var(--muted)",
                }}>
                  {i < step ? "✓" : i+1}
                </div>
                <span style={{ fontSize:11, color: i === step ? "var(--txt)" : "var(--muted)", fontWeight: i === step ? 600 : 400, whiteSpace:"nowrap" }}>{s}</span>
              </div>
              {i < STEPS.length-1 && (
                <div style={{ flex:1, height:2, background: i < step ? "var(--acc)" : "var(--border)", margin:"0 6px", marginBottom:16 }} />
              )}
            </div>
          ))}
        </div>

        {/* ── STEP 0: Kategori ── */}
        {step === 0 && (
          <div>
            <h1 style={{ fontFamily:"var(--fd)", fontSize:28, fontWeight:800, letterSpacing:-1, marginBottom:6 }}>Ne satıyorsun?</h1>
            <p style={{ fontSize:15, color:"var(--muted)", fontWeight:300, marginBottom:28 }}>Ekipmanın kategorisini seç.</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
              {CATEGORIES.map(c => (
                <div key={c.id} className={`cat-card${category===c.id?" selected":""}`} onClick={()=>setCategory(c.id)}>
                  <div style={{ fontSize:28, marginBottom:8 }}>{c.icon}</div>
                  <p style={{ fontSize:13, fontWeight:600, color: category===c.id ? "var(--acc-dk)" : "var(--txt)" }}>{c.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── STEP 1: Bilgiler ── */}
        {step === 1 && (
          <div>
            <h1 style={{ fontFamily:"var(--fd)", fontSize:28, fontWeight:800, letterSpacing:-1, marginBottom:6 }}>İlan bilgileri</h1>
            <p style={{ fontSize:15, color:"var(--muted)", fontWeight:300, marginBottom:28 }}>Alıcıların ihtiyaç duyduğu bilgileri gir.</p>

            <div className="field">
              <label>İlan başlığı *</label>
              <input type="text" value={title} onChange={e=>setTitle(e.target.value)} placeholder="ör. Nike Mercurial Vapor 15 Elite, 42 numara" maxLength={80} />
              <span style={{ fontSize:11, color:"var(--muted)", alignSelf:"flex-end" }}>{title.length}/80</span>
            </div>

            <div className="field">
              <label>Marka</label>
              <input type="text" value={brand} onChange={e=>setBrand(e.target.value)} placeholder="ör. Nike, Wilson, Trek..." />
            </div>

            <div className="field">
              <label>Açıklama</label>
              <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Ekipmanın durumu, kaç kez kullanıldığı, boyutu, orijinal kutu vs. hakkında bilgi ver..." rows={5}
                style={{ resize:"vertical" }} />
            </div>

            <div className="field">
              <label>Konum *</label>
              <select value={location} onChange={e=>setLocation(e.target.value)}>
                <option value="">Şehir seç</option>
                {["İstanbul","Ankara","İzmir","Bursa","Antalya","Adana","Erzurum","Trabzon","Kayseri","Samsun"].map(c=>(
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label>Durum *</label>
              <div style={{ display:"flex", flexDirection:"column", gap:8, marginTop:4 }}>
                {CONDITIONS.map(c => (
                  <div key={c.id} className={`cond-card${condition===c.id?" selected":""}`} onClick={()=>setCondition(c.id)}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div style={{ width:12, height:12, borderRadius:"50%", background: condition===c.id ? "var(--acc)" : "var(--border)", flexShrink:0, transition:"background .15s" }} />
                      <div>
                        <p style={{ fontSize:14, fontWeight:600, color: condition===c.id ? "var(--acc-dk)" : "var(--txt)", margin:0 }}>{c.label}</p>
                        <p style={{ fontSize:12, color:"var(--muted)", margin:0 }}>{c.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 2: Fotoğraflar ── */}
        {step === 2 && (
          <div>
            <h1 style={{ fontFamily:"var(--fd)", fontSize:28, fontWeight:800, letterSpacing:-1, marginBottom:6 }}>Fotoğraf ekle</h1>
            <p style={{ fontSize:15, color:"var(--muted)", fontWeight:300, marginBottom:8 }}>En fazla 6 fotoğraf yükleyebilirsin. İlk fotoğraf kapak olarak gösterilir.</p>
            <p style={{ fontSize:13, color:"var(--acc-dk)", background:"var(--acc-lt)", padding:"8px 14px", borderRadius:8, marginBottom:24, border:"1px solid #9FE1CB" }}>
              💡 Fotoğraf eklemek zorunlu değil ama ilanları daha hızlı satılıyor!
            </p>

            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
              {photos.map((url,i) => (
                <div key={i} className="photo-slot" style={{ border:"none" }}>
                  <img src={url} alt="" style={{ width:"100%", height:"100%", objectFit:"cover", position:"absolute", inset:0 }} />
                  {i === 0 && <span style={{ position:"absolute", top:8, left:8, background:"var(--acc)", color:"#fff", fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:6 }}>Kapak</span>}
                  <button onClick={()=>removePhoto(i)} style={{ position:"absolute", top:6, right:6, background:"rgba(0,0,0,.5)", color:"#fff", border:"none", borderRadius:"50%", width:24, height:24, cursor:"pointer", fontSize:14, display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
                </div>
              ))}
              {photos.length < 6 && (
                <label className="photo-slot" style={{ cursor:"pointer" }}>
                  <input type="file" accept="image/*" multiple onChange={handlePhoto} style={{ display:"none" }} />
                  <div style={{ fontSize:28, marginBottom:6, color:"var(--muted)" }}>+</div>
                  <p style={{ fontSize:12, color:"var(--muted)", textAlign:"center" }}>Fotoğraf ekle</p>
                </label>
              )}
              {Array.from({ length: Math.max(0, 5 - photos.length) }).map((_,i) => (
                <div key={`empty-${i}`} className="photo-slot" style={{ cursor:"default", opacity:.4 }} />
              ))}
            </div>
          </div>
        )}

        {/* ── STEP 3: Fiyat ── */}
        {step === 3 && (
          <div>
            <h1 style={{ fontFamily:"var(--fd)", fontSize:28, fontWeight:800, letterSpacing:-1, marginBottom:6 }}>Fiyatını belirle</h1>
            <p style={{ fontSize:15, color:"var(--muted)", fontWeight:300, marginBottom:28 }}>Gerçekçi bir fiyat daha hızlı satış sağlar.</p>

            <div style={{ position:"relative", marginBottom:16 }}>
              <input type="number" value={price} onChange={e=>setPrice(e.target.value)} placeholder="0"
                style={{ width:"100%", padding:"18px 50px 18px 18px", border:"1.5px solid var(--border)", borderRadius:14, fontSize:32, fontFamily:"var(--fd)", fontWeight:700, outline:"none", color:"var(--txt)", background:"#fff" }} />
              <span style={{ position:"absolute", right:18, top:"50%", transform:"translateY(-50%)", fontSize:22, color:"var(--muted)", fontFamily:"var(--fd)", fontWeight:700 }}>₺</span>
            </div>

            {price && (
              <div style={{ background:"var(--surf)", border:"1px solid var(--border)", borderRadius:12, padding:"16px 18px", marginBottom:20 }}>
                <p style={{ fontSize:13, color:"var(--muted)", marginBottom:8 }}>Ücret özeti</p>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                  <span style={{ fontSize:14 }}>İlan fiyatı</span>
                  <span style={{ fontSize:14, fontWeight:600 }}>{Number(price).toLocaleString("tr-TR")} ₺</span>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                  <span style={{ fontSize:14, color:"var(--muted)" }}>Platform komisyonu (%5)</span>
                  <span style={{ fontSize:14, color:"var(--muted)" }}>-{Math.round(Number(price)*0.05).toLocaleString("tr-TR")} ₺</span>
                </div>
                <div style={{ borderTop:"1px solid var(--border)", paddingTop:8, marginTop:4, display:"flex", justifyContent:"space-between" }}>
                  <span style={{ fontSize:14, fontWeight:600 }}>Elime geçen</span>
                  <span style={{ fontSize:16, fontWeight:700, color:"var(--acc)" }}>{Math.round(Number(price)*0.95).toLocaleString("tr-TR")} ₺</span>
                </div>
              </div>
            )}

            <div style={{ background:"var(--acc-lt)", border:"1px solid #9FE1CB", borderRadius:10, padding:"12px 16px" }}>
              <p style={{ fontSize:13, color:"var(--acc-dk)", lineHeight:1.6 }}>
                💡 Benzer ilanlar <strong>{catObj?.label}</strong> kategorisinde ortalama <strong>₺1.500 – ₺8.000</strong> arasında satılıyor.
              </p>
            </div>
          </div>
        )}

        {/* ── STEP 4: Önizleme ── */}
        {step === 4 && (
          <div>
            <h1 style={{ fontFamily:"var(--fd)", fontSize:28, fontWeight:800, letterSpacing:-1, marginBottom:6 }}>Önizleme</h1>
            <p style={{ fontSize:15, color:"var(--muted)", fontWeight:300, marginBottom:28 }}>İlanın böyle görünecek. Yayınlamadan önce kontrol et.</p>

            <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:20, overflow:"hidden", marginBottom:24 }}>
              {/* image */}
              <div style={{ height:220, background:"#E1F5EE", display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
                {photos[0]
                  ? <img src={photos[0]} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                  : <span style={{ fontSize:14, color:"#9FE1CB" }}>Fotoğraf yok</span>
                }
              </div>
              <div style={{ padding:"20px 24px" }}>
                <div style={{ display:"flex", gap:8, marginBottom:10 }}>
                  <span style={{ fontSize:11, padding:"3px 10px", borderRadius:20, background:"var(--surf)", color:"var(--muted)", border:"1px solid var(--border)" }}>{catObj?.icon} {catObj?.label}</span>
                  {condObj && <span style={{ fontSize:11, padding:"3px 10px", borderRadius:20, background:condObj.color+"22", color:condObj.color, border:`1px solid ${condObj.color}44` }}>{condObj.label}</span>}
                </div>
                <h2 style={{ fontFamily:"var(--fd)", fontSize:20, fontWeight:700, marginBottom:8 }}>{title || "İlan başlığı"}</h2>
                {desc && <p style={{ fontSize:14, color:"var(--muted)", lineHeight:1.6, marginBottom:12, fontWeight:300 }}>{desc}</p>}
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", borderTop:"1px solid var(--border)", paddingTop:14 }}>
                  <span style={{ fontFamily:"var(--fd)", fontSize:24, fontWeight:800 }}>{price ? Number(price).toLocaleString("tr-TR")+" ₺" : "Fiyat girilmedi"}</span>
                  <span style={{ fontSize:13, color:"var(--muted)" }}>{location || "Konum yok"}</span>
                </div>
              </div>
            </div>

            {/* checklist */}
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:24 }}>
              {[
                { label:"Kategori",   val:catObj?.label,  ok:!!category },
                { label:"Başlık",     val:title,          ok:!!title },
                { label:"Durum",      val:condObj?.label, ok:!!condition },
                { label:"Konum",      val:location,       ok:!!location },
                { label:"Fiyat",      val:price ? price+" ₺" : "", ok:!!price },
                { label:"Fotoğraf",   val:photos.length ? `${photos.length} adet` : "Eklenmedi", ok:photos.length > 0 },
              ].map(item => (
                <div key={item.label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 14px", background: item.ok ? "var(--acc-lt)" : "var(--surf)", borderRadius:10, border:`1px solid ${item.ok ? "#9FE1CB" : "var(--border)"}` }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <span style={{ fontSize:14 }}>{item.ok ? "✅" : "⚠️"}</span>
                    <span style={{ fontSize:13, fontWeight:500 }}>{item.label}</span>
                  </div>
                  <span style={{ fontSize:13, color:"var(--muted)" }}>{item.val || "—"}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* navigation buttons */}
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:32 }}>
          <button className="btn-ghost" onClick={()=>setStep(s=>s-1)} style={{ visibility: step===0 ? "hidden" : "visible" }}>
            ← Geri
          </button>
          {step < 4
            ? <button className="btn-primary" onClick={()=>setStep(s=>s+1)} disabled={!canNext()}>Devam et →</button>
            : <button className="btn-primary" onClick={handleSubmit}>🚀 İlanı yayınla</button>
          }
        </div>
      </div>
    </>
  );
}