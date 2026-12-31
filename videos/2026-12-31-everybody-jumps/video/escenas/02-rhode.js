// «First, we all have to meet. Eight billion people. Shoulder to shoulder. We'd fit in Rhode Island.» El mapa de Estados Unidos, el puntito de Rhode Island y todos apretados.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, gentada, camp, mapa, sombra, texto, letrero, flecha, NORA, LOLA, SAMIR, ABUELO } from "../comun.js";
const f = voz.frase(2);
export const empieza = "first@2", TROBAR = f.en("meet"), GENT = f.en("billion"), COLZE = f.en("shoulder"), RHODE = f.en("Rhode");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [RHODE - 0.4, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const m = t > f.en("we'd") - 0.05; if (m) { fondo(c, "#4aa8d8", "#44a0d0"); mapa(c, 520, 1560, 1.02, t, entra(t, RHODE - 0.3)); const k = entra(t, RHODE - 0.1); flecha(c, 940, 1960, 330 + 16 * Math.sin(t * 7), -1.571, "#ff3b4e", { ancho: 80, k }); letrero(c, 540, 850, "RHODE ISLAND", 122, { fondo: "#ffd23f", k: entra(t, RHODE - 0.1), ang: -0.03 }); texto(c, 440, 2010, "the tiny one", 104, { color: "#fff", contorno: "#1f1b3d", k: entra(t, RHODE + 0.3) }); return; } const z = t > COLZE - 0.15; camp(c, t); gentada(c, t, { y0: 1230, y1: 1820, x: t < GENT ? t * 90 : 0 }); const pr = z ? 1 : 0.2 * p.rango(t, f.desde, COLZE), q = z ? 12 * Math.sin(t * 13) : 0; [[SAMIR, 130, 250, "ahogo"], [NORA, 405, 440, "susto"], [ABUELO, 675, 640, "enfado"], [LOLA, 950, 830, "ahogo"]].forEach(([Q, a, b, car], i) => { const x = p.mezcla(a, b, p.llega(p.rango(t, COLZE - 0.15, COLZE + 0.2))) + q; sombra(c, x, 2136, 120); gente(c, Q, { x, suelo: 2130, alto: 860, pose: z ? "quieto" : "saluda", cara: z ? car : "feliz", giro: z ? 0.05 * Math.sin(t * 9 + i) : 0, t: t + i }); }); letrero(c, 540, 850, z ? "SQUEEZE" : t > GENT - 0.4 ? "8 BILLION" : "we all MEET", z ? 190 : t > GENT - 0.4 ? 170 : 140, { fondo: z ? "#ff8f3f" : "#fff", k: entra(t, z ? COLZE - 0.1 : t > GENT - 0.4 ? GENT - 0.35 : TROBAR - 0.15), ang: 0.03 });
  });
}
