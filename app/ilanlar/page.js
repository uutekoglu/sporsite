"use client";
 
import { useState, useMemo } from "react";
import Link from "next/link";
 
// ─── mock data ───────────────────────────────────────────────
const ALL_LISTINGS = [
  { id:1,  title:"Nike Mercurial Vapor 15 Elite",    category:"krampon",  brand:"Nike",      price:1850,  orig:3200,  condition:"iyi",      location:"İstanbul", seller:"Mert A.",   rating:4.8, age:"2 gün",    ini:"NK", bg:"#E1F5EE", tc:"#085041" },
  { id:2,  title:"Wilson Pro Staff RF97 Raket",      category:"tenis",    brand:"Wilson",    price:3200,  orig:5800,  condition:"az",       location:"Ankara",   seller:"Selin K.",  rating:5.0, age:"5 saat",   ini:"WL", bg:"#E6F1FB", tc:"#0C447C" },
  { id:3,  title:"Titleist TSR3 Driver",             category:"golf",     brand:"Titleist",  price:4500,  orig:9000,  condition:"iyi",      location:"İzmir",    seller:"Bora D.",   rating:4.6, age:"1 gün",    ini:"TT", bg:"#EAF3DE", tc:"#27500A" },
  { id:4,  title:"Trek Domane SL5 Yol Bisikleti",   category:"bisiklet", brand:"Trek",      price:28000, orig:52000, condition:"iyi",      location:"İstanbul", seller:"Can Y.",    rating:4.9, age:"3 saat",   ini:"TR", bg:"#FAEEDA", tc:"#633806" },
  { id:5,  title:"Technogym Kinesis Personal",       category:"fitness",  brand:"Technogym", price:12000, orig:24000, condition:"orta",     location:"Bursa",    seller:"Hande B.",  rating:4.3, age:"1 hafta",  ini:"TG", bg:"#FAECE7", tc:"#712B13" },
  { id:6,  title:"Salomon S/Race GS Pro Kayak",     category:"kayak",    brand:"Salomon",   price:6800,  orig:14000, condition:"iyi",      location:"Erzurum",  seller:"Kerem T.",  rating:4.7, age:"4 gün",    ini:"SL", bg:"#EEEDFE", tc:"#3C3489" },
  { id:7,  title:"Babolat Pure Aero Raket",          category:"tenis",    brand:"Babolat",   price:2800,  orig:4900,  condition:"az",       location:"İstanbul", seller:"Deniz M.",  rating:4.5, age:"2 saat",   ini:"BP", bg:"#FAEEDA", tc:"#633806" },
  { id:8,  title:"Adidas Predator Elite FG",         category:"krampon",  brand:"Adidas",    price:2100,  orig:3800,  condition:"yeni",     location:"Ankara",   seller:"Kaan S.",   rating:4.9, age:"1 saat",   ini:"AP", bg:"#FCEBEB", tc:"#791F1F" },
  { id:9,  title:"Callaway Rogue ST Max Demir Set",  category:"golf",     brand:"Callaway",  price:7200,  orig:15000, condition:"iyi",      location:"İstanbul", seller:"Levent K.", rating:4.4, age:"3 gün",    ini:"CR", bg:"#EAF3DE", tc:"#27500A" },
  { id:10, title:"Specialized Allez E5 Bisiklet",   category:"bisiklet", brand:"Specialized",price:18500,orig:32000, condition:"iyi",      location:"İzmir",    seller:"Ece T.",    rating:4.7, age:"6 saat",   ini:"SA", bg:"#E6F1FB", tc:"#0C447C" },
  { id:11, title:"Head Speed MP Raket",              category:"tenis",    brand:"Head",      price:1900,  orig:3400,  condition:"orta",     location:"Bursa",    seller:"Murat A.",  rating:4.2, age:"5 gün",    ini:"HS", bg:"#EEEDFE", tc:"#3C3489" },
  { id:12, title:"Puma Future 7 Ultimate FG",        category:"krampon",  brand:"Puma",      price:1600,  orig:2800,  condition:"iyi",      location:"İstanbul", seller:"Zeynep B.", rating:4.6, age:"8 saat",   ini:"PF", bg:"#E1F5EE", tc:"#085041" },
];
 
const CATEGORIES = [
  { id:"hepsi",    label:"Hepsi" },
  { id:"krampon",  label:"Krampon ⚽" },
  { id:"tenis",    label:"Tenis 🎾" },
  { id:"golf",     label:"Golf ⛳" },
  { id:"bisiklet", label:"Bisiklet 🚴" },
  { id:"fitness",  label:"Fitness 🏋️" },
  { id:"kayak",    label:"Kayak ⛷️" },
];
 
const CONDITIONS = [
  { id:"hepsi", label:"Hepsi" },
  { id:"yeni",  label:"Sıfır gibi" },
  { id:"az",    label:"Az kullanılmış" },
  { id:"iyi",   label:"İyi" },
  { id:"orta",  label:"Orta" },
];
 
const CONDITION_LABELS = { yeni:"Sıfır gibi", az:"Az kullanılmış", iyi:"İyi", orta:"Orta" };
const CONDITION_COLORS = { yeni:"#378ADD", az:"#1D9E75", iyi:"#1D9E75", orta:"#BA7517" };
 
const SORT_OPTIONS = [
  { id:"yeni-eklenen", label:"En yeni" },
  { id:"ucuz",         label:"En ucuz" },
  { id:"pahali",       label:"En pahalı" },
  { id:"indirim",      label:"En çok indirim" },
];
 
// ─── card ────────────────────────────────────────────────────
function Card({ item, view }) {
  const [saved, setSaved] = useState(false);
  const disc = Math.round((1 - item.price / item.orig) * 100);
  const condColor = CONDITION_COLORS[item.condition] || "#888";
  const condLabel = CONDITION_LABELS[item.condition] || item.condition;
 
  if (view === "list") {
    return (
      <Link href={`/ilan/${item.id}`} style={{ textDecoration:"none" }}>
        <div className="lcard" style={{
          display:"flex", gap:0, background:"#fff",
          border:"1px solid var(--border)", borderRadius:14, overflow:"hidden",
        }}>
          <div style={{ width:140, minWidth:140, background:item.bg, display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
            <span style={{ fontSize:36, fontWeight:800, color:item.tc, opacity:.15, fontFamily:"var(--fd)" }}>{item.ini}</span>
            <div style={{ position:"absolute", top:8, left:8, background:"#E24B4A", color:"#fff", fontSize:10, fontWeight:700, padding:"2px 6px", borderRadius:5 }}>-{disc}%</div>
          </div>
          <div style={{ flex:1, padding:"14px 18px", display:"flex", alignItems:"center", justifyContent:"space-between", gap:12 }}>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                <span style={{ fontSize:11, color:"var(--muted)" }}>{item.category}</span>
                <span style={{ fontSize:10, fontWeight:500, padding:"2px 7px", borderRadius:20, background:condColor+"22", color:condColor, border:`1px solid ${condColor}44` }}>{condLabel}</span>
              </div>
              <p style={{ fontSize:15, fontWeight:600, color:"var(--txt)", margin:"0 0 4px" }}>{item.title}</p>
              <p style={{ fontSize:12, color:"var(--muted)", margin:0 }}>{item.location} · {item.age} önce</p>
            </div>
            <div style={{ textAlign:"right", minWidth:120 }}>
              <p style={{ fontSize:20, fontWeight:700, fontFamily:"var(--fd)", color:"var(--txt)", margin:"0 0 2px" }}>{item.price.toLocaleString("tr-TR")} ₺</p>
              <p style={{ fontSize:12, color:"var(--muted)", textDecoration:"line-through", margin:"0 0 6px" }}>{item.orig.toLocaleString("tr-TR")} ₺</p>
              <button onClick={e=>{e.preventDefault();setSaved(!saved)}} style={{ background:"none", border:"none", cursor:"pointer", fontSize:18 }}>{saved?"❤️":"🤍"}</button>
            </div>
          </div>
        </div>
      </Link>
    );
  }
 
  return (
    <Link href={`/ilan/${item.id}`} style={{ textDecoration:"none" }}>
      <div className="lcard" style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:14, overflow:"hidden" }}>
        <div style={{ height:160, background:item.bg, display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
          <span style={{ fontSize:48, fontWeight:800, color:item.tc, opacity:.15, fontFamily:"var(--fd)" }}>{item.ini}</span>
          <div style={{ position:"absolute", top:10, left:10, background:"#E24B4A", color:"#fff", fontSize:10, fontWeight:700, padding:"2px 7px", borderRadius:5 }}>-{disc}%</div>
          <button onClick={e=>{e.preventDefault();setSaved(!saved)}} style={{ position:"absolute", top:8, right:8, background:"rgba(255,255,255,.85)", border:"none", borderRadius:8, width:30, height:30, cursor:"pointer", fontSize:14 }}>{saved?"❤️":"🤍"}</button>
        </div>
        <div style={{ padding:"12px 14px 15px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
            <span style={{ fontSize:11, color:"var(--muted)" }}>{item.category}</span>
            <span style={{ fontSize:10, fontWeight:500, padding:"2px 7px", borderRadius:20, background:condColor+"22", color:condColor, border:`1px solid ${condColor}44` }}>{condLabel}</span>
          </div>
          <p style={{ fontSize:14, fontWeight:600, color:"var(--txt)", margin:"0 0 8px", lineHeight:1.3 }}>{item.title}</p>
          <div style={{ display:"flex", alignItems:"baseline", gap:6, marginBottom:8 }}>
            <span style={{ fontSize:18, fontWeight:700, fontFamily:"var(--fd)" }}>{item.price.toLocaleString("tr-TR")} ₺</span>
            <span style={{ fontSize:11, color:"var(--muted)", textDecoration:"line-through" }}>{item.orig.toLocaleString("tr-TR")} ₺</span>
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", borderTop:"1px solid var(--border)", paddingTop:8 }}>
            <span style={{ fontSize:11, color:"var(--muted)" }}>{item.seller} · {"★".repeat(Math.floor(item.rating))}</span>
            <span style={{ fontSize:11, color:"var(--muted)" }}>{item.location}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
 
// ─── main ─────────────────────────────────────────────────────
export default function IlanlarPage() {
  const [category, setCategory]   = useState("hepsi");
  const [condition, setCondition] = useState("hepsi");
  const [sort, setSort]           = useState("yeni-eklenen");
  const [minPrice, setMinPrice]   = useState("");
  const [maxPrice, setMaxPrice]   = useState("");
  const [search, setSearch]       = useState("");
  const [view, setView]           = useState("grid");
  const [mobileFilter, setMobileFilter] = useState(false);
 
  const filtered = useMemo(() => {
    let list = [...ALL_LISTINGS];
    if (category !== "hepsi") list = list.filter(i => i.category === category);
    if (condition !== "hepsi") list = list.filter(i => i.condition === condition);
    if (minPrice) list = list.filter(i => i.price >= Number(minPrice));
    if (maxPrice) list = list.filter(i => i.price <= Number(maxPrice));
    if (search)   list = list.filter(i => i.title.toLowerCase().includes(search.toLowerCase()));
    if (sort === "ucuz")    list.sort((a,b) => a.price - b.price);
    if (sort === "pahali")  list.sort((a,b) => b.price - a.price);
    if (sort === "indirim") list.sort((a,b) => (b.orig-b.price)/b.orig - (a.orig-a.price)/a.orig);
    return list;
  }, [category, condition, sort, minPrice, maxPrice, search]);
 
  const Sidebar = () => (
    <div style={{ display:"flex", flexDirection:"column", gap:24 }}>
      {/* search */}
      <div>
        <p style={{ fontSize:12, fontWeight:600, color:"var(--txt)", marginBottom:8, fontFamily:"var(--fd)", letterSpacing:.3 }}>ARAMA</p>
        <input
          type="text"
          placeholder="İlan ara..."
          value={search}
          onChange={e=>setSearch(e.target.value)}
          style={{ width:"100%", padding:"9px 12px", border:"1px solid var(--border)", borderRadius:9, fontSize:13, fontFamily:"var(--fb)", outline:"none", color:"var(--txt)", background:"var(--surf)" }}
        />
      </div>
 
      {/* category */}
      <div>
        <p style={{ fontSize:12, fontWeight:600, color:"var(--txt)", marginBottom:8, fontFamily:"var(--fd)", letterSpacing:.3 }}>KATEGORİ</p>
        <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={()=>setCategory(c.id)} style={{
              textAlign:"left", padding:"8px 12px", borderRadius:8, border:"none", cursor:"pointer", fontSize:13, fontWeight: category===c.id ? 600 : 400,
              background: category===c.id ? "var(--acc-lt)" : "transparent",
              color: category===c.id ? "var(--acc-dk)" : "var(--txt)",
              transition:"all .15s",
            }}>{c.label}</button>
          ))}
        </div>
      </div>
 
      {/* condition */}
      <div>
        <p style={{ fontSize:12, fontWeight:600, color:"var(--txt)", marginBottom:8, fontFamily:"var(--fd)", letterSpacing:.3 }}>DURUM</p>
        <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
          {CONDITIONS.map(c => (
            <button key={c.id} onClick={()=>setCondition(c.id)} style={{
              textAlign:"left", padding:"8px 12px", borderRadius:8, border:"none", cursor:"pointer", fontSize:13, fontWeight: condition===c.id ? 600 : 400,
              background: condition===c.id ? "var(--acc-lt)" : "transparent",
              color: condition===c.id ? "var(--acc-dk)" : "var(--txt)",
              transition:"all .15s",
            }}>{c.label}</button>
          ))}
        </div>
      </div>
 
      {/* price */}
      <div>
        <p style={{ fontSize:12, fontWeight:600, color:"var(--txt)", marginBottom:8, fontFamily:"var(--fd)", letterSpacing:.3 }}>FİYAT ARALIĞI (₺)</p>
        <div style={{ display:"flex", gap:8 }}>
          <input type="number" placeholder="Min" value={minPrice} onChange={e=>setMinPrice(e.target.value)}
            style={{ width:"50%", padding:"8px 10px", border:"1px solid var(--border)", borderRadius:8, fontSize:13, fontFamily:"var(--fb)", outline:"none", color:"var(--txt)", background:"var(--surf)" }} />
          <input type="number" placeholder="Max" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)}
            style={{ width:"50%", padding:"8px 10px", border:"1px solid var(--border)", borderRadius:8, fontSize:13, fontFamily:"var(--fb)", outline:"none", color:"var(--txt)", background:"var(--surf)" }} />
        </div>
      </div>
 
      {/* reset */}
      <button onClick={()=>{ setCategory("hepsi"); setCondition("hepsi"); setMinPrice(""); setMaxPrice(""); setSearch(""); }} style={{
        padding:"9px 16px", borderRadius:9, border:"1px solid var(--border)", background:"transparent", fontSize:13, cursor:"pointer", color:"var(--muted)", fontFamily:"var(--fb)",
      }}>
        Filtreleri temizle
      </button>
    </div>
  );
 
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
        .lcard{transition:transform .18s,border-color .18s;cursor:pointer;}
        .lcard:hover{transform:translateY(-2px);border-color:#bbb!important;}
        .sort-btn{padding:7px 14px;border-radius:8px;border:1px solid var(--border);background:transparent;font-size:13px;cursor:pointer;font-family:var(--fb);color:var(--txt);transition:all .15s;}
        .sort-btn:hover{border-color:var(--acc);color:var(--acc);}
        .sort-btn.active{background:var(--txt);color:#fff;border-color:var(--txt);}
        .view-btn{width:32px;height:32px;border-radius:7px;border:1px solid var(--border);background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:14px;transition:all .15s;}
        .view-btn.active{background:var(--txt);color:#fff;border-color:var(--txt);}
      `}</style>
 
      {/* navbar */}
      <nav style={{ background:"rgba(250,250,248,.97)", borderBottom:"1px solid var(--border)", padding:"0 24px", position:"sticky", top:0, zIndex:50 }}>
        <div style={{ maxWidth:1200, margin:"0 auto", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <Link href="/" style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:20, letterSpacing:"-.5px" }}>
            spor<span style={{ color:"var(--acc)" }}>ikinci</span>
          </Link>
          <div style={{ display:"flex", gap:20, alignItems:"center" }}>
            <Link href="/ilanlar" style={{ fontSize:13, fontWeight:600, color:"var(--acc)" }}>İlanlar</Link>
            <Link href="#" style={{ fontSize:13, color:"var(--muted)" }}>Nasıl çalışır?</Link>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            <Link href="/giris" style={{ fontSize:13, fontWeight:500, padding:"7px 14px", color:"var(--txt)" }}>Giriş yap</Link>
            <Link href="/ilan-ver" style={{ fontSize:13, fontWeight:700, color:"#fff", padding:"8px 16px", background:"var(--acc)", borderRadius:9, fontFamily:"var(--fd)" }}>+ İlan ver</Link>
          </div>
        </div>
      </nav>
 
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"32px 24px", display:"grid", gridTemplateColumns:"240px 1fr", gap:32, alignItems:"start" }}>
 
        {/* sidebar */}
        <aside style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:16, padding:"24px 20px", position:"sticky", top:80 }}>
          <Sidebar />
        </aside>
 
        {/* main content */}
        <main>
          {/* toolbar */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20, flexWrap:"wrap", gap:10 }}>
            <p style={{ fontSize:14, color:"var(--muted)" }}>
              <span style={{ fontWeight:600, color:"var(--txt)", fontSize:16 }}>{filtered.length}</span> ilan bulundu
            </p>
            <div style={{ display:"flex", gap:8, alignItems:"center" }}>
              {SORT_OPTIONS.map(s => (
                <button key={s.id} className={`sort-btn${sort===s.id?" active":""}`} onClick={()=>setSort(s.id)}>{s.label}</button>
              ))}
              <div style={{ width:1, height:24, background:"var(--border)", margin:"0 4px" }} />
              <button className={`view-btn${view==="grid"?" active":""}`} onClick={()=>setView("grid")} aria-label="Grid görünüm">▦</button>
              <button className={`view-btn${view==="list"?" active":""}`} onClick={()=>setView("list")} aria-label="Liste görünüm">☰</button>
            </div>
          </div>
 
          {/* active filters */}
          {(category!=="hepsi"||condition!=="hepsi"||minPrice||maxPrice) && (
            <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:16 }}>
              {category!=="hepsi" && <span style={{ fontSize:12, padding:"4px 12px", borderRadius:20, background:"var(--acc-lt)", color:"var(--acc-dk)", border:"1px solid #9FE1CB" }}>{CATEGORIES.find(c=>c.id===category)?.label} ×</span>}
              {condition!=="hepsi" && <span style={{ fontSize:12, padding:"4px 12px", borderRadius:20, background:"var(--acc-lt)", color:"var(--acc-dk)", border:"1px solid #9FE1CB" }}>{CONDITIONS.find(c=>c.id===condition)?.label} ×</span>}
              {(minPrice||maxPrice) && <span style={{ fontSize:12, padding:"4px 12px", borderRadius:20, background:"var(--acc-lt)", color:"var(--acc-dk)", border:"1px solid #9FE1CB" }}>₺{minPrice||"0"} – ₺{maxPrice||"∞"} ×</span>}
            </div>
          )}
 
          {/* grid / list */}
          {filtered.length === 0 ? (
            <div style={{ textAlign:"center", padding:"80px 0" }}>
              <p style={{ fontSize:40, marginBottom:12 }}>🔍</p>
              <p style={{ fontSize:18, fontWeight:600, marginBottom:8 }}>Sonuç bulunamadı</p>
              <p style={{ fontSize:14, color:"var(--muted)" }}>Filtreleri değiştirmeyi dene</p>
            </div>
          ) : (
            <div style={{
              display: view==="grid" ? "grid" : "flex",
              gridTemplateColumns: view==="grid" ? "repeat(auto-fill, minmax(220px,1fr))" : undefined,
              flexDirection: view==="list" ? "column" : undefined,
              gap:16,
            }}>
              {filtered.map(item => <Card key={item.id} item={item} view={view} />)}
            </div>
          )}
        </main>
      </div>
    </>
  );
}