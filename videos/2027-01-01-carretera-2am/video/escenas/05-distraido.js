// «One driver looks down and drifts over at 60.»
// Dentro del coche de Bruno: baja la vista al móvil encendido, el volante cede, cruza la línea blanca del arcén con traqueteo y se estampa 60.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, gotasCristal, hazardsPulso, relojEsquina } from "../comun.js";

export const empieza = "one@6";

const F = voz.frase(6);
const TREINTA = voz.frase(3).en("30");
export const MIRA_ABAJO = F.en("down");
export const DERIVA = F.en("drifts");
export const SESENTA = F.en("60");

const fmtCuenta = (seg) => {
  const s = Math.max(0, seg);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
const mod = (x, m) => ((x % m) + m) % m;

// Carretera nocturna vista desde el parabrisas en perspectiva.
function carreteraParabrisas(c, t, drift, vibY) {
  const hY = 675 + vibY;
  // Punto de fuga se desplaza a la izquierda cuando el coche deriva hacia la derecha (arcén).
  const vpX = 685 - drift * 225;

  // Cielo nocturno + estrellas + colinas
  e.cielo(c, { tiempo: "noche", t, viento: 0.35, nubes: true });
  c.fillStyle = "#1d224a";
  c.beginPath();
  c.moveTo(-100, hY + 20);
  c.quadraticCurveTo(220, hY - 95, 520, hY - 30);
  c.quadraticCurveTo(810, hY - 120, 1180, hY - 22);
  c.lineTo(1180, hY + 20);
  c.closePath();
  c.fill();

  // Suelo exterior oscuro a los lados de la carretera.
  c.fillStyle = "#1a3c32";
  c.fillRect(-100, hY, 1280, 680);

  // Calzada principal en trapecio perspectiva.
  const botLeft = -420 - drift * 420;
  const botRight = 1580 - drift * 420;
  c.fillStyle = "#2b3145";
  p.poligono(c, [
    [vpX - 28, hY],
    [vpX + 28, hY],
    [botRight, 1340],
    [botLeft, 1340],
  ]);
  c.fill();

  // Arcén derecho (asfalto más claro).
  const shBotIn = 1045 - drift * 350;
  const shBotOut = 1480 - drift * 350;
  c.fillStyle = "#3a445e";
  p.poligono(c, [
    [vpX + 18, hY],
    [vpX + 34, hY],
    [shBotOut, 1340],
    [shBotIn, 1340],
  ]);
  c.fill();

  // Línea blanca continua del borde del arcén (la que cruza al derivar).
  c.save();
  c.strokeStyle = drift > 0.35 ? "#ffdd73" : "#edf2fc";
  c.lineWidth = 22;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(vpX + 16, hY + 2);
  c.lineTo(shBotIn, 1340);
  c.stroke();

  // Bandas sonoras (rumble strips) al lado de la raya blanca.
  c.fillStyle = "rgba(18, 22, 36, 0.65)";
  for (let i = 0; i < 10; i++) {
    const f = mod(t * 2.1 + i * 0.1, 1);
    const z = f * f;
    const ry = hY + z * (1340 - hY);
    const rx = p.mezcla(vpX + 21, shBotIn + 38, z);
    p.rectRedondo(c, rx, ry, 10 + 38 * z, 4 + 14 * z, 3);
    c.fill();
  }
  c.restore();

  // Rayas discontinuas centrales corriendo hacia el conductor.
  c.fillStyle = "rgba(235, 240, 250, 0.9)";
  for (let i = 0; i < 6; i++) {
    const f0 = mod(t * 1.9 + i / 6, 1);
    const f1 = Math.min(1, f0 + 0.085);
    const z0 = f0 * f0;
    const z1 = f1 * f1;
    const y0 = hY + z0 * (1340 - hY);
    const y1 = hY + z1 * (1340 - hY);
    const cx0 = p.mezcla(vpX - 8, 520 - drift * 370, z0);
    const cx1 = p.mezcla(vpX - 8, 520 - drift * 370, z1);
    const w0 = 3 + 16 * z0;
    const w1 = 3 + 16 * z1;
    p.poligono(c, [
      [cx0 - w0, y0],
      [cx0 + w0, y0],
      [cx1 + w1, y1],
      [cx1 - w1, y1],
    ]);
    c.fill();
  }

  // Farolas pasando rápido hacia atrás en el borde izquierdo.
  for (let i = 0; i < 3; i++) {
    const f = mod(t * 1.4 + i / 3, 1);
    const z = f * f;
    const lx = p.mezcla(vpX - 42, -160 - drift * 220, z);
    const baseY = hY + z * 540;
    const topY = baseY - (40 + z * 420);
    c.strokeStyle = "#485275";
    c.lineWidth = 4 + 12 * z;
    c.beginPath();
    c.moveTo(lx, baseY);
    c.lineTo(lx, topY);
    c.stroke();
    c.fillStyle = p.alfa("#fff0b2", 0.9);
    p.circulo(c, lx + 12 * z, topY, 6 + 18 * z);
    c.fill();
  }

  // Pequeñas luces rojas parpadeantes lejanas en el arcén (el coche de Nora más adelante).
  const emerg = hazardsPulso(t - 0.5);
  if (drift > 0.25 && emerg > 0.05) {
    const ax = vpX + 26 + 38 * drift;
    const ay = hY + 28;
    const rg = c.createRadialGradient(ax, ay, 2, ax, ay, 48 * emerg);
    rg.addColorStop(0, p.alfa("#ff3b4e", 0.9 * emerg));
    rg.addColorStop(1, "rgba(255, 59, 78, 0)");
    c.fillStyle = rg;
    p.circulo(c, ax, ay, 48 * emerg);
    c.fill();
    c.fillStyle = "#ff5c5c";
    p.circulo(c, ax, ay, 7);
    c.fill();
  }
}

export function pinta(c, t) {
  const miraAbajo = p.suaviza(p.rango(t, F.en("looks") - 0.06, MIRA_ABAJO + 0.14));
  const drift = p.entre(t, DERIVA - 0.12, F.en("over") + 0.45, 0, 1, p.suaviza);
  const rumble =
    p.rango(t, DERIVA + 0.08, DERIVA + 0.28) *
    (1 - p.rango(t, 16.73, 16.96));
  const shakeX = rumble * 9 * Math.sin(t * 72);
  const shakeY = rumble * 11 * Math.cos(t * 86);

  p.pantalla(c, { x: 540 + shakeX, y: 960 + shakeY, zoom: 1.0 }, () => {
    // 1. Exterior: carretera nocturna corriendo por el parabrisas.
    carreteraParabrisas(c, t, drift, Math.sin(t * 10) * 1.5);

    // Gotas finas en el parabrisas.
    gotasCristal(c, 580, 320, 460, 740, t, { cuantas: 12 });

    // 2. Capó del coche de Bruno asomando bajo el parabrisas.
    e.pieza(
      c,
      (g) => {
        g.beginPath();
        g.moveTo(0, 1210);
        g.quadraticCurveTo(540, 1135, 1080, 1210);
        g.lineTo(1080, 1380);
        g.lineTo(0, 1380);
        g.closePath();
      },
      "#4d5575",
      { grosor: 9 }
    );

    // 3. Marco interior oscuro del parabrisas (techo, pilares y retrovisor).
    c.fillStyle = "#171a2d";
    p.poligono(c, [
      [-60, -60],
      [1140, -60],
      [1140, 260],
      [-60, 260],
    ]);
    c.fill();
    // Pilar izquierdo y derecho.
    p.poligono(c, [
      [-60, 200],
      [96, 200],
      [34, 1360],
      [-60, 1360],
    ]);
    c.fill();
    p.poligono(c, [
      [1140, 200],
      [990, 200],
      [1045, 1360],
      [1140, 1360],
    ]);
    c.fill();
    // Espejo retrovisor superior.
    c.fillStyle = "#121526";
    c.fillRect(595, 220, 18, 62);
    e.caja(c, 495, 268, 218, 62, 18, "#252b45", { grosor: 7, plano: true });

    // 4. Respaldo del asiento de Bruno.
    e.caja(c, 60, 990, 520, 680, 90, "#2f3654", { grosor: 10 });

    // 5. Salpicadero curvo oscuro con cuadro de luces limpio (sin números inventados).
    e.pieza(
      c,
      (g) => {
        g.beginPath();
        g.moveTo(-60, 1320);
        g.quadraticCurveTo(360, 1215, 1140, 1340);
        g.lineTo(1140, 2020);
        g.lineTo(-60, 2020);
        g.closePath();
      },
      "#1f243a",
      { grosor: 10 }
    );
    // Dial iluminado en el cuadro (solo marcas y aguja alta, sin cifras falsas).
    e.bola(c, 815, 1460, 88, "#151a2e", { grosor: 7, plano: true });
    c.strokeStyle = "#8fdcff";
    c.lineWidth = 6;
    c.beginPath();
    c.arc(815, 1460, 68, Math.PI * 0.78, Math.PI * 2.22);
    c.stroke();
    c.strokeStyle = "#ff5c5c";
    c.lineWidth = 8;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(815, 1460);
    c.lineTo(815 + Math.cos(0.35 + 0.08 * drift) * 58, 1460 + Math.sin(0.35 + 0.08 * drift) * 58);
    c.stroke();

    // Rejillas de aire del salpicadero.
    c.fillStyle = "#121626";
    for (let i = 0; i < 4; i++) p.rectRedondo(c, 600, 1425 + i * 20, 105, 10, 4), c.fill();

    // 6. Volante delante del torso de Bruno (gira levemente al derivar).
    const volX = 245;
    const volY = 1525;
    const volR = 195;
    c.save();
    c.translate(volX, volY);
    c.rotate(0.28 * drift);
    c.lineWidth = 42;
    c.strokeStyle = e.color.contorno;
    p.circulo(c, 0, 0, volR);
    c.stroke();
    c.lineWidth = 28;
    c.strokeStyle = "#3a405a";
    p.circulo(c, 0, 0, volR);
    c.stroke();
    // Radios y centro del volante.
    c.fillStyle = "#323852";
    c.fillRect(-volR + 12, -18, volR * 2 - 24, 36);
    c.fillRect(-20, 0, 40, volR - 12);
    e.bola(c, 0, 0, 56, "#282e47", { grosor: 7, plano: true });
    c.restore();

    // 7. Bruno enorme sentado: cabeza caída mirando al móvil brillante en su regazo.
    const glow = c.createRadialGradient(565, 1620, 18, 510, 1440, 420);
    glow.addColorStop(0, p.alfa("#a8e6ff", 0.42 + 0.25 * miraAbajo));
    glow.addColorStop(1, "rgba(168, 230, 255, 0)");
    c.fillStyle = glow;
    p.circulo(c, 510, 1440, 420);
    c.fill();

    const phoneX = 565;
    const phoneY = 1660 + 18 * miraAbajo;
    const wheelGripX = 115;
    const wheelGripY = 1615 + 16 * drift;

    e.objeto(c, (g) => {
      g.save();
      g.translate(340, 1960);
      g.rotate(0.055 * miraAbajo);
      p.persona(g, e, {
        x: 0,
        suelo: 0,
        alto: 1360,
        quien: BRUNO,
        pose: "sentado",
        cara: t < F.en("looks") + 0.16 ? "normal" : "dormido",
        mira: p.mezcla(0.35, 0.85, miraAbajo),
        miraY: p.mezcla(0.15, 1.0, miraAbajo),
        t,
        manoI: [wheelGripX - 340, wheelGripY - 1960],
        manoD: [phoneX - 340, phoneY - 1960],
        tinte: ["#9ee0ff", 0.12 + 0.16 * miraAbajo],
        delante: (h, r) => {
          // Móvil encendido en su mano derecha (sin texto falso, solo burbujas de chat).
          h.save();
          h.translate(r.manoD[0] + 12, r.manoD[1] - 12);
          h.rotate(-0.22);
          e.caja(h, -46, -86, 92, 168, 18, "#22253d", { grosor: 7 });
          e.caja(h, -36, -74, 72, 140, 10, "#d4f2ff", { sinBorde: true, plano: true });
          h.fillStyle = "#4b9aff";
          p.rectRedondo(h, -24, -58, 42, 22, 8);
          h.fill();
          h.fillStyle = "#ffffff";
          p.rectRedondo(h, -18, -28, 44, 22, 8);
          h.fill();
          h.fillStyle = "#4b9aff";
          p.rectRedondo(h, -26, 2, 48, 26, 8);
          h.fill();
          h.restore();
        },
      });
      g.restore();
    });

    // Borde rojo de advertencia cuando pisa las bandas sonoras del arcén.
    if (rumble > 0.05) {
      c.save();
      c.fillStyle = p.alfa("#ff3b4e", 0.18 * rumble);
      c.fillRect(0, 0, 1080, 1920);
      c.restore();
    }
  });

  // Reloj de esquina siguiendo la cuenta atrás.
  const segRest = 1800 - Math.floor(Math.max(0, t - TREINTA));
  relojEsquina(c, t, {
    x: 890,
    y: 625,
    r: 82,
    texto: fmtCuenta(segRest),
    modo: "cuenta",
    progreso: p.limita(segRest / 1800),
  });

  // Estampa «60» en «60», debajo del reloj y libre de la cara de Bruno.
  if (t >= SESENTA - 0.04) {
    const s = p.rebota(p.rango(t, SESENTA - 0.04, SESENTA + 0.2));
    c.save();
    c.translate(805, 885);
    c.scale(Math.max(0.01, s), Math.max(0.01, s));
    e.cifra(c, 0, 0, "60", { tam: 150, papel: "mal" });
    c.restore();
  }
}
