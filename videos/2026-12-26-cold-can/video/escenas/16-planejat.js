// «And if somebody asks, you planned it days ago.» Iris, tranquilísima con su lata; detrás, la cocina es un campo de batalla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, bocadillo, entra, hielo, IRE, llauna, bol, salero, granets, sombra, letrero } from "../comun.js";
const f = voz.frase(16);
export const empieza = "and@16", PREGUNTA = f.en("asks"), PLANEJAT = f.en("planned"), DIES = f.en("days");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.22], [PREGUNTA, 1.18], [PLANEJAT, 1.02], [FIN + 0.4, 1.02]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > PLANEJAT - 0.15; fondo(c, "#d8f3dc", "#c8ead0", 1900, "#9a7a5a"); e.objeto(c, (c) => { e.caja(c, 60, 1050, 300, 260, 16, "#a8703c"); e.caja(c, 720, 1050, 300, 260, 16, "#a8703c"); c.save(); c.translate(360, 1060); c.rotate(0.5 + 0.06 * Math.sin(t * 3)); e.caja(c, 0, 0, 150, 250, 14, "#c98a4c"); c.restore(); e.caja(c, -100, 1540, 1280, 60, 10, "#fff"); e.caja(c, -100, 1590, 1280, 320, 0, "#c98a4c"); }); for (let i = 0; i < 9; i++) hielo(c, 60 + i * 125, 1560 - (i % 3 === 0 ? 70 : 0), 0.24, t + i, { ang: 0.4 * Math.sin(i * 4), boca: "raya" }); c.save(); c.translate(900, 1540); c.rotate(-0.5); salero(c, 0, 0, 0.6, t, { capa: 0, boca: "mal", cejas: -0.6 }); c.restore(); granets(c, 860, 1360, t, { n: 12, alto: 200, ancho: 140 }); c.fillStyle = "rgba(106,196,245,0.85)"; p.ovalo(c, 540, 2020, 560, 70); c.fill(); for (let i = 0; i < 5; i++) { const q = (t * 1.2 + i / 5) % 1; p.circulo(c, 90 + i * 220, 1610 + 340 * q * q, 13); c.fill(); } c.save(); c.translate(190, 2090); c.rotate(2.6); bol(c, 0, 0, 0.42, t, { agua: 0, hielos: 0 }); c.restore(); sombra(c, 540, 2084, 190); const g = gente(c, IRE, { x: 540, suelo: 2080, alto: 1080, pose: "quieto", cara: "listo", mira: n ? 0 : 0.7, giro: 0.02 * w, t, manoD: [730, 1610 + 8 * w] }); llauna(c, g.manoD[0] + 20, g.manoD[1] + 50, 0.52, t, { frio: 1, boca: n ? "raya" : "listo", mira: -0.8 }); if (n) bocadillo(c, 540, 870, t > DIES - 0.2 ? "days ago!" : "planned it.", 110, entra(t, t > DIES - 0.2 ? DIES - 0.2 : PLANEJAT - 0.1), { ang: -0.02 }); else letrero(c, 540, 870, "how did you...?", 100, { fondo: "#ffd23f", k: entra(t, PREGUNTA - 0.3), ang: 0.03 });
  });
}
