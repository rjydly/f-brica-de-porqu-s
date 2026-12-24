// «They need 9 seconds. With a bow.» Macro de las manos de Sam convertidas en un borrón, el cronómetro clavándose en 9 y el lazo dorado abriéndose como una flor.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAM, pt, salon, cajaRegalo, lazoDorado, cronometro, sombra } from "../comun.js";

export const empieza = "they@8";
const F8 = voz.frase(8);
const F9 = voz.frase(9);

export const TERMINA_9 = F8.en("seconds");
export const LAZO_CAE = F9.en("with");
export const LAZO_ABRE = F9.en("bow");

function manosBorron(c, x, y, w, h, t, fuerza) {
  if (fuerza <= 0.02) return;
  // Ráfagas curvas de velocidad alrededor de la caja (cortas, no láseres)
  c.save();
  c.strokeStyle = p.alfa("#ffffff", 0.72 * fuerza);
  c.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    const a = t * 18 + (i * Math.PI) / 3;
    const rx = w * 0.56, ry = h * 0.52;
    c.lineWidth = 10;
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, a, a + 0.65);
    c.stroke();
  }
  c.restore();
  // Manos fantasma orbitando frenéticamente con cinco dedos
  for (let i = 0; i < 6; i++) {
    const a = t * 24 + (i * Math.PI * 2) / 6;
    const mx = x + Math.cos(a) * w * 0.48;
    const my = y + Math.sin(a) * h * 0.36;
    c.save();
    c.globalAlpha *= (0.28 + 0.25 * (i % 2)) * fuerza;
    c.fillStyle = "#e6b892";
    c.strokeStyle = e.color.contorno;
    c.lineWidth = 6;
    p.mano(c, mx, my, 108, a + Math.PI / 2, { dobla: 0.35 + 0.25 * Math.sin(t * 28 + i), izquierda: i % 2 === 0 });
    c.fill();
    c.stroke();
    c.restore();
  }
}

export function pinta(c, t) {
  const borron = 1 - p.rango(t, TERMINA_9 - 0.08, TERMINA_9 + 0.14);
  const seg = p.cuenta(t, F8.desde, TERMINA_9, 0, 9, 0);
  const aguja = p.entre(t, F8.desde, TERMINA_9, 0, 9, p.llega);
  const clavado = p.rango(t, TERMINA_9 - 0.04, TERMINA_9 + 0.14);
  const relojSale = p.rango(t, 18.88, 19.22);

  // Cámara: macro sobre Sam, caja y cronómetro -> se centra dulcemente en el lazo y su ceja levantada
  const push = p.recorrido([[F8.desde, 0], [18.82, 0], [19.26, 1], [F9.hasta, 1]])(t);
  const cx = p.mezcla(540, 445, push);
  const cy = p.mezcla(1040, 1085, push);
  const zoom = p.mezcla(1.0, 1.15, push);

  p.pantalla(c, { x: cx, y: cy, zoom }, () => {
    // Mismo salón de tarde acercado al fondo
    p.pantalla(c, { x: 640, y: 1210, zoom: 1.32 }, () => {
      salon(c, t, { momento: "tarde", conArbol: false, conRegalos: false, conSofa: true, conAlfombra: true });
    });

    // Mesa o suelo despejado de primer plano para el regalo
    c.fillStyle = "#c99263";
    c.fillRect(-300, 1435, 1700, 700);
    c.fillStyle = "#b07a4d";
    c.fillRect(-300, 1435, 1700, 18);

    // Sam grande detrás de la caja: concentrado envolviendo, luego mira con media sonrisa y ceja alzada
    const samX = 415;
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: samX,
        suelo: 1650,
        alto: 1080,
        quien: SAM,
        pose: borron > 0.2 ? "empuja" : "quieto",
        cara: borron > 0.2 ? "enfado" : "listo",
        mira: 0,
        miraY: borron > 0.2 ? 0.5 : 0.22,
        t,
        manoI: [samX - 185, 1285 - 24 * borron * Math.sin(t * 28)],
        manoD: [samX + 185, 1285 + 24 * borron * Math.sin(t * 28)],
        delante: (gg, r) => {
          // Ceja levantada socarrona al caer el lazo dorado
          if (t > LAZO_CAE) {
            const cab = pt(r && r.cabeza);
            if (!cab) return;
            const rad = r.radio || 120;
            gg.save();
            gg.strokeStyle = e.color.contorno;
            gg.lineWidth = 10;
            gg.lineCap = "round";
            gg.beginPath();
            gg.moveTo(cab[0] + rad * 0.14, cab[1] - rad * 0.25);
            gg.quadraticCurveTo(cab[0] + rad * 0.34, cab[1] - rad * 0.42, cab[0] + rad * 0.52, cab[1] - rad * 0.24);
            gg.stroke();
            gg.restore();
          }
        },
      });
    });

    // Caja gigante: al acabar los 9 segundos queda perfectamente envuelta en rojo y oro
    const listo = p.llega(p.rango(t, TERMINA_9 - 0.16, TERMINA_9 + 0.04));
    const cajaX = 415, cajaBaseY = 1525, cajaW = 430, cajaH = 295;
    sombra(c, cajaX, cajaBaseY + 12, 245);
    const botCaja = 10 * p.latido(t, TERMINA_9, 0.08) + 8 * p.latido(t, LAZO_ABRE - 0.04, 0.08);
    cajaRegalo(c, cajaX, cajaBaseY + botCaja, cajaW, cajaH, {
      colorPapel: p.mezclaColor("#c99b6d", "#d93b47", listo),
      colorSombra: p.mezclaColor("#946d47", "#9e202c", listo),
      colorCinta: p.mezclaColor("#b89166", "#ffc93c", listo),
      patron: listo > 0.4 ? "puntos" : "ninguno",
      conLazo: false,
    });

    // Manos convertidas en borrón frenético hasta que se clava el 9
    manosBorron(c, cajaX, cajaBaseY - cajaH * 0.52, cajaW, cajaH, t, borron);

    // El lazo dorado cae y se abre como una flor con destellos (misma animación que volverá en la escena 09)
    if (t > LAZO_CAE - 0.02) {
      const caeU = p.parte(p.rango(t, LAZO_CAE, LAZO_ABRE - 0.04));
      const abreU = p.rango(t, LAZO_ABRE - 0.05, LAZO_ABRE + 0.34);
      const bowX = p.mezcla(565, cajaX, caeU);
      const bowY = p.mezcla(890, cajaBaseY - cajaH - 22, caeU) + botCaja;
      e.objeto(c, (g) => {
        lazoDorado(g, bowX, bowY, 420, {
          abre: 0.08 + 0.92 * p.rebota(abreU, 1.4),
          t,
          destellos: p.llega(abreU),
        });
      });
    }

    // Cronómetro gigante a la derecha: se clava en 9 con rebote verde
    const scR = (1 + 0.14 * p.latido(t, TERMINA_9, 0.12)) * (1 - relojSale);
    if (scR > 0.02) {
      c.save();
      c.translate(800, 790);
      c.scale(scR, scR);
      cronometro(c, 0, 0, 148, { segundos: aguja, escala: 12, clavado, texto: seg });
      c.fillStyle = clavado > 0.3 ? "#145434" : e.color.contorno;
      c.font = e.letra("fuerte", 28);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("SEC", 0, 92);
      c.restore();
    }
  });
}
