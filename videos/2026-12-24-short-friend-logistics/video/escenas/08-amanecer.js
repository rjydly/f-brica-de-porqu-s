// «And everything was going perfectly until the morning of December 25th.»
// Amanece en el salón: Teo baja saltando la escalera en pijama azul hacia el árbol; en «until» se enfría la luz y en «25th» cae la hoja del 24.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO_PIJAMA, SUELO_SALON, salon, pijamaDetalle, destello4, sombra } from "../comun.js";

export const empieza = "and@15";
const F = voz.frase(15);

export const SALTO_1 = F.desde + 0.08;
export const REBOTE = 32.5;
export const SALTO_GRANDE = 32.72;
export const PERFECTO = F.en("perfectly");
export const ATERRIZA = 33.42;
export const UNTIL = F.en("until");
export const DEC25 = F.en("25th");

const rzP = p.azar("polvo-amanecer");
const MOTAS = Array.from({ length: 18 }, () => ({
  x: rzP.entre(120, 920),
  y: rzP.entre(620, 1520),
  r: rzP.entre(4, 10),
  v: rzP.entre(14, 34),
  f: rzP.entre(0, Math.PI * 2),
}));

function calendarioPared(c, x, y, w, h, hojaCae, resalta, t) {
  const g = Math.max(4, Math.min(8, w * 0.04));
  // Hoja fija «DEC 25»
  c.save();
  c.translate(x, y);
  const pulso = 1 + 0.1 * p.latido(t, DEC25 + 0.08, 0.16);
  c.scale(pulso, pulso);
  if (resalta > 0.02) {
    p.circulo(c, 0, 8, Math.max(10, w * 0.78));
    c.fillStyle = p.alfa("#ffe875", 0.34 * resalta);
    c.fill();
  }
  e.objeto(c, (q) => {
    e.caja(q, -w / 2, -h / 2, w, h, 16, "#fff6e3", { plano: true, grosor: g });
    e.caja(q, -w / 2, -h / 2, w, h * 0.28, 14, "#d93b47", { plano: true, grosor: g });
    q.fillStyle = "#ffffff";
    q.font = e.letra("fuerte", Math.round(h * 0.16));
    q.textAlign = "center";
    q.textBaseline = "middle";
    q.fillText("DEC", 0, -h * 0.36);
    q.fillStyle = resalta > 0.2 ? "#d93b47" : e.color.contorno;
    q.font = e.letra("fuerte", Math.round(h * 0.42));
    q.fillText("25", 0, h * 0.14);
    for (const l of [-1, 1]) {
      e.bola(q, l * w * 0.26, -h / 2, 11, "metal", { plano: true, grosor: 4 });
    }
  });
  if (resalta > 0.15) {
    // Aro dibujado a mano rodeando el 25
    c.strokeStyle = "#d93b47";
    c.lineWidth = 7;
    c.lineCap = "round";
    c.beginPath();
    c.ellipse(0, h * 0.13, w * 0.34, h * 0.25, -0.06, 0, Math.PI * 2 * p.limita(resalta * 1.15, 0, 1));
    c.stroke();
  }
  c.restore();

  // Hoja «24» que se desprende y cae girando antes del «25th»
  if (hojaCae < 0.99) {
    const k = p.limita(hojaCae, 0, 1);
    const fx = x + 115 * p.suaviza(k) + 28 * Math.sin(k * 9);
    const fy = y + 20 + 580 * p.parte(k);
    const fang = 0.72 * k + 0.15 * Math.sin(k * 7);
    c.save();
    c.translate(fx, fy);
    c.rotate(fang);
    c.globalAlpha *= 1 - p.rango(k, 0.72, 1);
    e.objeto(c, (q) => {
      e.caja(q, -w * 0.46, -h * 0.21, w * 0.92, h * 0.68, 12, "#fff5df", { plano: true, grosor: g * 0.85 });
      q.fillStyle = "#6c738a";
      q.font = e.letra("fuerte", Math.round(h * 0.38));
      q.textAlign = "center";
      q.textBaseline = "middle";
      q.fillText("24", 0, h * 0.14);
    });
    c.restore();
  }
}

export function pinta(c, t) {
  // Cámara sigue el descenso alegre de Teo y luego encuadra también el calendario «DEC 25»
  const cx = p.recorrido([[F.desde, 615], [REBOTE, 595], [ATERRIZA + 0.15, 540], [35.0, 565], [F.hasta + 0.5, 565]])(t);
  const cy = p.recorrido([[F.desde, 845], [REBOTE, 895], [ATERRIZA + 0.15, 995], [35.0, 965], [F.hasta + 0.5, 965]])(t);
  const zoom = p.recorrido([[F.desde, 0.94], [REBOTE, 0.96], [ATERRIZA + 0.15, 1.0], [35.0, 1.02], [F.hasta + 0.5, 1.02]])(t);

  // Trayectoria en dos saltos por la escalera hasta aterrizar delante del árbol
  let teoX = 565, teoY = SUELO_SALON + 5, altoTeo = 945, pose = "arriba", sombraY = SUELO_SALON + 10, sombraK = 1;
  if (t < REBOTE) {
    const u = p.rango(t, F.desde, REBOTE);
    teoX = p.mezcla(925, 835, u);
    teoY = p.mezcla(1180, 1345, u) - 82 * Math.sin(u * Math.PI);
    sombraY = p.mezcla(1244, 1345, u);
    sombraK = 1 - 0.35 * Math.sin(u * Math.PI);
    altoTeo = p.mezcla(760, 815, u);
    pose = "salta";
  } else if (t < SALTO_GRANDE) {
    const u = p.rango(t, REBOTE, SALTO_GRANDE);
    teoX = 835;
    teoY = 1345 + 10 * Math.sin(u * Math.PI);
    sombraY = 1345;
    sombraK = 1;
    altoTeo = 815;
    pose = ["agachado", "salta", u];
  } else if (t < ATERRIZA) {
    const u = p.rango(t, SALTO_GRANDE, ATERRIZA);
    teoX = p.mezcla(835, 565, u);
    teoY = p.mezcla(1345, SUELO_SALON + 5, u) - 108 * Math.sin(u * Math.PI);
    sombraY = p.mezcla(1345, SUELO_SALON + 10, u);
    sombraK = 1 - 0.45 * Math.sin(u * Math.PI);
    altoTeo = p.mezcla(815, 945, u);
    pose = "salta";
  } else {
    const caeU = p.rango(t, ATERRIZA, ATERRIZA + 0.24);
    const bot = 12 * p.latido(t, ATERRIZA + 0.05, 0.08);
    teoY = SUELO_SALON + 5 + bot;
    sombraY = SUELO_SALON + 10;
    pose = caeU < 1 ? ["agachado", "arriba", p.suaviza(caeU)] : ["arriba", "quieto", p.rango(t, 34.4, 34.85)];
  }

  const miraCal = p.rango(t, 34.85, 35.15);
  const enfria = p.rango(t, UNTIL - 0.06, UNTIL + 0.65);
  const hojaCae = p.rango(t, 34.86, 35.85);
  const resalta25 = p.rango(t, DEC25 - 0.06, DEC25 + 0.24);

  p.pantalla(c, { x: cx, y: cy, zoom }, () => {
    salon(c, t, {
      momento: "amanecer",
      conArbol: true,
      conRegalos: true,
      conEscalera: true,
      conCalendario: false,
      conAlfombra: true,
    });

    // Rayos cálidos del amanecer entrando por la ventana (se apagan un pelo en «until»)
    c.save();
    c.fillStyle = p.alfa("#ffd27a", 0.26 * (1 - 0.65 * enfria));
    p.poligono(c, [[420, 565], [740, 565], [640, 1780], [-80, 1780]]);
    c.fill();
    c.restore();

    // Motas doradas flotando en la luz de la mañana
    c.save();
    c.fillStyle = p.alfa("#fff5c2", 0.72 * (1 - 0.5 * enfria));
    c.beginPath();
    for (const m of MOTAS) {
      const mx = m.x + Math.sin(t * 1.1 + m.f) * 20;
      const my = m.y - ((t * m.v) % 160) * 0.4;
      c.moveTo(mx + m.r, my);
      c.arc(mx, my, m.r, 0, Math.PI * 2);
    }
    c.fill();
    c.restore();

    // Calendario grande «DEC 25» en la pared derecha
    calendarioPared(c, 855, 705, 178, 206, hojaCae, resalta25, t);
    if (resalta25 > 0.2) {
      destello4(c, 745, 620, 26 * p.latido(t, DEC25 + 0.05, 0.35), { color: "#fff29e" });
      destello4(c, 965, 645, 22 * p.latido(t, DEC25 + 0.16, 0.35), { color: "#fff29e" });
    }

    // Polvo simpático al aterrizar frente al árbol
    const puff = p.rango(t, ATERRIZA, ATERRIZA + 0.5);
    if (puff > 0.01 && puff < 0.99) {
      c.save();
      c.globalAlpha *= (1 - puff) * 0.78;
      c.fillStyle = "#fff5e0";
      for (const l of [-1, 1]) {
        p.circulo(c, 565 + l * (75 + 115 * p.llega(puff)), SUELO_SALON - 10 - 20 * puff, 24 + 28 * puff);
        c.fill();
      }
      c.restore();
    }

    // Sombra de Teo en el escalón o en la alfombra
    sombra(c, teoX, sombraY, 155 * sombraK, { ry: 22 * sombraK, opacidad: 0.24 * sombraK });

    // Teo en pijama azul saltando feliz hacia el árbol y luego mirando el calendario
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: teoX,
        suelo: teoY,
        alto: altoTeo,
        quien: TEO_PIJAMA,
        pose,
        cara: t > UNTIL + 0.1 && t < DEC25 ? "contento" : "feliz",
        mira: p.mezcla(-1, 1, miraCal),
        miraY: -0.35 * miraCal,
        t,
        delante: (gg, r) => pijamaDetalle(gg, r),
      });
    });

    // Destellos de emoción cuando salta en «perfectly»
    if (t > PERFECTO - 0.05 && t < ATERRIZA + 0.35) {
      const f = p.latido(t, PERFECTO + 0.05, 0.28);
      destello4(c, teoX - 185, teoY - altoTeo * 0.68, 32 * f, { color: "#fff6b8" });
      destello4(c, teoX + 185, teoY - altoTeo * 0.52, 26 * f, { color: "#ffdf78" });
    }

    // En «until», una nube invisible enfría ligeramente la luz cálida del amanecer
    if (enfria > 0.01) {
      c.save();
      c.fillStyle = p.alfa("#2e4f82", 0.18 * enfria);
      c.fillRect(-600, -400, 2300, 2700);
      // Sombra suave diagonal entrando por la ventana
      const despl = p.mezcla(700, 0, p.suaviza(enfria));
      c.fillStyle = p.alfa("#1e3159", 0.14 * enfria);
      p.poligono(c, [[420 + despl, 560], [1180, 560], [1180, 1900], [-100 + despl, 1900]]);
      c.fill();
      c.restore();
    }
  });
}
