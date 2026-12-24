// «You sit down, and you wait for the person with the key.» Los tres en el suelo jugando a las cartas; las puertas se abren con luz de héroe y asoma la técnica con una llave más grande que ella.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, NORA, SAMIR, TEO, cabina, cara, confeti, sombra } from "../comun.js";
const f = voz.frase(12);
export const empieza = "you@12", ESPERA = f.en("wait"), PERSONA = f.en("person"), LLAVE = f.en("key");
export function pinta(c, t) {
  const a = p.suaviza(p.rango(t, PERSONA - 0.15, PERSONA + 0.3)), k = p.rebota(p.rango(t, LLAVE - 0.12, LLAVE + 0.15)), w = Math.sin(t * 9), si = t > PERSONA + 0.1;
  p.pantalla(c, { x: 520, y: p.recorrido([[f.desde, 1340], [PERSONA - 0.25, 1300], [PERSONA + 0.3, 1040], [f.hasta + 0.5, 1020]])(t), zoom: p.recorrido([[f.desde, 1.36], [PERSONA - 0.25, 1.24], [PERSONA + 0.3, 1], [f.hasta + 0.5, 1.1]])(t) }, () => {
    cabina(c, t, { abre: 0.95 * a, panel: false, rellano: (c) => { c.save(); c.translate(500, 900); c.rotate(t * 0.6); c.fillStyle = "#fff6b8"; for (let i = 0; i < 12; i++) { c.rotate(0.5236); p.poligono(c, [[0, 0], [100, -900], [-100, -900]]); c.fill(); } c.restore(); } });
    if (a > 0.05) { c.save(); c.beginPath(); c.rect(500 - 330 * a, 556, 660 * a, 406); c.clip(); e.objeto(c, (c) => { const r = p.persona(c, e, { x: 440, suelo: 1300 - 14 * Math.abs(w), alto: 720, quien: IRIS, pose: "quieto", cara: "listo", giro: 0.04 * w, t, manoD: [600, 890] }), [x, y] = r.cabeza, R = r.radio; e.caja(c, x - R * 0.95, y - R * 0.86, R * 1.9, R * 0.3, 12, "#ff7a3d"); e.caja(c, x - R * 0.7, y - R * 1.25, R * 1.4, R * 0.5, 30, "#ff7a3d"); }); c.restore(); }
    if (t > LLAVE - 0.12) { c.save(); c.translate(640, 830); c.rotate(-0.4 + 0.14 * w); c.scale(k, k); e.objeto(c, (c) => { e.caja(c, -30, 0, 60, 280, 14, "#ffc93c"); e.caja(c, 10, 190, 92, 40, 8, "#ffc93c"); e.caja(c, 10, 240, 70, 40, 8, "#ffc93c"); e.bola(c, 0, -50, 112, "#ffc93c"); cara(c, 0, -70, 1, t, { boca: "risa" }); }); c.restore(); }
    [[180, NORA, 1, -1], [860, SAMIR, -1, 1], [520, TEO, 0, 2]].forEach(([x, q, m, i], n) => { sombra(c, x, 1806, 190); const r = {}, S = 1800 - (si ? 60 * Math.abs(Math.sin(t * 9 + n)) : 0) + (n === 2 ? 60 : 0); e.objeto(c, (c) => { Object.assign(r, p.persona(c, e, { x, suelo: S, alto: 700, quien: q, pose: "sentado", cara: si ? "contento" : "listo", mira: si ? (500 - x) / 400 : Math.sin(t * 3 + n), miraY: si ? -1 : 0.7, t: t + n, ...(si ? {} : { manoI: [x - 70, S - 150], manoD: [x + 70, S - 150] }) })); if (!si) for (let j = -1; j < 2; j++) { c.save(); c.translate(x + j * 34, S - 178 + 6 * Math.sin(t * 7 + n)); c.rotate(j * 0.28); e.caja(c, -34, -56, 68, 96, 10, "#ffffff", { grosor: 6 }); c.fillStyle = (j + n) % 2 ? "#e0442f" : "#1f1b3d"; p.circulo(c, 0, -10, 15); c.fill(); c.restore(); } }); });
    if (!si) for (let i = 0; i < 4; i++) { const u = p.rango((t * 1.4 + i / 4) % 1, 0, 0.7), X = p.mezcla([180, 860, 520, 180][i], 520 + i * 12, u); c.save(); c.translate(X, p.mezcla(1500, 1880, u) - 80 * Math.sin(Math.PI * u)); c.rotate(u * 6); e.caja(c, -32, -44, 64, 88, 10, "#ffffff", { grosor: 6 }); c.restore(); } confeti(c, t, LLAVE);
  });
}
