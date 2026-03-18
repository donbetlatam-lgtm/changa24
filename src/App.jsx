import { useState, useEffect } from "react";
import { auth, googleProvider } from "./firebase";
import { signInWithPopup, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";

const B = {
  primary: "#FF6B35",
  light: "#FFF0EB",
  dark: "#E55A25",
  bg: "#FFFFFF",
  bg2: "#F8F9FA",
  text: "#1a1a2e",
  muted: "#666",
  hint: "#aaa",
  border: "#e5e7eb",
  success: "#10B981",
  successLight: "#D1FAE5",
  successDark: "#065F46",
};

const CATEGORIAS = [
  { id: "todos", label: "Todos", icon: "◈" },
  { id: "plomero", label: "Plomero", icon: "🔧" },
  { id: "electricista", label: "Electricista", icon: "⚡" },
  { id: "gasista", label: "Gasista", icon: "🔥" },
  { id: "pintor", label: "Pintor", icon: "🖌" },
  { id: "albanil", label: "Albañil", icon: "🧱" },
  { id: "carpintero", label: "Carpintero", icon: "🪚" },
  { id: "cerrajero", label: "Cerrajero", icon: "🔑" },
  { id: "herrero", label: "Herrero", icon: "⚙️" },
  { id: "vidriero", label: "Vidriero", icon: "🪟" },
  { id: "techista", label: "Techista", icon: "🏠" },
  { id: "solador", label: "Solador", icon: "🪵" },
  { id: "yesero", label: "Yesero", icon: "🏗️" },
  { id: "climatizacion", label: "Aire / Calefacción", icon: "❄️" },
  { id: "limpieza", label: "Limpieza", icon: "🧹" },
  { id: "mudanzas", label: "Mudanzas", icon: "📦" },
  { id: "fletes", label: "Fletes", icon: "🚛" },
  { id: "jardinero", label: "Jardinero", icon: "🌿" },
  { id: "piletas", label: "Piletas", icon: "🏊" },
  { id: "fumigador", label: "Fumigador", icon: "🐛" },
  { id: "informatico", label: "Informático", icon: "💻" },
  { id: "programador", label: "Programador", icon: "👨‍💻" },
  { id: "disenador", label: "Diseñador gráfico", icon: "🎨" },
  { id: "camaras", label: "Cámaras seguridad", icon: "📹" },
  { id: "redes", label: "Redes / WiFi", icon: "📶" },
  { id: "mecanico", label: "Mecánico", icon: "🔩" },
  { id: "chapa", label: "Chapa y pintura", icon: "🚗" },
  { id: "gomeria", label: "Gomería", icon: "🛞" },
  { id: "lavadero", label: "Lavadero", icon: "🫧" },
  { id: "remolcador", label: "Remolcador / Grúa", icon: "🚨" },
  { id: "bateria", label: "Cambio de batería", icon: "🔋" },
  { id: "medico", label: "Médico a domicilio", icon: "🩺" },
  { id: "enfermero", label: "Enfermero", icon: "💉" },
  { id: "psicologo", label: "Psicólogo", icon: "🧠" },
  { id: "nutricionista", label: "Nutricionista", icon: "🥗" },
  { id: "kinesiologo", label: "Kinesiólogo", icon: "🦴" },
  { id: "masajes", label: "Masajes", icon: "💆" },
  { id: "peluqueria", label: "Peluquería", icon: "✂️" },
  { id: "maquilladora", label: "Maquilladora", icon: "💄" },
  { id: "manicura", label: "Manicura / Uñas", icon: "💅" },
  { id: "tatuajes", label: "Tatuajes", icon: "🖊️" },
  { id: "profesor", label: "Profesor particular", icon: "📚" },
  { id: "idiomas", label: "Idiomas", icon: "🌍" },
  { id: "musica", label: "Música", icon: "🎸" },
  { id: "danza", label: "Danza / Baile", icon: "💃" },
  { id: "coach", label: "Coach", icon: "🎯" },
  { id: "entrenador", label: "Entrenador personal", icon: "🏋️" },
  { id: "traductor", label: "Traductor", icon: "🗣️" },
  { id: "veterinario", label: "Veterinario", icon: "🐾" },
  { id: "peluqueria_mascotas", label: "Peluquería mascotas", icon: "🐩" },
  { id: "adiestramiento", label: "Adiestramiento", icon: "🦮" },
  { id: "perros", label: "Paseador", icon: "🐕" },
  { id: "fotografia", label: "Fotografía", icon: "📷" },
  { id: "catering", label: "Catering", icon: "🍽" },
  { id: "dj", label: "DJ / Música eventos", icon: "🎧" },
  { id: "animacion", label: "Animación infantil", icon: "🎪" },
  { id: "decoracion", label: "Decoración eventos", icon: "🎊" },
  { id: "contador", label: "Contador", icon: "📊" },
  { id: "abogado", label: "Abogado", icon: "⚖️" },
  { id: "escribano", label: "Escribano", icon: "📝" },
  { id: "asesor", label: "Asesor financiero", icon: "💰" },
  { id: "niñera", label: "Niñera", icon: "👶" },
  { id: "cuidado_mayores", label: "Cuidado de mayores", icon: "👴" },
  { id: "delivery", label: "Delivery / Mandados", icon: "🛵" },
  { id: "seguridad", label: "Seguridad / Portería", icon: "🛡️" },
  { id: "sastre", label: "Sastre / Costura", icon: "🧵" },
  { id: "zapatero", label: "Zapatero", icon: "👟" },
];

const PROFESIONALES = [
  { id: 1, nombre: "Martín García", cat: "plomero", zona: "Castelar, GBA Oeste", desc: "Plomero matriculado con 10 años de experiencia.", precio: "Desde $8.000", rating: 4.9, reviews: 47, verificado: true, disponible: true, avatar: "MG", color: "#3B82F6" },
  { id: 2, nombre: "Laura Sánchez", cat: "limpieza", zona: "Morón, GBA Oeste", desc: "Limpieza del hogar. Puntual y confiable.", precio: "Desde $6.000", rating: 5.0, reviews: 83, verificado: true, disponible: true, avatar: "LS", color: "#10B981" },
  { id: 3, nombre: "Carlos Ruiz", cat: "electricista", zona: "Castelar, GBA Oeste", desc: "Electricista matriculado. Urgencias 24hs.", precio: "Desde $10.000", rating: 4.7, reviews: 31, verificado: true, disponible: false, avatar: "CR", color: "#F59E0B" },
  { id: 4, nombre: "Sofía Peralta", cat: "perros", zona: "El Palomar, GBA Oeste", desc: "Paseadora certificada. Fotos incluidas.", precio: "Desde $2.500", rating: 4.8, reviews: 62, verificado: true, disponible: true, avatar: "SP", color: "#8B5CF6" },
];

const Stars = ({ rating }) => (
  <span style={{ fontSize: 11, color: "#F59E0B", fontWeight: 500 }}>{"★".repeat(Math.floor(rating))} {rating.toFixed(1)}</span>
);

const Logo = ({ size = 24 }) => (
  <span style={{ fontSize: size, fontWeight: 900, color: "#1a1a2e", letterSpacing: "-1.5px", fontFamily: "system-ui, sans-serif", textTransform: "lowercase" }}>
    changa<span style={{ color: "#FF6B35" }}>24</span>
  </span>
);

function LoginScreen({ setScreen, setUser }) {
  const [modo, setModo] = useState("login");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const inp = { fontSize: 13, padding: "12px 14px", borderRadius: 12, border: `1.5px solid ${B.border}`, background: B.bg2, color: B.text, outline: "none", width: "100%", boxSizing: "border-box" };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      const res = await signInWithPopup(auth, googleProvider);
      setUser(res.user); setScreen("onboarding");
    } catch { setError("Error al iniciar con Google"); }
    setLoading(false);
  };

  const handleEmail = async () => {
    if (!email || !pass) { setError("Completá todos los campos"); return; }
    setLoading(true);
    try {
      const res = modo === "login"
        ? await signInWithEmailAndPassword(auth, email, pass)
        : await createUserWithEmailAndPassword(auth, email, pass);
      setUser(res.user); setScreen("onboarding");
    } catch { setError(modo === "login" ? "Email o contraseña incorrectos" : "Error al registrarse."); }
    setLoading(false);
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: B.bg, padding: "48px 24px 32px" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 36 }}>
        <div style={{ width: 68, height: 68, borderRadius: 20, background: B.primary, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, boxShadow: `0 8px 24px ${B.primary}44` }}>
          <span style={{ fontSize: 32 }}>⚡</span>
        </div>
        <Logo size={26} />
        <p style={{ margin: "6px 0 0", fontSize: 13, color: B.hint }}>{modo === "login" ? "Iniciá sesión en tu cuenta" : "Creá tu cuenta gratis"}</p>
      </div>

      <button onClick={handleGoogle} disabled={loading} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, width: "100%", padding: "13px", borderRadius: 12, border: `1.5px solid ${B.border}`, background: B.bg, cursor: "pointer", fontSize: 14, fontWeight: 600, color: B.text, marginBottom: 20 }}>
        <span style={{ fontSize: 18, fontWeight: 700, color: "#4285F4" }}>G</span>
        Continuar con Google
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <div style={{ flex: 1, height: 1, background: B.border }} />
        <span style={{ fontSize: 12, color: B.hint }}>o con email</span>
        <div style={{ flex: 1, height: 1, background: B.border }} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
        <input style={inp} type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input style={inp} type="password" placeholder="Contraseña" value={pass} onChange={e => setPass(e.target.value)} />
      </div>

      {error && <p style={{ margin: "0 0 12px", fontSize: 12, color: "#EF4444", textAlign: "center" }}>{error}</p>}

      <button onClick={handleEmail} disabled={loading} style={{ width: "100%", padding: "14px", borderRadius: 12, border: "none", background: B.primary, color: "white", cursor: "pointer", fontSize: 14, fontWeight: 700, marginBottom: 16, boxShadow: `0 4px 14px ${B.primary}44` }}>
        {loading ? "Cargando..." : modo === "login" ? "Iniciar sesión" : "Crear cuenta"}
      </button>

      <p style={{ textAlign: "center", fontSize: 13, color: B.hint, margin: 0 }}>
        {modo === "login" ? "¿No tenés cuenta? " : "¿Ya tenés cuenta? "}
        <span onClick={() => { setModo(modo === "login" ? "registro" : "login"); setError(""); }} style={{ color: B.primary, fontWeight: 700, cursor: "pointer" }}>
          {modo === "login" ? "Registrate" : "Iniciá sesión"}
        </span>
      </p>
    </div>
  );
}

function OnboardingScreen({ setScreen, setFiltro }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: B.bg, padding: "48px 24px 32px" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
        <div style={{ width: 80, height: 80, borderRadius: 24, background: B.primary, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, boxShadow: `0 8px 24px ${B.primary}44` }}>
          <span style={{ fontSize: 38 }}>⚡</span>
        </div>
        <Logo size={28} />
        <p style={{ margin: "10px 0 36px", fontSize: 15, color: B.muted, lineHeight: 1.6, maxWidth: 280 }}>Encontrá el profesional que necesitás o empezá a ofrecer tus servicios hoy.</p>
        <p style={{ margin: "0 0 16px", fontSize: 12, fontWeight: 700, color: B.hint, textTransform: "uppercase", letterSpacing: "0.8px" }}>¿Qué querés hacer?</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%" }}>
          <button onClick={() => { setFiltro("todos"); setScreen("home"); }} style={{ background: B.primary, border: "none", borderRadius: 16, padding: "18px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, textAlign: "left", boxShadow: `0 4px 14px ${B.primary}44` }}>
            <div style={{ width: 46, height: 46, borderRadius: 13, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🔍</div>
            <div>
              <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "white" }}>Busco un servicio</p>
              <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.8)" }}>Encontrá profesionales cerca tuyo</p>
            </div>
            <span style={{ marginLeft: "auto", color: "rgba(255,255,255,0.8)", fontSize: 20 }}>→</span>
          </button>
          <button onClick={() => setScreen("registro")} style={{ background: B.bg2, border: `2px solid ${B.border}`, borderRadius: 16, padding: "18px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, textAlign: "left" }}>
            <div style={{ width: 46, height: 46, borderRadius: 13, background: B.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>👷</div>
            <div>
              <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: B.text }}>Ofrezco servicios</p>
              <p style={{ margin: 0, fontSize: 12, color: B.hint }}>Registrate gratis y conseguí clientes</p>
            </div>
            <span style={{ marginLeft: "auto", color: B.hint, fontSize: 20 }}>→</span>
          </button>
        </div>
      </div>
      <p style={{ margin: "24px 0 0", fontSize: 11, color: B.hint, textAlign: "center" }}>Al continuar aceptás los términos y condiciones</p>
    </div>
  );
}

function HomeScreen({ setScreen, setSelected, setFiltro, user, setUser }) {
  const [busqueda, setBusqueda] = useState("");
  const buscar = (cat) => { setFiltro(cat); setScreen("resultados"); };

  return (
    <div style={{ flex: 1, overflowY: "auto", background: B.bg2 }}>
      <div style={{ background: B.bg, padding: "20px 20px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <p style={{ margin: 0, fontSize: 12, color: B.hint }}>📍 Castelar, GBA Oeste</p>
            <Logo size={22} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {user && <p style={{ margin: 0, fontSize: 11, color: B.hint }}>{user.email?.split("@")[0] || user.displayName}</p>}
            <button onClick={() => { signOut(auth); setUser(null); setScreen("login"); }} style={{ fontSize: 11, padding: "5px 10px", borderRadius: 8, border: `1.5px solid ${B.border}`, background: "transparent", color: B.hint, cursor: "pointer" }}>Salir</button>
          </div>
        </div>
        <p style={{ margin: "0 0 14px", fontSize: 16, color: B.muted }}>¿Qué servicio necesitás?</p>
        <div style={{ display: "flex", gap: 8 }}>
          <input value={busqueda} onChange={e => setBusqueda(e.target.value)} onKeyDown={e => e.key === "Enter" && setScreen("resultados")} placeholder="Ej: plomero, electricista..." style={{ flex: 1, fontSize: 14, padding: "11px 14px", borderRadius: 12, border: `1.5px solid ${B.border}`, outline: "none", background: B.bg2 }} />
          <button onClick={() => setScreen("resultados")} style={{ padding: "11px 18px", borderRadius: 12, border: "none", background: B.primary, color: "white", cursor: "pointer", fontSize: 14, fontWeight: 700 }}>Buscar</button>
        </div>
      </div>

      <div style={{ padding: "16px 0 8px" }}>
        <p style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 700, color: B.text, padding: "0 20px" }}>Categorías</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, padding: "0 16px" }}>
          {CATEGORIAS.filter(c => c.id !== "todos").slice(0, 12).map(cat => (
            <button key={cat.id} onClick={() => buscar(cat.id)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "12px 8px", borderRadius: 14, border: `1.5px solid ${B.border}`, background: B.bg, cursor: "pointer" }}>
              <span style={{ fontSize: 22 }}>{cat.icon}</span>
              <span style={{ fontSize: 10, color: B.muted, textAlign: "center" }}>{cat.label}</span>
            </button>
          ))}
        </div>
        <button onClick={() => buscar("todos")} style={{ margin: "12px 16px 0", fontSize: 13, color: B.primary, background: "transparent", border: "none", cursor: "pointer", padding: 0, fontWeight: 700 }}>Ver todas las categorías →</button>
      </div>

      <div style={{ padding: "16px 20px" }}>
        <p style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 700, color: B.text }}>Destacados cerca tuyo</p>
        {PROFESIONALES.filter(p => p.disponible).map(p => (
          <div key={p.id} onClick={() => { setSelected(p); setScreen("perfil"); }} style={{ background: B.bg, borderRadius: 14, padding: "12px 14px", marginBottom: 10, display: "flex", gap: 12, alignItems: "center", cursor: "pointer", border: `1.5px solid ${B.border}` }}>
            <div style={{ width: 46, height: 46, borderRadius: 13, background: p.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: p.color, flexShrink: 0 }}>{p.avatar}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: B.text }}>{p.nombre}</p>
                {p.verificado && <span style={{ fontSize: 10, background: B.successLight, color: B.successDark, padding: "1px 6px", borderRadius: 4 }}>✓</span>}
              </div>
              <p style={{ margin: 0, fontSize: 11, color: B.hint }}>{CATEGORIAS.find(c => c.id === p.cat)?.label} · {p.zona}</p>
              <Stars rating={p.rating} />
            </div>
            <p style={{ margin: 0, fontSize: 12, color: B.primary, fontWeight: 700 }}>{p.precio}</p>
          </div>
        ))}
      </div>

      <div style={{ margin: "0 16px 30px", background: B.light, borderRadius: 16, padding: "18px" }}>
        <p style={{ margin: "0 0 4px", fontSize: 14, fontWeight: 700, color: B.primary }}>¿Sos profesional?</p>
        <p style={{ margin: "0 0 12px", fontSize: 12, color: B.muted }}>Registrate gratis y empezá a recibir clientes hoy.</p>
        <button onClick={() => setScreen("registro")} style={{ fontSize: 13, padding: "9px 18px", borderRadius: 10, border: `2px solid ${B.primary}`, background: "transparent", color: B.primary, cursor: "pointer", fontWeight: 700 }}>Crear mi perfil →</button>
      </div>
    </div>
  );
}

function ResultadosScreen({ setScreen, setSelected, filtro }) {
  const [catActiva, setCatActiva] = useState(filtro || "todos");
  const [soloDisponibles, setSoloDisponibles] = useState(false);
  const lista = PROFESIONALES.filter(p => catActiva === "todos" || p.cat === catActiva).filter(p => !soloDisponibles || p.disponible).sort((a, b) => b.rating - a.rating);

  return (
    <div style={{ flex: 1, overflowY: "auto", background: B.bg2 }}>
      <div style={{ background: B.bg, padding: "14px 20px 12px", position: "sticky", top: 0, zIndex: 10, borderBottom: `1px solid ${B.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <button onClick={() => setScreen("home")} style={{ fontSize: 20, background: "transparent", border: "none", cursor: "pointer", color: B.text, padding: 0 }}>←</button>
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: B.text, flex: 1 }}>Profesionales · {lista.length}</h2>
          <button onClick={() => setSoloDisponibles(v => !v)} style={{ fontSize: 11, padding: "5px 10px", borderRadius: 20, border: `1.5px solid ${soloDisponibles ? B.primary : B.border}`, background: soloDisponibles ? B.light : "transparent", color: soloDisponibles ? B.primary : B.hint, cursor: "pointer" }}>Disponibles</button>
        </div>
        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 2 }}>
          {CATEGORIAS.map(cat => (
            <button key={cat.id} onClick={() => setCatActiva(cat.id)} style={{ fontSize: 11, padding: "5px 12px", borderRadius: 20, border: "none", background: catActiva === cat.id ? B.primary : "#F3F4F6", color: catActiva === cat.id ? "white" : B.muted, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0 }}>
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>
      </div>
      <div style={{ padding: "12px" }}>
        {lista.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 20px" }}>
            <p style={{ fontSize: 32, margin: "0 0 8px" }}>🔍</p>
            <p style={{ fontSize: 14, color: B.hint }}>No hay profesionales en esta categoría todavía.</p>
          </div>
        ) : lista.map(p => (
          <div key={p.id} onClick={() => { setSelected(p); setScreen("perfil"); }} style={{ background: B.bg, borderRadius: 16, padding: "14px", marginBottom: 10, cursor: "pointer", border: `1.5px solid ${B.border}` }}>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: p.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, color: p.color, flexShrink: 0 }}>{p.avatar}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: B.text }}>{p.nombre}</p>
                      {p.verificado && <span style={{ fontSize: 10, background: B.successLight, color: B.successDark, padding: "1px 6px", borderRadius: 4 }}>✓</span>}
                    </div>
                    <p style={{ margin: "2px 0", fontSize: 11, color: B.hint }}>{CATEGORIAS.find(c => c.id === p.cat)?.label} · {p.zona}</p>
                  </div>
                  <span style={{ fontSize: 10, padding: "3px 8px", borderRadius: 20, background: p.disponible ? B.successLight : "#F3F4F6", color: p.disponible ? B.successDark : B.hint, flexShrink: 0 }}>{p.disponible ? "Disponible" : "Ocupado"}</span>
                </div>
                <p style={{ margin: "6px 0 8px", fontSize: 12, color: B.muted, lineHeight: 1.4 }}>{p.desc}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                    <Stars rating={p.rating} />
                    <span style={{ fontSize: 11, color: B.hint }}>({p.reviews})</span>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: B.primary }}>{p.precio}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PerfilScreen({ setScreen, prof }) {
  const [contactado, setContactado] = useState(false);
  const cat = CATEGORIAS.find(c => c.id === prof.cat);
  return (
    <div style={{ flex: 1, overflowY: "auto", background: B.bg2 }}>
      <div style={{ background: B.bg, padding: "14px 20px", borderBottom: `1px solid ${B.border}` }}>
        <button onClick={() => setScreen("resultados")} style={{ fontSize: 20, background: "transparent", border: "none", cursor: "pointer", color: B.text, padding: "0 0 12px" }}>←</button>
        <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 16 }}>
          <div style={{ width: 68, height: 68, borderRadius: 20, background: prof.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, color: prof.color }}>{prof.avatar}</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: B.text }}>{prof.nombre}</h2>
              {prof.verificado && <span style={{ fontSize: 10, background: B.successLight, color: B.successDark, padding: "2px 8px", borderRadius: 6 }}>✓ Verificado</span>}
            </div>
            <p style={{ margin: "0 0 4px", fontSize: 13, color: B.muted }}>{cat?.icon} {cat?.label}</p>
            <p style={{ margin: 0, fontSize: 12, color: B.hint }}>📍 {prof.zona}</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {[{ label: "Calificación", val: prof.rating }, { label: "Reseñas", val: prof.reviews }, { label: "Disponible", val: prof.disponible ? "Sí" : "No" }].map((m, i) => (
            <div key={i} style={{ flex: 1, background: B.bg2, borderRadius: 10, padding: "10px", textAlign: "center" }}>
              <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: B.text }}>{m.val}</p>
              <p style={{ margin: 0, fontSize: 10, color: B.hint }}>{m.label}</p>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ background: B.bg, borderRadius: 14, padding: "14px", border: `1.5px solid ${B.border}` }}>
          <p style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 700, color: B.text }}>Sobre mí</p>
          <p style={{ margin: 0, fontSize: 13, color: B.muted, lineHeight: 1.6 }}>{prof.desc}</p>
        </div>
        <div style={{ background: B.bg, borderRadius: 14, padding: "14px", border: `1.5px solid ${B.border}` }}>
          <p style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 700, color: B.text }}>Precio</p>
          <p style={{ margin: 0, fontSize: 22, fontWeight: 700, color: B.primary }}>{prof.precio}</p>
        </div>
        <button onClick={() => setContactado(true)} style={{ width: "100%", padding: "14px", borderRadius: 14, border: "none", background: contactado ? B.successLight : B.primary, color: contactado ? B.successDark : "white", cursor: "pointer", fontSize: 15, fontWeight: 700, boxShadow: contactado ? "none" : `0 4px 14px ${B.primary}44` }}>
          {contactado ? "✓ Solicitud enviada por WhatsApp" : "Contactar por WhatsApp"}
        </button>
      </div>
    </div>
  );
}

function RegistroScreen({ setScreen }) {
  const [tipo, setTipo] = useState(null);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ nombre: "", cat: "plomero", zona: "", desc: "", precio: "", tel: "", cuit: "", web: "", direccion: "", empresa: "" });
  const inp = { fontSize: 13, padding: "11px 12px", borderRadius: 12, border: `1.5px solid ${B.border}`, background: B.bg2, color: B.text, outline: "none", width: "100%", boxSizing: "border-box" };
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  if (!tipo) return (
    <div style={{ flex: 1, overflowY: "auto", background: B.bg2 }}>
      <div style={{ background: B.bg, padding: "14px 20px 16px", borderBottom: `1px solid ${B.border}` }}>
        <button onClick={() => setScreen("home")} style={{ fontSize: 20, background: "transparent", border: "none", cursor: "pointer", color: B.text, padding: "0 0 10px" }}>←</button>
        <h2 style={{ margin: "0 0 4px", fontSize: 18, fontWeight: 700, color: B.text }}>Crear mi perfil</h2>
        <p style={{ margin: 0, fontSize: 13, color: B.hint }}>¿Cómo querés registrarte?</p>
      </div>
      <div style={{ padding: "20px 16px", display: "flex", flexDirection: "column", gap: 14 }}>
        {[
          { t: "personal", icon: "👤", title: "Profesional independiente", desc: "Ofrecés tus servicios de forma personal.", tags: ["Gratis", "Sin CUIT"] },
          { t: "empresa", icon: "🏢", title: "Empresa o negocio", desc: "Registrás tu empresa con múltiples servicios.", tags: ["Badge empresa", "Mayor visibilidad"] },
        ].map(opt => (
          <button key={opt.t} onClick={() => setTipo(opt.t)} style={{ background: B.bg, border: `2px solid ${B.border}`, borderRadius: 18, padding: "20px", textAlign: "left", cursor: "pointer" }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>{opt.icon}</div>
            <p style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700, color: B.text }}>{opt.title}</p>
            <p style={{ margin: 0, fontSize: 13, color: B.hint }}>{opt.desc}</p>
            <div style={{ marginTop: 12, display: "flex", gap: 6 }}>
              {opt.tags.map(t => <span key={t} style={{ fontSize: 11, background: B.light, color: B.primary, padding: "3px 8px", borderRadius: 6, fontWeight: 600 }}>{t}</span>)}
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ flex: 1, overflowY: "auto", background: B.bg2 }}>
      <div style={{ background: B.bg, padding: "14px 20px 16px", borderBottom: `1px solid ${B.border}` }}>
        <button onClick={() => step === 1 ? setTipo(null) : setStep(s => s - 1)} style={{ fontSize: 20, background: "transparent", border: "none", cursor: "pointer", color: B.text, padding: "0 0 10px" }}>←</button>
        <h2 style={{ margin: "0 0 12px", fontSize: 18, fontWeight: 700, color: B.text }}>{tipo === "personal" ? "👤 Profesional" : "🏢 Empresa"} · Paso {step}/3</h2>
        <div style={{ display: "flex", gap: 6 }}>
          {[1,2,3].map(s => <div key={s} style={{ flex: 1, height: 5, borderRadius: 3, background: s <= step ? B.primary : B.border }} />)}
        </div>
      </div>
      <div style={{ padding: "16px" }}>
        {tipo === "personal" && step === 1 && (
          <div style={{ background: B.bg, borderRadius: 16, padding: "16px", display: "flex", flexDirection: "column", gap: 12, border: `1.5px solid ${B.border}` }}>
            <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700, color: B.text }}>Tus datos personales</p>
            <input style={inp} placeholder="Nombre y apellido" value={form.nombre} onChange={e => set("nombre", e.target.value)} />
            <input style={inp} placeholder="Teléfono / WhatsApp" value={form.tel} onChange={e => set("tel", e.target.value)} type="tel" />
            <select style={inp} value={form.cat} onChange={e => set("cat", e.target.value)}>
              {CATEGORIAS.filter(c => c.id !== "todos").map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
            </select>
            <input style={inp} placeholder="Zona donde trabajás" value={form.zona} onChange={e => set("zona", e.target.value)} />
          </div>
        )}
        {tipo === "personal" && step === 2 && (
          <div style={{ background: B.bg, borderRadius: 16, padding: "16px", display: "flex", flexDirection: "column", gap: 12, border: `1.5px solid ${B.border}` }}>
            <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700, color: B.text }}>Tu perfil profesional</p>
            <textarea style={{ ...inp, minHeight: 100, resize: "none" }} placeholder="Contá tu experiencia..." value={form.desc} onChange={e => set("desc", e.target.value)} />
            <input style={inp} placeholder="Precio desde (ej: $8.000)" value={form.precio} onChange={e => set("precio", e.target.value)} />
          </div>
        )}
        {tipo === "empresa" && step === 1 && (
          <div style={{ background: B.bg, borderRadius: 16, padding: "16px", display: "flex", flexDirection: "column", gap: 12, border: `1.5px solid ${B.border}` }}>
            <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700, color: B.text }}>Datos de la empresa</p>
            <input style={inp} placeholder="Nombre de la empresa" value={form.empresa} onChange={e => set("empresa", e.target.value)} />
            <input style={inp} placeholder="CUIT" value={form.cuit} onChange={e => set("cuit", e.target.value)} />
            <input style={inp} placeholder="Teléfono" value={form.tel} onChange={e => set("tel", e.target.value)} type="tel" />
            <input style={inp} placeholder="Dirección" value={form.direccion} onChange={e => set("direccion", e.target.value)} />
            <input style={inp} placeholder="Sitio web (opcional)" value={form.web} onChange={e => set("web", e.target.value)} />
          </div>
        )}
        {tipo === "empresa" && step === 2 && (
          <div style={{ background: B.bg, borderRadius: 16, padding: "16px", display: "flex", flexDirection: "column", gap: 12, border: `1.5px solid ${B.border}` }}>
            <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700, color: B.text }}>Servicios</p>
            <select style={inp} value={form.cat} onChange={e => set("cat", e.target.value)}>
              {CATEGORIAS.filter(c => c.id !== "todos").map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
            </select>
            <input style={inp} placeholder="Zona de cobertura" value={form.zona} onChange={e => set("zona", e.target.value)} />
            <textarea style={{ ...inp, minHeight: 100, resize: "none" }} placeholder="Describí los servicios..." value={form.desc} onChange={e => set("desc", e.target.value)} />
            <input style={inp} placeholder="Precio desde" value={form.precio} onChange={e => set("precio", e.target.value)} />
          </div>
        )}
        {step === 3 && (
          <div style={{ background: B.bg, borderRadius: 16, padding: "16px", border: `1.5px solid ${B.border}` }}>
            <p style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: B.text }}>Elegí tu plan</p>
            {[
              { nombre: "Gratis", precio: "$0/mes", items: ["Perfil básico", "Aparecés en búsquedas", "Hasta 5 fotos"], destacado: false },
              { nombre: "Destacado", precio: tipo === "empresa" ? "$12.000/mes" : "$6.000/mes", items: ["Todo lo de Gratis", "Aparecés primero", "Badge verificado", "Estadísticas"], destacado: true },
            ].map(plan => (
              <div key={plan.nombre} style={{ borderRadius: 12, padding: "14px", marginBottom: 10, border: `${plan.destacado ? "2px" : "1.5px"} solid ${plan.destacado ? B.primary : B.border}`, background: plan.destacado ? B.light : B.bg2 }}>
                {plan.destacado && <span style={{ fontSize: 10, background: B.primary, color: "white", padding: "2px 8px", borderRadius: 6, marginBottom: 8, display: "inline-block" }}>Más popular</span>}
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: B.text }}>{plan.nombre}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: plan.destacado ? B.primary : B.text }}>{plan.precio}</span>
                </div>
                {plan.items.map(item => <p key={item} style={{ margin: "4px 0", fontSize: 12, color: B.muted }}>✓ {item}</p>)}
              </div>
            ))}
          </div>
        )}
        {step < 3
          ? <button onClick={() => setStep(s => s + 1)} style={{ width: "100%", marginTop: 12, padding: "14px", borderRadius: 14, border: "none", background: B.primary, color: "white", cursor: "pointer", fontSize: 15, fontWeight: 700, boxShadow: `0 4px 14px ${B.primary}44` }}>Continuar →</button>
          : <button onClick={() => setScreen("exito")} style={{ width: "100%", marginTop: 12, padding: "14px", borderRadius: 14, border: "none", background: B.success, color: "white", cursor: "pointer", fontSize: 15, fontWeight: 700 }}>Crear mi perfil gratis</button>
        }
      </div>
    </div>
  );
}

function ExitoScreen({ setScreen }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "32px 24px", background: B.bg, textAlign: "center" }}>
      <div style={{ width: 80, height: 80, borderRadius: "50%", background: B.successLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, marginBottom: 20 }}>✓</div>
      <h2 style={{ fontSize: 24, fontWeight: 800, color: B.text, margin: "0 0 8px" }}>¡Perfil creado!</h2>
      <p style={{ fontSize: 14, color: B.muted, margin: "0 0 32px", lineHeight: 1.6 }}>Ya aparecés en Changa24. Los clientes de tu zona pueden encontrarte ahora mismo.</p>
      <button onClick={() => setScreen("home")} style={{ padding: "14px 36px", borderRadius: 14, border: "none", background: B.primary, color: "white", cursor: "pointer", fontSize: 15, fontWeight: 700, boxShadow: `0 4px 14px ${B.primary}44` }}>Ir al inicio</button>
    </div>
  );
}

const NAV = [
  { id: "home", icon: "⌂", label: "Inicio" },
  { id: "resultados", icon: "🔍", label: "Buscar" },
  { id: "registro", icon: "👷", label: "Soy profesional" },
];

export default function App() {
  const [screen, setScreen] = useState("login");
  const [selected, setSelected] = useState(null);
  const [filtro, setFiltro] = useState("todos");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => {
      if (u) { setUser(u); if (screen === "login") setScreen("onboarding"); }
    });
    return unsub;
  }, []);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", maxWidth: 480, margin: "0 auto", minHeight: "100vh", display: "flex", flexDirection: "column", background: B.bg2 }}>
      <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {screen === "login" && <LoginScreen setScreen={setScreen} setUser={setUser} />}
        {screen === "onboarding" && <OnboardingScreen setScreen={setScreen} setFiltro={setFiltro} />}
        {screen === "home" && <HomeScreen setScreen={setScreen} setSelected={setSelected} setFiltro={setFiltro} user={user} setUser={setUser} />}
        {screen === "resultados" && <ResultadosScreen setScreen={setScreen} setSelected={setSelected} filtro={filtro} />}
        {screen === "perfil" && selected && <PerfilScreen setScreen={setScreen} prof={selected} />}
        {screen === "registro" && <RegistroScreen setScreen={setScreen} />}
        {screen === "exito" && <ExitoScreen setScreen={setScreen} />}
      </div>
      {!["login", "onboarding", "perfil", "registro", "exito"].includes(screen) && (
        <div style={{ height: 64, background: B.bg, borderTop: `1px solid ${B.border}`, display: "flex", alignItems: "center" }}>
          {NAV.map(n => (
            <button key={n.id} onClick={() => setScreen(n.id)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, background: "transparent", border: "none", cursor: "pointer", padding: "8px 0" }}>
              <span style={{ fontSize: 18 }}>{n.icon}</span>
              <span style={{ fontSize: 10, fontWeight: screen === n.id ? 700 : 400, color: screen === n.id ? B.primary : B.hint }}>{n.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
