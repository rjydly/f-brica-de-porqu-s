// «That is where your average friend wins.»
// Teo irrumpe por la puerta del club, tropieza graciosamente con un taburete y aterriza riendo con los brazos abiertos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, LOLA, TEO, destello, interiorClub, sombra, taburete } from "../comun.js";

export const empieza = "that@8";
const F = voz.frase(8);
export const PUERTA_ABRE = F.en("that");
export const TROPIEZO = F.en("friend") - 0.12;
export const WINS_POP = F.en("wins");

const ESTRELLAS = Array.from({ length: 10 }, (_, i) => ({
  a: (i / 10) * Math.PI * 2 + 0.18,
  d: 265 + (i % 3) * 58,
  r: 18 + (i % 2) * 10,
}));

export function pinta(c, t) {
  const aura = 0.25 + 0.65 * p.llega(p.rango(t, WINS_POP - 0.15, WINS_POP + 0.28));
  const bump = p.latido(t, TROPIEZO + 0.06, 0.11);
  const z = p.recorrido([
    [PUERTA_ABRE, 1.02],
    [TROPIEZO, 1.06],
    [WINS_POP + 0.18, 1.0],
    [25.69, 1.0],
  ])(t);

  p.pantalla(c, { x: 540 + bump * 14 * Math.sin(t * 70), y: 990 + bump * 10 * Math.cos(t * 60), zoom: z }, () => {
    interiorClub(c, t, { luces: 1, aura, auraCentro: [540, 1180] });

    // Puerta interior de entrada del club a la izquierda abriéndose con luz cálida de la calle
    const abre = p.entre(t, PUERTA_ABRE - 0.1, PUERTA_ABRE + 0.25, 0.68, 1, p.llega);
    const dx = 65, dy = 830, dw = 250, dh = 620;
    e.caja(c, dx - 18, dy - 18, dw + 36, dh + 22, 16, "#1f1833", { plano: true, grosor: 7 });
    c.save();
    p.rectRedondo(c, dx, dy, dw, dh, 10);
    c.clip();
    const g = c.createLinearGradient(dx, dy, dx, dy + dh);
    g.addColorStop(0, "#4cc9f0");
    g.addColorStop(0.55, "#ff5ea8");
    g.addColorStop(1, "#ffd275");
    c.fillStyle = g;
    c.fillRect(dx, dy, dw, dh);
    // Hoja de puerta abierta hacia la izquierda
    const wHoja = dw * (1 - 0.78 * abre);
    e.pieza(c, (q) => {
      q.beginPath();
      q.moveTo(dx, dy);
      q.lineTo(dx + wHoja, dy + 24 * abre);
      q.lineTo(dx + wHoja, dy + dh + 14 * abre);
      q.lineTo(dx, dy + dh);
      q.closePath();
    }, "#34284f", { plano: true, grosor: 6 });
    c.restore();

    // Dos chicas atrás sonriendo al ver entrar a Teo
    e.objeto(c, (c) => p.persona(c, e, {
      x: 800, suelo: 1465, alto: 425, quien: LOLA,
      pose: t >= WINS_POP ? "saluda" : "quieto",
      cara: t >= WINS_POP ? "feliz" : "contento",
      mira: -0.85, t,
    }), { sinSombra: true });
    e.objeto(c, (c) => p.persona(c, e, {
      x: 960, suelo: 1505, alto: 460, quien: IRIS,
      pose: t >= WINS_POP ? "saluda" : "quieto",
      cara: "feliz",
      mira: -0.9, t,
    }), { sinSombra: true });

    // Destellos dorados en «wins»
    if (t >= WINS_POP - 0.06) {
      const k = p.llega(p.rango(t, WINS_POP - 0.06, WINS_POP + 0.35));
      for (const s of ESTRELLAS) {
        const ang = s.a + t * 0.65;
        const rr = s.d * (0.65 + 0.35 * k);
        destello(c, 540 + Math.cos(ang) * rr, 1140 + Math.sin(ang) * rr * 0.72, s.r * k, "#fff3a6", t * 1.6);
      }
    }

    // Taburete rojo que se tambalea cómicamente cuando Teo lo roza
    const dt = t - TROPIEZO;
    const angStool = dt > 0 ? Math.sin(dt * 11) * Math.exp(-3.4 * dt) * 0.36 : 0;
    sombra(c, 745, 1668, 105, 0.32);
    taburete(c, 745, 1665, 315, { ang: angStool, color: "#d64550" });

    // Teo entra saltando, tropieza con gracia y abre los brazos sonriendo en «wins»
    const tx = p.recorrido([
      [PUERTA_ABRE, 240],
      [F.en("average"), 445],
      [TROPIEZO + 0.04, 540],
      [WINS_POP, 485],
      [25.69, 485],
    ])(t);
    const hop = t < F.en("average")
      ? Math.sin(p.rango(t, PUERTA_ABRE, F.en("average")) * Math.PI) * 78
      : (t < WINS_POP ? Math.sin(p.rango(t, TROPIEZO, WINS_POP) * Math.PI) * 44 : 0);
    const giro = p.recorrido([
      [PUERTA_ABRE, 0.06],
      [TROPIEZO - 0.05, 0.02],
      [TROPIEZO + 0.08, 0.14],
      [WINS_POP, 0],
      [25.69, 0],
    ])(t);
    const poseTeo = t < TROPIEZO + 0.08
      ? "corre"
      : ["corre", "saluda", p.rango(t, TROPIEZO + 0.08, WINS_POP + 0.1)];
    const caraTeo = (t >= TROPIEZO && t < TROPIEZO + 0.22) ? "susto" : "feliz";

    sombra(c, tx, 1712, Math.max(85, 185 - hop * 0.7), 0.32);
    e.objeto(c, (c) => p.persona(c, e, {
      x: tx, suelo: 1708 - hop, alto: 950, quien: TEO,
      pose: poseTeo,
      cara: caraTeo,
      mira: t >= WINS_POP ? 0.15 : 1,
      giro,
      t,
      ritmo: 1.35,
    }));
  });

  // Placa «WINS!» limpia sobre la cabeza de Teo (y = 620, entre subtítulos 510 y pelo 758)
  if (t >= WINS_POP - 0.02) {
    const s = p.limita(p.rebota(p.rango(t, WINS_POP - 0.02, WINS_POP + 0.24)), 0, 1.2);
    c.save();
    c.translate(540, 620);
    c.scale(s, s);
    e.cifra(c, 0, 0, "WINS!", { tam: 114, papel: "acento" });
    c.restore();
  }
}
