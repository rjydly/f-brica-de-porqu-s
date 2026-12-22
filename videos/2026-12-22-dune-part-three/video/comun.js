// Elementos compartidos entre escenas: escenarios (cine, desierto de Arrakis, sala del trono),
// personajes (Paul Atreides en sus 3 etapas, Teo, Bruno, Chani, Harkonnen, Emperador),
// y utilería (gusano de arena, rollos de película, libro de 1969, cronómetro, frasco de especia, cubo de palomitas y trono imperial).

import * as p from "#pincel";
import { estilo as e } from "#estilo";

// ==========================================
// CONFIGURACIÓN DE PERSONAJES
// ==========================================
export const TEO = { ...p.GENTE.teo };
export const BRUNO = { ...p.GENTE.bruno };

// Paul Atreides - Etapa 1: Uniforme Atreides (Verde oliva militar)
export const PAUL_ATREIDES = {
  ...p.GENTE.bruno,
  piel: "clara",
  colorPelo: "#2a232b",
  ropa: "#2f4838",
  franja: "#42634e",
  pantalon: "#223328",
  zapatos: "#18241d",
};

// Paul Atreides - Etapa 2: Fremen (Destiltraje gris grafito con capa ocre)
export const PAUL_FREMEN = {
  ...p.GENTE.bruno,
  piel: "clara",
  colorPelo: "#2a232b",
  ropa: "#393e46",
  franja: "#555d6b",
  pantalon: "#282c34",
  zapatos: "#1c2026",
};

// Paul Atreides - Etapa 3: Emperador (Túnica ceremonial negra, capa borgoña y corona)
export const PAUL_EMPEROR = {
  ...p.GENTE.bruno,
  piel: "clara",
  colorPelo: "#2a232b",
  ropa: "#1b1828",
  franja: "#ffc93c",
  pantalon: "#12101c",
  zapatos: "#0a0812",
};

// Chani - Guerrera Fremen
export const CHANI = {
  ...p.GENTE.iris,
  piel: "media",
  colorPelo: "#2a232b",
  ropa: "#393e46",
  franja: "#c49a6c",
  pantalon: "#282c34",
  zapatos: "#1c2026",
};

// Harkonnen - Soldado pesado en armadura oscura
export const HARKONNEN = {
  ...p.GENTE.bruno,
  piel: "clara",
  pelo: "calvo",
  ropa: "#19181f",
  franja: "#33313d",
  pantalon: "#121117",
  zapatos: "#0a090e",
  gorro: "casco",
  colorGorro: "#19181f",
};

// Emperador Shaddam IV
export const EMPERADOR = {
  ...p.GENTE.abuelo,
  piel: "clara",
  pelo: "calvo",
  colorPelo: "#e6e6ee",
  ropa: "#f5f2eb",
  franja: "#ffc93c",
  pantalon: "#e8e3d8",
  zapatos: "#6b1c2b",
};

// Sombra común para objetos y personas sobre el suelo
export function sombra(c, x, y, w) {
  c.save();
  c.fillStyle = "rgba(25, 20, 45, 0.28)";
  p.ovalo(c, x, y, Math.max(1, w), Math.max(1, w * 0.16));
  c.fill();
  c.restore();
}

// ==========================================
// ESCENARIOS PRINCIPALES
// ==========================================

// 1. Sala de Cine (butacas rojas, pantalla curvada, proyectores)
export function salaCine(c, t, { pantallaLuz = 1, proyector = true } = {}) {
  // Fondo oscuro morado noche
  c.fillStyle = "#18142b";
  c.fillRect(-200, -200, 1480, 2320);

  // Haz de luz de proyector cenital
  if (proyector) {
    const gProg = c.createLinearGradient(540, 0, 540, 750);
    gProg.addColorStop(0, "rgba(200, 230, 255, 0.35)");
    gProg.addColorStop(1, "rgba(200, 230, 255, 0.02)");
    c.fillStyle = gProg;
    p.poligono(c, [[540, 40], [100, 740], [980, 740]]);
    c.fill();
  }

  // Marframe de la pantalla gigante de cine
  e.caja(c, 70, 160, 940, 580, 24, "#0d0b1a", { plano: true });
  c.fillStyle = p.mezclaColor("#1c1836", "#ffe4b3", pantallaLuz * 0.85);
  c.fillRect(94, 184, 892, 532);

  // Paredes laterales con apliques de luz
  for (let side of [-1, 1]) {
    const x = side === -1 ? 0 : 1000;
    c.fillStyle = "#120e24";
    c.fillRect(side === -1 ? -200 : 1000, 0, 280, 1920);
    for (let i = 0; i < 4; i++) {
      const y = 300 + i * 220;
      e.bola(c, side === -1 ? 50 : 1030, y, 16, "acento", { plano: true });
    }
  }

  // Gradas y filas de butacas acolchadas en primer y segundo plano
  // Filas lejanas (y: 1300)
  c.fillStyle = "#7a1a28";
  c.fillRect(-100, 1280, 1280, 140);
  for (let i = -1; i < 11; i++) {
    const bx = i * 115 + 10;
    e.caja(c, bx, 1250, 95, 110, 14, "#9e1f30", { plano: true });
  }

  // Suelo de moqueta oscura y fila frontal de butacas (y: 1600)
  c.fillStyle = "#110d21";
  c.fillRect(-100, 1420, 1280, 700);

  c.fillStyle = "#5c131e";
  c.fillRect(-100, 1560, 1280, 220);
  for (let i = -1; i < 9; i++) {
    const bx = i * 145 - 20;
    e.caja(c, bx, 1520, 125, 160, 18, "#bd2438", { plano: true });
    e.caja(c, bx + 12, 1660, 101, 70, 10, "#9c1b2c", { plano: true });
  }
}

// 2. Desierto de Arrakis (cielo cálido abrasador, dos soles, dunas onduladas y viento)
export function desiertoArrakis(c, t, { viento = 1, solSegunda = true } = {}) {
  // Cielo amarillento ocre con degradado
  const gCielo = c.createLinearGradient(540, 0, 540, 1200);
  gCielo.addColorStop(0, "#ffe3a0");
  gCielo.addColorStop(0.5, "#ffd075");
  gCielo.addColorStop(1, "#f2a749");
  c.fillStyle = gCielo;
  c.fillRect(-600, -400, 2300, 2700);

  // Sol principal (Blanco resplandeciente)
  e.bola(c, 260, 320, 85, "claro", { plano: true, sinBorde: true });
  c.fillStyle = "rgba(255, 255, 255, 0.4)";
  p.circulo(c, 260, 320, 120);
  c.fill();

  // Sol secundario (Naranja menor)
  if (solSegunda) {
    e.bola(c, 430, 410, 48, "acento", { plano: true });
  }

  // Dunas lejanas (Fondo)
  c.fillStyle = "#d97b29";
  c.beginPath();
  c.moveTo(-600, 1100);
  c.bezierCurveTo(-100, 920, 400, 1040, 800, 960);
  c.bezierCurveTo(1200, 880, 1500, 1020, 1900, 980);
  c.lineTo(1900, 2100);
  c.lineTo(-600, 2100);
  c.closePath();
  c.fill();

  // Dunas medias (Color arena ocre con volumen)
  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(-600, 1280);
    g.bezierCurveTo(-200, 1160, 300, 1320, 750, 1220);
    g.bezierCurveTo(1100, 1140, 1400, 1260, 1900, 1200);
    g.lineTo(1900, 2200);
    g.lineTo(-600, 2200);
    g.closePath();
  }, "#e68a35");

  // Duna frontal principal (Donde se apoya la acción)
  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(-600, 1520);
    g.bezierCurveTo(-100, 1440, 450, 1560, 900, 1480);
    g.bezierCurveTo(1300, 1410, 1600, 1520, 1900, 1460);
    g.lineTo(1900, 2300);
    g.lineTo(-600, 2300);
    g.closePath();
  }, "#cf7123");

  // Ráfagas de arena en movimiento por el viento
  if (viento > 0) {
    c.save();
    c.strokeStyle = "rgba(255, 230, 170, 0.4)";
    c.lineWidth = 6;
    c.lineCap = "round";
    for (let i = 0; i < 8; i++) {
      const vx = ((t * 600 * viento + i * 270) % 1800) - 400;
      const vy = 1100 + i * 90 + Math.sin(t * 4 + i) * 20;
      c.beginPath();
      c.moveTo(vx, vy);
      c.quadraticCurveTo(vx + 120, vy - 15, vx + 240, vy + 5);
      c.stroke();
    }
    c.restore();
  }
}

// 3. Sala del Trono Imperial (muros de piedra, pilares de basalto, alfombra roja y escalinatas)
export function salaTrono(c, t, { sombrisa = false, luzRoja = 0 } = {}) {
  // Fondo de muros de piedra oscuros
  c.fillStyle = sombrisa ? "#141221" : "#201d2c";
  c.fillRect(-600, -400, 2300, 2700);

  // Pilares ciclópeos laterales con adornos dorados
  for (let i = 0; i < 4; i++) {
    const px = i < 2 ? -200 + i * 260 : 760 + (i - 2) * 260;
    e.caja(c, px, -100, 190, 1700, 14, "#171424");
    e.caja(c, px + 20, -100, 24, 1700, 0, "#ffc93c", { plano: true });
  }

  // Resplandor de guerra o fuego si luzRoja > 0
  if (luzRoja > 0) {
    const gFuego = c.createRadialGradient(540, 800, 100, 540, 800, 900);
    gFuego.addColorStop(0, p.alfa("#ff3b2e", 0.65 * luzRoja));
    gFuego.addColorStop(1, p.alfa("#141221", 0));
    c.fillStyle = gFuego;
    c.fillRect(-600, -400, 2300, 2700);
  }

  // Escalinata de mármol/basalto (5 peldaños)
  const baseY = 1580;
  for (let step = 4; step >= 0; step--) {
    const sy = baseY - step * 65;
    const sw = 1080 - step * 110;
    const sx = (1080 - sw) / 2;
    e.caja(c, sx, sy, sw, 75, 10, step % 2 === 0 ? "#2d293d" : "#242033");
  }

  // Alfombra carmesí central
  c.fillStyle = "#8a1c2e";
  p.poligono(c, [[410, 1250], [670, 1250], [740, 1680], [340, 1680]]);
  c.fill();
  c.fillStyle = "#ffc93c";
  c.fillRect(410, 1250, 260, 10);
}

// ==========================================
// OBJETOS Y ELEMENTOS CLAVE
// ==========================================

// 1. Gusano de Arena (Shai-Hulud)
// Emergiendo desde abajo: x, y (centro base boca), w (ancho cuerpo), h (alto visible)
export function gusanoArena(c, x, y, w, h, t, { rugiendo = 1 } = {}) {
  if (h < 10) return;
  const s = h / 600;

  c.save();
  c.translate(x, y);

  // Polvo de la tierra al emerger
  c.fillStyle = "#cf7123";
  p.nube(c, 0, 10, w * 1.4, h * 0.3);
  c.fill();

  // Cuerpo anillado segmento por segmento
  const numSegs = 8;
  for (let i = numSegs; i >= 0; i--) {
    const k = i / numSegs;
    const sy = -k * h;
    const sw = w * (1 - k * 0.35) * (1 + 0.04 * Math.sin(t * 8 + i));
    const sh = (h / numSegs) * 1.35;

    e.objeto(c, (c) => {
      e.caja(c, -sw / 2, sy - sh / 2, sw, sh, sh * 0.35, i % 2 === 0 ? "#6e5d4f" : "#594a3e");
      // Textura de escamas/anillos coriáceos
      c.fillStyle = "#45382e";
      c.fillRect(-sw * 0.42, sy - sh * 0.2, sw * 0.84, 8);
    });
  }

  // Boca circular anular rugiente en la punta
  const bocaY = -h;
  const bocaR = w * 0.38;

  // Fondo incandescente de la garganta
  e.objeto(c, (c) => {
    e.bola(c, 0, bocaY, bocaR, "#ff6b2b", { plano: true });
    e.bola(c, 0, bocaY, bocaR * 0.65, "#ffe05c", { plano: true });
    e.bola(c, 0, bocaY, bocaR * 0.35, "#ffffff", { plano: true });

    // Dientes afilados de cristal en 3 anillos concéntricos
    c.fillStyle = "#f4f1ea";
    for (let ring = 0; ring < 2; ring++) {
      const rMin = bocaR * (0.55 + ring * 0.25);
      const cantDientes = 14 + ring * 6;
      for (let i = 0; i < cantDientes; i++) {
        const ang = (i / cantDientes) * Math.PI * 2 + t * 0.5 * (ring % 2 ? 1 : -1);
        const dx = Math.cos(ang) * rMin;
        const dy = Math.sin(ang) * rMin;
        c.save();
        c.translate(dx, bocaY + dy);
        c.rotate(ang + Math.PI / 2);
        p.poligono(c, [[-6 * s, 0], [6 * s, 0], [0, -22 * s]]);
        c.fill();
        c.restore();
      }
    }
  });

  c.restore();
}

// 2. Rollos de Película («2 MOVIES»)
export function peliculaRollo(c, x, y, r, t, { texto = "2 MOVIES" } = {}) {
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);

    // Cinta de celuloide marrón ondeando alrededor
    c.strokeStyle = "#2b231d";
    c.lineWidth = r * 0.28;
    c.beginPath();
    c.arc(0, 0, r * 1.05, 0, Math.PI * 2);
    c.stroke();

    // Bobina metálica plateada principal
    e.bola(c, 0, 0, r, "metal");
    e.bola(c, 0, 0, r * 0.88, "#8592a6", { plano: true });

    // 5 Orificios circulares en el plato de la bobina
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + t * 0.4;
      const ox = Math.cos(a) * r * 0.52;
      const oy = Math.sin(a) * r * 0.52;
      e.bola(c, ox, oy, r * 0.22, "#18142b", { plano: true });
    }

    // Núcleo central
    e.bola(c, 0, 0, r * 0.25, "#3d4554");
    e.bola(c, 0, 0, r * 0.1, "claro", { plano: true });

    // Placa con rótulo si procede
    if (texto) {
      e.cifra(c, 0, r * 0.75, texto, { tam: r * 0.45, papel: "acento" });
    }

    c.restore();
  });
}

// 3. Libro Gigante («1969 BOOK»)
export function libro1969(c, x, y, w, h, { ang = 0 } = {}) {
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);

    // Tapas de cuero burdeos grueso
    e.caja(c, -w / 2, -h / 2, w, h, 20, "#6b1c2b");
    e.caja(c, -w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 12, "#852538", { plano: true });

    // Páginas fostadas laterales (grosor del libro)
    c.fillStyle = "#f5eacc";
    c.fillRect(w / 2 - 22, -h / 2 + 18, 16, h - 36);

    // Filigranas doradas en las esquinas
    c.strokeStyle = "#ffc93c";
    c.lineWidth = 6;
    for (let sx of [-1, 1]) {
      for (let sy of [-1, 1]) {
        c.strokeRect(sx * (w / 2 - 40), sy * (h / 2 - 40), 24, 24);
      }
    }

    // Título grabado en oro
    c.fillStyle = "#ffc93c";
    c.font = e.letra("fuerte", w * 0.16);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("1969", 0, -h * 0.15);
    c.font = e.letra("fuerte", w * 0.14);
    c.fillText("BOOK", 0, h * 0.15);

    c.restore();
  });
}

// 4. Cronómetro Plano («1:00»)
export function cronometro(c, x, y, r, { tiempo = "1:00", activo = true } = {}) {
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);

    // Botón superior de marcha
    e.caja(c, -r * 0.18, -r * 1.28, r * 0.36, r * 0.3, r * 0.08, "metal");

    // Esfera exterior azul brillante
    e.bola(c, 0, 0, r, "principal");
    e.bola(c, 0, 0, r * 0.86, "claro", { plano: true });

    // Marcas de los minutos (12 marcas)
    c.strokeStyle = e.color.contorno;
    c.lineWidth = 5;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      c.beginPath();
      c.moveTo(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72);
      c.lineTo(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82);
      c.stroke();
    }

    // Aguja roja indicadora
    c.strokeStyle = "#ff3b4e";
    c.lineWidth = 8;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(0, -r * 0.65);
    c.stroke();

    e.bola(c, 0, 0, r * 0.12, "oscuro", { plano: true });

    // Texto del cronómetro
    if (tiempo) {
      c.fillStyle = e.color.oscuro;
      c.font = e.letra("fuerte", r * 0.38);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(tiempo, 0, r * 0.38);
    }

    c.restore();
  });
}

// 5. Frasco de Especia («SPICE»)
export function frascoEspecia(c, x, y, w, h, t) {
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);

    // Base y tapa metálica dorada
    e.caja(c, -w / 2, -h / 2, w, h * 0.16, 12, "acento");
    e.caja(c, -w / 2, h / 2 - h * 0.16, w, h * 0.16, 12, "acento");

    // Cilindro de cristal translúcido
    e.caja(c, -w * 0.44, -h * 0.38, w * 0.88, h * 0.76, 10, "#e6f7ff", { plano: true });

    // Polvo de especia brillante (Naranja místico)
    c.fillStyle = "#ff8500";
    p.rectRedondo(c, -w * 0.4, -h * 0.28, w * 0.8, h * 0.6, 8);
    c.fill();

    // Partículas resplandecientes doradas dentro del frasco
    for (let i = 0; i < 9; i++) {
      const px = Math.sin(t * 3 + i * 1.5) * w * 0.3;
      const py = -h * 0.2 + ((i * 24 + t * 40) % (h * 0.5));
      e.bola(c, px, py, 4 + (i % 3) * 3, "#ffffff", { plano: true, sinBorde: true });
    }

    // Reflejo de cristal vertical
    c.fillStyle = "rgba(255, 255, 255, 0.6)";
    c.fillRect(-w * 0.32, -h * 0.34, w * 0.12, h * 0.68);

    // Rótulo
    e.rotulo(c, 0, h * 0.62, "SPICE", { tam: w * 0.36 });

    c.restore();
  });
}

// 6. Cubo de Palomitas de Gusano de Arena
export function cuboPalomitas(c, x, y, w, h) {
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);

    // Cubo negro cilíndrico
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(-w * 0.48, -h * 0.35);
      g.lineTo(w * 0.48, -h * 0.35);
      g.lineTo(w * 0.38, h * 0.48);
      g.lineTo(-w * 0.38, h * 0.48);
      g.closePath();
    }, "#1f1b3d");

    // Escultura de la boca del gusano en relieve sobre el cubo
    e.bola(c, 0, -h * 0.1, w * 0.32, "#ff4d3d");
    e.bola(c, 0, -h * 0.1, w * 0.2, "#ffe05c", { plano: true });
    c.fillStyle = "#ffffff";
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      p.circulo(c, Math.cos(a) * w * 0.26, -h * 0.1 + Math.sin(a) * w * 0.26, 5);
      c.fill();
    }

    // Montón desbordante de palomitas doradas infladas arriba
    for (let i = 0; i < 14; i++) {
      const px = -w * 0.4 + (i * w * 0.8) / 13;
      const py = -h * 0.38 - Math.sin((i / 13) * Math.PI) * h * 0.2 + (i % 2) * 10;
      e.bola(c, px, py, w * 0.13, "#ffcd5c", { plano: true });
    }

    c.restore();
  });
}

// 7. Trono Imperial (Estructura colosal de basalto y oro)
export function tronoImperial(c, x, y, w, h, { altoEscala = 1 } = {}) {
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.scale(1, altoEscala);

    // Respaldo colosal facetado
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(-w * 0.35, -h * 0.5);
      g.lineTo(0, -h * 0.65);
      g.lineTo(w * 0.35, -h * 0.5);
      g.lineTo(w * 0.42, h * 0.3);
      g.lineTo(-w * 0.42, h * 0.3);
      g.closePath();
    }, "#171424");

    // Trim de oro imperial en bordes
    c.strokeStyle = "#ffc93c";
    c.lineWidth = 14;
    c.strokeRect(-w * 0.32, -h * 0.48, w * 0.64, h * 0.75);

    // Asiento y reposabrazos macizos
    e.caja(c, -w * 0.48, 0, w * 0.96, h * 0.35, 16, "#242033");
    e.caja(c, -w * 0.52, -h * 0.1, w * 0.18, h * 0.45, 12, "#ffc93c");
    e.caja(c, w * 0.34, -h * 0.1, w * 0.18, h * 0.45, 12, "#ffc93c");

    c.restore();
  });
}
