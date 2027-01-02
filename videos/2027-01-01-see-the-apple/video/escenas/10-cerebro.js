// «It's not an illness. It's just one more way a brain can work.»
// Primer plano en el salón: Teo sonríe tranquilo, la tapa de su cabeza se abre revelando un cerebro sano junto a una pantalla apagada, y toma café.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, cabezaAbierta, destellos, salonFondo, taza } from "../comun.js";

export const empieza = "its@12";
const F12 = voz.frase(12);

export const NO = F12.en("not");
export const ENFERMEDAD = F12.en("illness");
export const JUSTO = F12.en("just");
export const MODO = F12.en("way");
export const CEREBRO = F12.en("brain");
export const FUNCIONA = F12.en("work");

const TEO_X = 560;
const TEO_SUELO = 2210;
const TEO_ALTO = 1320;

function selloNoEnfermedad(c, x, y, r, k) {
  if (k <= 0.02) return;
  e.objeto(c, (g) => {
    g.save();
    g.translate(x, y);
    g.scale(k, k);
    e.bola(g, 0, 0, r, "claro", { plano: true, grosor: 7 });
    // Cruz médica sencilla en el centro
    g.fillStyle = "#e03e52";
    p.rectRedondo(g, -r * 0.16, -r * 0.48, r * 0.32, r * 0.96, 8);
    g.fill();
    p.rectRedondo(g, -r * 0.48, -r * 0.16, r * 0.96, r * 0.32, 8);
    g.fill();
    // Señal de prohibido encima
    const anillo = (q) => {
      q.beginPath();
      q.arc(0, 0, r * 0.9, 0, Math.PI * 2);
      q.moveTo(-r * 0.64, -r * 0.64);
      q.lineTo(r * 0.64, r * 0.64);
    };
    g.lineCap = "round";
    anillo(g);
    g.lineWidth = 22;
    g.strokeStyle = e.color.contorno;
    g.stroke();
    anillo(g);
    g.lineWidth = 13;
    g.strokeStyle = e.color.mal;
    g.stroke();
    g.restore();
  });
}

export function pinta(c, t) {
  const abreU = p.suaviza(p.rango(t, F12.en("one") + 0.08, MODO + 0.22));
  const uShrug = p.visible(t, NO - 0.08, JUSTO + 0.1, 0.2);
  const uSip = p.suaviza(p.rango(t, CEREBRO - 0.05, FUNCIONA + 0.12)) * (1 - 0.45 * p.rango(t, FUNCIONA + 0.3, 33.1));
  const uBrainGlow = p.latido(t, CEREBRO + 0.08, 0.32) + 0.65 * p.latido(t, FUNCIONA + 0.05, 0.26);

  const encY = p.recorrido([
    [F12.desde - 0.1, 1020],
    [MODO - 0.1, 1020],
    [CEREBRO + 0.2, 1040],
    [33.21, 1040],
  ])(t);
  const zoom = p.recorrido([
    [F12.desde - 0.1, 1.0],
    [MODO - 0.1, 1.0],
    [CEREBRO + 0.2, 1.07],
    [33.21, 1.07],
  ])(t);

  p.pantalla(c, { x: 540, y: encY, zoom }, () => {
    // 1. Salón soleado detrás de Teo
    salonFondo(c, t, { suelo: 1620, luz: 1 });

    // 2. Suave halo cálido cuando la cabeza se abre
    if (abreU > 0.05) {
      const hr = 240 + 40 * Math.sin(t * 4.5);
      const gl = c.createRadialGradient(TEO_X, 1030, 40, TEO_X, 1030, hr);
      gl.addColorStop(0, p.alfa("#fff5a8", 0.36 * abreU));
      gl.addColorStop(1, "rgba(255,245,168,0)");
      c.fillStyle = gl;
      p.circulo(c, TEO_X, 1030, hr);
      c.fill();
    }

    // 3. Brazos relajados: izquierda encoge los hombros al decir «not an illness», derecha sube la taza humeante
    // Hombros: S_I = (428, 1537), S_D = (692, 1537); alcance máx = 0.28 * 1320 = 370 px
    const manoI = [
      p.mezcla(335, 315, uShrug),
      p.mezcla(1510 + 10 * Math.sin(t * 3.5), 1405, uShrug),
    ];
    const manoD = [
      p.mezcla(780, 725, uSip),
      p.mezcla(1465 + 8 * Math.sin(t * 3.8), 1410, uSip),
    ];

    const cara = t < MODO ? "feliz" : t < CEREBRO ? "contento" : "feliz";
    cabezaAbierta(
      c,
      {
        x: TEO_X,
        suelo: TEO_SUELO,
        alto: TEO_ALTO,
        quien: TEO,
        pose: "quieto",
        cara,
        mira: 0.15 - 0.12 * uSip,
        miraY: -0.08 * abreU,
        t,
        manoI,
        manoD,
        delante: (k, r) => {
          taza(k, r.manoD[0] + 18, r.manoD[1] + 66, 126, t, {
            giro: -0.08 * uSip,
            humo: 1,
            lado: 1,
          });
        },
      },
      t,
      { abre: abreU }
    );

    // 4. Icono de cruz médica tachada en «not an illness»
    if (t >= NO - 0.06 && t < JUSTO + 0.22) {
      const kPop =
        p.rebota(p.rango(t, NO - 0.06, ENFERMEDAD + 0.1)) *
        (1 - p.suaviza(p.rango(t, JUSTO - 0.04, JUSTO + 0.2)));
      selloNoEnfermedad(c, 560, 695, 82, Math.max(0, kPop));
    }

    // 5. Estrellitas suaves sobre el cerebro sano en «brain» / «work»
    if (abreU > 0.4) {
      destellos(c, 472, 960, 128, t, {
        n: 6,
        papel: "neutro",
        escala: p.limita(0.58 * abreU + 0.42 * uBrainGlow),
      });
    }
  });
}
