import { useState } from "react";
import { auth, googleProvider } from "./firebase";
import { signInWithPopup, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";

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

function LoginScreen({ setScreen, setUser }) {
  const [modo, setModo] = useState("login");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const inp = { fontSize: 13, padding: "12px 14px", borderRadius: 12, border: "1.5px solid #e5e7eb", background: "#F8F9FA", color: "#1a1a2e", outline: "none", width: "100%", boxSizing: "border-box" };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      const res = await signInWithPopup(auth, googleProvider);
      setUser(res.user);
      setScreen("onboarding");
    } catch (e) {
      setError("Error al iniciar con Google");
    }
    setLoading(false);
  };

  const handleEmail = async () => {
    if (!email || !pass) { setError("Completá todos los campos"); return; }
    setLoading(true);
    try {
      let res;
      if (modo === "login") {
        res = await signInWithEmailAndPassword(auth, email, pass);
      } else {
        res = await createUserWithEmailAndPassword(auth, email, pass);
      }
      setUser(res.user);
      setScreen("onboarding");
    } catch (e) {
      setError(modo === "login" ? "Email o contraseña incorrectos" : "Error al registrarse. Probá con otro email.");
    }
    setLoading(false);
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "#fff", padding: "40px 24px" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 32 }}>
        <div style={{ width: 64, height: 64, borderRadius: 18, background: "#4F46E5", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
          <span style={{ fontSize: 30 }}>⚡</span>
        </div>
        <h1 style={{ margin: "0 0 4px", fontSize: 24, fontWeight: 800, color: "#1a1a2e" }}>Changa<span style={{ color: "#4F46E5" }}>24</span></h1>
        <p style={{ margin: 0, fontSize: 13, color: "#888" }}>{modo === "login" ? "Iniciá sesión en tu cuenta" : "Creá tu cuenta gratis"}</p>
      </div>

      <button onClick={handleGoogle} disabled={loading} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, width: "100%", padding: "13px", borderRadius: 12, border: "1.5px solid #e5e7eb", background: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 600, color: "#1a1a2e", marginBottom: 20 }}>
        <span style={{ fontSize: 18 }}>G</span>
        Continuar con Google
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <div style={{ flex: 1, height: 1, background: "#e5e7eb" }} />
        <span style={{ fontSize: 12, color: "#aaa" }}>o con email</span>
        <div style={{ flex: 1, height: 1, background: "#e5e7eb" }} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
        <input style={inp} type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input style={inp} type="password" placeholder="Contraseña" value={pass} onChange={e => setPass(e.target.value)} />
      </div>

      {error && <p style={{ margin: "0 0 12px", fontSize: 12, color: "#EF4444", textAlign: "center" }}>{error}</p>}

      <button onClick={handleEmail} disabled={loading} style={{ width: "100%", padding: "13px", borderRadius: 12, border: "none", background: "#4F46E5", color: "white", cursor: "pointer", fontSize: 14, fontWeight: 700, marginBottom: 16 }}>
        {loading ? "Cargando..." : modo === "login" ? "Iniciar sesión" : "Crear cuenta"}
      </button>

      <p style={{ textAlign: "center", fontSize: 13, color: "#888", margin: 0 }}>
        {modo === "login" ? "¿No tenés cuenta? " : "¿Ya tenés cuenta? "}
        <span onClick={() => { setModo(modo === "login" ? "registro" : "login"); setError(""); }} style={{ color: "#4F46E5", fontWeight: 600, cursor: "pointer" }}>
          {modo === "login" ? "Registrate" : "Iniciá sesión"}
        </span>
      </p>
    </div>
  );
}

function OnboardingScreen({ setScreen, setFiltro }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "#fff", padding: "40px 24px 32px" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
        <div style={{ width: 72, height: 72, borderRadius: 20, background: "#4F46E5", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
          <span style={{ fontSize: 36 }}>⚡</span>
        </div>
        <h1 style={{ margin: "0 0 8px", fontSize: 28, fontWeight: 800, color: "#1a1a2e" }}>Changa<span style={{ color: "#4F46E5" }}>24</span></h1>
        <p style={{ margin: "0 0 32px", fontSize: 15, color: "#888", lineHeight: 1.6, maxWidth: 280 }}>Encontrá el profesional que necesitás o empezá a ofrecer tus servicios hoy.</p>
        <p style={{ margin: "0 0 16px", fontSize: 13, fontWeight: 600, color: "#444", textTransform: "uppercase", letterSpacing: "0.5px" }}>¿Qué querés hacer?</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%" }}>
          <button onClick={() => { setFiltro("todos"); setScreen("home"); }} style={{ background: "#4F46E5", border: "none", borderRadius: 16, padding: "18px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, textAlign: "left" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🔍</div>
            <div>
              <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "white" }}>Busco un servicio</p>
              <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.75)" }}>Encontrá profesionales cerca tuyo</p>
            </div>
            <span style={{ marginLeft: "auto", color: "rgba(255,255,255,0.75)", fontSize: 18 }}>→</span>
          </button>
          <button onClick={() => setScreen("registro")} style={{ background: "#F8F9FA", border: "2px solid #e5e7eb", borderRadius: 16, padding: "18px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, textAlign: "left" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "#EEF2FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>👷</div>
            <div>
              <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#1a1a2e" }}>Ofrezco servicios</p>
              <p style={{ margin: 0, fontSize: 12, color: "#888" }}>Registrate gratis y conseguí clientes</p>
            </div>
            <span style={{ marginLeft: "auto", color: "#888", fontSize: 18 }}>→</span>
          </button>
        </div>
      </div>
      <p style={{ margin: "24px 0 0", fontSize: 11, color: "#bbb", textAlign: "center" }}>Al continuar aceptás los términos y condiciones de Changa24</p>
    </div>
  );
}

function HomeScreen({ setScreen, setSelected, setFiltro, user, setUser }) {
  const [busqueda, setBusqueda] = useState("");
  const buscar = (cat) => { setFiltro(cat); setScreen("resultados"); };

  return (
    <div style={{ flex: 1, overflowY: "auto", background: "#F8F9FA" }}>
      <div style={{ background: "#fff", padding: "20px 20px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div>
            <p style={{ margin: 0, fontSize: 12, color: "#888" }}>📍 Castelar, GBA Oeste</p>
            <h1 style={{ margin: "4px 0 0", fontSize: 24, fontWeight: 800, color: "#1a1a2e" }}>Changa<span style={{ color: "#4F46E5" }}>24</span></h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {user && <p style={{ margin: 0, fontSize: 11, color: "#888" }}>{user.email?.split("@")[0] || user.displayName}</p>}
            <button onClick={() => { signOut(auth); setUser(null); setScreen("login"); }} style={{ fontSize: 11, padding: "5px 10px", borderRadius: 8, border: "1.5px solid #e5e7eb", background: "transparent", color: "#888", cursor: "pointer" }}>Salir</button>
          </div>
        </div>
        <p style={{ margin: "0 0 14px", fontSize: 16, color: "#444" }}>¿Qué servicio necesitás?</p>
        <div style={{ display: "flex", gap: 8 }}>
          <input value={busqueda} onChange={e => setBusqueda(e.target.value)} onKeyDown={e => e.key === "Enter" && setScreen("resultados")} placeholder="Ej: plomero, electricista..." style={{ flex: 1, fontSize: 14, padding: "11px 14px", borderRadius: 12, border: "1.5px solid #e5e7eb", outline: "none", background: "#F8F9FA" }} />
          <button onClick={() => setScreen("resultados")} style={{ padding: "11px 18px", borderRadius: 12, border: "none", background: "#4F46E5", color: "white", cursor: "pointer", fontSize: 14, fontWeight: 600 }}>Buscar</button>
        </div>
      </div>

      <div style={{ padding: "16px 0 8px" }}>
        <p style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 600, color: "#1a1a2e", padding: "0 20px" }}>Categorías</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, padding: "0 16px" }}>
          {CATEGORIAS.filter(c => c.id !== "todos").slice(0, 12).map(cat => (
            <button key={cat.id} onClick={() => buscar(cat.id)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "12px 8px", borderRadius: 14, border: "1.5px solid #e5e7eb", background: "#fff", cursor: "pointer" }}>
              <span style={{ fontSize: 22 }}>{cat.icon}</span>
              <span style={{ fontSize: 10, color: "#666", textAlign: "center" }}>{cat.label}</span>
            </button>
          ))}
        </div>
        <button onClick={() => buscar("todos")} style={{ margin: "12px 16px 0", fontSize: 13, color: "#4F46E5", background: "transparent", border: "none", cursor: "pointer", padding: 0, fontWeight: 600 }}>Ver todas las categorías →</button>
      </div>

      <div style={{ padding: "16px 20px" }}>
        <p style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 600, color: "#1a1a2e" }}>Destacados cerca tuyo</p>
        {PROFESIONALES.filter(p => p.verificado && p.disponible).map(p => (
          <div key={p.id} onClick={() => { setSelected(p); setScreen("perfil"); }} style={{ background: "#fff", borderRadius: 14, padding: "12px 14px", marginBottom: 10, display: "flex", gap: 12, alignItems: "center", cursor: "pointer", border: "1.5px solid #e5e7eb" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: p.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, color: p.color, flexShrink: 0 }}>{p.avatar}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "#1a1a2e" }}>{p.nombre}</p>
                {p.verificado && <span style={{ fontSize: 10, background: "#D1FAE5", color: "#065F46", padding: "1px 6px", borderRadius: 4 }}>✓</span>}
              </div>
              <p style={{ margin: 0, fontSize: 11, color: "#888" }}>{CATEGORIAS.find(c => c.id === p.cat)?.label} · {p.zona}</p>
              <Stars rating={p.rating} />
            </div>
            <p style={{ margin: 0, fontSize: 12, color: "#4F46E5", fontWeight: 600 }}>{p.precio}</p>
          </div>
        ))}
      </div>

      <div style={{ margin: "0 16px 30px", background: "#EEF2FF", borderRadius: 16, padding: "16px" }}>
        <p style={{ margin: "0 0 4px", fontSize: 14, fontWeight: 600, color: "#4F46E5" }}>¿Sos profesional?</p>
        <p style={{ margin: "0 0 12px", fontSize: 12, color: "#6366F1" }}>Registrate gratis en Changa24 y empezá a recibir clientes hoy.</p>
        <button onClick={() => setScreen("registro")} style={{ fontSize: 13, padding: "8px 16px", borderRadius: 10, border: "1.5px solid #4F46E5", background: "transparent", color: "#4F46E5", cursor: "pointer", fontWeight: 600 }}>Crear mi perfil →</button>
      </div>
    </div>
  );
}

function ResultadosScreen({ setScreen, setSelected, filtro }) {
  const [catActiva, setCatActiva] = useState(filtro || "todos");
  const [soloDisponibles, setSoloDisponibles] = useState(false);
  const lista = PROFESIONALES.filter(p => catActiva === "todos" || p.cat === catActiva).filter(p => !soloDisponibles || p.disponible).sort((a, b) => b.rating - a.rating);

  return (
    <div style={{ flex: 1, overflowY: "auto", background: "#F8F9FA" }}>
      <div style={{ background: "#fff", padding: "14px 20px 12px", position: "sticky", top: 0, zIndex: 10, borderBottom: "1px solid #e5e7eb" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <button onClick={() => setScreen("home")} style={{ fontSize: 20, background: "transparent", border: "none", cursor: "pointer", color: "#1a1a2e", padding: 0 }}>←</button>
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: "#1a1a2e", flex: 1 }}>Profesionales · {lista.length} resultados</h2>
          <button onClick={() => setSoloDisponibles(v => !v)} style={{ fontSize: 11, padding: "5px 10px", borderRadius: 20, border: `1.5px solid ${soloDisponibles ? "#4F46E5" : "#e5e7eb"}`, background: soloDisponibles ? "#EEF2FF" : "transparent", color: soloDisponibles ? "#4F46E5" : "#888", cursor: "pointer" }}>Disponibles</button>
        </div>
        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 2 }}>
          {CATEGORIAS.map(cat => (
            <button key={cat.id} onClick={() => setCatActiva(cat.id)} style={{ fontSize: 11, padding: "5px 12px", borderRadius: 20, border: "none", background: catActiva === cat.id ? "#4F46E5" : "#F3F4F6", color: catActiva === cat.id ? "white" : "#666", cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0 }}>
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>
      </div>
      <div style={{ padding: "12px" }}>
        {lista.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 20px" }}>
            <p style={{ fontSize: 32, margin: "0 0 8px" }}>🔍</p>
            <p style={{ fontSize: 14, color: "#888" }}>No hay profesionales en esta categoría todavía.</p>
          </div>
        ) : lista.map(p => (
          <div key={p.id} onClick={() => { setSelected(p); setScreen("perfil"); }} style={{ background: "#fff", borderRadius: 16, padding: "14px", marginBottom: 10, cursor: "pointer", border: "1.5px solid #e5e7eb" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: p.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 600, color: p.color, flexShrink: 0 }}>{p.avatar}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "#1a1a2e" }}>{p.nombre}</p>
                      {p.verificado && <span style={{ fontSize: 10, background: "#D1FAE5", color: "#065F46", padding: "1px 6px", borderRadius: 4 }}>✓</span>}
                    </div>
                    <p style={{ margin: "2px 0", fontSize: 11, color: "#888" }}>{CATEGORIAS.find(c => c.id === p.cat)?.label} · {p.zona}</p>
                  </div>
                  <span style={{ fontSize: 10, padding: "3px 8px", borderRadius: 20, background: p.disponible ? "#D1FAE5" : "#F3F4F6", color: p.disponible ? "#065F46" : "#999", flexShrink: 0 }}>{p.disponible ? "Disponible" : "Ocupado"}</span>
                </div>
                <p style={{ margin: "6px 0 8px", fontSize: 12, color: "#666", lineHeight: 1.4 }}>{p.desc}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                    <Stars rating={p.rating} />
                    <span style={{ fontSize: 11, color: "#aaa" }}>({p.reviews})</span>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#4F46E5" }}>{p.precio}</span>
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
    <div style={{ flex: 1, overflowY: "auto", background: "#F8F9FA" }}>
      <div style={{ background: "#fff", padding: "14px 20px", borderBottom: "1px solid #e5e7eb" }}>
        <button onClick={() => setScreen("resultados")} style={{ fontSize: 20, background: "transparent", border: "none", cursor: "pointer", color: "#1a1a2e", padding: "0 0 12px" }}>←</button>
        <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 16 }}>
          <div style={{ width: 68, height: 68, borderRadius: 20, background: prof.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, color: prof.color }}>{prof.avatar}</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#1a1a2e" }}>{prof.nombre}</h2>
              {prof.verificado && <span style={{ fontSize: 10, background: "#D1FAE5", color: "#065F46", padding: "2px 8px", borderRadius: 6 }}>✓ Verificado</span>}
            </div>
            <p style={{ margin: "0 0 4px", fontSize: 13, color: "#666" }}>{cat?.icon} {cat?.label}</p>
            <p style={{ margin: 0, fontSize: 12, color: "#aaa" }}>📍 {prof.zona}</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {[{ label: "Calificación", val: prof.rating }, { label: "Reseñas", val: prof.reviews }, { label: "Disponible", val: prof.disponible ? "Sí" : "No" }].map((m, i) => (
            <div key={i} style={{ flex: 1, background: "#F8F9FA", borderRadius: 10, padding: "10px", textAlign: "center" }}>
              <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#1a1a2e" }}>{m.val}</p>
              <p style={{ margin: 0, fontSize: 10, color: "#888" }}>{m.label}</p>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ background: "#fff", borderRadius: 14, padding: "14px", border: "1.5px solid #e5e7eb" }}>
          <p style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 600, color: "#1a1a2e" }}>Sobre mí</p>
          <p style={{ margin: 0, fontSize: 13, color: "#666", lineHeight: 1.6 }}>{prof.desc}</p>
        </div>
        <div style={{ background: "#fff", borderRadius: 14, padding: "14px", border: "1.5px solid #e5e7eb" }}>
          <p style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 600, color: "#1a1a2e" }}>Precio</p>
          <p style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#4F46E5" }}>{prof.precio}</p>
        </div>
        <button onClick={() => setContactado(true)} style={{ width: "100%", padding: "14px", borderRadius: 14, border: "none", background: contactado ? "#D1FAE5" : "#4F46E5", color: contactado ? "#065F46" : "white", cursor: "pointer", fontSize: 15, fontWeight: 700 }}>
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
  const inp = { fontSize: 13, padding: "11px 12px", borderRadius: 12, border: "1.5px solid #e5e7eb", background: "#F8F9FA", color: "#1a1a2e", outline: "none", width: "100%", boxSizing: "border-box" };
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  if (!tipo) return (
    <div style={{ flex: 1, overflowY: "auto", background: "#F8F9FA" }}>
      <div style={{ background: "#fff", padding: "14px 20px 16px", borderBottom: "1px solid #e5e7eb" }}>
        <button onClick={() => setScreen("home")} style={{ fontSize: 20, background: "transparent", border: "none", cursor: "pointer", color: "#1a1a2e", padding: "0 0 10px" }}>←</button>
        <h2 style={{ margin: "0 0 4px", fontSize: 18, fontWeight: 700, color: "#1a1a2e" }}>Crear mi perfil</h2>
        <p style={{ margin: 0, fontSize: 13, color: "#888" }}>¿Cómo querés registrarte?</p>
      </div>
      <div style={{ padding: "20px 16px", display: "flex", flexDirection: "column", gap: 14 }}>
        <button onClick={() => setTipo("personal")} style={{ background: "#fff", border: "2px solid #e5e7eb", borderRadius: 18, padding: "20px", textAlign: "left", cursor: "pointer" }}>
          <div style={{ fontSize: 36, marginBottom: 10 }}>👤</div>
          <p style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700, color: "#1a1a2e" }}>Profesional independiente</p>
          <p style={{ margin: 0, fontSize: 13, color: "#888", lineHeight: 1.5 }}>Ofrecés tus servicios de forma personal.</p>
          <div style={{ marginTop: 12, display: "flex", gap: 6 }}>
            {["Gratis", "Sin CUIT requerido"].map(t => <span key={t} style={{ fontSize: 11, background: "#EEF2FF", color: "#4F46E5", padding: "3px 8px", borderRadius: 6 }}>{t}</span>)}
          </div>
        </button>
        <button onClick={() => setTipo("empresa")} style={{ background: "#fff", border: "2px solid #e5e7eb", borderRadius: 18, padding: "20px", textAlign: "left", cursor: "pointer" }}>
          <div style={{ fontSize: 36, marginBottom: 10 }}>🏢</div>
          <p style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700, color: "#1a1a2e" }}>Empresa o negocio</p>
          <p style={{ margin: 0, fontSize: 13, color: "#888", lineHeight: 1.5 }}>Registrás tu empresa con múltiples servicios.</p>
          <div style={{ marginTop: 12, display: "flex", gap: 6 }}>
            {["Badge empresa verificada", "Mayor visibilidad"].map(t => <span key={t} style={{ fontSize: 11, background: "#F0FDF4", color: "#065F46", padding: "3px 8px", borderRadius: 6 }}>{t}</span>)}
          </div>
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ flex: 1, overflowY: "auto", background: "#F8F9FA" }}>
      <div style={{ background: "#fff", padding: "14px 20px 16px", borderBottom: "1px solid #e5e7eb" }}>
        <button onClick={() => step === 1 ? setTipo(null) : setStep(s => s - 1)} style={{ fontSize: 20, background: "transparent", border: "none", cursor: "pointer", color: "#1a1a2e", padding: "0 0 10px" }}>←</button>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <span style={{ fontSize: 16 }}>{tipo === "personal" ? "👤" : "🏢"}</span>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#1a1a2e" }}>{tipo === "personal" ? "Profesional independiente" : "Empresa o negocio"}</h2>
        </div>
        <p style={{ margin: "0 0 14px", fontSize: 12, color: "#888" }}>Paso {step} de 3</p>
        <div style={{ display: "flex", gap: 6 }}>
          {[1,2,3].map(s => <div key={s} style={{ flex: 1, height: 4, borderRadius: 2, background: s <= step ? "#4F46E5" : "#e5e7eb" }} />)}
        </div>
      </div>
      <div style={{ padding: "16px" }}>
        {tipo === "personal" && step === 1 && (
          <div style={{ background: "#fff", borderRadius: 16, padding: "16px", display: "flex", flexDirection: "column", gap: 12, border: "1.5px solid #e5e7eb" }}>
            <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 600, color: "#1a1a2e" }}>Tus datos personales</p>
            <input style={inp} placeholder="Nombre y apellido" value={form.nombre} onChange={e => set("nombre", e.target.value)} />
            <input style={inp} placeholder="Teléfono / WhatsApp" value={form.tel} onChange={e => set("tel", e.target.value)} type="tel" />
            <select style={inp} value={form.cat} onChange={e => set("cat", e.target.value)}>
              {CATEGORIAS.filter(c => c.id !== "todos").map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
            </select>
            <input style={inp} placeholder="Zona donde trabajás" value={form.zona} onChange={e => set("zona", e.target.value)} />
          </div>
        )}
        {tipo === "personal" && step === 2 && (
          <div style={{ background: "#fff", borderRadius: 16, padding: "16px", display: "flex", flexDirection: "column", gap: 12, border: "1.5px solid #e5e7eb" }}>
            <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 600, color: "#1a1a2e" }}>Tu perfil profesional</p>
            <textarea style={{ ...inp, minHeight: 100, resize: "none" }} placeholder="Contá tu experiencia..." value={form.desc} onChange={e => set("desc", e.target.value)} />
            <input style={inp} placeholder="Precio desde (ej: $8.000)" value={form.precio} onChange={e => set("precio", e.target.value)} />
          </div>
        )}
        {tipo === "empresa" && step === 1 && (
          <div style={{ background: "#fff", borderRadius: 16, padding: "16px", display: "flex", flexDirection: "column", gap: 12, border: "1.5px solid #e5e7eb" }}>
            <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 600, color: "#1a1a2e" }}>Datos de la empresa</p>
            <input style={inp} placeholder="Nombre de la empresa" value={form.empresa} onChange={e => set("empresa", e.target.value)} />
            <input style={inp} placeholder="CUIT" value={form.cuit} onChange={e => set("cuit", e.target.value)} />
            <input style={inp} placeholder="Teléfono de contacto" value={form.tel} onChange={e => set("tel", e.target.value)} type="tel" />
            <input style={inp} placeholder="Dirección física" value={form.direccion} onChange={e => set("direccion", e.target.value)} />
            <input style={inp} placeholder="Sitio web (opcional)" value={form.web} onChange={e => set("web", e.target.value)} />
          </div>
        )}
        {tipo === "empresa" && step === 2 && (
          <div style={{ background: "#fff", borderRadius: 16, padding: "16px", display: "flex", flexDirection: "column", gap: 12, border: "1.5px solid #e5e7eb" }}>
            <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 600, color: "#1a1a2e" }}>Servicios y descripción</p>
            <select style={inp} value={form.cat} onChange={e => set("cat", e.target.value)}>
              {CATEGORIAS.filter(c => c.id !== "todos").map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
            </select>
            <input style={inp} placeholder="Zona de cobertura" value={form.zona} onChange={e => set("zona", e.target.value)} />
            <textarea style={{ ...inp, minHeight: 100, resize: "none" }} placeholder="Describí los servicios de tu empresa..." value={form.desc} onChange={e => set("desc", e.target.value)} />
            <input style={inp} placeholder="Precio desde" value={form.precio} onChange={e => set("precio", e.target.value)} />
          </div>
        )}
        {step === 3 && (
          <div style={{ background: "#fff", borderRadius: 16, padding: "16px", border: "1.5px solid #e5e7eb" }}>
            <p style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, color: "#1a1a2e" }}>Elegí tu plan</p>
            {[
              { nombre: "Gratis", precio: "$0/mes", items: ["Perfil básico", "Aparecés en búsquedas", "Hasta 5 fotos"], destacado: false },
              { nombre: "Destacado", precio: tipo === "empresa" ? "$12.000/mes" : "$6.000/mes", items: ["Todo lo de Gratis", "Aparecés primero", "Badge verificado", "Estadísticas de visitas"], destacado: true },
            ].map(plan => (
              <div key={plan.nombre} style={{ borderRadius: 12, padding: "14px", marginBottom: 10, border: `${plan.destacado ? "2px" : "1.5px"} solid ${plan.destacado ? "#4F46E5" : "#e5e7eb"}`, background: plan.destacado ? "#EEF2FF" : "#F8F9FA" }}>
                {plan.destacado && <span style={{ fontSize: 10, background: "#4F46E5", color: "white", padding: "2px 8px", borderRadius: 6, marginBottom: 8, display: "inline-block" }}>Más popular</span>}
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: "#1a1a2e" }}>{plan.nombre}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: plan.destacado ? "#4F46E5" : "#1a1a2e" }}>{plan.precio}</span>
                </div>
                {plan.items.map(item => <p key={item} style={{ margin: "4px 0", fontSize: 12, color: "#666" }}>✓ {item}</p>)}
              </div>
            ))}
          </div>
        )}
        {step < 3
          ? <button onClick={() => setStep(s => s + 1)} style={{ width: "100%", marginTop: 12, padding: "14px", borderRadius: 14, border: "none", background: "#4F46E5", color: "white", cursor: "pointer", fontSize: 15, fontWeight: 700 }}>Continuar →</button>
          : <button onClick={() => setScreen("exito")} style={{ width: "100%", marginTop: 12, padding: "14px", borderRadius: 14, border: "none", background: "#10B981", color: "white", cursor: "pointer", fontSize: 15, fontWeight: 700 }}>Crear mi perfil gratis</button>
        }
      </div>
    </div>
  );
}

function ExitoScreen({ setScreen }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "32px 24px", background: "#F8F9FA", textAlign: "center" }}>
      <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#D1FAE5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, marginBottom: 20 }}>✓</div>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: "#1a1a2e", margin: "0 0 8px" }}>¡Perfil creado!</h2>
      <p style={{ fontSize: 14, color: "#666", margin: "0 0 32px", lineHeight: 1.6 }}>Ya aparecés en Changa24. Los clientes de tu zona pueden encontrarte ahora mismo.</p>
      <button onClick={() => setScreen("home")} style={{ padding: "13px 32px", borderRadius: 14, border: "none", background: "#4F46E5", color: "white", cursor: "pointer", fontSize: 15, fontWeight: 700 }}>Ir al inicio</button>
    </div>
  );
}

const NAV = [
  { id: "home", icon: "⌂", label: "Inicio" },
  { id: "resultados", icon: "🔍", label: "Buscar" },
  { id: "registro", icon: "👤", label: "Soy profesional" },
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
    <div style={{ fontFamily: "'Inter', sans-serif", maxWidth: 480, margin: "0 auto", minHeight: "100vh", display: "flex", flexDirection: "column", background: "#F8F9FA" }}>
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
        <div style={{ height: 64, background: "#fff", borderTop: "1px solid #e5e7eb", display: "flex", alignItems: "center" }}>
          {NAV.map(n => (
            <button key={n.id} onClick={() => setScreen(n.id)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, background: "transparent", border: "none", cursor: "pointer", padding: "8px 0" }}>
              <span style={{ fontSize: 18 }}>{n.icon}</span>
              <span style={{ fontSize: 10, fontWeight: screen === n.id ? 700 : 400, color: screen === n.id ? "#4F46E5" : "#aaa" }}>{n.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}