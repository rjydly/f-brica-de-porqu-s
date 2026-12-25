// «So hold the phone far away. Five feet. Or ask a friend. Not your dad.» Iris con un palo larguísimo; una regla dice 5 ft; el abuelo hace la foto: sale su pulgar.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, IRIS, estallido, foto, gente, letrero, rayos, sombra, tira } from "../comun.js";
const f = voz.frase(12);
export const empieza = "so@12", LEJOS = f.en("far"), CINCO = f.en("five"), AMIGO = f.en("friend"), PADRE = f.en("dad");
export function pinta(c, t) {
  const n = t > AMIGO - 0.6, d = t > PADRE - 0.25, u = p.suaviza(p.rango(t, f.desde + 0.1, CINCO)), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [CINCO, 1], [PADRE, 1.02], [f.hasta + 0.4, 1.08]])(t) }, () => {
    rayos(c, t, "#22a892", "#30b49f", 1350); if (!n) { sombra(c, 250, 2006, 170); const X = p.mezcla(480, 900, u), Y = p.mezcla(1400, 1230, u); gente(c, IRIS, { x: 250, suelo: 2000, alto: 960, pose: "quieto", cara: "contento", mira: 1, giro: 0.03 * w, t, manoD: [440, 1490] }); e.objeto(c, (c) => { tira(c, [440, 1490, X, Y], 22, "#6f7690"); c.save(); c.translate(X, Y); c.rotate(0.05 * w); e.caja(c, -44, -120, 88, 200, 20, "#1f1b3d"); c.fillStyle = "#8fd0ff"; c.fillRect(-30, -100, 60, 150); c.restore(); e.bola(c, 440, 1490, 44, "#eeb083"); }); if (t > CINCO - 0.2) { const k = p.rango(t, CINCO - 0.2, CINCO + 0.1); e.objeto(c, (c) => e.caja(c, 400, 1700, 560 * k + 20, 70, 14, "#ffd23c")); c.fillStyle = "#1f1b3d"; for (let i = 1; i < 10; i++) if (i * 58 < 560 * k) c.fillRect(400 + i * 58, 1706, 7, i % 2 ? 22 : 38); letrero(c, 690, 1890, "5 feet", 130, { k: p.rebota(k), ang: -0.03 }); } return; }
    if (!d) { gente(c, IRIS, { x: 250, suelo: 2050, alto: 940, pose: "jarras", cara: "listo", mira: 1, giro: 0.05 * w, t }); const r = gente(c, ABUELO, { x: 800, suelo: 2050, alto: 960, pose: "quieto", cara: "duda", mira: -1, giro: -0.05, t, manoI: [610, 1440 + 8 * w] }); e.objeto(c, (c) => { c.save(); c.translate(610, 1400 + 8 * w); c.rotate(0.12); e.caja(c, -50, -120, 100, 210, 20, "#1f1b3d"); c.restore(); e.bola(c, 610, 1440 + 8 * w, 44, "#ffd2b0"); }); void r; return; }
    const k = p.rebota(p.rango(t, PADRE - 0.25, PADRE)); foto(c, 540, 1290, 1.45 * k, -0.04 + 0.03 * w, (c) => { p.persona(c, e, { x: -110, suelo: 420, alto: 560, quien: IRIS, pose: "saluda", cara: "contento", t }); e.objeto(c, (c) => { c.save(); c.translate(120, 40); c.rotate(-0.5); e.caja(c, -110, -190, 240, 700, 118, "#ffd2b0"); e.caja(c, -64, -160, 148, 170, 60, "#ffe6d6"); c.restore(); }); }); gente(c, ABUELO, { x: 540, suelo: 2360, alto: 720, pose: "arriba", cara: "contento", giro: 0.05 * w, t });
  });
}
