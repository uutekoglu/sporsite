"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const CONVERSATIONS = [
  {
    id: 1,
    with: "Ahmet K.",
    avatar: "AK",
    listing: "Nike Mercurial Vapor 15 Elite",
    lastMsg: "Tamam, 1.700 ₺'ye anlaştık mı?",
    time: "14:32",
    unread: 2,
    price: 1850,
    bg: "#E1F5EE",
    messages: [
      { id:1, from:"them", text:"Merhaba, krampon hâlâ satılık mı?", time:"10:00" },
      { id:2, from:"me",   text:"Evet, hâlâ satılık!", time:"10:05" },
      { id:3, from:"them", text:"1.600 ₺ versem olur mu?", time:"10:08" },
      { id:4, from:"me",   text:"En düşük 1.750 ₺ yapabilirim, o fiyatın altına inemem.", time:"10:15" },
      { id:5, from:"them", text:"Tamam, 1.700 ₺'ye anlaştık mı?", time:"14:32" },
    ],
  },
  {
    id: 2,
    with: "Zeynep B.",
    avatar: "ZB",
    listing: "Nike Mercurial Vapor 15 Elite",
    lastMsg: "Fotoğraf gönderebilir misin?",
    time: "Dün",
    unread: 0,
    price: 1850,
    bg: "#EEEDFE",
    messages: [
      { id:1, from:"them", text:"Merhaba! Kramponun durumu nasıl?", time:"Dün 18:00" },
      { id:2, from:"me",   text:"Çok iyi durumda, sadece 8 maçta giyildi.", time:"Dün 18:10" },
      { id:3, from:"them", text:"Fotoğraf gönderebilir misin?", time:"Dün 18:12" },
    ],
  },
  {
    id: 3,
    with: "Emre T.",
    avatar: "ET",
    listing: "Wilson Pro Staff RF97 Raket",
    lastMsg: "Kargo ücreti sende mi?",
    time: "Paz",
    unread: 0,
    price: 3200,
    bg: "#E6F1FB",
    messages: [
      { id:1, from:"them", text:"Raket için 2.900 ₺ teklif ediyorum.", time:"Paz 12:00" },
      { id:2, from:"me",   text:"3.000 ₺'ye verebilirim en fazla.", time:"Paz 12:30" },
      { id:3, from:"them", text:"Kargo ücreti sende mi?", time:"Paz 13:00" },
    ],
  },
];

export default function MesajlarPage() {
  const [activeId, setActiveId]   = useState(1);
  const [input,    setInput]      = useState("");
  const [convs,    setConvs]      = useState(CONVERSATIONS);
  const [offerModal, setOfferModal] = useState(false);
  const [offerVal, setOfferVal]   = useState("");
  const bottomRef = useRef(null);

  const active = convs.find(c => c.id === activeId);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior:"smooth" });
  }, [activeId, convs]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const now = new Date().toLocaleTimeString("tr-TR", { hour:"2-digit", minute:"2-digit" });
    setConvs(prev => prev.map(c => c.id !== activeId ? c : {
      ...c,
      lastMsg: text,
      time: now,
      unread: 0,
      messages: [...c.messages, { id: Date.now(), from:"me", text, time: now }],
    }));
    setInput("");
  };

  const sendOffer = () => {
    if (!offerVal) return;
    sendMessage(`💰 Teklif: ${Number(offerVal).toLocaleString("tr-TR")} ₺`);
    setOfferModal(false);
    setOfferVal("");
  };

  const markRead = (id) => {
    setConvs(prev => prev.map(c => c.id === id ? { ...c, unread:0 } : c));
    setActiveId(id);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        :root{--fd:'Syne',sans-serif;--fb:'DM Sans',sans-serif;--txt:#1a1a1a;--muted:#888780;--border:#e8e6df;--surf:#f7f5f0;--acc:#1D9E75;--acc-dk:#085041;--acc-lt:#E1F5EE;}
        body{font-family:var(--fb);background:#fafaf8;color:var(--txt);}
        a{text-decoration:none;color:inherit;}
        .conv-item{padding:14px 16px;cursor:pointer;border-bottom:1px solid var(--border);transition:background .12s;}
        .conv-item:hover{background:var(--surf);}
        .conv-item.active{background:var(--acc-lt);}
        .bubble-me{background:var(--txt);color:#fff;border-radius:18px 18px 4px 18px;padding:10px 14px;max-width:68%;font-size:14px;line-height:1.5;align-self:flex-end;}
        .bubble-them{background:#fff;color:var(--txt);border:1px solid var(--border);border-radius:18px 18px 18px 4px;padding:10px 14px;max-width:68%;font-size:14px;line-height:1.5;align-self:flex-start;}
        .send-btn{background:var(--acc);color:#fff;border:none;border-radius:10px;width:40px;height:40px;cursor:pointer;font-size:18px;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:background .15s;}
        .send-btn:hover{background:var(--acc-dk);}
        .send-btn:disabled{opacity:.4;cursor:not-allowed;}
        .action-btn{background:#fff;border:1px solid var(--border);border-radius:8px;padding:6px 12px;font-size:12px;font-weight:500;cursor:pointer;color:var(--txt);transition:border-color .15s;font-family:var(--fb);}
        .action-btn:hover{border-color:var(--acc);color:var(--acc);}
        .overlay{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:200;display:flex;align-items:center;justify-content:center;padding:24px;}
        .modal{background:#fff;border-radius:20px;padding:28px;width:100%;max-width:400px;}
        .btn-primary{background:var(--acc);color:#fff;border:none;border-radius:10px;padding:12px 0;font-size:14px;font-weight:700;cursor:pointer;width:100%;font-family:var(--fd);transition:background .15s;}
        .btn-primary:hover{background:var(--acc-dk);}
        .btn-primary:disabled{opacity:.4;cursor:not-allowed;}
      `}</style>

      {/* navbar */}
      <nav style={{ background:"rgba(250,250,248,.97)", borderBottom:"1px solid var(--border)", padding:"0 24px", position:"sticky", top:0, zIndex:50 }}>
        <div style={{ maxWidth:1200, margin:"0 auto", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <Link href="/" style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:20 }}>
            spor<span style={{ color:"var(--acc)" }}>ikinci</span>
          </Link>
          <div style={{ display:"flex", gap:16, alignItems:"center" }}>
            <Link href="/panel" style={{ fontSize:13, color:"var(--muted)" }}>Panelim</Link>
            <Link href="/ilan-ver" style={{ fontSize:13, fontWeight:700, color:"#fff", padding:"8px 16px", background:"var(--acc)", borderRadius:9, fontFamily:"var(--fd)" }}>+ İlan ver</Link>
          </div>
        </div>
      </nav>

      {/* chat layout */}
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"24px", height:"calc(100vh - 82px)", display:"grid", gridTemplateColumns:"320px 1fr", gap:16 }}>

        {/* LEFT — conversation list */}
        <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:16, overflow:"hidden", display:"flex", flexDirection:"column" }}>
          <div style={{ padding:"16px 18px", borderBottom:"1px solid var(--border)" }}>
            <h2 style={{ fontFamily:"var(--fd)", fontSize:17, fontWeight:700, margin:"0 0 10px" }}>Mesajlar</h2>
            <input type="text" placeholder="Konuşma ara..." style={{ width:"100%", padding:"8px 12px", border:"1px solid var(--border)", borderRadius:9, fontSize:13, fontFamily:"var(--fb)", outline:"none", background:"var(--surf)", color:"var(--txt)" }} />
          </div>
          <div style={{ flex:1, overflowY:"auto" }}>
            {convs.map(c => (
              <div key={c.id} className={`conv-item${activeId===c.id?" active":""}`} onClick={()=>markRead(c.id)}>
                <div style={{ display:"flex", alignItems:"flex-start", gap:10 }}>
                  <div style={{ width:42, height:42, borderRadius:"50%", background:c.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"#085041", fontFamily:"var(--fd)", flexShrink:0, position:"relative" }}>
                    {c.avatar}
                    {c.unread > 0 && (
                      <span style={{ position:"absolute", top:-2, right:-2, width:16, height:16, background:"#E24B4A", borderRadius:"50%", fontSize:10, fontWeight:700, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center" }}>{c.unread}</span>
                    )}
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:2 }}>
                      <span style={{ fontSize:14, fontWeight: c.unread ? 700 : 500 }}>{c.with}</span>
                      <span style={{ fontSize:11, color:"var(--muted)" }}>{c.time}</span>
                    </div>
                    <p style={{ fontSize:12, color:"var(--muted)", margin:0, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.listing}</p>
                    <p style={{ fontSize:12, color: c.unread ? "var(--txt)" : "var(--muted)", margin:"2px 0 0", fontWeight: c.unread ? 500 : 400, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.lastMsg}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — chat window */}
        <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:16, display:"flex", flexDirection:"column", overflow:"hidden" }}>

          {/* chat header */}
          <div style={{ padding:"14px 20px", borderBottom:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:40, height:40, borderRadius:"50%", background:active.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"#085041", fontFamily:"var(--fd)" }}>
                {active.avatar}
              </div>
              <div>
                <p style={{ fontSize:15, fontWeight:600, margin:0 }}>{active.with}</p>
                <p style={{ fontSize:11, color:"var(--muted)", margin:0 }}>🟢 Çevrimiçi</p>
              </div>
            </div>
            <Link href={`/ilan/1`} style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 14px", border:"1px solid var(--border)", borderRadius:10, fontSize:12, fontWeight:500, color:"var(--txt)" }}>
              <div style={{ width:24, height:24, background:active.bg, borderRadius:5, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:800, color:"#085041", fontFamily:"var(--fd)" }}>{active.avatar}</div>
              <div>
                <p style={{ margin:0, fontSize:11, fontWeight:600 }}>{active.listing}</p>
                <p style={{ margin:0, fontSize:11, color:"var(--acc)", fontWeight:600 }}>{active.price.toLocaleString("tr-TR")} ₺</p>
              </div>
            </Link>
          </div>

          {/* messages */}
          <div style={{ flex:1, overflowY:"auto", padding:"20px", display:"flex", flexDirection:"column", gap:10, background:"var(--surf)" }}>
            {active.messages.map(m => (
              <div key={m.id} style={{ display:"flex", flexDirection:"column", alignItems: m.from==="me" ? "flex-end" : "flex-start", gap:3 }}>
                <div className={m.from==="me" ? "bubble-me" : "bubble-them"}>{m.text}</div>
                <span style={{ fontSize:10, color:"var(--muted)", padding:"0 4px" }}>{m.time}</span>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* quick actions */}
          <div style={{ padding:"8px 16px", borderTop:"1px solid var(--border)", display:"flex", gap:8, background:"#fff" }}>
            <button className="action-btn" onClick={()=>sendMessage("Evet, hâlâ satılık!")}>✓ Hâlâ satılık</button>
            <button className="action-btn" onClick={()=>sendMessage("Kargo bende.")}>📦 Kargo bende</button>
            <button className="action-btn" onClick={()=>setOfferModal(true)}>💰 Teklif gönder</button>
            <button className="action-btn" onClick={()=>sendMessage("Elden teslim edebilirim.")}>🤝 Elden teslim</button>
          </div>

          {/* input */}
          <div style={{ padding:"12px 16px", borderTop:"1px solid var(--border)", display:"flex", gap:10, alignItems:"flex-end", background:"#fff" }}>
            <textarea
              value={input}
              onChange={e=>setInput(e.target.value)}
              onKeyDown={e=>{ if(e.key==="Enter" && !e.shiftKey){ e.preventDefault(); sendMessage(input); }}}
              placeholder="Mesaj yaz... (Enter ile gönder)"
              rows={1}
              style={{ flex:1, border:"1.5px solid var(--border)", borderRadius:12, padding:"10px 14px", fontSize:14, fontFamily:"var(--fb)", resize:"none", outline:"none", color:"var(--txt)", background:"var(--surf)", lineHeight:1.5 }}
            />
            <button className="send-btn" onClick={()=>sendMessage(input)} disabled={!input.trim()} aria-label="Gönder">
              ➤
            </button>
          </div>
        </div>
      </div>

      {/* offer modal */}
      {offerModal && (
        <div className="overlay" onClick={e=>{ if(e.target===e.currentTarget) setOfferModal(false); }}>
          <div className="modal">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
              <h2 style={{ fontFamily:"var(--fd)", fontSize:18, fontWeight:700 }}>Teklif gönder</h2>
              <button onClick={()=>setOfferModal(false)} style={{ background:"none", border:"none", fontSize:22, cursor:"pointer", color:"var(--muted)" }}>×</button>
            </div>
            <p style={{ fontSize:13, color:"var(--muted)", marginBottom:14 }}>İlan fiyatı: <strong style={{ color:"var(--txt)" }}>{active.price.toLocaleString("tr-TR")} ₺</strong></p>
            <div style={{ position:"relative", marginBottom:16 }}>
              <input type="number" value={offerVal} onChange={e=>setOfferVal(e.target.value)} placeholder={active.price.toString()}
                style={{ width:"100%", padding:"14px 44px 14px 14px", border:"1.5px solid var(--border)", borderRadius:10, fontSize:20, fontFamily:"var(--fd)", fontWeight:700, outline:"none", color:"var(--txt)" }} />
              <span style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)", fontSize:18, color:"var(--muted)", fontFamily:"var(--fd)", fontWeight:700 }}>₺</span>
            </div>
            {offerVal && Number(offerVal) < active.price && (
              <p style={{ fontSize:12, color:"#BA7517", marginBottom:12 }}>
                Fiyatın %{Math.round((1-Number(offerVal)/active.price)*100)} altında teklif veriyorsun.
              </p>
            )}
            <button className="btn-primary" onClick={sendOffer} disabled={!offerVal}>Teklifi gönder</button>
          </div>
        </div>
      )}
    </>
  );
}