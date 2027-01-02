// «Away from the windows. Almost everyone forgets one person.»
// En el sótano, Teo se agacha pegado al suelo junto a las estanterías mientras por la ventanita alta
// entran rayos verdes que rebotan en el muro grueso; en «forgets one person» asoma y mira el móvil apagado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SUELO_SOTANO, TEO, sombra, sotano, telefono } from "../comun.js";

export const empieza = "away@8";
const F8 = voz.frase(8);
const F9 = voz.frase(9);
export const AGACHA = F8.en("away");
export const VENTANAS = F8.en("windows");
export const OLVIDA = F9.en("forgets");
export const PERSONA = F9.en("person");

// Motas verdosas flotando dentro del haz de la ventanita (deterministas)
const azPolvo = p.azar("polvo-ventana");
const MOTAS_HAZ = Array.from({ length: 24 }, () => ({
  u: azPolvo.entre(0, 1),
  v: azPolvo.entre(0, 1),
  r: azPolvo.entre(4, 9),
  vel: azPolvo.entre(0.3, 0.7),
  fase: azPolvo.entre(0, Math.PI * 2),
}));

export function pinta(c, t) {
  // Cámara entra suavemente hacia el rincón protegido al nombrar «windows» y reposa al final
  const zoom = p.recorrido([
    [F8.desde, 1.0],
    [VENTANAS + 0.15, 1.06],
    [OLVIDA + 0.15, 1.04],
    [23.95, 1.02],
    [24.25, 1.02],
  ])(t);
  const camX = p.recorrido([
    [F8.desde, 545],
    [VENTANAS + 0.15, 535],
    [OLVIDA + 0.2, 520],
    [24.25, 520],
  ])(t);

  // Intensidad de los rayos verdes entrando por la ventanita
  const pulsoVentana = p.latido(t, VENTANAS + 0.08, 0.3);
  const rayos = p.limita(0.76 + 0.24 * Math.sin(t * 4.2) + 0.35 * pulsoVentana, 0.45, 1.2);

  // Movimiento de Teo: se pega al suelo en «windows» y asoma mirando el móvil apagado en «forgets»
  const agacha = p.suaviza(p.rango(t, AGACHA - 0.06, VENTANAS + 0.18));
  const asoma = p.suaviza(p.rango(t, OLVIDA - 0.16, PERSONA - 0.04));
  const sacaMovil = p.suaviza(p.rango(t, OLVIDA - 0.02, PERSONA + 0.08));

  p.pantalla(c, { x: camX, y: 1005, zoom }, () => {
    sotano(c, t, {
      luz: "verde",
      rayosVerdes: rayos,
      estanterias: true,
      ventana: true,
    });

    // Cono suave de luz verdosa y polvo brillante junto a la ventana (lejos de Teo)
    const gc = c.createLinearGradient(860, 720, 610, 1520);
    gc.addColorStop(0, p.alfa("#b8ff54", 0.32 * p.limita(rayos)));
    gc.addColorStop(0.55, p.alfa("#8ee635", 0.12 * p.limita(rayos)));
    gc.addColorStop(1, "rgba(142,230,53,0)");
    c.fillStyle = gc;
    p.poligono(c, [[770, 726], [965, 726], [1080, 1600], [545, 1600]]);
    c.fill();

    // Motas brillantes bajando lentamente dentro del haz verde
    c.save();
    c.fillStyle = "#e6ff96";
    c.globalAlpha = 0.65;
    c.beginPath();
    for (const m of MOTAS_HAZ) {
      const k = (t * m.vel + m.u) % 1;
      const px = p.mezcla(870, 640, k) + (m.v - 0.5) * (150 + 220 * k) + 12 * Math.sin(t * 2.5 + m.fase);
      const py = 740 + k * 790;
      const R = Math.max(0.5, m.r * (0.65 + 0.35 * Math.sin(t * 4 + m.fase)));
      c.moveTo(px + R, py);
      c.arc(px, py, R, 0, Math.PI * 2);
    }
    c.fill();
    c.restore();

    // Teo protegido a la izquierda de la zona de rayos verdes, junto a las estanterías
    const tx = 385 - 10 * agacha + 14 * asoma;
    const alto = 940;
    const pose = t < OLVIDA - 0.16 ? ["agachado", "cubierto", agacha] : ["cubierto", "quieto", asoma];
    const cara = t < OLVIDA - 0.08 ? "susto" : "duda";
    const mira = t < OLVIDA - 0.05 ? 0.8 : p.mezcla(0.8, 0.72, asoma);
    const miraY = t < OLVIDA - 0.05 ? -0.35 * (1 - agacha * 0.5) : p.mezcla(0.0, 0.42, asoma);

    sombra(c, tx, SUELO_SOTANO + 8, 175, 0.28);

    // Hombro der ~(tx + 94, 1171), alcance max 263 px -> manoD [tx + 145, 1275] -> [tx + 220, 1120]
    const manoD = [
      p.mezcla(tx + 145, tx + 220, sacaMovil),
      p.mezcla(1275, 1120, sacaMovil),
    ];

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: tx,
        suelo: SUELO_SOTANO,
        alto,
        quien: TEO,
        pose,
        cara,
        mira,
        miraY,
        t,
        sudor: t < OLVIDA + 0.1,
        ...(sacaMovil > 0.06
          ? {
              manoD,
              delante: (c, r) => {
                c.save();
                c.globalAlpha = p.rango(sacaMovil, 0.06, 0.32);
                telefono(c, r.manoD[0] + 22, r.manoD[1] - 46, 185, {
                  modo: "apagado",
                  ang: 0.14,
                  t,
                });
                c.restore();
              },
            }
          : {}),
      }),
    );

    // Rótulo corto apuntando a la ventanita mientras dice «Away from the windows»
    e.rotulo(c, 455, 675, "WINDOWS", {
      tam: 44,
      apunta: [776, 675],
      opacidad: p.visible(t, F8.desde + 0.04, OLVIDA - 0.1, 0.14),
    });

    // Signo «?» sobre su cabeza al acordarse de alguien en «one person»
    if (t > OLVIDA + 0.15) {
      const qS = p.rebota(p.rango(t, OLVIDA + 0.18, PERSONA + 0.08));
      c.save();
      c.translate(tx + 150, 745);
      c.scale(qS, qS);
      e.bola(c, 0, 0, 56, "claro", { plano: true, grosor: 7 });
      c.fillStyle = e.color.contorno;
      c.font = e.letra("fuerte", 74);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("?", 0, 4);
      c.restore();
    }
  });
}
