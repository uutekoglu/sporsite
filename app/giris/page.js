"use client";

import { useState } from "react";
import Link from "next/link";

export default function GirisPage() {
  const [mode,     setMode]     = useState("giris"); // "giris" | "kayit"
  const [role,     setRole]     = useState("");       // "alici" | "satici"
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [name,     setName]     = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [done,     setDone]     = useState(false);
  const [error,    setError]    = useState("");

  const isValid = mode === "giris"
    ? email && password.length >= 6
    : email && password.length >= 6 && name && role;

  const handleSubmit = () => {
    if (!isValid) return;
    if (mode === "giris" && password !== "123456") {
      setError("E-posta veya şifre hatalı.");
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); }, 1400);
  };

  if (done) {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
          *{box-sizing:border-box;margin:0;padding:0;}
          :root{--fd:'Syne',sans-serif;--fb:'DM Sans',sans-serif;--txt:#1a1a1a;--muted:#888780;--border:#e8e6df;--surf:#f7f5f0;--acc:#1D9E75;--acc-dk:#085041;--acc-lt:#E1F5EE;}
          body{font-family:var(--fb);background:#fafaf8;color:var(--txt);}
          a{text-decoration:none;color:inherit;}
        `}</style>
        <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
          <div style={{ textAlign:"center", maxWidth:400 }}>
            <div style={{ fontSize:64, marginBottom:20 }}>👋</div>
            <h1 style={{ fontFamily:"var(--fd)", fontSize:30, fontWeight:800, letterSpacing:-1, marginBottom:10 }}>
              {mode === "giris" ? "Tekrar hoş geldin!" : "Hesabın oluşturuldu!"}
            </h1>
            <p style={{ fontSize:15, color:"var(--muted)", fontWeight:300, lineHeight:1.7, marginBottom:32 }}>
              {mode === "giris"
                ? `${email} ile giriş yapıldı.`
                : `${name}, sporikinci ailesine hoş geldin!`}
            </p>
            <Link href="/" style={{ display:"inline-block", background:"var(--acc)", color:"#fff", padding:"13px 32px", borderRadius:12, fontSize:15, fontWeight:700, fontFamily:"var(--fd)" }}>
              Ana sayfaya git
            </Link>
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
        :root{--fd:'Syne',sans-serif;--fb:'DM Sans',sans-serif;--txt:#1a1a1a;--muted:#888780;--border:#e8e6df;--surf:#f7f5f0;--acc:#1D9E75;--acc-dk:#085041;--acc-lt:#E1F5EE;}
        body{font-family:var(--fb);background:#fafaf8;color:var(--txt);}
        a{text-decoration:none;color:inherit;}
        input{font-family:var(--fb);color:var(--txt);}
        input:focus{outline:2px solid var(--acc);outline-offset:0;}
        .field{display:flex;flex-direction:column;gap:6px;margin-bottom:16px;}
        .field label{font-size:13px;font-weight:500;color:var(--txt);}
        .field input{padding:11px 14px;border:1.5px solid var(--border);border-radius:10px;font-size:14px;background:#fff;width:100%;}
        .btn-primary{background:var(--acc);color:#fff;border:none;border-radius:11px;padding:14px 0;font-size:15px;font-weight:700;cursor:pointer;font-family:var(--fd);width:100%;transition:background .15s;}
        .btn-primary:hover{background:var(--acc-dk);}
        .btn-primary:disabled{opacity:.45;cursor:not-allowed;}
        .btn-google{background:#fff;color:var(--txt);border:1.5px solid var(--border);border-radius:11px;padding:13px 0;font-size:14px;font-weight:500;cursor:pointer;font-family:var(--fb);width:100%;transition:border-color .15s;display:flex;align-items:center;justify-content:center;gap:10px;}
        .btn-google:hover{border-color:var(--txt);}
        .role-card{border:1.5px solid var(--border);border-radius:12px;padding:14px 16px;cursor:pointer;transition:all .15s;background:#fff;flex:1;}
        .role-card:hover{border-color:var(--acc);}
        .role-card.selected{border-color:var(--acc);background:var(--acc-lt);}
        .tab{flex:1;padding:10px 0;border:none;background:transparent;cursor:pointer;font-size:14px;font-weight:600;font-family:var(--fb);border-bottom:2px solid transparent;color:var(--muted);transition:all .15s;}
        .tab.active{color:var(--txt);border-bottom-color:var(--txt);}
      `}</style>

      <div style={{ minHeight:"100vh", display:"grid", gridTemplateColumns:"1fr 1fr" }}>

        {/* LEFT — brand panel */}
        <div style={{ background:"#111", display:"flex", flexDirection:"column", justifyContent:"space-between", padding:"48px 52px", position:"relative", overflow:"hidden" }}>
          {/* bg pattern */}
          <div style={{ position:"absolute", inset:0, opacity:.04, backgroundImage:"repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 40px),repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 40px)" }} />

          <Link href="/" style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:24, color:"#fff", letterSpacing:"-.5px", position:"relative" }}>
            spor<span style={{ color:"var(--acc)" }}>ikinci</span>
          </Link>

          <div style={{ position:"relative" }}>
            <p style={{ fontFamily:"var(--fd)", fontSize:38, fontWeight:800, color:"#fff", lineHeight:1.1, letterSpacing:-1.5, marginBottom:20 }}>
              Ekipmanın<br/>yeni sahibini<br/><span style={{ color:"var(--acc)" }}>bul.</span>
            </p>
            <p style={{ fontSize:15, color:"rgba(255,255,255,.55)", fontWeight:300, lineHeight:1.7, maxWidth:320 }}>
              Türkiye'nin spor ekipmanı ikinci el platformu. 12.000+ ilan, güvenli ödeme.
            </p>

            {/* stats */}
            <div style={{ display:"flex", gap:24, marginTop:36 }}>
              {[["12K+","Aktif ilan"],["8K+","Kullanıcı"],["4.8★","Puan"]].map(([v,l]) => (
                <div key={l}>
                  <p style={{ fontFamily:"var(--fd)", fontSize:22, fontWeight:800, color:"#fff", margin:0 }}>{v}</p>
                  <p style={{ fontSize:12, color:"rgba(255,255,255,.4)", margin:"2px 0 0" }}>{l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* testimonial */}
          <div style={{ background:"rgba(255,255,255,.06)", borderRadius:14, padding:"18px 20px", position:"relative" }}>
            <p style={{ fontSize:14, color:"rgba(255,255,255,.8)", lineHeight:1.6, fontWeight:300, marginBottom:10 }}>
              "Kramponlarımı 3 günde sattım, alıcı çok memnun kaldı. Süreç çok kolaydı."
            </p>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ width:32, height:32, borderRadius:"50%", background:"var(--acc-lt)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:"var(--acc-dk)", fontFamily:"var(--fd)" }}>MA</div>
              <div>
                <p style={{ fontSize:12, fontWeight:600, color:"#fff", margin:0 }}>Mert A.</p>
                <p style={{ fontSize:11, color:"rgba(255,255,255,.4)", margin:0 }}>İstanbul · ⭐ 4.8</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — form */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", padding:"48px 52px", background:"#fafaf8" }}>
          <div style={{ width:"100%", maxWidth:400 }}>

            {/* tabs */}
            <div style={{ display:"flex", borderBottom:"1.5px solid var(--border)", marginBottom:28 }}>
              <button className={`tab${mode==="giris"?" active":""}`} onClick={()=>{ setMode("giris"); setError(""); }}>Giriş yap</button>
              <button className={`tab${mode==="kayit"?" active":""}`} onClick={()=>{ setMode("kayit"); setError(""); }}>Kayıt ol</button>
            </div>

            {/* google */}
            <button className="btn-google" style={{ marginBottom:20 }}>
              <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20H24v8h11.1C33.6 33.1 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.5 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 20-8 20-20 0-1.3-.1-2.7-.4-4z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 15.1 18.9 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.5 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-1.9 13.5-5l-6.2-5.2C29.5 35.6 26.9 36 24 36c-5.2 0-9.6-2.9-11.1-7H6.3C9.6 39.5 16.3 44 24 44z"/><path fill="#1976D2" d="M43.6 20H24v8h11.1c-.7 2-2 3.8-3.8 5l6.2 5.2C41 34.9 44 29.8 44 24c0-1.3-.1-2.7-.4-4z"/></svg>
              Google ile devam et
            </button>

            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
              <div style={{ flex:1, height:1, background:"var(--border)" }} />
              <span style={{ fontSize:12, color:"var(--muted)" }}>ya da</span>
              <div style={{ flex:1, height:1, background:"var(--border)" }} />
            </div>

            {/* name (kayıt only) */}
            {mode === "kayit" && (
              <div className="field">
                <label>Ad Soyad</label>
                <input type="text" value={name} onChange={e=>setName(e.target.value)} placeholder="Adın ve soyadın" />
              </div>
            )}

            {/* email */}
            <div className="field">
              <label>E-posta</label>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="ornek@email.com" />
            </div>

            {/* password */}
            <div className="field">
              <label>Şifre {mode==="kayit" && <span style={{ color:"var(--muted)", fontWeight:300 }}>(en az 6 karakter)</span>}</label>
              <div style={{ position:"relative" }}>
                <input type={showPass?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" style={{ paddingRight:44 }} />
                <button onClick={()=>setShowPass(!showPass)} style={{ position:"absolute", right:12, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", fontSize:16, color:"var(--muted)" }}>
                  {showPass ? "🙈" : "👁"}
                </button>
              </div>
            </div>

            {/* role (kayıt only) */}
            {mode === "kayit" && (
              <div style={{ marginBottom:18 }}>
                <p style={{ fontSize:13, fontWeight:500, marginBottom:8 }}>Hesap türü</p>
                <div style={{ display:"flex", gap:10 }}>
                  {[
                    { id:"alici",  label:"Alıcı",  icon:"🛒", desc:"Ekipman almak istiyorum" },
                    { id:"satici", label:"Satıcı",  icon:"📦", desc:"Ekipman satmak istiyorum" },
                  ].map(r => (
                    <div key={r.id} className={`role-card${role===r.id?" selected":""}`} onClick={()=>setRole(r.id)}>
                      <div style={{ fontSize:22, marginBottom:4 }}>{r.icon}</div>
                      <p style={{ fontSize:14, fontWeight:600, color: role===r.id ? "var(--acc-dk)" : "var(--txt)", margin:0 }}>{r.label}</p>
                      <p style={{ fontSize:11, color:"var(--muted)", margin:"2px 0 0" }}>{r.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* error */}
            {error && (
              <div style={{ background:"#FCEBEB", border:"1px solid #F09595", borderRadius:9, padding:"10px 14px", marginBottom:14 }}>
                <p style={{ fontSize:13, color:"#A32D2D", margin:0 }}>⚠️ {error}</p>
              </div>
            )}

            {/* forgot (giris only) */}
            {mode === "giris" && (
              <div style={{ textAlign:"right", marginBottom:16, marginTop:-8 }}>
                <Link href="#" style={{ fontSize:12, color:"var(--acc)", fontWeight:500 }}>Şifremi unuttum</Link>
              </div>
            )}

            {/* submit */}
            <button className="btn-primary" onClick={handleSubmit} disabled={!isValid || loading}>
              {loading ? "⏳ Yükleniyor..." : mode === "giris" ? "Giriş yap" : "Hesap oluştur"}
            </button>

            {/* switch mode */}
            <p style={{ textAlign:"center", fontSize:13, color:"var(--muted)", marginTop:20 }}>
              {mode === "giris"
                ? <>Hesabın yok mu? <button onClick={()=>setMode("kayit")} style={{ background:"none", border:"none", color:"var(--acc)", fontWeight:600, cursor:"pointer", fontSize:13 }}>Kayıt ol</button></>
                : <>Zaten hesabın var mı? <button onClick={()=>setMode("giris")} style={{ background:"none", border:"none", color:"var(--acc)", fontWeight:600, cursor:"pointer", fontSize:13 }}>Giriş yap</button></>
              }
            </p>

            {mode === "kayit" && (
              <p style={{ textAlign:"center", fontSize:11, color:"var(--muted)", marginTop:16, lineHeight:1.6 }}>
                Kayıt olarak <Link href="#" style={{ color:"var(--acc)" }}>Kullanım Koşulları</Link>'nı ve <Link href="#" style={{ color:"var(--acc)" }}>Gizlilik Politikası</Link>'nı kabul etmiş olursun.
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}