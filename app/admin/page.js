"use client";

import { useState } from "react";
import Link from "next/link";

const STATS = [
  { label:"Toplam ilan",      value:"12.484", change:"+124 bu hafta", icon:"📋", color:"#E6F1FB", tc:"#0C447C" },
  { label:"Aktif kullanıcı",  value:"8.231",  change:"+89 bu hafta",  icon:"👥", color:"#E1F5EE", tc:"#085041" },
  { label:"Bekleyen onay",    value:"17",     change:"acil",           icon:"⏳", color:"#FAEEDA", tc:"#633806" },
  { label:"Toplam işlem",     value:"₺2.1M",  change:"+₺84K bu ay",   icon:"💰", color:"#EAF3DE", tc:"#27500A" },
];

const PENDING_LISTINGS = [
  { id:101, title:"Yonex Astrox 99 Badminton Raketi", seller:"Kerem T.", category:"Diğer",    price:2400, submitted:"2 saat önce",  flag:false },
  { id:102, title:"Rossignol Hero GS Kayak Takımı",   seller:"Ayşe M.",  category:"Kayak",    price:8500, submitted:"3 saat önce",  flag:false },
  { id:103, title:"Garmin Forerunner 955 Saat",       seller:"Bora D.",  category:"Fitness",  price:6200, submitted:"5 saat önce",  flag:true  },
  { id:104, title:"Head Radical MP Raket",             seller:"Selin K.", category:"Tenis",    price:1800, submitted:"7 saat önce",  flag:false },
  { id:105, title:"Nike Phantom GT2 Elite",            seller:"Mert A.",  category:"Krampon",  price:2200, submitted:"1 gün önce",   flag:false },
];

const ALL_USERS = [
  { id:1, name:"Mert A.",   email:"mert@email.com",   role:"satici", joined:"Mart 2022",    listings:8,  sales:34, rating:4.8, status:"aktif"    },
  { id:2, name:"Selin K.",  email:"selin@email.com",  role:"satici", joined:"Ocak 2023",    listings:5,  sales:12, rating:5.0, status:"aktif"    },
  { id:3, name:"Ahmet K.",  email:"ahmet@email.com",  role:"alici",  joined:"Haziran 2023", listings:0,  sales:0,  rating:4.5, status:"aktif"    },
  { id:4, name:"Zeynep B.", email:"zeynep@email.com", role:"satici", joined:"Şubat 2024",   listings:3,  sales:4,  rating:4.2, status:"askida"   },
  { id:5, name:"Emre T.",   email:"emre@email.com",   role:"alici",  joined:"Nisan 2024",   listings:0,  sales:0,  rating:3.8, status:"aktif"    },
];

const DISPUTES = [
  { id:1, buyer:"Ahmet K.", seller:"Mert A.",  listing:"Nike Mercurial Vapor 15",  amount:1850, reason:"Ürün açıklamayla uyuşmuyor", status:"acik",     date:"3 gün önce"  },
  { id:2, buyer:"Emre T.",  seller:"Selin K.", listing:"Wilson Pro Staff RF97",    amount:3200, reason:"Kargo hasarı",                status:"inceleme", date:"5 gün önce"  },
  { id:3, buyer:"Can Y.",   seller:"Bora D.",  listing:"Titleist TSR3 Driver",     amount:4500, reason:"Ürün teslim edilmedi",        status:"cozuldu",  date:"2 hafta önce"},
];

const TABS = ["Genel Bakış", "Onay Bekleyenler", "Kullanıcılar", "Anlaşmazlıklar"];

function Badge({ label, color, bg }) {
  return <span style={{ fontSize:11, fontWeight:600, padding:"3px 10px", borderRadius:20, background:bg, color }}>{label}</span>;
}

function StatusBadge({ status }) {
  const map = {
    aktif:    { label:"Aktif",     bg:"#E1F5EE", color:"#085041" },
    askida:   { label:"Askıda",    bg:"#FAEEDA", color:"#633806" },
    acik:     { label:"Açık",      bg:"#FCEBEB", color:"#791F1F" },
    inceleme: { label:"İnceleme",  bg:"#FAEEDA", color:"#633806" },
    cozuldu:  { label:"Çözüldü",   bg:"#E1F5EE", color:"#085041" },
  };
  const s = map[status] || map.aktif;
  return <Badge label={s.label} bg={s.bg} color={s.color} />;
}

export default function AdminPage() {
  const [tab,      setTab]      = useState(0);
  const [listings, setListings] = useState(PENDING_LISTINGS);
  const [users,    setUsers]    = useState(ALL_USERS);
  const [disputes, setDisputes] = useState(DISPUTES);
  const [search,   setSearch]   = useState("");

  const approve = (id) => setListings(prev => prev.filter(l => l.id !== id));
  const reject  = (id) => setListings(prev => prev.filter(l => l.id !== id));

  const toggleUser = (id) => setUsers(prev => prev.map(u =>
    u.id !== id ? u : { ...u, status: u.status === "aktif" ? "askida" : "aktif" }
  ));

  const resolveDispute = (id) => setDisputes(prev => prev.map(d =>
    d.id !== id ? d : { ...d, status:"cozuldu" }
  ));

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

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
        .btn-green{background:var(--acc);color:#fff;border:none;border-radius:8px;padding:7px 14px;font-size:12px;font-weight:600;cursor:pointer;font-family:var(--fb);transition:background .15s;}
        .btn-green:hover{background:var(--acc-dk);}
        .btn-red{background:transparent;color:#A32D2D;border:1px solid #F09595;border-radius:8px;padding:7px 14px;font-size:12px;font-weight:600;cursor:pointer;transition:all .15s;}
        .btn-red:hover{background:#FCEBEB;}
        .btn-ghost{background:transparent;color:var(--muted);border:1px solid var(--border);border-radius:8px;padding:7px 14px;font-size:12px;cursor:pointer;transition:all .15s;}
        .btn-ghost:hover{border-color:var(--txt);color:var(--txt);}
        .row{padding:16px 18px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:14px;}
        .row:last-child{border-bottom:none;}
        th{font-size:11px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;padding:10px 16px;text-align:left;background:var(--surf);border-bottom:1px solid var(--border);}
        td{padding:12px 16px;font-size:13px;border-bottom:1px solid var(--border);vertical-align:middle;}
        tr:last-child td{border-bottom:none;}
        tr:hover td{background:var(--surf);}
      `}</style>

      {/* navbar */}
      <nav style={{ background:"#111", padding:"0 24px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", height:56, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", alignItems:"center", gap:16 }}>
            <Link href="/" style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:18, color:"#fff" }}>
              spor<span style={{ color:"var(--acc)" }}>ikinci</span>
            </Link>
            <span style={{ fontSize:11, fontWeight:600, padding:"3px 10px", borderRadius:6, background:"#E24B4A", color:"#fff" }}>ADMIN</span>
          </div>
          <div style={{ display:"flex", gap:16, alignItems:"center" }}>
            <Link href="/" style={{ fontSize:13, color:"rgba(255,255,255,.5)" }}>Siteye dön</Link>
            <div style={{ width:32, height:32, borderRadius:"50%", background:"var(--acc-lt)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:"var(--acc-dk)", fontFamily:"var(--fd)" }}>AD</div>
          </div>
        </div>
      </nav>

      <div style={{ maxWidth:1200, margin:"0 auto", padding:"28px 24px 80px" }}>

        {/* page title */}
        <div style={{ marginBottom:28 }}>
          <h1 style={{ fontFamily:"var(--fd)", fontSize:26, fontWeight:800, letterSpacing:-.5, margin:"0 0 4px" }}>Admin Paneli</h1>
          <p style={{ fontSize:13, color:"var(--muted)" }}>sporikinci yönetim merkezi</p>
        </div>

        {/* stats */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:28 }}>
          {STATS.map(s => (
            <div key={s.label} style={{ background:s.color, borderRadius:16, padding:"20px" }}>
              <div style={{ fontSize:24, marginBottom:8 }}>{s.icon}</div>
              <p style={{ fontFamily:"var(--fd)", fontSize:26, fontWeight:800, color:s.tc, margin:"0 0 3px", letterSpacing:-1 }}>{s.value}</p>
              <p style={{ fontSize:11, color:s.tc, opacity:.7, margin:0 }}>{s.label}</p>
              <p style={{ fontSize:11, color:s.tc, margin:"4px 0 0", fontWeight:500 }}>{s.change}</p>
            </div>
          ))}
        </div>

        {/* tabs */}
        <div style={{ borderBottom:"1.5px solid var(--border)", marginBottom:24, display:"flex", gap:0, overflowX:"auto" }}>
          {TABS.map((t,i) => (
            <button key={t} className={`tab-btn${tab===i?" active":""}`} onClick={()=>setTab(i)}>
              {t}
              {i===1 && listings.length > 0 && (
                <span style={{ marginLeft:6, background:"#E24B4A", color:"#fff", fontSize:10, fontWeight:700, padding:"1px 6px", borderRadius:20 }}>{listings.length}</span>
              )}
              {i===3 && disputes.filter(d=>d.status!=="cozuldu").length > 0 && (
                <span style={{ marginLeft:6, background:"#E24B4A", color:"#fff", fontSize:10, fontWeight:700, padding:"1px 6px", borderRadius:20 }}>{disputes.filter(d=>d.status!=="cozuldu").length}</span>
              )}
            </button>
          ))}
        </div>

        {/* ── TAB 0: Genel Bakış ── */}
        {tab === 0 && (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>

            {/* recent activity */}
            <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:16, overflow:"hidden" }}>
              <div style={{ padding:"16px 18px", borderBottom:"1px solid var(--border)", display:"flex", justifyContent:"space-between" }}>
                <h2 style={{ fontFamily:"var(--fd)", fontSize:15, fontWeight:700 }}>Son Aktivite</h2>
              </div>
              {[
                { icon:"📋", text:"Yeni ilan: Nike Mercurial Vapor", time:"2 dk önce", color:"#E1F5EE" },
                { icon:"👤", text:"Yeni üye: Fatma K. kayıt oldu",  time:"15 dk önce", color:"#E6F1FB" },
                { icon:"💰", text:"Satış: Trek bisiklet ₺28.000",    time:"1 saat önce", color:"#EAF3DE" },
                { icon:"⚠️", text:"Anlaşmazlık: Ürün teslim edilmedi", time:"2 saat önce", color:"#FAEEDA" },
                { icon:"✅", text:"Onay: Salomon kayak ilanı",       time:"3 saat önce", color:"#E1F5EE" },
              ].map((a,i) => (
                <div key={i} className="row">
                  <div style={{ width:36, height:36, borderRadius:9, background:a.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>{a.icon}</div>
                  <div style={{ flex:1 }}>
                    <p style={{ fontSize:13, margin:0, fontWeight:500 }}>{a.text}</p>
                    <p style={{ fontSize:11, color:"var(--muted)", margin:0 }}>{a.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* category breakdown */}
            <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:16, overflow:"hidden" }}>
              <div style={{ padding:"16px 18px", borderBottom:"1px solid var(--border)" }}>
                <h2 style={{ fontFamily:"var(--fd)", fontSize:15, fontWeight:700 }}>Kategoriye göre ilanlar</h2>
              </div>
              {[
                { label:"Fitness",  count:441, pct:35, color:"#1D9E75" },
                { label:"Bisiklet", count:312, pct:25, color:"#378ADD" },
                { label:"Krampon",  count:284, pct:23, color:"#E24B4A" },
                { label:"Tenis",    count:193, pct:15, color:"#BA7517" },
                { label:"Golf",     count:97,  pct:8,  color:"#534AB7" },
              ].map(c => (
                <div key={c.label} className="row" style={{ gap:12 }}>
                  <span style={{ fontSize:13, fontWeight:500, minWidth:70 }}>{c.label}</span>
                  <div style={{ flex:1, height:8, background:"var(--surf)", borderRadius:4, overflow:"hidden" }}>
                    <div style={{ width:`${c.pct}%`, height:"100%", background:c.color, borderRadius:4 }} />
                  </div>
                  <span style={{ fontSize:12, color:"var(--muted)", minWidth:32, textAlign:"right" }}>{c.count}</span>
                </div>
              ))}
            </div>

            {/* weekly chart */}
            <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:16, padding:"20px 22px", gridColumn:"1/-1" }}>
              <h2 style={{ fontFamily:"var(--fd)", fontSize:15, fontWeight:700, marginBottom:16 }}>Haftalık işlem hacmi (₺)</h2>
              <div style={{ display:"flex", alignItems:"flex-end", gap:10, height:100 }}>
                {[
                  { day:"Pzt", val:65 },{ day:"Sal", val:82 },{ day:"Çar", val:45 },
                  { day:"Per", val:91 },{ day:"Cum", val:76 },{ day:"Cmt", val:100 },{ day:"Paz", val:58 },
                ].map((d,i) => (
                  <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:5 }}>
                    <span style={{ fontSize:10, color:"var(--muted)", fontWeight:500 }}>%{d.val}</span>
                    <div style={{ width:"100%", height:`${d.val}%`, background: d.val===100 ? "var(--acc)" : "var(--acc-lt)", borderRadius:"5px 5px 0 0", border:`1px solid ${d.val===100?"var(--acc)":"#9FE1CB"}` }} />
                    <span style={{ fontSize:11, color:"var(--muted)" }}>{d.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 1: Onay Bekleyenler ── */}
        {tab === 1 && (
          <div>
            {listings.length === 0 ? (
              <div style={{ textAlign:"center", padding:"80px 0" }}>
                <div style={{ fontSize:48, marginBottom:12 }}>✅</div>
                <p style={{ fontSize:18, fontWeight:600, marginBottom:6 }}>Bekleyen ilan yok</p>
                <p style={{ fontSize:14, color:"var(--muted)" }}>Tüm ilanlar incelendi.</p>
              </div>
            ) : (
              <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:16, overflow:"hidden" }}>
                <table style={{ width:"100%", borderCollapse:"collapse" }}>
                  <thead>
                    <tr>
                      <th>İlan</th>
                      <th>Satıcı</th>
                      <th>Kategori</th>
                      <th>Fiyat</th>
                      <th>Gönderildi</th>
                      <th>İşlem</th>
                    </tr>
                  </thead>
                  <tbody>
                    {listings.map(l => (
                      <tr key={l.id}>
                        <td>
                          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                            {l.flag && <span title="Şüpheli içerik" style={{ fontSize:14 }}>🚩</span>}
                            <span style={{ fontWeight:500 }}>{l.title}</span>
                          </div>
                        </td>
                        <td style={{ color:"var(--muted)" }}>{l.seller}</td>
                        <td><Badge label={l.category} bg="var(--surf)" color="var(--muted)" /></td>
                        <td style={{ fontFamily:"var(--fd)", fontWeight:700 }}>{l.price.toLocaleString("tr-TR")} ₺</td>
                        <td style={{ color:"var(--muted)" }}>{l.submitted}</td>
                        <td>
                          <div style={{ display:"flex", gap:6 }}>
                            <button className="btn-green" onClick={()=>approve(l.id)}>✓ Onayla</button>
                            <button className="btn-red"   onClick={()=>reject(l.id)}>✕ Reddet</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ── TAB 2: Kullanıcılar ── */}
        {tab === 2 && (
          <div>
            <div style={{ marginBottom:16 }}>
              <input type="text" placeholder="İsim veya e-posta ara..." value={search} onChange={e=>setSearch(e.target.value)}
                style={{ padding:"10px 14px", border:"1.5px solid var(--border)", borderRadius:10, fontSize:14, fontFamily:"var(--fb)", outline:"none", width:300, color:"var(--txt)", background:"#fff" }} />
            </div>
            <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:16, overflow:"hidden" }}>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead>
                  <tr>
                    <th>Kullanıcı</th>
                    <th>Rol</th>
                    <th>Üyelik</th>
                    <th>İlan / Satış</th>
                    <th>Puan</th>
                    <th>Durum</th>
                    <th>İşlem</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(u => (
                    <tr key={u.id}>
                      <td>
                        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                          <div style={{ width:32, height:32, borderRadius:"50%", background:"var(--acc-lt)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:"var(--acc-dk)", fontFamily:"var(--fd)", flexShrink:0 }}>
                            {u.name.split(" ").map(w=>w[0]).join("")}
                          </div>
                          <div>
                            <p style={{ fontSize:13, fontWeight:500, margin:0 }}>{u.name}</p>
                            <p style={{ fontSize:11, color:"var(--muted)", margin:0 }}>{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td><Badge label={u.role==="satici"?"Satıcı":"Alıcı"} bg={u.role==="satici"?"#EEEDFE":"#E6F1FB"} color={u.role==="satici"?"#3C3489":"#0C447C"} /></td>
                      <td style={{ color:"var(--muted)", fontSize:12 }}>{u.joined}</td>
                      <td style={{ fontSize:12 }}>{u.listings} / {u.sales}</td>
                      <td style={{ fontWeight:600, color:"#BA7517" }}>{"★".repeat(Math.floor(u.rating))} {u.rating}</td>
                      <td><StatusBadge status={u.status} /></td>
                      <td>
                        <button className={u.status==="aktif"?"btn-red":"btn-green"} onClick={()=>toggleUser(u.id)}>
                          {u.status==="aktif" ? "Askıya al" : "Aktifleştir"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── TAB 3: Anlaşmazlıklar ── */}
        {tab === 3 && (
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {disputes.map(d => (
              <div key={d.id} style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:14, padding:"18px 20px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
                  <div>
                    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                      <h3 style={{ fontFamily:"var(--fd)", fontSize:15, fontWeight:700, margin:0 }}>#{d.id} — {d.listing}</h3>
                      <StatusBadge status={d.status} />
                    </div>
                    <p style={{ fontSize:13, color:"var(--muted)", margin:0 }}>{d.date}</p>
                  </div>
                  <span style={{ fontFamily:"var(--fd)", fontSize:18, fontWeight:700 }}>{d.amount.toLocaleString("tr-TR")} ₺</span>
                </div>

                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:12 }}>
                  <div style={{ background:"var(--surf)", borderRadius:9, padding:"10px 12px" }}>
                    <p style={{ fontSize:11, color:"var(--muted)", margin:"0 0 2px" }}>Alıcı</p>
                    <p style={{ fontSize:13, fontWeight:500, margin:0 }}>👤 {d.buyer}</p>
                  </div>
                  <div style={{ background:"var(--surf)", borderRadius:9, padding:"10px 12px" }}>
                    <p style={{ fontSize:11, color:"var(--muted)", margin:"0 0 2px" }}>Satıcı</p>
                    <p style={{ fontSize:13, fontWeight:500, margin:0 }}>📦 {d.seller}</p>
                  </div>
                </div>

                <div style={{ background:"#FAEEDA", borderRadius:9, padding:"10px 14px", marginBottom:12 }}>
                  <p style={{ fontSize:13, color:"#633806", margin:0 }}>⚠️ <strong>Neden:</strong> {d.reason}</p>
                </div>

                {d.status !== "cozuldu" ? (
                  <div style={{ display:"flex", gap:8 }}>
                    <button className="btn-green" onClick={()=>resolveDispute(d.id)}>✓ Çözüldü olarak işaretle</button>
                    <button className="btn-ghost">💬 Mesaj gönder</button>
                    <button className="btn-ghost">🔄 İade başlat</button>
                  </div>
                ) : (
                  <div style={{ padding:"8px 14px", background:"var(--acc-lt)", borderRadius:9, display:"inline-block" }}>
                    <p style={{ fontSize:13, color:"var(--acc-dk)", fontWeight:600, margin:0 }}>✅ Anlaşmazlık çözüldü</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}