// Lo que sale en más de una escena: Nora, su hijo Leo, el coche rojo, el lago, el interior del coche con el agua que sube y las cuatro palabras.
import * as p from "#pincel";
import { estilo as e } from "#estilo";

export const NORA = { ...p.GENTE.nora };
export const LEO = { piel: "clara", pelo: "corto", colorPelo: "#8a3f2b", ropa: "#63c132", franja: "#ffffff", pantalon: "#35508f", zapatos: "#ffc83d" };
export const TEO = { ...p.GENTE.teo };
export const SABIO = { ...p.GENTE.abuelo, gorro: "lana", colorGorro: "#ff5c5c", ropa: "#2f7fd0", franja: "#ffffff", gafas: true };
export const ROJO = "#ff4d4d", AGUA = "#2b8fe0", AGUA2 = "#4fb0f5", AGUA3 = "#8fd4ff";
export const sombra = (c, x, y, w) => { c.fillStyle = "rgba(31,27,61,0.22)"; p.ovalo(c, x, y, w, w * 0.16); c.fill(); };
// La señal roja de prohibido, con su centro en (x, y). k: de 0 a 1, para que salte.
export function prohibido(c, x, y, r, k) {
  if (k <= 0) return;
  e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(k, k); const s = (g) => { g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.moveTo(-r * 0.7, -r * 0.7); g.lineTo(r * 0.7, r * 0.7); }; s(c); c.lineWidth = r * 0.3; c.strokeStyle = e.color.contorno; c.lineCap = "round"; c.stroke(); c.lineWidth = r * 0.2; c.strokeStyle = e.color.mal; s(c); c.stroke(); c.restore(); });
}
// Texto centrado en (x, y), con contorno si hace falta.
export function texto(c, x, y, s, tam, { color = "#1f1b3d", contorno, letra = "fuerte", ang = 0, k = 1, alinea = "center" } = {}) {
  if (k <= 0) return;
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(k, k); c.font = e.letra(letra, tam); c.textAlign = alinea; c.textBaseline = "middle"; c.lineJoin = "round";
  if (contorno) { c.strokeStyle = contorno; c.lineWidth = tam * 0.24; c.strokeText(s, 0, 0); }
  c.fillStyle = color; c.fillText(s, 0, 0); c.restore();
}
// La marca verde de hecho, dentro de su círculo.
export function hecho(c, x, y, r, k) {
  if (k <= 0) return;
  e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(k, k); e.bola(c, 0, 0, r, "bien", { grosor: r * 0.16 }); c.beginPath(); c.moveTo(-r * 0.45, 0); c.lineTo(-r * 0.1, r * 0.36); c.lineTo(r * 0.48, -r * 0.34); c.strokeStyle = "#fff"; c.lineWidth = r * 0.26; c.lineCap = c.lineJoin = "round"; c.stroke(); c.restore(); }, { sinSombra: true });
}
// Una superficie de agua desde y hacia abajo.
export function agua(c, y, t, { color = AGUA, amp = 12, largo = 180, v = 1.6, fase = 0, opacidad = 1, cresta = true, hasta = 1800 } = {}) {
  const f = (x) => y + amp * Math.sin((x / largo) * 2 + t * v + fase) + amp * 0.5 * Math.sin((x / largo) * 3.7 - t * v * 1.3 + fase * 2);
  c.save(); c.beginPath(); c.moveTo(-700, y + 2300); for (let x = -700; x <= hasta; x += 20) c.lineTo(x, f(x)); c.lineTo(hasta, hasta < 1800 ? 1640 : y + 2300); if (hasta < 1800) c.lineTo(-700, 1640); c.closePath(); c.globalAlpha *= opacidad; c.fillStyle = color; c.fill(); c.restore();
  if (cresta) { c.save(); c.beginPath(); for (let x = -700; x <= 1800; x += 30) c.lineTo(x, f(x)); c.strokeStyle = "rgba(255,255,255,0.8)"; c.lineWidth = 9; c.lineJoin = "round"; c.stroke(); c.restore(); }
}
export function burbujas(c, x, y, w, h, t, { n = 14, semilla = "b" } = {}) {
  const r = p.azar(semilla); c.save(); for (let i = 0; i < n; i++) { const u = (t * r.entre(0.35, 0.7) + r()) % 1, X = x + (r() - 0.5) * w + 12 * Math.sin(t * 3 + i), R = r.entre(7, 24) * (0.6 + 0.5 * u); c.globalAlpha = Math.sin(u * Math.PI); p.circulo(c, X, y - u * h, R); c.fillStyle = "rgba(255,255,255,0.35)"; c.fill(); c.strokeStyle = "#ffffff"; c.lineWidth = 4; c.stroke(); } c.restore();
}
export function pino(c, x, y, h) {
  e.caja(c, x - h * 0.05, y - h * 0.2, h * 0.1, h * 0.2, 3, "#8a5a44", { grosor: 5 });
  for (const [a, b, w] of [[0.12, 0.55, 0.3], [0.36, 0.8, 0.24], [0.6, 1, 0.17]]) e.pieza(c, (g) => p.poligonoRedondo(g, [[x - h * w, y - h * a], [x + h * w, y - h * a], [x, y - h * b]], h * 0.03), "#2a9d66", { grosor: 5 });
}
// El lago: cielo, montañas, pinos y la orilla. y: la línea del agua al fondo.
export function lago(c, t, { y = 1000, tiempo = "despejado" } = {}) {
  e.cielo(c, { tiempo, t });
  for (const [x, w, h, col] of [[140, 520, 360, "#7f9ad6"], [860, 640, 430, "#6f8bca"], [480, 460, 260, "#93addf"]]) {
    c.fillStyle = col; p.poligono(c, [[x - w / 2, y], [x, y - h], [x + w / 2, y]]); c.fill();
    c.fillStyle = "#f4f8ff"; p.poligono(c, [[x - w * 0.12, y - h * 0.76], [x, y - h], [x + w * 0.12, y - h * 0.76], [x + w * 0.05, y - h * 0.7], [x, y - h * 0.78], [x - w * 0.06, y - h * 0.68]]); c.fill();
  }
  c.fillStyle = "#58b868"; c.beginPath(); c.moveTo(-700, y + 6); c.quadraticCurveTo(200, y - 70, 1800, y + 6); c.fill();
  for (const [x, h] of [[40, 210], [150, 160], [300, 120], [800, 130], [930, 190], [1040, 240]]) pino(c, x, y - 12, h);
}
export function movil(c, x, y, h, ang = 0, { llama = 0, color = "#23233f" } = {}) {
  c.save(); c.translate(x, y); c.rotate(ang); const w = h * 0.52;
  e.caja(c, -w / 2, -h / 2, w, h, h * 0.09, color, { grosor: Math.max(4, h * 0.03) }); e.caja(c, -w * 0.42, -h * 0.43, w * 0.84, h * 0.86, h * 0.06, llama ? "#dff7e8" : "#cfe6ff", { plano: true, sinBorde: true });
  if (llama) { c.fillStyle = "#21c063"; p.circulo(c, 0, h * 0.2, h * 0.13); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = h * 0.045; c.lineCap = "round"; c.beginPath(); c.arc(0, h * 0.2, h * 0.06, 0.5, 2.6); c.stroke(); c.fillStyle = "#1f1b3d"; p.circulo(c, 0, -h * 0.17, h * 0.12); c.fill(); }
  c.restore();
}
// El coche de lado, mirando a la derecha. (x, y): el centro de sus bajos; w: su largo. ventana: de 0 (cerrada) a 1 (abierta).
// dentro(c): quien va dentro, en las medidas del coche (900 de largo, el suelo en 0). brillo: ilumina las ventanas en verde.
export function coche(c, x, y, w, { ang = 0, ventana = 0, dentro, encima, brillo = 0, cristal = 0.3, color = ROJO, ruedas = 0 } = {}) {
  const s = w / 900, V1 = [[-268, -236], [-178, -366], [-62, -366], [-62, -236]], V2 = [[-34, -236], [-34, -366], [104, -366], [214, -236]];
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  e.objeto(c, (c) => {
    const vent = (g) => { g.beginPath(); for (const V of [V1, V2]) { V.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); } };
    c.save(); vent(c); c.fillStyle = "#3b3f63"; c.fill(); c.clip(); dentro?.(c); c.globalAlpha *= cristal; c.fillStyle = brillo > 0 ? "#7dffb0" : "#bfe8ff"; c.fillRect(-300, -372 + 150 * ventana, 560, 400); c.restore();
    const chapa = (g) => { g.beginPath(); g.moveTo(-436, -70); g.quadraticCurveTo(-446, -205, -405, -214); g.lineTo(-312, -232); g.quadraticCurveTo(-210, -398, -160, -398); g.lineTo(104, -398); g.quadraticCurveTo(150, -396, 262, -236); g.lineTo(392, -206); g.quadraticCurveTo(446, -190, 444, -70); g.quadraticCurveTo(440, -46, 410, -46); g.lineTo(-404, -46); g.quadraticCurveTo(-434, -46, -436, -70); g.closePath(); for (const V of [V1, V2]) { g.moveTo(...V[0]); for (const q of V.slice(1)) g.lineTo(...q); g.closePath(); } };
    chapa(c); c.lineWidth = 16; c.strokeStyle = e.color.contorno; c.lineJoin = "round"; c.stroke(); c.fillStyle = color; c.fill("evenodd");
    c.save(); p.rectRedondo(c, -440, -120, 884, 74, 24); c.clip(); c.fillStyle = p.oscurece(color, 0.16); c.fillRect(-440, -112, 884, 80); c.restore();
    if (brillo > 0) { c.save(); c.globalAlpha *= brillo; vent(c); c.lineWidth = 15; c.strokeStyle = "#7dffb0"; c.stroke(); c.restore(); }
    c.strokeStyle = p.oscurece(color, 0.32); c.lineWidth = 6; c.beginPath(); c.moveTo(-48, -232); c.lineTo(-48, -62); c.moveTo(222, -232); c.quadraticCurveTo(236, -140, 206, -62); c.moveTo(-278, -232); c.lineTo(-252, -150); c.stroke();
    e.caja(c, 118, -206, 62, 18, 9, "#ffffff", { plano: true, grosor: 5 }); e.caja(c, -150, -206, 62, 18, 9, "#ffffff", { plano: true, grosor: 5 });
    e.pieza(c, (g) => p.ovalo(g, 412, -158, 24, 32), "#fff3b0", { grosor: 6 }); e.caja(c, -440, -186, 26, 60, 10, "#a31f2f", { plano: true, grosor: 5 });
    for (const X of [-272, 268]) { e.bola(c, X, -48, 82, "#2f3350", { grosor: 10 }); e.bola(c, X, -48, 42, "metal", { grosor: 5 }); c.save(); c.translate(X, -48); c.rotate(ruedas); c.fillStyle = e.color.contorno; for (let i = 0; i < 5; i++) { c.rotate((Math.PI * 2) / 5); c.fillRect(-4, -36, 8, 18); } c.restore(); }
    encima?.(c);
  });
  c.restore();
}
// Salpicadura grande al caer. u: de 0 a 1.
export function planchazo(c, x, y, r, u) {
  if (u <= 0 || u >= 1) return;
  e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); for (let i = 0; i < 26; i++) { const a = -Math.PI * (0.06 + 0.88 * ((i * 0.618) % 1)), v = 0.55 + 0.6 * ((i * 0.37) % 1), X = x + Math.cos(a) * r * v * p.llega(u) * 1.1, Y = y + Math.sin(a) * r * 1.5 * v * p.llega(u) + r * 1.9 * u * u, R = r * 0.13 * (1 - 0.7 * u) * (0.7 + 0.6 * ((i * 0.23) % 1)); g.moveTo(X + R, Y); g.arc(X, Y, R, 0, Math.PI * 2); } }, "#dff2ff", { plano: true, grosor: 6 }), { sinSombra: true });
}
// El interior del coche visto desde el salpicadero: techo, luna de atrás, ventanas de los lados y el asiento. ventana: cuánto ha bajado la de la derecha.
export function cabina(c, t, { ventana = 0, fuera = 960, asiento = true, ladea = 0 } = {}) {
  c.save(); c.translate(540, 1000); c.rotate(ladea); c.translate(-540, -1000);
  c.fillStyle = "#565c86"; c.fillRect(-700, -400, 2500, 3000);
  const hueco = (camino, abierta) => { c.save(); camino(c); c.lineWidth = 34; c.strokeStyle = "#3a3f5e"; c.lineJoin = "round"; c.stroke(); c.clip(); c.fillStyle = "#8fd6ff"; c.fillRect(-700, -400, 2500, 3000); c.fillStyle = "#58b868"; c.fillRect(-700, fuera - 60, 2500, 60); for (const x of [60, 330, 460, 640, 760, 1010]) pino(c, x, fuera - 50, 170); agua(c, fuera, t, { color: AGUA2, amp: 9 }); if (!abierta) { c.fillStyle = "rgba(255,255,255,0.2)"; p.poligono(c, [[-100, 1300], [300, 500], [380, 500], [-20, 1300]]); c.fill(); p.poligono(c, [[760, 1300], [1080, 560], [1140, 560], [820, 1300]]); c.fill(); } c.restore(); };
  hueco((g) => p.rectRedondo(g, 250, 610, 580, 330, 60), false);
  hueco((g) => p.poligonoRedondo(g, [[-160, 600], [120, 640], [170, 1130], [-160, 1200]], 40), false);
  const der = (g) => p.poligonoRedondo(g, [[1240, 600], [960, 640], [910, 1130], [1240, 1200]], 40);
  hueco(der, ventana > 0.95);
  if (ventana < 1) { c.save(); der(c); c.clip(); c.fillStyle = "rgba(190,232,255,0.55)"; c.fillRect(860, 600 + 620 * ventana, 500, 900); c.fillStyle = "#2f3350"; c.fillRect(860, 594 + 620 * ventana, 500, 14); c.restore(); }
  c.fillStyle = "#474c74"; c.beginPath(); c.moveTo(-700, -400); c.lineTo(1800, -400); c.lineTo(1800, 520); c.quadraticCurveTo(540, 620, -700, 520); c.fill();
  e.caja(c, 470, 548, 140, 40, 20, "#fff3b0", { grosor: 6 });
  if (asiento) { e.caja(c, 400, 760, 280, 240, 70, "#3a3f5e"); e.caja(c, 220, 960, 640, 1200, 110, "#3a3f5e"); c.strokeStyle = "#2f3350"; c.lineWidth = 8; c.beginPath(); c.moveTo(330, 1060); c.lineTo(330, 2000); c.moveTo(750, 1060); c.lineTo(750, 2000); c.stroke(); }
  c.restore();
}
export function volante(c, y = 1830) { e.objeto(c, (c) => { c.lineWidth = 78; c.strokeStyle = e.color.contorno; c.beginPath(); c.arc(540, y, 300, Math.PI, 0); c.stroke(); c.lineWidth = 58; c.strokeStyle = "#2f3350"; c.beginPath(); c.arc(540, y, 300, Math.PI, 0); c.stroke(); e.caja(c, 400, y - 130, 280, 300, 80, "#3a3f5e"); }); }
// El cinturón cruzado sobre el pecho de Nora. u: 1 puesto, 0 recogido.
export function cinturon(c, u, { x = 540, y = 1300 } = {}) {
  if (u <= 0.01) return;
  const a = [x + 200, y - 50], b = [p.mezcla(a[0], x - 190, u), p.mezcla(a[1], y + 460, u)];
  c.save(); c.lineCap = "round"; for (const [col, w] of [[e.color.contorno, 66], ["#c3cbdc", 48]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); } c.restore();
  e.objeto(c, (c) => { c.save(); c.translate(...b); c.rotate(2.2); e.caja(c, -50, -34, 100, 68, 14, "metal"); c.restore(); }, { sinSombra: true });
}

// ---- Las cuatro palabras
export const PALABRAS = ["SEATBELTS", "WINDOWS", "CHILDREN", "OUT"];
export const TINTES = ["#ff7a3d", "#3aa0ff", "#ffc93c", "#21c063"];
export function icono(c, i, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (i === 0) { c.lineCap = "round"; for (const [col, w] of [[e.color.contorno, 34], ["#ffffff", 20]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(-58, -58); c.lineTo(20, 20); c.stroke(); } e.caja(c, 2, 4, 62, 54, 12, "#ff3b4e", { grosor: 6 }); e.caja(c, 16, 16, 34, 14, 5, "#ffffff", { plano: true, sinBorde: true }); }
  if (i === 1) { e.pieza(c, (g) => p.poligonoRedondo(g, [[-66, 44], [-30, -54], [66, -54], [66, 44]], 12), "#3b3f63", { grosor: 7 }); c.save(); p.poligonoRedondo(c, [[-66, 44], [-30, -54], [66, -54], [66, 44]], 12); c.clip(); c.fillStyle = "#bfe8ff"; c.fillRect(-80, 14, 160, 60); c.restore(); c.strokeStyle = "#fff"; c.lineWidth = 12; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(14, -36); c.lineTo(14, 0); c.moveTo(-4, -16); c.lineTo(14, 2); c.lineTo(32, -16); c.stroke(); }
  if (i === 2) { p.persona(c, e, { x: 0, suelo: 72, alto: 150, quien: LEO, pose: "arriba", cara: "feliz", t: 0.4 }); }
  if (i === 3) { e.pieza(c, (g) => { g.beginPath(); g.moveTo(-26, 60); g.lineTo(-26, 0); g.lineTo(-62, 0); g.lineTo(0, -66); g.lineTo(62, 0); g.lineTo(26, 0); g.lineTo(26, 60); g.closePath(); }, "#ffffff", { grosor: 7 }); }
  c.restore();
}
// La fila de cuatro casillas, bajo los subtítulos. hechas: cuatro valores de 0 a 1; sale: de 0 a 1 para que lleguen.
export function fila(c, hechas, { y = 660, sale = 1 } = {}) {
  for (let i = 0; i < 4; i++) {
    const k = p.rebota(p.limita(sale * 1.9 - i * 0.3)); if (k <= 0) continue;
    const x = 540 + (i - 1.5) * 226, u = hechas[i], b = 1 + 0.16 * Math.sin(Math.PI * p.limita(u));
    c.save(); c.translate(x, y); c.scale(k * b, k * b);
    e.objeto(c, (c) => { e.caja(c, -98, -86, 196, 172, 34, u > 0 ? TINTES[i] : "#2b2f4a"); if (u > 0) icono(c, i, 0, 0, 0.95 * Math.min(1, u * 1.5)); else texto(c, 0, 4, "?", 96, { color: "#6d73a3" }); });
    hecho(c, 74, 66, 32, p.rebota(p.rango(u, 0.5, 1)));
    c.restore();
  }
}

// Nora sentada al volante, en las medidas del interior. devuelve lo que devuelve la persona.
export const alVolante = (c, t, op = {}) => p.persona(c, e, { x: 540, suelo: 2050, alto: 1350, quien: NORA, pose: "quieto", t, ...op });
// El agua dentro del coche, translúcida, con burbujas y cosas flotando.
export function aguaDentro(c, y, t, { cosas = true } = {}) {
  if (cosas) for (const [i, x] of [170, 905].entries()) { const X = x + 40 * Math.sin(t * 1.1 + i * 2), Y = y - 16 + 12 * Math.sin(t * 2.6 + i); e.objeto(c, (c) => { c.save(); c.translate(X, Y); c.rotate(0.3 * Math.sin(t * 1.7 + i)); if (i) { e.caja(c, -42, -70, 84, 110, 14, "#ffffff"); e.caja(c, -50, -86, 100, 26, 10, "#8a5a44", { plano: true, grosor: 5 }); e.caja(c, -42, -36, 84, 40, 4, "#ffb03a", { plano: true, grosor: 5 }); } else e.bola(c, 0, 0, 46, "#ffc93c"); c.restore(); }); }
  agua(c, y, t, { color: "rgba(43,143,224,0.78)", amp: 16, v: 3, largo: 150 }); burbujas(c, 540, y + 620, 900, 560, t, { n: 12 });
}
export function tiembla(t, t0, dura, fuerza = 16) { const k = p.latido(t, t0 + dura * 0.3, dura); return [fuerza * k * Math.sin(t * 90), fuerza * k * Math.cos(t * 77)]; }
