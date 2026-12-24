// «While you pose by the wall guarding your jacket, he is already laughing with everyone.»
// Pantalla partida horizontal a todo lo ancho: arriba Bruno frío contra la columna sujetando su chaqueta; abajo Teo riendo a carcajadas en el sofá con todos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, SAMIR, TEO, chaquetaDoblada, columnaClub, destello, interiorClub, sofaLounge } from "../comun.js";

export const empieza = "while@13";
const F = voz.frase(13);
export const POSE = F.en("pose");
export const WALL = F.en("wall");
export const GUARD = F.en("guarding");
export const JACKET = F.en("jacket");
export const HE13 = F.en("he");
export const LAUGH = F.en("laughing");
export const EVERYONE = F.en("everyone");

function risaTxt(c, x, y, txt, s, ang, color) {
  if (s <= 0.02) return;
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  c.scale(s, s);
  c.font = e.letra("fuerte", 58);
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.lineWidth = 14;
  c.lineJoin = "round";
  c.strokeStyle = e.color.contorno;
  c.strokeText(txt, 0, 0);
  c.fillStyle = color;
  c.fillText(txt, 0, 0);
  c.restore();
}

export function pinta(c, t) {
  const focoAbajo = p.suaviza(p.rango(t, HE13 - 0.14, HE13 + 0.24));
  const yDiv = p.mezcla(1155, 1085, focoAbajo);
  const laughU = p.llega(p.rango(t, LAUGH - 0.1, LAUGH + 0.28));

  // ── Mitad superior (0 .. yDiv): Bruno tieso en la columna vigilando su chaqueta ──
  c.save();
  c.beginPath();
  c.rect(0, 0, 1080, yDiv);
  c.clip();

  // Fondo frío nocturno junto a la pared del club
  const gf = c.createLinearGradient(0, 480, 0, yDiv);
  gf.addColorStop(0, "#191c3a");
  gf.addColorStop(1, "#262b54");
  c.fillStyle = gf;
  c.fillRect(0, 0, 1080, yDiv);
  // Tira LED fría vertical tenue
  c.fillStyle = p.alfa("#4cc9f0", 0.22);
  c.fillRect(928, 480, 26, yDiv - 480);
  c.fillStyle = p.alfa("#4cc9f0", 0.72);
  c.fillRect(938, 480, 6, yDiv - 480);

  columnaClub(c, 165, 1340, 180, 960);

  const aprieta = p.llega(p.rango(t, GUARD - 0.08, JACKET + 0.2));
  const bx = 370, bSuelo = 1300, bAlto = 720;
  const bManoI = [bx - 76, 985 - 24 * aprieta];
  const bManoD = [bx + 76, 985 - 24 * aprieta];

  e.objeto(c, (c) => p.persona(c, e, {
    x: bx, suelo: bSuelo, alto: bAlto, quien: BRUNO,
    pose: "quieto",
    cara: t >= GUARD ? "preocupado" : "listo",
    mira: t >= WALL ? 0.5 : 0.2,
    miraY: t >= JACKET ? 0.4 : -0.1,
    sudor: t >= GUARD,
    t,
    manoI: bManoI,
    manoD: bManoD,
    delante: (c) => {
      chaquetaDoblada(c, bx, 1020 - 18 * aprieta, 198, { color: "#2c3e6b", ang: -0.04 });
    },
  }), { sinSombra: true });

  // Rótulo del lado de Bruno (en la derecha, libre de su cara)
  if (t >= WALL - 0.05) {
    const s = p.limita(p.rebota(p.rango(t, WALL - 0.05, WALL + 0.22)), 0, 1.15);
    c.save();
    c.translate(745, 795);
    c.scale(s, s);
    e.cifra(c, 0, 0, t >= JACKET - 0.05 ? "YOUR JACKET" : "BY THE WALL", { tam: 54, papel: "principal" });
    c.restore();
  }

  // Atenúa suavemente arriba cuando el foco pasa a Teo abajo
  if (focoAbajo > 0.02) {
    c.fillStyle = p.alfa("#14122b", 0.36 * focoAbajo);
    c.fillRect(0, 0, 1080, yDiv);
  }
  c.restore();

  // ── Mitad inferior (yDiv .. 1920): Teo riendo con todos en el sofá ──
  c.save();
  c.beginPath();
  c.rect(0, yDiv, 1080, 1920 - yDiv);
  c.clip();

  interiorClub(c, t, { sofa: false, luces: 1, aura: 0.25 + 0.65 * focoAbajo, auraCentro: [515, 1365] });
  sofaLounge(c, 500, 1745, 960, 420);

  const risaOsc = Math.sin(t * 11) * 7 * laughU;
  // Samir e Iris alrededor riendo y celebrando
  e.objeto(c, (c) => p.persona(c, e, {
    x: 185, suelo: 1748 + risaOsc * 0.6, alto: 600, quien: SAMIR,
    pose: t >= LAUGH ? "arriba" : "saluda",
    cara: "feliz", mira: 0.9, habla: t >= EVERYONE - 0.1, t,
  }), { sinSombra: true });

  e.objeto(c, (c) => p.persona(c, e, {
    x: 825, suelo: 1748 - risaOsc * 0.6, alto: 600, quien: IRIS,
    pose: t >= LAUGH ? "arriba" : "saluda",
    cara: "feliz", mira: -0.9, habla: t >= EVERYONE - 0.1, t,
  }), { sinSombra: true });

  // Teo en el centro tirando la cabeza hacia atrás de la risa
  e.objeto(c, (c) => p.persona(c, e, {
    x: 505, suelo: 1765 + risaOsc, alto: 645, quien: TEO,
    pose: t >= LAUGH ? "arriba" : "quieto",
    cara: "feliz", mira: 0.1, miraY: -0.22 * laughU,
    giro: -0.09 * laughU, habla: false, t,
  }), { sinSombra: true });

  // Onomatopeyas de risa y destellos al reír con todos
  if (t >= LAUGH - 0.06) {
    const s1 = p.limita(p.rebota(p.rango(t, LAUGH - 0.04, LAUGH + 0.2)), 0, 1.15);
    const s2 = p.limita(p.rebota(p.rango(t, LAUGH + 0.14, LAUGH + 0.36)), 0, 1.15);
    const s3 = p.limita(p.rebota(p.rango(t, EVERYONE - 0.04, EVERYONE + 0.2)), 0, 1.15);
    risaTxt(c, 325, 1185 + risaOsc, "HA!", s1, -0.22, "#ffe05c");
    risaTxt(c, 705, 1175 - risaOsc, "HA!", s2, 0.2, "#ff94d6");
    risaTxt(c, 505, 1138 + risaOsc, "HA!", s3, -0.06, "#ffffff");
    destello(c, 365, 1275, 28 * laughU, "#fff5b8", t * 2);
    destello(c, 655, 1275, 28 * laughU, "#72e8ff", -t * 2);
  }

  // Atenúa suavemente abajo antes de que entre «he is already laughing»
  if (focoAbajo < 0.98) {
    c.fillStyle = p.alfa("#14122b", 0.42 * (1 - focoAbajo));
    c.fillRect(0, yDiv, 1080, 1920 - yDiv);
  }
  c.restore();

  // Divisor horizontal grueso con borde de tinta y acento dorado cuando pasa a Teo
  c.fillStyle = e.color.contorno;
  c.fillRect(0, yDiv - 12, 1080, 24);
  c.fillStyle = p.mezclaColor("#a8b8d8", "#ffc93c", focoAbajo);
  c.fillRect(0, yDiv - 5, 1080, 10);
}
