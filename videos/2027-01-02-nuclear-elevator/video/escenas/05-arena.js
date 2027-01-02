// «Fallout is radioactive sand, most dangerous in its first hours.»
// La calle bajo un cielo verdoso: arena radiactiva brillante cae inclinada y se apila sobre coches
// y asfalto mientras Samir corre cubriéndose la cabeza; el reloj marca 2:00 y late en «hours».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, arenaLloviendo, calleFallout, formatoReloj, reloj, sombra } from "../comun.js";

export const empieza = "fallout@6";
const F = voz.frase(6);
export const ARENA = F.en("sand");
export const PELIGRO = F.en("dangerous");
export const HORAS = F.en("hours");

export function pinta(c, t) {
  // Acumulación de arena brillante en coches y asfalto (de fina capa a ~60 px)
  const arena = p.recorrido([
    [F.desde, 0.14],
    [ARENA, 0.48],
    [PELIGRO, 0.78],
    [HORAS + 0.25, 1.0],
    [17.81, 1.0],
  ])(t);

  // Acercamiento leve siguiendo la carrera de Samir hacia la izquierda
  const camX = p.recorrido([
    [F.desde, 560],
    [PELIGRO, 530],
    [17.55, 520],
    [17.81, 520],
  ])(t);
  const zoom = p.recorrido([
    [F.desde, 1.0],
    [ARENA + 0.2, 1.04],
    [17.55, 1.06],
    [17.81, 1.06],
  ])(t);

  p.pantalla(c, { x: camX, y: 1000, zoom }, () => {
    calleFallout(c, t, { arena, portalX: 185 });

    // Resplandor verdoso sutil subiendo desde el manto de arena radiactiva
    const gl = c.createLinearGradient(0, 1420, 0, 1740);
    gl.addColorStop(0, "rgba(200,255,60,0)");
    gl.addColorStop(0.55, p.alfa("#c8ff3c", 0.22 * arena));
    gl.addColorStop(1, "rgba(200,255,60,0)");
    c.fillStyle = gl;
    c.fillRect(-300, 1420, 1700, 320);

    // Samir corriendo por el asfalto delante de los coches hacia el portal, cubriéndose la cabeza
    // suelo=1680, alto=680 -> hombroY=1333, hombroI=sx-68, alcance max=190 px -> manoI [sx-50, 1152] (~182 px)
    const sx = p.entre(t, F.desde, 17.28, 990, 185, (u) => u);
    const sOp = 1 - p.rango(t, 17.12, 17.42);
    if (sOp > 0.02) {
      sombra(c, sx, 1690, 130, 0.3 * sOp);
      e.objeto(
        c,
        (c) =>
          p.persona(c, e, {
            x: sx,
            suelo: 1680,
            alto: 680,
            quien: SAMIR,
            pose: "corre",
            cara: "susto",
            mira: -1,
            ritmo: 1.35,
            t,
            sudor: true,
            manoI: [sx - 46, 1152],
          }),
        { opacidad: sOp },
      );
    }

    // Lluvia de arena brillante cayendo inclinada por delante de todo
    arenaLloviendo(c, t, { fuerza: 0.72 + 0.28 * arena, opacidad: 0.92 });
  });

  // Rótulo corto "FALLOUT" arriba a la izquierda (sin tapar la calle ni los subtítulos)
  const rotOp = p.visible(t, F.desde, 16.55, 0.16);
  if (rotOp > 0.01) {
    c.save();
    c.globalAlpha = rotOp;
    e.cifra(c, 275, 635, "FALLOUT", { tam: 62, papel: "#cce843" });
    c.restore();
  }

  // Reloj rojo marcando 2:00, late fuerte en «hours»
  const lateHoras = p.latido(t, HORAS + 0.08, 0.22);
  const seg = 120 - Math.floor(p.rango(t, ARENA, 17.75) * 1.1);
  reloj(c, 800, 635, formatoReloj(seg), {
    t,
    escala: 0.92 * (1 + 0.12 * lateHoras),
    late: 0.8 + 0.2 * lateHoras,
    alerta: true,
  });
}
