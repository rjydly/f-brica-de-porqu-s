// Los efectos de sonido: cada uno en lo que se mueve, en su fotograma (guia/sonido.md).
import { voz } from "#voz";
import { CAJA2, CAJA4, CHRISTMAS } from "./video/escenas/01-gancho.js";
import { HILOS, SELLO, FOCO } from "./video/escenas/02-pizarra.js";
import { STEP1, HOJA, DIA24 } from "./video/escenas/03-calendario.js";
import { SACA, URGENT, RENO, BUZZ } from "./video/escenas/04-alertas.js";
import { STEP2, CAJA_CAE, ROLLO } from "./video/escenas/05-preparados.js";
import { TAPE, CAJAS_T as CAJAS_PIRAMIDE } from "./video/escenas/06-envolver.js";
import {
  STEP3,
  TOP as TOP_BALDA,
  SALTO as SALTO_ESTANTE,
  B0,
  B1,
  B2,
  B3,
  HEART,
} from "./video/escenas/07-estanteria.js";
import { STEP4, DESCUELGA, CHECK, POINTY, HAT } from "./video/escenas/08-gorro.js";
import { HOLIDAY, FITS, GLOVE } from "./video/escenas/09-puesto.js";
import { UNTIL, ABRE, CUADERNO } from "./video/escenas/10-cuaderno.js";
import { SILBATO, NAUGHTY } from "./video/escenas/11-taller.js";
import { SHORT, JOKES, TOP } from "./video/escenas/12-lista.js";
import { SALTO, LAND, NIGHT, STARTS } from "./video/escenas/13-trineo.js";

const lista = [];
const suena = (sonido, t, op = {}) => lista.push({ sonido, t, ...op });
const f = (n) => voz.frase(n);

// 1 · el gancho: caen las cajas de regalo y la caja gigante de «Christmas»
suena("zas", 0.05, { nivel: -17, que: "la cámara empuja hacia los dos amigos" });
suena("golpe", CAJA2 + 0.02, { nivel: -15, tono: 1.1, que: "caen las cajas de regalo" });
suena("golpe", CAJA4 + 0.02, { nivel: -15, tono: 0.95, que: "se apilan más cajas" });
suena("golpe-grave", CHRISTMAS, { nivel: -7, que: "la caja gigante cae ante Toby" });
suena("pop", CHRISTMAS + 0.02, { nivel: -13, que: "rebota la caja gigante" });
suena("chispa", CHRISTMAS + 0.48, { nivel: -15, que: "destellos del golpe" });

// 2 · la pizarra de investigación
suena("papel", f(2).desde + 0.1, { nivel: -14, que: "se desenrolla la pizarra de corcho" });
suena("desliza", HILOS + 0.02, { nivel: -15, tono: 1.4, que: "se trazan los hilos rojos" });
suena("golpe", SELLO + 0.05, { nivel: -12, tono: 1.15, que: "estampa el sello SECRET" });
suena("chispa", FOCO + 0.09, { nivel: -15, que: "brilla la foto del taller" });

// 3 · el calendario de diciembre
suena("pop", STEP1 + 0.1, { nivel: -14, que: "aparece la placa STEP 1" });
suena("papel", HOJA - 0.05, { nivel: -13, que: "pasa la hoja de NOV a DEC" });
suena("desliza", DIA24 - 0.07, { nivel: -14, tono: 1.3, que: "el rotulador rodea el 24" });
suena("pop", DIA24 + 0.35, { nivel: -13, que: "aparece la cifra DEC 24!" });
suena("chispa", DIA24 + 0.75, { nivel: -16, que: "brilla el día marcado" });

// 4 · las alertas de reno en la cena
suena("pop", SACA + 0.05, { nivel: -12, que: "Toby saca el móvil gigante" });
suena("aviso", URGENT + 0.12, { nivel: -15, que: "llega el primer aviso URGENT" });
suena("pop", RENO + 0.03, { nivel: -11, que: "salta la burbuja REINDEER" });
suena("tic", RENO + 0.5, { nivel: -17, tono: 1.3, que: "el móvil vibra sin parar" });
suena("pop", BUZZ + 0.04, { nivel: -12, que: "salta la burbuja ALERT!" });
suena("chispa", BUZZ + 0.45, { nivel: -16, que: "destellos de las alertas" });

// 5 · listos para envolver
suena("pop", STEP2 + 0.08, { nivel: -14, que: "aparece la placa STEP 2" });
suena("golpe", STEP2 + 0.18, { nivel: -13, que: "cae la primera caja vacía" });
suena("golpe", CAJA_CAE + 0.18, { nivel: -13, tono: 1.15, que: "cae la segunda caja" });
suena("papel", ROLLO + 0.35, { nivel: -14, que: "se desenrolla el papel de regalo" });

// 6 · la cinta y la pirámide de regalos
suena("roce", f(6).desde + 0.25, { nivel: -16, que: "Bruno lucha con la cinta" });
suena("impulso", TAPE + 0.4, { nivel: -12, tono: 0.9, que: "cae enredado en la cinta" });
for (const i of [0, 2, 4, 6, 8]) {
  suena("pop", CAJAS_PIRAMIDE[i] + 0.1, { nivel: -14, tono: 1 + i * 0.06, que: i === 0 ? "Toby apila los regalos a velocidad de fábrica" : undefined });
}
suena("chispa", CAJAS_PIRAMIDE[9] + 0.2, { nivel: -15, que: "remate brillante de la pirámide" });

// 7 · la balda más alta
suena("pop", STEP3 + 0.08, { nivel: -14, que: "aparece la placa STEP 3" });
suena("zas", TOP_BALDA - 0.24, { nivel: -17, que: "la cámara sube a la balda superior" });
suena("muelle", SALTO_ESTANTE - 0.3, { nivel: -12, que: "Toby salta sin llegar" });
suena("golpe", SALTO_ESTANTE + 0.34, { nivel: -13, tono: 1.1, que: "aterriza orgulloso" });
suena("pop", B0 + 0.02, { nivel: -14, que: "burbuja del tren" });
suena("pop", B1 + 0.04, { nivel: -14, tono: 1.15, que: "burbuja del oso" });
suena("pop", B2 + 0.04, { nivel: -14, tono: 1.1, que: "burbuja del robot" });
suena("pop", B3 + 0.02, { nivel: -14, tono: 1.2, que: "burbuja de los patines" });
suena("chispa", HEART + 0.05, { nivel: -15, que: "el corazón de «by heart»" });

// 8 · el gorro puntiagudo bajo la lupa
suena("pop", STEP4 + 0.08, { nivel: -14, que: "aparece la placa STEP 4" });
suena("roce", DESCUELGA + 0.15, { nivel: -15, que: "baja el gorro de tela a la consola" });
suena("pop", CHECK - 0.15, { nivel: -14, que: "aparece la lupa gigante" });
suena("zas", POINTY + 0.03, { nivel: -16, que: "la lupa se acerca a la punta" });
suena("pop", POINTY + 0.48, { nivel: -13, que: "rótulo POINTY!" });
suena("chispa", HAT + 0.3, { nivel: -16, que: "brilla la punta del gorro" });

// 9 · el gorro le encaja perfecto
suena("chispa", HOLIDAY - 0.2, { nivel: -16, que: "brillan los adornos flotantes" });
suena("roce", FITS - 0.16, { nivel: -14, que: "el gorro vuela hacia su cabeza" });
suena("pop", FITS + 0.24, { nivel: -10, que: "el gorro se encaja de golpe" });
suena("campana", FITS + 0.64, { nivel: -13, que: "le queda perfecto y el fondo vira a oro" });
suena("pop", GLOVE + 0.06, { nivel: -13, que: "rótulo FITS!" });
suena("chispa", GLOVE + 0.5, { nivel: -15, que: "destello del guiño" });

// 10 · el baúl y el cuaderno dorado
suena("roce", f(11).desde + 0.24, { nivel: -16, que: "Bruno asoma con sigilo tras el sofá" });
suena("desliza", UNTIL - 0.23, { nivel: -17, que: "se arrastra hasta el baúl" });
suena("madera", ABRE + 0.05, { nivel: -12, que: "se abre la tapa del baúl" });
suena("chispa", ABRE + 0.5, { nivel: -14, que: "sale el haz dorado" });
suena("papel", CUADERNO + 0.06, { nivel: -13, que: "se abre el cuaderno dorado" });
suena("chispa", CUADERNO + 0.51, { nivel: -15, que: "el cuaderno brilla abierto" });

// 11 · el taller del Polo Norte
suena("tic", f(12).desde + 0.19, { nivel: -18, que: "la cinta transportadora avanza" });
suena("madera", f(12).desde + 0.69, { nivel: -16, que: "los martillos de los elfos" });
suena("tic", f(12).desde + 1.19, { nivel: -18, tono: 1.2 });
suena("pitido", SILBATO + 0.05, { nivel: -11, tono: 1.3, que: "Toby pita con el silbato" });
suena("madera", SILBATO + 0.65, { nivel: -16, tono: 1.15, que: "los elfos martillean más rápido" });
suena("papel", NAUGHTY - 0.03, { nivel: -13, que: "se despliega la NAUGHTY LIST" });
suena("chispa", NAUGHTY + 0.42, { nivel: -14, que: "brilla el pergamino" });

// 12 · YOU, arriba de la lista
suena("papel", f(13).desde + 0.2, { nivel: -13, que: "aparece el pergamino gigante" });
suena("pop", SHORT + 0.1, { nivel: -13, que: "burbuja de la regla de los chistes" });
suena("crac", JOKES + 0.15, { nivel: -12, que: "la cruz roja tacha la regla" });
suena("boom", TOP + 0.05, { nivel: -7, que: "estalla YOU en letras rojas gigantes" });
suena("pop", TOP + 0.07, { nivel: -13 });
suena("latido", TOP + 0.55, { nivel: -16, que: "Bruno paralizado con las manos en la cabeza" });

// 13 · el salto al trineo volador
suena("tic", f(14).desde + 0.28, { nivel: -17, tono: 0.85, que: "Toby corre por el balcón" });
suena("tic", f(14).desde + 0.73, { nivel: -17, tono: 1.05 });
suena("muelle", SALTO - 0.06, { nivel: -12, que: "salta la barandilla" });
suena("golpe", LAND + 0.08, { nivel: -12, que: "aterriza sentado en el trineo" });
suena("clic", NIGHT + 0.05, { nivel: -14, que: "se pone las gafas de sol" });
suena("pop", NIGHT + 0.5, { nivel: -14, que: "caen regalos del trineo" });
suena("sube", STARTS + 0.5, { nivel: -12, que: "el trineo despega hacia la luna" });
suena("campana", STARTS + 1.04, { nivel: -13, que: "final mágico entre la nieve" });

export default lista;
