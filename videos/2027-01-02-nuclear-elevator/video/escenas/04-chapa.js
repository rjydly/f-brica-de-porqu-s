// «The cab stops between floors, and one thin metal wall is all that covers you.»
// Primero, el hueco en corte con la cabina clavada entre el piso 5 y el 4; luego la cámara entra a
// la chapa finísima como papel de aluminio, con Teo encogido detrás y flechas verdes empujándola.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, chapaFina, formatoReloj, huecoCorte, reloj } from "../comun.js";

export const empieza = "cab@5";
const F = voz.frase(5);
export const PARA = F.en("stops");
export const ENTRE = F.en("between");
export const CHAPA = F.en("thin");
export const CUBRE = F.en("covers");

export function pinta(c, t) {
  // Transición suave del corte general al primer plano de la chapa fina en «one thin metal wall»
  const entraChapa = p.suaviza(p.rango(t, F.en("one") - 0.15, CHAPA + 0.12));

  // Asentamiento de la cabina parada en medio del hueco (entre losa 5 y losa 4)
  const bote = 14 * p.latido(t, PARA + 0.08, 0.16) * Math.sin((t - PARA) * 28);
  const cabY = 880 + bote;

  if (entraChapa < 0.995) {
    const zoom = p.entre(t, F.en("one") - 0.25, CHAPA + 0.12, 1.0, 1.85, p.suaviza);
    const cx = p.entre(t, F.en("one") - 0.25, CHAPA + 0.12, 540, 680, p.suaviza);
    const cy = p.entre(t, F.en("one") - 0.25, CHAPA + 0.12, 1020, 1090, p.suaviza);

    c.save();
    c.globalAlpha = 1 - entraChapa;
    p.pantalla(c, { x: cx, y: cy, zoom }, () => {
      huecoCorte(c, t, {
        cabY,
        cabW: 340,
        cabH: 420,
        luzCab: 0.22,
        dentroCab: (cc, box) => {
          p.persona(cc, e, {
            x: box.x + box.w * 0.5,
            suelo: box.y + box.h - 14,
            alto: 300,
            quien: TEO,
            pose: "agachado",
            cara: "susto",
            mira: -0.5,
            t,
          });
        },
      });

      // Doble flecha en el hueco superior e inferior: ni arriba ni abajo
      const flechaU = p.llega(p.rango(t, ENTRE - 0.1, F.en("floors") + 0.15));
      if (flechaU > 0.02) {
        e.flecha(c, 285, 868, 285, 675, { u: flechaU, papel: "acento", grosor: 16 });
        e.flecha(c, 285, 1312, 285, 1502, { u: flechaU, papel: "acento", grosor: 16 });
        e.rotulo(c, 530, 815, "NO EXIT", {
          tam: 44,
          apunta: [310, 770],
          opacidad: p.visible(t, ENTRE + 0.08, F.en("one") - 0.05, 0.16),
        });
      }
    });
    c.restore();
  }

  // Primer plano de la chapa finísima como papel de aluminio, con Teo encogido a la izquierda
  if (entraChapa > 0.005) {
    c.save();
    c.globalAlpha = entraChapa;

    // Fondo: izquierda interior oscuro de cabina, derecha hueco verde radiactivo
    c.fillStyle = "#1c243b";
    c.fillRect(-100, -100, 760, 2200);
    const grVerde = c.createLinearGradient(580, 0, 1140, 0);
    grVerde.addColorStop(0, "#243b29");
    grVerde.addColorStop(0.5, "#3a5c32");
    grVerde.addColorStop(1, "#5c8c38");
    c.fillStyle = grVerde;
    c.fillRect(620, -100, 620, 2200);

    // Suelo interior de la cabina debajo de Teo
    c.fillStyle = "#3c435c";
    c.fillRect(-100, 1525, 740, 500);
    c.fillStyle = "#566180";
    c.fillRect(-100, 1515, 740, 18);

    // Pulso de las flechas verdes empujando la chapa desde fuera
    const flechasU = p.llega(p.rango(t, CHAPA + 0.02, CUBRE - 0.1));
    const empujar = t < 14.22 ? Math.abs(Math.sin(t * 3.8)) * flechasU * 14 : 4 * flechasU;

    // Teo encogido dentro de la cabina (x=285, suelo=1545, alto=820 -> cabeza top ~725)
    const cubierto = p.suaviza(p.rango(t, F.en("wall") - 0.1, CUBRE + 0.12));
    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: 285 - 12 * cubierto,
        suelo: 1545,
        alto: 820,
        quien: TEO,
        pose: ["agachado", "cubierto", cubierto],
        cara: cubierto > 0.45 ? "dolor" : "susto",
        mira: 0.9,
        miraY: 0.12,
        t,
        sudor: true,
      }),
    );

    // La lámina ondulada de aluminio finísimo en el centro-derecha (x=500..780)
    // con el canto brillante de 4 px y flechas verdes empujando desde la derecha
    chapaFina(c, t, {
      x: 500 - empujar,
      y: 720,
      w: 270,
      h: 810,
      ondulacion: t < 14.22 ? 1.35 : 0.45,
      flechas: flechasU,
    });

    // Etiqueta del grosor finísimo señalando el canto de 4 px
    const cantoX = 500 - empujar;
    if (t > CHAPA - 0.08) {
      e.rotulo(c, 340, 620, "THIN WALL", {
        tam: 44,
        apunta: [cantoX + 4, 780],
        opacidad: p.visible(t, CHAPA - 0.05, 14.47, 0.15),
      });
    }

    c.restore();
  }

  // Reloj rojo marcando 5:00 (entra de golpe en «cab» y baja despacio)
  const relS = p.rebota(p.rango(t, F.desde, F.desde + 0.24));
  const seg = 300 - Math.floor(p.rango(t, F.desde + 0.8, 14.45) * 3.1);
  reloj(c, 800, 635, formatoReloj(seg), {
    t,
    escala: 0.9 * relS,
    late: 0.9,
    alerta: true,
  });
}
