// «Why does the ugly guy get more dates than you?» Bruno posa en la puerta; Teo sale corriendo del club con Nora y Lola, lo hacen girar como una peonza y se van.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, LOLA, NORA, TEO, SUELO_EXT, corazones, fachadaClub, polvo, rayas, sombra } from "../comun.js";
export const empieza = 0;
const f = voz.frase(1);
export const PASA = 0.5, GIRO = PASA + 0.1, QUIETO = f.en("dates");
export function pinta(c, t) {
  const cam = p.recorrido([[0, 520], [PASA, 560], [QUIETO, 560], [f.hasta + 0.3, 590]])(t);
  p.pantalla(c, { x: cam, y: 960, zoom: p.recorrido([[0, 1.14], [QUIETO, 1], [f.hasta + 0.3, 1.1]])(t) }, () => {
    fachadaClub(c, t, { puertaAbierta: 1 });
    // el grupo: sale por la puerta y cruza por delante de izquierda a derecha
    const x = -120 + 1150 * (t + 0.06), gira = p.rango(t, GIRO, QUIETO + 0.1), vueltas = p.llega(gira) * Math.PI * 4;
    // Bruno: de perfil estrecho a ancho, como una peonza
    const bx = 560 + 46 * p.llega(gira), ancho = gira > 0 && gira < 1 ? Math.cos(vueltas) : 1;
    sombra(c, bx, SUELO_EXT + 4, 170);
    e.objeto(c, (c) => { c.save(); c.translate(bx, 0); c.scale(Math.max(0.12, Math.abs(ancho)) * Math.sign(ancho || 1), 1); p.persona(c, e, { x: 0, suelo: SUELO_EXT, alto: 960, quien: BRUNO, pose: gira <= 0 ? "jarras" : gira < 1 ? "cae" : "quieto", cara: gira <= 0 ? "listo" : gira < 1 ? "grito" : t < QUIETO + 0.4 ? "ahogo" : "triste", mira: gira >= 1 ? 1 : 0, t }); c.restore(); });
    polvo(c, bx - 40, SUELO_EXT, 210, p.rango(t, GIRO, GIRO + 0.8), { dir: -1 }); polvo(c, bx + 40, SUELO_EXT, 210, p.rango(t, GIRO, GIRO + 0.8));
    if (x < 1700) for (const [dx, q, al, cara, y] of [[-250, LOLA, 850, "contento", 1690], [250, NORA, 860, "feliz", 1700], [0, TEO, 940, "contento", 1730]]) { sombra(c, x + dx, y + 4, 150); e.objeto(c, (c) => p.persona(c, e, { x: x + dx, suelo: y, alto: al, quien: q, pose: "corre", cara, mira: 1, t: t + dx / 400 })); }
    corazones(c, Math.min(x, 1250) - 90, 1000, t, { n: 7, ancho: 420, alto: 330, tam: 74 });
  });
  if (t < 1.3) rayas(c, t, { y0: 760, y1: 1650, n: 9 });
}
