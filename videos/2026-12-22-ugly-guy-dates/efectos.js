// Los efectos de sonido: cada uno en lo que se mueve, en su fotograma (guia/sonido.md).
import { voz } from "#voz";
import { GIRO, QUIETO } from "./video/escenas/01-puerta.js";
import { LISTO } from "./video/escenas/02-peina.js";
import { CHOF, SOLO } from "./video/escenas/03-charco.js";
import { CORTES, MAL, POSES } from "./video/escenas/04-mandibula.js";
import { DIEZ, UNE } from "./video/escenas/05-cinta.js";
import { FRENA, HUYE, TODOS } from "./video/escenas/06-frena.js";
import { NOS } from "./video/escenas/07-no.js";
import { SELLOS, SUSURROS } from "./video/escenas/08-rumor.js";
import { ARRIBA, CAE, TROPIEZA } from "./video/escenas/09-tropieza.js";
import { ENTRAN, HABLAN } from "./video/escenas/10-llegan.js";
import { BAJA, ENCIENDE } from "./video/escenas/11-palanca.js";
import { AMOR, CORTES as SITIOS, MIEDO } from "./video/escenas/12-otravez.js";
import { SALE } from "./video/escenas/13-aparece.js";
import { CONGA, GUARDA, RIE } from "./video/escenas/14-conga.js";
import { BAILAN, FILAS, ROMPE } from "./video/escenas/15-muro.js";
import { HARTO, POSAS, VASE } from "./video/escenas/16-espejo.js";

const lista = [];
const suena = (sonido, t, op = {}) => lista.push({ sonido, t, ...op });
const f = (n) => voz.frase(n);

suena("zas", 0.25, { nivel: -11, que: "el grupo pasa corriendo" }); suena("impulso", GIRO + 0.15, { nivel: -11, que: "lo hacen girar" }); suena("zas", GIRO + 0.5, { nivel: -14, tono: 1.2 }); suena("baja", QUIETO + 0.3, { nivel: -14, que: "se queda solo" });
for (let i = 0; i < 6; i++) suena("roce", f(2).desde + 0.15 + i * 0.26, { nivel: -14, tono: i % 2 ? 1.25 : 1.05, que: i ? undefined : "el peine" });
suena("chispa", LISTO + 0.05, { nivel: -12, que: "peinado perfecto" });
suena("zas-largo", f(2).en("still"), { nivel: -12, que: "pasa el taxi" }); suena("aplasta", CHOF + 0.02, { nivel: -7, que: "el charco, encima" }); suena("gota", CHOF + 0.3, { nivel: -12 }); suena("gota", SOLO + 0.2, { nivel: -13, tono: 0.8, que: "chorrea" }); suena("gota", SOLO + 0.5, { nivel: -15, tono: 1.1 });
suena("chispa", f(3).desde + 0.3, { nivel: -14, que: "brilla la mandíbula" }); CORTES.forEach((T, i) => suena("pop", T, { nivel: -10, tono: 1 + 0.12 * i, que: "revienta un globo" })); POSES.forEach((T, i) => suena("clic", T + 0.08, { nivel: -13, tono: 1 + 0.1 * i, que: "otra pose" })); suena("golpe-grave", MAL + 0.04, { nivel: -7, que: "la bola le cae encima" }); suena("cristal", MAL + 0.12, { nivel: -13 }); suena("error", MAL + 0.35, { nivel: -13 });
for (let i = 0; i < 3; i++) suena("tic", f(5).desde + 0.25 + i * 0.3, { nivel: -16, que: i ? undefined : "la cinta" }); suena("aplasta", UNE + 0.1, { nivel: -10, que: "los dos seises chocan" }); suena("campana", UNE + 0.35, { nivel: -14 }); suena("desliza", DIEZ + 0.15, { nivel: -13, que: "llega el diez" }); suena("muelle", DIEZ + 0.45, { nivel: -12, que: "los demás saltan" });
suena("zas", f(5).en("avoid"), { nivel: -13, que: "Nora corre" }); suena("roce", FRENA, { nivel: -9, tono: 1.4, que: "frena en seco" }); suena("impulso", HUYE + 0.2, { nivel: -11, que: "huye" }); suena("zas", TODOS + 0.35, { nivel: -12, que: "y los demás" }); suena("zas", TODOS + 0.6, { nivel: -14, tono: 1.2 });
NOS.forEach((T, i) => suena("golpe", T + 0.01, { nivel: i === 2 ? -8 : -11, tono: 0.85 + 0.08 * i, que: "cae un NO" }));
SUSURROS.forEach((T, i) => suena("pop", T + 0.06, { nivel: -15, tono: 1 + 0.08 * i, que: "pasa el rumor" })); suena("zas-largo", SELLOS[0] - 0.6, { nivel: -16 }); SELLOS.forEach((T, i) => suena("golpe", T + 0.02, { nivel: -7, tono: i ? 0.9 : 1.05, que: "el sello" }));
suena("madera", TROPIEZA + 0.03, { nivel: -8, que: "tropieza" }); suena("golpe", CAE + 0.04, { nivel: -10, que: "cae de barriga" }); suena("desliza", CAE + 0.25, { nivel: -13 }); suena("confeti", ARRIBA, { desde: "inicio", nivel: -11, que: "se levanta" });
suena("bien", f(9).desde + 0.5, { nivel: -15, que: "saluda" }); ENTRAN.forEach((T, i) => suena("zas", T + 0.12, { nivel: -14, tono: 1 + 0.07 * i, que: "llega otro" })); suena("cristal", HABLAN + 0.15, { nivel: -14, que: "brindan" });
suena("roce", f(10).desde + 0.25, { nivel: -16 }); suena("metal", BAJA + 0.08, { nivel: -8, que: "la palanca" }); suena("chispazo", ENCIENDE + 0.04, { nivel: -12, que: "se enciende" }); suena("oleada", ENCIENDE + 0.35, { nivel: -11, que: "la onda" });
suena("muelle", SITIOS[0] + 0.5, { nivel: -11, que: "Nora salta del susto" }); suena("zas", SITIOS[1] + 0.05, { nivel: -13, que: "otro sitio" }); suena("pop", SITIOS[1] + 0.24, { nivel: -12, que: "asoma" }); suena("zas", SITIOS[2] + 0.05, { nivel: -13 }); suena("baja", MIEDO + 0.15, { nivel: -12, que: "baja el miedo" }); suena("latido", SITIOS[3] + 0.1, { nivel: -12, que: "el flechazo" }); suena("sube", AMOR, { nivel: -12, que: "sube la atracción" }); suena("latido", AMOR + 0.35, { nivel: -11 });
SALE.forEach((T, i) => suena(i === 2 ? "impulso" : "pop", T + 0.06, { nivel: i === 2 ? -9 : -10, tono: 1 + 0.1 * i, que: "aparece" }));
suena("clic", f(13).en("pose") + 0.08, { nivel: -14, que: "pose" }); suena("clic", f(13).en("wall") + 0.08, { nivel: -14, tono: 1.15 }); suena("papel", GUARDA + 0.05, { nivel: -13, que: "abraza la chaqueta" }); suena("zas-largo", CONGA, { nivel: -12, que: "se abre el plano" }); suena("confeti", CONGA + 0.3, { desde: "inicio", nivel: -12, que: "la conga" }); suena("zas", RIE + 0.25, { nivel: -10, que: "le roba la chaqueta" });
for (let i = 0; i < 3; i++) suena("golpe", CONGA + 0.75 + i * 0.35, { nivel: -16, tono: 1.3, que: i ? undefined : "pasos de baile" });
FILAS.forEach((T, i) => suena("madera", T, { nivel: -13, tono: 0.62 + 0.05 * i, que: i ? undefined : "se apilan los ladrillos" })); suena("boom", ROMPE + 0.02, { nivel: -6, que: "atraviesa el muro" }); suena("crac", ROMPE + 0.08, { nivel: -11 }); suena("confeti", BAILAN, { desde: "inicio", nivel: -13, que: "bailan todos" });
POSAS.forEach((T, i) => suena("clic", T + 0.08, { nivel: -13, tono: 1 + 0.1 * i, que: "otra pose" })); suena("baja", HARTO + 0.1, { nivel: -14, que: "el reflejo bosteza" }); suena("zas", VASE + 0.2, { nivel: -11, que: "el reflejo se va" }); suena("muelle", VASE + 0.35, { nivel: -11, que: "Bruno se asusta" });

export default lista;
