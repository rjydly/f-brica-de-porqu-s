// Viva: ilustración de día, clara y llena de color, con contorno de tinta azul noche y sombra propia. Hecha para historias
// con personas en sitios de verdad: el sitio llena la pantalla y no hay fondo liso.
import { creaEstilo } from "../comun.js";
import { circulo } from "../../pinceles/formas.js";

export default creaEstilo({
  nombre: "viva",
  descripcion: "Colores vivos de día, contorno de tinta y personas en sitios dibujados enteros.",
  color: {
    fondo: "#6c5ce7", fondo2: "#7d6ef0", suelo: "#5546c9",   // el morado de lo que no tiene sitio: un esquema, un pensamiento
    tinta: "#ffffff", contorno: "#1f1b3d",
    principal: "#3aa0ff", principalSombra: "#1f7edb",
    secundario: "#ff5c5c", secundarioSombra: "#dd3d45",
    acento: "#ffc93c", acentoSombra: "#f2a516",
    neutro: "#37c98b", neutroSombra: "#1fa56e",
    metal: "#c3cbdc", metalSombra: "#97a2bb",
    piel: "#eeb083", pielSombra: "#d18f61",
    claro: "#ffffff", claroSombra: "#e3e8f5",
    oscuro: "#1f1b3d",
    invisible: "#a78bff",
    mal: "#ff3b4e", bien: "#21c063",
  },
  letras: { fuerte: "fredoka-700", media: "fredoka-600", normal: "fredoka-500" },
  grosor: 8,
  borde: true,
  cielos: {
    despejado: { cielo: "#5cc3ff", cielo2: "#a5e1ff", nubes: ["#ffffff", "#ecf8ff"], cuantas: 4, alto: 0.75, suelo: "#6cc76a", lluvia: "#3f7fb5" },
    tarde: { cielo: "#ff9a62", cielo2: "#ffc98a", nubes: ["#ffe1c2", "#ffd0a6"], cuantas: 4, alto: 0.75, suelo: "#5a9a63", lluvia: "#a3543e" },
    nublado: { cielo: "#6a6fa8", cielo2: "#8b92c4", nubes: ["#565b92", "#a2a8d6", "#4b4f82"], cuantas: 9, suelo: "#4d8a66", lluvia: "#d5e4ff" },
    noche: { cielo: "#1d1b4b", cielo2: "#2c2a6b", nubes: ["#35337b", "#292760"], cuantas: 6, suelo: "#25445a", lluvia: "#b9c8ff" },
  },
  // sin sitio, rayos que giran muy despacio: { rayos: t }
  fondo(c, { disco, suelo, rayos, color, color2 } = {}, e) {
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = color || e.color.fondo; c.fillRect(0, 0, c.canvas.width, c.canvas.height);
    c.restore();
    c.fillStyle = color2 || e.color.fondo2;
    if (rayos !== undefined) for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 + rayos * 0.08; c.beginPath(); c.moveTo(540, 1000); c.arc(540, 1000, 2200, a, a + Math.PI / 12); c.closePath(); c.fill(); }
    if (disco) { circulo(c, ...disco); c.fill(); }
    if (suelo !== undefined) { c.fillStyle = e.color.suelo; c.fillRect(-2000, suelo, 6000, 4000); }
  },
  // el contorno por debajo y al doble; dentro, el color con su sombra propia abajo a la derecha
  pieza(c, camino, [color, sombra], { plano = false, sinBorde = false, grosor, sombraEn = 20 } = {}, e) {
    c.save();
    if (!sinBorde) { camino(c); c.lineJoin = "round"; c.lineCap = "round"; c.lineWidth = 2 * (grosor ?? e.grosor); c.strokeStyle = e.color.contorno; c.stroke(); }
    camino(c); c.fillStyle = plano ? color : sombra; c.fill();
    if (!plano) { camino(c); c.clip(); c.translate(-sombraEn, -sombraEn); camino(c); c.fillStyle = color; c.fill(); }
    c.restore();
  },
  // los de siempre, los de «casa», y sin caja detrás aunque el fondo sea claro: un poco más de contorno
  subtitulos: {
    tam: 74, linea: 82, letra: "figtree-700", letraDicha: "figtree-500",
    color: "#f3ead8", dicho: "#a9b6c1", contorno: "#14202b", grosorContorno: 18,
    resalte: "pastilla", colorResalte: "#2a8fb0", velo: false,
  },
});
