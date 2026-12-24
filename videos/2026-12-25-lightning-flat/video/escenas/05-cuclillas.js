// «Crouching doesn’t save you either. It just looks silly.» Lola en cuclillas, hecha una bolita y dando saltitos; una vaca y una gallina la miran sin entender nada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, gente, ojos, sombra, texto, tormenta, tira } from "../comun.js";
const f = voz.frase(5);
export const empieza = "crouching@5", SALVA = f.en("save"), TONTA = f.en("silly");
export function vaca(c, x, y, s, t, { mira = -1, miraY = 0.5 } = {}) { e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(s, s); for (const q of [-150, -70, 90, 160]) e.caja(c, q - 26, -150, 52, 150, 14, "#fff"); tira(c, [190, -330, 290, -300, 270 + 30 * Math.sin(t * 6), -180], 18, "#fff"); e.caja(c, -200, -390, 410, 270, 110, "#fff"); c.fillStyle = "#2b2438"; p.ovalo(c, 60, -290, 80, 60, 0.3); c.fill(); p.ovalo(c, 150, -190, 40, 34); c.fill(); c.save(); c.translate(-220, -400); c.rotate(0.12 * Math.sin(t * 3)); for (const q of [-1, 1]) { e.pieza(c, (g) => p.ovalo(g, q * 130, -60, 56, 30, q * 0.3), "#2b2438"); e.pieza(c, (g) => p.poligonoRedondo(g, [[q * 44, -110], [q * 90, -120], [q * 84, -180]], 8), "#f4e6cf"); } e.caja(c, -110, -130, 220, 250, 90, "#fff"); e.caja(c, -100, 30, 200, 104, 50, "#ffb0c4"); ojos(c, 0, -40, 0.9, t, { boca: null, mira, miraY }); c.fillStyle = "#1f1b3d"; for (const q of [-36, 36]) { p.ovalo(c, q, 72, 10, 14); c.fill(); } c.restore(); c.restore(); }); }
export function pinta(c, t) {
  const w = Math.sin(t * 7), b = Math.abs(Math.sin(t * 5)), z = p.suaviza(p.rango(t, TONTA - 0.5, TONTA));
  p.pantalla(c, { x: 540, y: p.mezcla(1130, 1210, z), zoom: p.recorrido([[f.desde, 1.16], [SALVA, 1.08], [TONTA, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    tormenta(c, t); vaca(c, p.mezcla(1400, 940, p.suaviza(p.rango(t, SALVA - 0.3, SALVA + 0.4))), 1760, 1.02, t); sombra(c, 290, 1906, 200 - 40 * b); gente(c, LOLA, { x: 290, suelo: 1900 - 50 * b, alto: 960, pose: "agachado", cara: t > TONTA - 0.2 ? "listo" : "dolor", mira: t > TONTA - 0.2 ? 1 : 0, giro: 0.07 * w, t, manoI: [230, 1480 - 50 * b], manoD: [360, 1480 - 50 * b] }); if (z > 0) texto(c, 850, 1010, "...?", 190, { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(z, 0.4, 1)), ang: 0.06 * w });
  });
}
