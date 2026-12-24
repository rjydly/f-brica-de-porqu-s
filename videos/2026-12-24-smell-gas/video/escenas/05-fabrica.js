// «Gas doesn’t even smell. Somebody adds the stink on purpose, so you’d notice.» La fábrica: el gas va limpio por el tubo, Iris, con una pinza en la nariz, le echa huevos podridos, y sale verde; al otro lado, una nariz pega un salto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, estallido, gas, nariz, sombra, texto, tufo } from "../comun.js";
const f = voz.frase(5);
export const empieza = "gas@5", ECHA = f.en("adds"), NOTA = f.en("notice"), HUEVOS = [ECHA - 0.1, ECHA + 0.25, ECHA + 0.6];
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, f.en("so") - 0.25, NOTA)), cam = p.mezcla(440, 1500, v), sucio = p.rango(t, HUEVOS[0] + 0.35, HUEVOS[0] + 1.3), salta = p.latido(t, NOTA + 0.16, 0.26);
  p.pantalla(c, { x: cam, y: 1040, zoom: p.recorrido([[f.desde, 0.98], [ECHA, 1.1], [NOTA, 1.02], [f.hasta + 0.3, 1.14]])(t) }, () => {
    c.fillStyle = "#cfe0ff"; c.fillRect(-900, -600, 4200, 2300); c.fillStyle = "#b9ceF5"; for (let i = 0; i < 12; i++) c.fillRect(-900 + i * 360, 560, 180, 1000); c.fillStyle = "#7b86ad"; c.fillRect(-900, 1560, 4200, 1300); c.fillStyle = "#8b96bd"; for (let i = 0; i < 20; i++) c.fillRect(-900 + i * 220, 1560, 110, 40);
    // el tubo de cristal, con lo que lleva dentro
    e.objeto(c, (c) => { e.caja(c, -900, 1250, 3300, 190, 40, "#e9f4ff"); c.save(); c.beginPath(); c.rect(-900, 1262, 3300, 166); c.clip(); for (let i = 0; i < 22; i++) { const X = ((i * 160 + t * 420) % 3520) - 1000, s = X > 560 ? p.limita(sucio * 3 - (X - 560) / 500) : 0; c.fillStyle = p.mezclaColor("#ffffff", "#a6d934", s); p.nube(c, X, 1300, 170, 100); c.fill(); } c.restore(); c.fillStyle = "rgba(255,255,255,0.7)"; c.fillRect(-900, 1272, 3300, 16); for (const X of [-300, 200, 980, 1300]) e.caja(c, X, 1226, 54, 238, 12, "#ff7a3d"); });
    e.objeto(c, (c) => { e.pieza(c, (g) => p.poligonoRedondo(g, [[440, 1040], [720, 1040], [630, 1180], [630, 1262], [530, 1262], [530, 1180]], 12), "#565c86"); }); tufo(c, 580, 1040, t, { n: 4, ancho: 200, alto: 200 });
    e.objeto(c, (c) => { e.caja(c, 60, 1430, 330, 150, 16, "#8a5a44"); const tira = HUEVOS.some((T) => t > T - 0.18 && t < T + 0.1), r = p.persona(c, e, { x: 225, suelo: 1436, alto: 800, quien: IRIS, pose: "quieto", cara: "listo", mira: 1, giro: 0.03 * Math.sin(t * 7), t, manoD: tira ? [440, 960] : [390, 1100] }), [x, y] = r.cabeza, R = r.radio; c.save(); c.translate(x + R * 0.16, y + R * 0.16); c.rotate(0.12 * Math.sin(t * 9)); for (const q of [-1, 1]) e.caja(c, q * 15 - 11, -14, 22, 88, 8, "#ffc93c", { grosor: 6 }); c.restore(); });
    for (const T of HUEVOS) { const u = p.rango(t, T, T + 0.35); if (u > 0 && u < 1) { c.save(); c.translate(p.mezcla(440, 580, u), p.mezcla(960, 1100, u) - 260 * Math.sin(Math.PI * u)); c.rotate(u * 7); e.pieza(c, (g) => p.ovalo(g, 0, 0, 44, 58), "#d8e08a"); c.restore(); } estallido(c, 580, 1040, 170, p.rango(t, T + 0.33, T + 0.56), "#a6d934"); }
    gas(c, 1390 + 40 * Math.sin(t * 2), 1090, 0.6 * p.rango(t, f.en("so"), NOTA) + 0.01, t, { boca: "risa", mira: 1 }); nariz(c, 1720, 1160 - 160 * salta, 0.95 * (1 + 0.1 * salta), t, { boca: t > NOTA ? "o" : "feliz", mira: -1, ancha: t > NOTA ? 1 : 0.5 * Math.abs(Math.sin(t * 8)) });
    texto(c, 1500, 720, "!", 260, { color: "#ff3b4e", contorno: "#fff", k: p.rebota(p.rango(t, NOTA + 0.02, NOTA + 0.22)), ang: 0.1 * Math.sin(t * 20) });
  });
}
