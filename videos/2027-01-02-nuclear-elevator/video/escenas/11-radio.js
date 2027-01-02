// «Then stay inside for 24 hours and stay tuned.»
// Horas después, bajo la lámpara cálida del sótano, Teo sentado con una manta gira la manivela de
// una radio pequeña junto a botellas de agua y galletas; el reloj pasa a 24 HOURS y la radio echa ondas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SUELO_SOTANO, TEO_CAMISETA, manta, provisiones, radio, reloj, sombra, sotano } from "../comun.js";

export const empieza = "then@12";
const F = voz.frase(12);
export const VEINTICUATRO = F.en("24");
export const HORAS = F.en("hours");
export const SINTONIZA = F.en("tuned");

// Motas cálidas flotando bajo la pantalla de la lámpara
const azLuz = p.azar("mota-lampara");
const POLVO_CALIDO = Array.from({ length: 18 }, () => ({
  x: azLuz.entre(300, 780),
  y: azLuz.entre(650, 1480),
  r: azLuz.entre(3, 6.5),
  fase: azLuz.entre(0, Math.PI * 2),
}));

export function pinta(c, t) {
  // Acercamiento suave que se asienta antes del corte final al portal de día
  const zoom = p.recorrido([
    [F.desde, 1.06],
    [VEINTICUATRO + 0.1, 1.03],
    [38.29, 1.0],
    [38.59, 1.0],
  ])(t);

  // Manivela girando de forma continua (~1.8 vueltas/s para ritmo vivo y brazo natural)
  const giro = (t - F.desde) * Math.PI * 3.6;
  const ondas = p.rango(t, HORAS + 0.18, SINTONIZA + 0.06);

  // Coordenadas del radio sobre su caja de madera y del pomo giratorio de la manivela
  const rx = 550, ry = 1300, rw = 230, sR = rw / 220;
  const manX = rx + (110 + 26 + Math.cos(giro) * 32) * sR;
  const manY = ry + (8 + Math.sin(giro) * 44) * sR;

  // Cambio del reloj de alerta 10:00 a cuenta tranquila de 24 HOURS
  const flip24 = t >= VEINTICUATRO - 0.04;
  const pulso24 = p.latido(t, VEINTICUATRO + 0.06, 0.14);

  // Cabeceo tranquilo al escuchar la radio en «stay tuned»
  const asiente = p.visible(t, SINTONIZA - 0.25, 38.49, 0.2) * 0.16 * Math.sin((t - SINTONIZA) * 8.5);

  p.pantalla(c, { x: 540, y: 1015, zoom }, () => {
    sotano(c, t, {
      luz: "calida",
      rayosVerdes: 0,
      estanterias: true,
      ventana: true,
    });

    // Motas doradas flotando despacio en la luz cálida de la lámpara
    c.save();
    c.fillStyle = "#fff2bd";
    c.globalAlpha = 0.55;
    c.beginPath();
    for (const m of POLVO_CALIDO) {
      const px = m.x + 14 * Math.sin(t * 1.4 + m.fase);
      const py = m.y + 10 * Math.cos(t * 1.1 + m.fase);
      c.moveTo(px + m.r, py);
      c.arc(px, py, m.r, 0, Math.PI * 2);
    }
    c.fill();
    c.restore();

    // Caja de madera de apoyo para la radio
    const cajaX = 445, cajaW = 220, cajaH = 232, cajaY = 1368;
    sombra(c, cajaX + cajaW / 2, cajaY + cajaH + 6, 130, 0.28);
    e.objeto(c, (c) => {
      e.caja(c, cajaX, cajaY, cajaW, cajaH, 10, "#b88754", { grosor: 6, sombraEn: 14 });
      c.strokeStyle = "#8c5f34";
      c.lineWidth = 5;
      c.beginPath();
      c.moveTo(cajaX + 12, cajaY + 78); c.lineTo(cajaX + cajaW - 12, cajaY + 78);
      c.moveTo(cajaX + 12, cajaY + 156); c.lineTo(cajaX + cajaW - 12, cajaY + 156);
      c.stroke();
    });

    // Botellas de agua y caja de galletas en el suelo (dentro del margen derecho seguro)
    provisiones(c, 815, 1605, 1.02);

    // Radio de manivela apoyada en la caja (sin las ondas encima de la mano todavía)
    radio(c, rx, ry, rw, {
      giroManivela: giro,
      ondas,
      t,
    });

    // Teo sentado con su manta de cuadros sobre los hombros, dando vueltas a la manivela
    const tx = 365;
    const alto = 980;
    sombra(c, tx, SUELO_SOTANO + 8, 175, 0.28);
    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: tx,
        suelo: SUELO_SOTANO,
        alto,
        quien: TEO_CAMISETA,
        pose: "sentado",
        cara: t < SINTONIZA - 0.15 ? "normal" : "contento",
        mira: 0.72,
        miraY: 0.18 + asiente,
        t,
        manoD: [manX, manY],
        delante: (c, r) => {
          // Manta de cuadros cálidos draped sobre hombros y pecho (acompaña la respiración)
          manta(c, r.pecho[0] - 18, r.pecho[1] - alto * 0.04, alto * 0.27, alto * 0.23);
        },
      }),
    );

    // Pequeño resplandor dorado en el altavoz al sintonizar la señal
    if (ondas > 0.1) {
      const gr = c.createRadialGradient(rx - 44, ry + 4, 8, rx - 44, ry + 4, 96);
      gr.addColorStop(0, p.alfa("#ffe066", 0.42 * ondas));
      gr.addColorStop(1, "rgba(255,224,102,0)");
      c.fillStyle = gr;
      p.circulo(c, rx - 44, ry + 4, 96);
      c.fill();
    }
  });

  // Reloj pasando de 10:00 (alerta roja) a 24:00 HOURS (calma verde)
  reloj(c, 265, 615, flip24 ? "24:00" : "10:00", {
    t,
    escala: 0.86 * (1 + 0.14 * pulso24),
    late: flip24 ? 0.22 : 0.75,
    alerta: !flip24,
    etiqueta: flip24 ? "HOURS" : null,
  });
}
