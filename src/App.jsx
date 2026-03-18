import { useState } from "react";

const CATEGORIAS = [
  { id: "todos", label: "Todos", icon: "◈" },
  // Hogar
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
  // Tecnología
  { id: "informatico", label: "Informático", icon: "💻" },
  { id: "programador", label: "Programador", icon: "👨‍💻" },
  { id: "disenador", label: "Diseñador gráfico", icon: "🎨" },
  { id: "camaras", label: "Cámaras seguridad", icon: "📹" },
  { id: "redes", label: "Redes / WiFi", icon: "📶" },
  // Vehículos
  { id: "mecanico", label: "Mecánico", icon: "🔩" },
  { id: "chapa", label: "Chapa y pintura", icon: "🚗" },
  { id: "gomeria", label: "Gomería", icon: "🛞" },
  { id: "lavadero", label: "Lavadero", icon: "🫧" },
  { id: "remolcador", label: "Remolcador / Grúa", icon: "🚨" },
  { id: "bateria", label: "Cambio de batería", icon: "🔋" },
  // Salud y bienestar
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
  // Educación
  { id: "profesor", label: "Profesor particular", icon: "📚" },
  { id: "idiomas", label: "Idiomas", icon: "🌍" },
  { id: "musica", label: "Música", icon: "🎸" },
  { id: "danza", label: "Danza / Baile", icon: "💃" },
  { id: "coach", label: "Coach", icon: "🎯" },
  { id: "entrenador", label: "Entrenador personal", icon: "🏋️" },
  { id: "traductor", label: "Traductor", icon: "🗣️" },
  // Mascotas
  { id: "veterinario", label: "Veterinario", icon: "🐾" },
  { id: "peluqueria_mascotas", label: "Peluquería mascotas", icon: "🐩" },
  { id: "adiestramiento", label: "Adiestramiento", icon: "🦮" },
  { id: "perros", label: "Paseador", icon: "🐕" },
  // Eventos y creatividad
  { id: "fotografia", label: "Fotografía", icon: "📷" },
  { id: "catering", label: "Catering", icon: "🍽" },
  { id: "dj", label: "DJ / Música eventos", icon: "🎧" },
  { id: "animacion", label: "Animación infantil", icon: "🎪" },
  { id: "decoracion", label: "Decoración eventos", icon: "🎊" },
  // Finanzas y legales
  { id: "contador", label: "Contador", icon: "📊" },
  { id: "abogado", label: "Abogado", icon: "⚖️" },
  { id: "escribano", label: "Escribano", icon: "📝" },
  { id: "asesor", label: "Asesor financiero", icon: "💰" },
  // Otros
  { id: "niñera", label: "Niñera", icon: "👶" },
  { id: "cuidado_mayores", label: "Cuidado de mayores", icon: "👴" },
  { id: "delivery", label: "Delivery / Mandados", icon: "🛵" },
  { id: "seguridad", label: "Seguridad / Portería", icon: "🛡️" },
  { id: "sastre", label: "Sastre / Costura", icon: "🧵" },
  { id: "zapatero", label: "Zapatero", icon: "👟" },
];

const PROFESIONALES = [
  { id: 1, nombre: "Martín García", cat: "plomero", zona: "Castelar, GBA Oeste", desc: "Plomero matriculado con 10 años de experiencia. Destapes, pérdidas, instalaciones.", precio: "Desde $8.000", rating: 4.9, reviews: 47, verificado: true, disponible: true, avatar: "MG", color: "#3B82F6" },
  { id: 2, nombre: "Laura Sánchez", cat: "limpieza", zona: "Morón, GBA Oeste", desc: "Servicio de limpieza del hogar. Puntual, confiable y con referencias verificadas.", precio: "Desde $6.000", rating: 5.0, reviews: 83, verificado: true, disponible: true, avatar: "LS", color: "#10B981" },
  { id: 3, nombre: "Carlos Ruiz", cat: "electricista", zona: "Castelar, GBA Oeste", desc: "Electricista matriculado. Instalaciones, tableros, reparaciones. Urgencias 24hs.", precio: "Desde $10.000", rating: 4.7, reviews: 31, verificado: true, disponible: false, avatar: "CR", color: "#F59E0B" },
  { id: 4, nombre: "Sofía Peralta", cat: "perros", zona: "El Palomar, GBA Oeste", desc: "Paseadora de perros certificada. Grupos pequeños, fotos del paseo incluidas.", precio: "Desde $2.500", rating: 4.8, reviews: 62, verificado: true, disponible: true, avatar: "SP", color: "#8B5CF6" },
  { id: 5, nombre: "Diego Fernández", cat: "pintor", zona: "Haedo, GBA Oeste", desc: "Pintor con 15 años de experiencia. Interiores, exteriores, texturas y enduido.", precio: "Desde $15.000", rating: 4.6, reviews: 19, verificado: false, disponible: true, avatar: "DF", color: "#EF4444" },
  { id: 6, nombre: "Andrés López", cat: "cerrajero", zona: "Castelar, GBA Oeste", desc: "Cerrajero profesional. Cambio de cerradura, apertura de puertas. Urgencias.", precio: "Desde $7.000", rating: 4.9, reviews: 54, verificado: true, disponible: true, avatar: "AL", color: "#06B6D4" },
  { id: 7, nombre: "Paula Gómez", cat: "niñera", zona: "Morón, GBA Oeste", desc: "Niñera con formación en primera infancia. Referencias disponibles.", precio: "Desde $1.500/h", rating: 5.0, reviews: 28, verificado: true, disponible: true, avatar: "PG", color: "#EC4899" },
  { id: 8, nombre: "Roberto Silva", cat: "mecanico", zona: "El Palomar, GBA Oeste", desc: "Mecánico a domicilio. Diagnóstico, frenos, aceite, correa de distribución.", precio: "Desde $12.000", rating: 4.5, reviews: 22, verificado: true, disponible: false, avatar: "RS", color: "#64748B" },
];

const Stars = ({ rating }) => (
  <span style={{ fontSize: 11, color: "#F59E0B", fontWeight: 500 }}>{"★".repeat(Math.floor(rating))} {rating.toFixed(1)}</span>
);

function HomeScreen({ setScreen, setSelected, setFiltro }) {
  const [busqueda, setBusqueda] = useState("");

  const buscar = (cat) => { setFiltro(cat); setScreen("resultados"); };

  return (
    <div style={{ flex: 1, overflowY: "auto", background: "#F8F9FA" }}>
      <div style={{ background: "#fff", padding: "20px 20px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div>
            <p style={{ margin: 0, fontSize: 12, color: "#888" }}>📍 Castelar, GBA Oeste</p>
            <h1 style={{ margin: "4px 0 0", fontSize: 24, fontWeight: 700, color: "#1a1a2e" }}>Changa<span style={{ color: "#4F46E5" }}>24</span></h1>
          </div>
          <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#EEF2FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, color: "#4F46E5" }}>V</div>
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
          {CATEGORIAS.filter(c => c.id !== "todos").map(cat => (
            <button key={cat.id} onClick={() => buscar(cat.id)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "12px 8px", borderRadius: 14, border: "1.5px solid #e5e7eb", background: "#fff", cursor: "pointer" }}>
              <span style={{ fontSize: 22 }}>{cat.icon}</span>
              <span style={{ fontSize: 10, color: "#666", textAlign: "center" }}>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "16px 20px" }}>
        <p style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 600, color: "#1a1a2e" }}>Destacados cerca tuyo</p>
        {PROFESIONALES.filter(p => p.verificado && p.disponible).slice(0, 3).map(p => (
          <div key={p.id} onClick={() => { setSelected(p); setScreen("perfil"); }} style={{ background: "#fff", borderRadius: 14, padding: "12px 14px", marginBottom: 10, display: "flex", gap: 12, alignItems: "center", cursor: "pointer", border: "1.5px solid #e5e7eb" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: p.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, color: p.color, flexShrink: 0 }}>{p.avatar}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "#1a1a2e" }}>{p.nombre}</p>
                {p.verificado && <span style={{ fontSize: 10, background: "#D1FAE5", color: "#065F46", padding: "1px 6px", borderRadius: 4 }}>✓ Verificado</span>}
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

  const lista = PROFESIONALES
    .filter(p => catActiva === "todos" || p.cat === catActiva)
    .filter(p => !soloDisponibles || p.disponible)
    .sort((a, b) => b.rating - a.rating);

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
          <p style={{ margin: "4px 0 0", fontSize: 11, color: "#aaa" }}>El precio final se acuerda con el profesional</p>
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
  const totalSteps = 3;

  if (!tipo) return (
    <div style={{ flex: 1, overflowY: "auto", background: "#F8F9FA" }}>
      <div style={{ background: "#fff", padding: "14px 20px 16px", borderBottom: "1px solid #e5e7eb" }}>
        <button onClick={() => setScreen("home")} style={{ fontSize: 20, background: "transparent", border: "none", cursor: "pointer", color: "#1a1a2e", padding: "0 0 10px" }}>←</button>
        <h2 style={{ margin: "0 0 4px", fontSize: 18, fontWeight: 700, color: "#1a1a2e" }}>Crear mi perfil</h2>
        <p style={{ margin: 0, fontSize: 13, color: "#888" }}>¿Cómo querés registrarte?</p>
      </div>
      <div style={{ padding: "20px 16px", display: "flex", flexDirection: "column", gap: 14 }}>
        <button onClick={() => setTipo("personal")} style={{ background: "#fff", border: "2px solid #e5e7eb", borderRadius: 18, padding: "20px", textAlign: "left", cursor: "pointer", transition: "border-color 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.borderColor = "#4F46E5"}
          onMouseLeave={e => e.currentTarget.style.borderColor = "#e5e7eb"}>
          <div style={{ fontSize: 36, marginBottom: 10 }}>👤</div>
          <p style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700, color: "#1a1a2e" }}>Profesional independiente</p>
          <p style={{ margin: 0, fontSize: 13, color: "#888", lineHeight: 1.5 }}>Ofrecés tus servicios de forma personal. Plomero, electricista, diseñador, etc.</p>
          <div style={{ marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>
            {["Gratis", "Sin CUIT requerido", "Perfil personal"].map(t => (
              <span key={t} style={{ fontSize: 11, background: "#EEF2FF", color: "#4F46E5", padding: "3px 8px", borderRadius: 6 }}>{t}</span>
            ))}
          </div>
        </button>

        <button onClick={() => setTipo("empresa")} style={{ background: "#fff", border: "2px solid #e5e7eb", borderRadius: 18, padding: "20px", textAlign: "left", cursor: "pointer" }}
          onMouseEnter={e => e.currentTarget.style.borderColor = "#4F46E5"}
          onMouseLeave={e => e.currentTarget.style.borderColor = "#e5e7eb"}>
          <div style={{ fontSize: 36, marginBottom: 10 }}>🏢</div>
          <p style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700, color: "#1a1a2e" }}>Empresa o negocio</p>
          <p style={{ margin: 0, fontSize: 13, color: "#888", lineHeight: 1.5 }}>Registrás tu empresa con múltiples servicios, empleados y datos de negocio.</p>
          <div style={{ marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>
            {["Badge empresa verificada", "Múltiples servicios", "Mayor visibilidad"].map(t => (
              <span key={t} style={{ fontSize: 11, background: "#F0FDF4", color: "#065F46", padding: "3px 8px", borderRadius: 6 }}>{t}</span>
            ))}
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
        <p style={{ margin: "0 0 14px", fontSize: 12, color: "#888" }}>Paso {step} de {totalSteps}</p>
        <div style={{ display: "flex", gap: 6 }}>
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i < step ? "#4F46E5" : "#e5e7eb" }} />
          ))}
        </div>
      </div>

      <div style={{ padding: "16px" }}>
        {tipo === "personal" && (
          <>
            {step === 1 && (
              <div style={{ background: "#fff", borderRadius: 16, padding: "16px", display: "flex", flexDirection: "column", gap: 12, border: "1.5px solid #e5e7eb" }}>
                <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 600, color: "#1a1a2e" }}>Tus datos personales</p>
                <input style={inp} placeholder="Nombre y apellido" value={form.nombre} onChange={e => set("nombre", e.target.value)} />
                <input style={inp} placeholder="Teléfono / WhatsApp" value={form.tel} onChange={e => set("tel", e.target.value)} type="tel" />
                <select style={inp} value={form.cat} onChange={e => set("cat", e.target.value)}>
                  {CATEGORIAS.filter(c => c.id !== "todos").map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
                </select>
                <input style={inp} placeholder="Zona donde trabajás (ej: Castelar, Morón)" value={form.zona} onChange={e => set("zona", e.target.value)} />
              </div>
            )}
            {step === 2 && (
              <div style={{ background: "#fff", borderRadius: 16, padding: "16px", display: "flex", flexDirection: "column", gap: 12, border: "1.5px solid #e5e7eb" }}>
                <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 600, color: "#1a1a2e" }}>Tu perfil profesional</p>
                <textarea style={{ ...inp, minHeight: 100, resize: "none", lineHeight: 1.5 }} placeholder="Contá tu experiencia, años de trabajo, qué servicios ofrecés..." value={form.desc} onChange={e => set("desc", e.target.value)} />
                <input style={inp} placeholder="Precio desde (ej: $8.000)" value={form.precio} onChange={e => set("precio", e.target.value)} />
                <div style={{ background: "#EEF2FF", borderRadius: 10, padding: 12, fontSize: 12, color: "#4F46E5" }}>
                  💡 Los perfiles con descripción completa reciben 3x más consultas.
                </div>
              </div>
            )}
          </>
        )}

        {tipo === "empresa" && (
          <>
            {step === 1 && (
              <div style={{ background: "#fff", borderRadius: 16, padding: "16px", display: "flex", flexDirection: "column", gap: 12, border: "1.5px solid #e5e7eb" }}>
                <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 600, color: "#1a1a2e" }}>Datos de la empresa</p>
                <input style={inp} placeholder="Nombre de la empresa" value={form.empresa} onChange={e => set("empresa", e.target.value)} />
                <input style={inp} placeholder="CUIT" value={form.cuit} onChange={e => set("cuit", e.target.value)} />
                <input style={inp} placeholder="Teléfono de contacto" value={form.tel} onChange={e => set("tel", e.target.value)} type="tel" />
                <input style={inp} placeholder="Dirección física" value={form.direccion} onChange={e => set("direccion", e.target.value)} />
                <input style={inp} placeholder="Sitio web (opcional)" value={form.web} onChange={e => set("web", e.target.value)} />
              </div>
            )}
            {step === 2 && (
              <div style={{ background: "#fff", borderRadius: 16, padding: "16px", display: "flex", flexDirection: "column", gap: 12, border: "1.5px solid #e5e7eb" }}>
                <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 600, color: "#1a1a2e" }}>Servicios y descripción</p>
                <select style={inp} value={form.cat} onChange={e => set("cat", e.target.value)}>
                  {CATEGORIAS.filter(c => c.id !== "todos").map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
                </select>
                <input style={inp} placeholder="Zona de cobertura (ej: GBA Oeste, CABA)" value={form.zona} onChange={e => set("zona", e.target.value)} />
                <textarea style={{ ...inp, minHeight: 100, resize: "none", lineHeight: 1.5 }} placeholder="Describí los servicios que ofrece tu empresa..." value={form.desc} onChange={e => set("desc", e.target.value)} />
                <input style={inp} placeholder="Precio desde (ej: $15.000)" value={form.precio} onChange={e => set("precio", e.target.value)} />
              </div>
            )}
          </>
        )}

        {step === 3 && (
          <div style={{ background: "#fff", borderRadius: 16, padding: "16px", border: "1.5px solid #e5e7eb" }}>
            <p style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, color: "#1a1a2e" }}>Elegí tu plan</p>
            {[
              { nombre: "Gratis", precio: "$0/mes", items: ["Perfil básico", "Aparecés en búsquedas", "Hasta 5 fotos"], destacado: false },
              { nombre: "Destacado", precio: tipo === "empresa" ? "$12.000/mes" : "$6.000/mes", items: ["Todo lo de Gratis", "Aparecés primero", `Badge ${tipo === "empresa" ? "empresa" : "profesional"} verificado`, "Estadísticas de visitas", ...(tipo === "empresa" ? ["Múltiples servicios", "Panel de empresa"] : [])], destacado: true },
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

        {step < totalSteps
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
  const [screen, setScreen] = useState("home");
  const [selected, setSelected] = useState(null);
  const [filtro, setFiltro] = useState("todos");

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", maxWidth: 480, margin: "0 auto", minHeight: "100vh", display: "flex", flexDirection: "column", background: "#F8F9FA" }}>
      <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {screen === "home" && <HomeScreen setScreen={setScreen} setSelected={setSelected} setFiltro={setFiltro} />}
        {screen === "resultados" && <ResultadosScreen setScreen={setScreen} setSelected={setSelected} filtro={filtro} />}
        {screen === "perfil" && selected && <PerfilScreen setScreen={setScreen} prof={selected} />}
        {screen === "registro" && <RegistroScreen setScreen={setScreen} />}
        {screen === "exito" && <ExitoScreen setScreen={setScreen} />}
      </div>
      {!["perfil", "registro", "exito"].includes(screen) && (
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