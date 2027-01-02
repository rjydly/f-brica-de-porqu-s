// «The blast can cut the power, and the brake, held open by electricity, slams shut.»
// Destello por la rendija de las puertas, sacudida, apagón; arriba se ve el mecanismo del freno
// sostenido abierto por su rayito amarillo hasta que en «slams» se cierra de golpe con chispa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, bolsas, cabina, penumbraCabina, pinzaFreno, sombra } from "../comun.js";

export const empieza = "blast@4";
const F = voz.frase(4);
export const DESTELLO = F.en("blast");
export const APAGON = F.en("power");
export const FRENO = F.en("brake");
export const ELECTRICIDAD = F.en("electricity");
export const CIERRA = F.en("slams");
export const CERRADO = F.en("shut");

export function pinta(c, t) {
  // Destello cálido redondo entrando por la rendija en «blast»
  const destello = p.latido(t, DESTELLO + 0.12, 0.24) * 1.15;

  // Luz del techo y botones mueren al llegar «power»
  const apaga = p.rango(t, APAGON - 0.12, APAGON + 0.22);
  const parpadeoMuerte = t < APAGON + 0.22 ? 0.22 * Math.sin(t * 48) * p.rango(t, DESTELLO + 0.15, APAGON - 0.05) : 0;
  const luz = p.limita(1 - 0.94 * apaga + parpadeoMuerte, 0.06, 1);
  const botonesEncendidos = p.limita(1 - apaga, 0, 1);

  // Pinza del freno: aparece en «brake», sostenida por electricidad hasta «slams»
  const muestraFreno = p.llega(p.rango(t, FRENO - 0.22, FRENO + 0.14));
  const electricidad = t < CIERRA ? p.llega(p.rango(t, FRENO + 0.06, FRENO + 0.35)) * (0.85 + 0.15 * p.latido(t, ELECTRICIDAD + 0.2, 0.45)) : 0;
  const cierre = p.llega(p.rango(t, CIERRA - 0.02, CIERRA + 0.09));
  const chispa = p.latido(t, CIERRA + 0.08, 0.16) * 1.3;

  // Sacudidas del edificio en «blast» y tirón seco hacia arriba en «slams»
  const tiembla = p.latido(t, DESTELLO + 0.18, 0.28);
  const tiron = p.latido(t, CIERRA + 0.08, 0.13);
  const frenoTironY = -28 * tiron;

  // La cabina sube hasta clavarse de golpe en «slams»
  const scrollY = 4800 + Math.min(t - F.desde, CIERRA - F.desde) * 460;

  p.pantalla(
    c,
    {
      x: 540 + (22 * tiembla + 12 * tiron) * Math.sin(t * 78),
      y: 960 + (12 * tiembla + 18 * tiron) * Math.cos(t * 64) + frenoTironY * 0.4,
      zoom: 1.0,
    },
    () => {
      // Cabina desplazada ligeramente abajo para dar sitio arriba al cutaway del freno
      c.save();
      c.translate(0, 140 + frenoTironY);
      cabina(c, t, {
        luz,
        destello: p.limita(destello, 0, 1),
        botonesEncendidos,
        alertaLuz: 0.08 + 0.18 * apaga,
        piso: "14",
        scrollY,
        barraY: 1220, // en pantalla = 1360
      });
      c.restore();

      // Bolsas tumbadas ligeramente en el fondo
      bolsas(c, 195, 1620 + frenoTironY, 0.85, { ang: -0.14 * cierre });

      // Teo: mira la rendija → se agarra a la barra con ambas manos al cerrarse el freno
      // x=400, suelo=1860, alto=980 -> hombroY=1360, hombroI=302, hombroD=498, alcance max=274 px
      const agarra = p.suaviza(p.rango(t, FRENO + 0.2, CIERRA + 0.08));
      const manoI = [p.mezcla(250, 210, agarra), p.mezcla(1465, 1360, agarra) + frenoTironY];
      const manoD = [p.mezcla(560, 678, agarra), p.mezcla(1465, 1360, agarra) + frenoTironY];
      const miraArriba = p.rango(t, FRENO - 0.1, FRENO + 0.3) * (1 - p.rango(t, CIERRA, CIERRA + 0.25));

      sombra(c, 400, 1860, 180, 0.25);
      e.objeto(c, (c) =>
        p.persona(c, e, {
          x: 400,
          suelo: 1860 + frenoTironY,
          alto: 980,
          quien: TEO,
          pose: ["quieto", "agachado", 0.28 * cierre],
          cara: t < DESTELLO + 0.15 ? "preocupado" : t < CIERRA - 0.05 ? "susto" : "grito",
          mira: p.mezcla(0.45, 0.12, miraArriba),
          miraY: p.mezcla(0.0, -0.82, miraArriba),
          t,
          sudor: t > APAGON,
          manoI,
          manoD,
        }),
      );

      // Penumbra azul oscura encima de Teo tras el apagón + fogonazo breve del destello
      penumbraCabina(c, luz, p.limita(destello, 0, 1));
    },
  );

  // Ventana de corte superior del mecanismo del freno (debajo de subtítulos: y 525..850)
  if (muestraFreno > 0.01) {
    const wy = 525;
    const wh = 325 * muestraFreno;
    const wx = 120;
    const ww = 840;
    c.save();
    // Marco industrial de acero oscuro
    e.objeto(c, (c) => {
      e.caja(c, wx - 12, wy - 12, ww + 24, wh + 24, 24, "#3b435c", { plano: true, grosor: 8 });
    });
    p.rectRedondo(c, wx, wy, ww, Math.max(10, wh), 16);
    c.clip();
    // Fondo oscuro del hueco encima de la cabina
    c.fillStyle = "#161d33";
    c.fillRect(wx, wy, ww, wh);
    // Cables tensos laterales
    c.strokeStyle = "#5c688a";
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(260, wy); c.lineTo(260, wy + 340);
    c.moveTo(820, wy); c.lineTo(820, wy + 340);
    c.stroke();

    // Pinza del freno enorme, abierta por su rayito hasta cerrarse en «slams»
    pinzaFreno(c, 540, wy + 165, 420, {
      cierre,
      electricidad,
      chispa,
      t,
    });

    // Rótulo corto "BRAKE" antes del cierre y "SHUT!" tras cerrarse
    if (t < CIERRA - 0.02) {
      e.rotulo(c, 165, wy + 78, "BRAKE", {
        tam: 42,
        opacidad: p.visible(t, FRENO + 0.08, CIERRA - 0.02, 0.14),
      });
    } else {
      const s = p.rebota(p.rango(t, CIERRA + 0.02, CIERRA + 0.25));
      c.save();
      c.translate(820, wy + 78);
      c.scale(s, s);
      e.cifra(c, 0, 0, "SHUT!", { tam: 56, papel: "acento" });
      c.restore();
    }
    c.restore();
  }
}
