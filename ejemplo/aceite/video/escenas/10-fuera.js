// «If it's already spreading, get out, close the door and call for help.» La fachada de noche: sale corriendo, cierra la puerta y llama.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, llamas, sombra } from "../comun.js";

export const empieza = "if@10";
const F = voz.frase(10);
export const SALE = F.en("out"), CIERRA = F.en("close") + 0.2, LLAMA = F.en("call");

export function pinta(c, t) {
  const cierra = p.parte(p.rango(t, CIERRA - 0.3, CIERRA)), x = p.recorrido([[F.desde, 640], [SALE - 0.3, 640], [SALE + 0.35, 330], [LLAMA, 300]])(t);
  p.pantalla(c, { x: 540, y: p.recorrido([[F.desde, 1080], [SALE, 1080], [LLAMA, 1000]])(t), zoom: p.recorrido([[F.desde, 1.25], [SALE, 1.2], [LLAMA, 1.02]])(t) }, () => {
    e.cielo(c, { tiempo: "noche", t, suelo: 1500 });
    for (let i = 0; i < 24; i++) { p.circulo(c, (i * 331) % 1200 - 60, 180 + ((i * 197) % 520), 3 + (i % 3) * 1.5 + 1.5 * Math.sin(t * 3 + i)); c.fillStyle = "#ffffff"; c.fill(); }
    // la casa
    e.objeto(c, (c) => {
      e.pieza(c, (g) => p.poligonoRedondo(g, [[330, 760], [800, 440], [1270, 760]], 24), "#c2504a");
      e.caja(c, 400, 740, 800, 780, 10, "#f3d9a4");
      c.fillStyle = "#e3c388"; for (let i = 0; i < 9; i++) c.fillRect(404, 830 + i * 80, 792, 7);
    });
    // el hueco de la puerta, con el fuego dentro, y la ventana
    const hueco = (g) => p.rectRedondo(g, 500, 1010, 290, 510, 12);
    e.pieza(c, hueco, "#ff8a3a", { plano: true, grosor: 16 });
    c.save(); hueco(c); c.clip(); c.fillStyle = "#ffb052"; c.fillRect(500, 1010, 290, 510); llamas(c, 650, 1540, 330, 460, t, { semilla: 4 }); c.restore();
    e.caja(c, 880, 1010, 230, 230, 12, "#ff9a3a", { plano: true, grosor: 14 }); c.save(); c.beginPath(); c.rect(880, 1010, 230, 230); c.clip(); llamas(c, 995, 1260, 250, 230, t, { semilla: 9 }); c.restore();
    c.strokeStyle = "#ffffff"; c.lineWidth = 14; c.beginPath(); c.moveTo(995, 1010); c.lineTo(995, 1240); c.stroke();
    const puerta = 290 * p.mezcla(0.16, 1, cierra);
    const dibujaPuerta = () => e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(790, 1010); g.lineTo(790 - puerta, 1010 - 36 * (1 - cierra)); g.lineTo(790 - puerta, 1520 + 50 * (1 - cierra)); g.lineTo(790, 1520); g.closePath(); }, "#3f7fd9"); if (cierra > 0.6) { e.caja(c, 545, 1060, 200, 160, 10, "#5b97ea", { plano: true, grosor: 6 }); e.caja(c, 545, 1270, 200, 190, 10, "#5b97ea", { plano: true, grosor: 6 }); e.bola(c, 540, 1245, 17, "acento"); } });
    c.fillStyle = "#b9b3a6"; p.poligono(c, [[470, 1520], [820, 1520], [760, 2100], [200, 2100]]); c.fill();
    const fuera = t > SALE - 0.12; if (fuera) dibujaPuerta();
    sombra(c, x, 1650, 170);
    const llama = p.rango(t, LLAMA - 0.35, LLAMA);
    if (!fuera) { c.save(); hueco(c); c.clip(); }
    e.objeto(c, (c) => p.persona(c, e, { x, suelo: fuera ? 1645 : 1560, alto: fuera ? 900 : 640, quien: NORA, pose: ["corre", "quieto", p.parte(p.rango(t, SALE + 0.2, SALE + 0.5))], cara: t < SALE ? "grito" : "preocupado", mira: p.mezcla(-1, 0.3, p.rango(t, SALE + 0.2, SALE + 0.5)), t, habla: t > LLAMA + 0.1,
      ...(llama > 0 ? { manoD: [p.mezcla(420, 468, llama), p.mezcla(1370, 960, llama)], delante: (c, r) => { c.save(); c.translate(r.manoD[0] - 4, r.manoD[1] - 34); c.rotate(0.15); e.caja(c, -30, -66, 60, 124, 14, "#2b2f4a"); c.restore(); } } : {}) }));
    if (!fuera) { c.restore(); dibujaPuerta(); }
  });
  if (t > LLAMA + 0.05) { e.ondas(c, 560, 830, t, { n: 3, r0: 40, paso: 40, ang: -0.6, papel: "claro", grosor: 13 }); const s = p.rebota(p.rango(t, LLAMA + 0.05, LLAMA + 0.3)); c.save(); c.translate(790, 660); c.scale(s, s); e.cifra(c, 0, 0, "CALL!", { tam: 120, papel: "secundario" }); c.restore(); }
}
