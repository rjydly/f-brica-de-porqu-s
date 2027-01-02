// «It feels like a metal bunker. You may only have minutes, and the box is a trap.»
// Teo se apoya tranquilo y sonriente; crecen placas gruesas de blindaje que luego se despegan como papel
// dejando ver la ciudad muy abajo; el reloj baja a 9:41 y en «trap» las paredes se vuelven transparentes.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, SUELO_CABINA, bolsas, cabina, formatoReloj, reloj, sombra } from "../comun.js";

export const empieza = "it@2";
const F2 = voz.frase(2);
const F3 = voz.frase(3);
export const BLINDAJE = F2.en("metal");
export const BUNKER = F2.en("bunker");
export const DIEZ = F3.en("only");
export const DESPEGA = F3.en("box");
export const TRAMPA = F3.en("trap");

export function pinta(c, t) {
  // Crecimiento de las placas gruesas en «metal bunker» y despegue como hojas en «box»
  const blindaje = p.rebota(p.rango(t, BLINDAJE - 0.14, BUNKER + 0.18), 1.3);
  const blindajeCae = p.suaviza(p.rango(t, DESPEGA - 0.28, TRAMPA - 0.04));

  // Ciudad lejana visible mientras las placas se despegan; luego desaparece al entrar el hueco oscuro
  const ciudad = p.visible(t, DESPEGA - 0.34, TRAMPA + 0.04, 0.22);
  const transparencia = p.recorrido([
    [F2.desde, 0],
    [DESPEGA - 0.3, 0],
    [DESPEGA + 0.18, 0.72],
    [TRAMPA + 0.16, 0.92],
    [6.91, 0.92],
  ])(t);

  // Sacudidas breves al encajar el blindaje y al revelarse la trampa
  const golpeBunker = p.latido(t, BUNKER + 0.02, 0.1);
  const golpeTrampa = p.latido(t, TRAMPA + 0.04, 0.13);

  const zoom = p.recorrido([
    [F2.desde, 1.18],
    [BUNKER + 0.1, 1.14],
    [DIEZ + 0.3, 1.08],
    [DESPEGA + 0.1, 0.98],
    [TRAMPA + 0.25, 0.92],
    [6.91, 0.92],
  ])(t);
  const camX = p.recorrido([
    [F2.desde, 470],
    [DESPEGA, 515],
    [TRAMPA + 0.25, 540],
    [6.91, 540],
  ])(t);
  const camY = p.recorrido([
    [F2.desde, 1020],
    [TRAMPA + 0.25, 995],
    [6.91, 995],
  ])(t);

  const piso = t < DIEZ ? "13" : "14";

  p.pantalla(
    c,
    {
      x: camX + (golpeBunker * 10 + golpeTrampa * 16) * Math.sin(t * 75),
      y: camY + (golpeBunker * 8 + golpeTrampa * 10) * Math.cos(t * 68),
      zoom,
    },
    () => {
      cabina(c, t, {
        luz: 1 - 0.32 * p.rango(t, TRAMPA - 0.1, TRAMPA + 0.25),
        blindaje: Math.max(0, blindaje),
        blindajeCae,
        ciudad,
        transparencia,
        alertaLuz: 0.14 + 0.22 * p.rango(t, TRAMPA - 0.1, TRAMPA + 0.2),
        piso,
        scrollY: 1450 + t * 500,
      });

      // Bolsas dejadas en el suelo de la cabina para mantener continuidad
      sombra(c, 225, 1650, 82, 0.24);
      bolsas(c, 225, 1460, 0.88, { ang: -0.05 + 0.03 * golpeBunker });

      // Teo: confiado (brazos en jarras, sonrisa de listillo) → duda → ojos enormes de pánico en «trap»
      const asusta = p.rango(t, TRAMPA - 0.2, TRAMPA + 0.18);
      const duda = p.rango(t, DIEZ + 0.4, DESPEGA + 0.1);
      const cara = t < DIEZ + 0.4 ? "listo" : t < TRAMPA - 0.15 ? "duda" : t < TRAMPA + 0.18 ? "susto" : "grito";
      const pose = t < DESPEGA + 0.25 ? "jarras" : ["jarras", "cabeza", p.suaviza(p.rango(t, DESPEGA + 0.25, TRAMPA + 0.12))];

      sombra(c, 455, SUELO_CABINA + 6, 175, 0.28);
      e.objeto(c, (c) =>
        p.persona(c, e, {
          x: 455,
          suelo: SUELO_CABINA,
          alto: 1040,
          quien: TEO,
          pose,
          cara,
          mira: p.mezcla(0.25, 0.85, asusta),
          miraY: p.mezcla(-0.08, 0.32 * duda + 0.15 * asusta, Math.max(duda, asusta)),
          t,
          sudor: asusta > 0.35,
        }),
      );
    },
  );

  // Etiqueta corta "TRAP" debajo del reloj al volverse transparente la cabina
  if (t > TRAMPA - 0.02) {
    const s = p.rebota(p.rango(t, TRAMPA - 0.02, TRAMPA + 0.24));
    c.save();
    c.translate(800, 810);
    c.scale(s, s);
    e.cifra(c, 0, 0, "TRAP!", { tam: 76, papel: "mal" });
    c.restore();
  }

  // Reloj rojo baja a 9:41 en «10 minutes» y sigue descontando
  const baja = p.cuenta(t, DIEZ - 0.12, DIEZ + 0.48, 598, 581);
  const tick = t > DIEZ + 0.55 ? Math.floor((t - (DIEZ + 0.55)) * 1.1) : 0;
  reloj(c, 800, 645, formatoReloj(baja - tick), {
    t,
    escala: 0.94 * (1 + 0.08 * p.latido(t, DIEZ + 0.05, 0.14)),
    late: 0.85 + 0.15 * asustaPulso(t),
    alerta: true,
  });
}

function asustaPulso(t) {
  return p.rango(t, TRAMPA - 0.15, TRAMPA + 0.1);
}
