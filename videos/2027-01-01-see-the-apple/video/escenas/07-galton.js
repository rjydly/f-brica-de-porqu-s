// «Francis Galton spotted it in 1880. Science forgot it for over a century.»
// El estudio victoriano entero: Galton señala la burbuja negra en 1880, luego cae dormido sobre la mesa y la burbuja se llena de polvo y telarañas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { GALTON, burbuja, estudioFondo, mesaEscritorio } from "../comun.js";

export const empieza = "francis@9";
const F9 = voz.frase(9);

export const VE_GALTON = F9.en("spotted");
export const MIL880 = F9.en("1880");
export const OLVIDA = F9.en("forgot");
export const SIGLO = F9.en("century");

function telaranaPared(c, u) {
  if (u <= 0.02) return;
  const k = p.limita(u);
  const ax = 0;
  const ay = 540;
  const largo = 310 * k;
  c.save();
  c.strokeStyle = p.alfa("#eef2ff", 0.62 * k);
  c.lineWidth = 4;
  c.lineCap = "round";
  const angs = [0.05, 0.34, 0.65, 0.96, 1.28, 1.54];
  for (const a of angs) {
    c.beginPath();
    c.moveTo(ax, ay);
    c.lineTo(ax + Math.cos(a) * largo, ay + Math.sin(a) * largo);
    c.stroke();
  }
  for (let ring = 1; ring <= 4; ring++) {
    const d = (largo * ring) / 4.2;
    for (let i = 0; i < angs.length - 1; i++) {
      const a0 = angs[i];
      const a1 = angs[i + 1];
      const am = (a0 + a1) / 2;
      c.beginPath();
      c.moveTo(ax + Math.cos(a0) * d, ay + Math.sin(a0) * d);
      c.quadraticCurveTo(
        ax + Math.cos(am) * d * 0.84,
        ay + Math.sin(am) * d * 0.84,
        ax + Math.cos(a1) * d,
        ay + Math.sin(a1) * d
      );
      c.stroke();
    }
  }
  c.restore();
}

export function pinta(c, t) {
  const polvoU = p.suaviza(p.rango(t, OLVIDA + 0.1, SIGLO + 0.25));
  const telaranaU = p.suaviza(p.rango(t, OLVIDA + 0.2, SIGLO + 0.3));
  const duermeU = p.suaviza(p.rango(t, OLVIDA - 0.05, OLVIDA + 0.55));
  const uCabeza = p.suaviza(p.rango(t, MIL880 + 0.05, MIL880 + 0.35));

  const encX = p.recorrido([
    [F9.desde - 0.1, 540],
    [OLVIDA + 0.35, 540],
    [SIGLO + 0.25, 625],
    [24.29, 625],
  ])(t);

  const encY = p.recorrido([
    [F9.desde - 0.1, 960],
    [OLVIDA + 0.35, 960],
    [SIGLO + 0.25, 1015],
    [24.29, 1015],
  ])(t);

  const zoom = p.recorrido([
    [F9.desde - 0.1, 1.0],
    [OLVIDA + 0.35, 1.0],
    [SIGLO + 0.25, 1.24],
    [24.29, 1.24],
  ])(t);

  p.pantalla(c, { x: encX, y: encY, zoom }, () => {
    // 1. Fondo del estudio victoriano con polvo creciente
    estudioFondo(c, t, { polvo: polvoU });
    telaranaPared(c, telaranaU);

    // 2. Francis Galton: señala en 1880, se lleva las manos a la cabeza y cae dormido sobre la mesa
    const gx = 315;
    const gsuelo = 1760 + 185 * duermeU;
    const galto = 1040;
    const hDX = gx + 0.1 * galto; // 419
    const hDY = gsuelo - 0.51 * galto; // 1230 inicialmente

    let pose = "senala";
    let manoD = [640, 1095];
    let cara = "susto";

    if (t >= MIL880 + 0.05 && t < OLVIDA - 0.05) {
      pose = ["senala", "cabeza", uCabeza];
      manoD = undefined;
      cara = "susto";
    } else if (t >= OLVIDA - 0.05) {
      pose = ["cabeza", "quieto", duermeU];
      manoD = undefined;
      cara = duermeU > 0.35 ? "dormido" : "preocupado";
    }

    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: gx,
        suelo: gsuelo,
        alto: galto,
        quien: GALTON,
        pose,
        cara,
        mira: 1 - 0.7 * duermeU,
        miraY: 0.1 + 0.65 * duermeU,
        giro: 0.22 * duermeU,
        t,
        ...(manoD ? { manoD: [p.mezcla(hDX + 165, 640, p.llega(p.rango(t, F9.desde, VE_GALTON + 0.15))), p.mezcla(hDY - 40, 1095, p.llega(p.rango(t, F9.desde, VE_GALTON + 0.15)))] } : {}),
      })
    );

    // 3. Escritorio de caoba en primer plano delante de Galton
    mesaEscritorio(c, t, { vista: "general", yMesa: 1360 });

    // Z z z flotando sobre Galton mientras duerme
    if (t > OLVIDA + 0.38) {
      c.save();
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.lineJoin = "round";
      for (let i = 0; i < 3; i++) {
        const u = ((t - OLVIDA - 0.38) * 0.72 + i * 0.33) % 1;
        const zx = 385 + 60 * u + 16 * Math.sin(u * Math.PI * 2);
        const zy = 1090 - 210 * u;
        const op = Math.sin(Math.PI * u) * p.rango(t, OLVIDA + 0.38, OLVIDA + 0.68);
        c.globalAlpha = op;
        c.font = e.letra("fuerte", Math.round(44 + 28 * u));
        c.lineWidth = 10;
        c.strokeStyle = e.color.contorno;
        c.strokeText("Z", zx, zy);
        c.fillStyle = "#ffe9a8";
        c.fillText("Z", zx, zy);
      }
      c.restore();
    }

    // 4. La burbuja negra sobre el pergamino, cubriéndose de polvo y telarañas
    const late = 1 + 0.03 * Math.sin(t * 4.5) * (1 - polvoU * 0.7);
    const popB = p.latido(t, VE_GALTON + 0.08, 0.22);
    burbuja(c, 760, 1040, 162 * late * (1 + 0.08 * popB), 130 * late * (1 + 0.08 * popB), t, {
      oscuro: 1,
      cola: [705, 1345],
      polvo: polvoU,
      telarana: telaranaU,
    });

    // 5. Fecha «1880» que se empolva y apaga al pasar un siglo
    if (t > MIL880 - 0.06) {
      const s = p.rebota(p.rango(t, MIL880 - 0.06, MIL880 + 0.22));
      const colorEdad = p.mezclaColor("#ffc93c", "#b8aa8c", polvoU * 0.75);
      c.save();
      c.translate(760, 745);
      c.scale(s, s);
      e.cifra(c, 0, 0, "1880", { tam: 96, papel: [colorEdad, p.oscurece(colorEdad, 0.2)] });
      c.restore();
    }

    // Velo sutil de polvo dorado/sepia al avanzar el siglo
    if (polvoU > 0.05) {
      c.save();
      c.fillStyle = p.alfa("#826f58", 0.16 * polvoU);
      c.fillRect(-400, -200, 2000, 2400);
      c.restore();
    }
  });
}
