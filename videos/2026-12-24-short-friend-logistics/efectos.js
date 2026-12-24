// Los efectos de sonido: cada uno en lo que se mueve, en su fotograma (guia/sonido.md).
import { SALTO, SILLA, CHRISTMAS, ESCAPA } from "./video/escenas/01-cena.js";
import { DESPLIEGA, MARCAS, PEOR } from "./video/escenas/02-casillas.js";
import { SIGN1, FREEZE, TARJETA, MAPA, CASAS } from "./video/escenas/03-bar.js";
import { SIGN2, ROLLO, RELOJ, CINTA, PELO } from "./video/escenas/04-envuelve.js";
import { TERMINA_9, LAZO_CAE, LAZO_ABRE as LAZO_ABRE_5 } from "./video/escenas/05-rapido.js";
import { SIGN3, PARA, NUBE, UNO, FLASH } from "./video/escenas/06-jefe.js";
import { SIGN4, RISAS, ALTURA, QUIETO, SONRIE, ESCRIBE } from "./video/escenas/07-cocina.js";
import { SALTO_1, REBOTE, SALTO_GRANDE, ATERRIZA, UNTIL, DEC25 } from "./video/escenas/08-amanecer.js";
import { POP_FAMILIA, BRILLA_LAZO, LAZO_ABRE as LAZO_ABRE_9 } from "./video/escenas/09-regalos.js";
import { TAPA_SUBE, POOF_CARBON, CARBON_SALE } from "./video/escenas/10-carbon.js";
import { LISTA_SALE, ENVUELVE, FECHA, HORA } from "./video/escenas/11-lista.js";
import { FIRMA, DESLIZA_HOJA, SONRISA_FINAL } from "./video/escenas/12-despacho.js";
import { OFRECE, SUSPIRO, TACHA } from "./video/escenas/13-perdon.js";

const lista = [];
const suena = (sonido, t, op = {}) => lista.push({ sonido, t, ...op });

// 1 · la cena: Sam se escapa por la ventana
suena("golpe", SILLA + 0.2, { nivel: -13, que: "la silla cae al suelo" });
suena("impulso", 0.8, { nivel: -7, que: "Sam se lanza por la ventana con la mochila" });
suena("papel", 1.05, { nivel: -17, que: "la servilleta queda flotando" });
suena("muelle", CHRISTMAS + 0.02, { nivel: -15, que: "bota el pompón del gorro verde" });
suena("golpe", ESCAPA + 0.04, { nivel: -12, que: "desaparece tras el tejado" });

// 2 · la hoja con cuatro casillas
suena("papel", DESPLIEGA + 0.1, { nivel: -13, que: "Teo despliega la hoja" });
MARCAS.forEach((m, i) => suena("clic", m + 0.06, { nivel: i === 2 ? -15 : -14, tono: 1 - i * 0.1, que: i === 0 ? "se marcan las tres primeras casillas" : undefined }));
suena("error", PEOR + 0.02, { nivel: -12, que: "la cuarta casilla se pone roja" });
suena("golpe", PEOR + 0.24, { nivel: -15, tono: 1.2, que: "sello WORST" });

// 3 · el bar: la tarjeta y el mapa
suena("clic", SIGN1 + 0.15, { nivel: -15, que: "placa SIGN 1" });
suena("clic", FREEZE, { nivel: -14, que: "el vaso se queda congelado en el aire" });
suena("zas", 9.0, { desde: "inicio", nivel: -17, tono: 0.9, que: "la cámara entra al macro de Sam" });
suena("pop", TARJETA, { nivel: -12, que: "salta la tarjeta LOGISTICS" });
suena("zas", 10.5, { desde: "inicio", nivel: -16, tono: 0.75, que: "la cámara se abre de golpe" });
suena("papel", MAPA + 0.04, { nivel: -12, que: "el mapa del mundo se despliega tras él" });
suena("tic", CASAS + 0.06, { nivel: -17, que: "las casitas se encienden en oleadas" });
suena("tic", CASAS + 0.36, { nivel: -16, tono: 1.1 });
suena("tic", CASAS + 0.66, { nivel: -16, tono: 0.95 });

// 4 · envolver un regalo junto a Sam
suena("clic", SIGN2 + 0.15, { nivel: -15, que: "placa SIGN 2" });
suena("desliza", ROLLO + 0.05, { nivel: -12, que: "el rollo de papel se desenrolla solo" });
suena("tic", 14.3, { nivel: -17, que: "el tubo rueda por la alfombra" });
suena("clic", RELOJ + 0.04, { nivel: -14, que: "placa 40 min" });
suena("tic", 15.7, { nivel: -17, que: "el reloj gira como un loco" });
suena("tic", 16.0, { nivel: -16, tono: 1.15 });
suena("roce", CINTA - 0.14, { nivel: -12, que: "la cinta le da vueltas alrededor" });
suena("clic", PELO, { nivel: -13, que: "la cinta se le queda pegada en el pelo" });

// 5 · nueve segundos y el lazo
suena("zas", 17.92, { nivel: -15, tono: 1.35, que: "las manos de Sam son un borrón" });
suena("zas", 18.12, { nivel: -16, tono: 1.2 });
suena("metal", TERMINA_9, { nivel: -11, que: "la aguja del cronómetro se clava en el 9" });
suena("pitido", TERMINA_9 + 0.12, { nivel: -13, que: "el cronómetro marca 9 segundos" });
suena("roce", LAZO_CAE + 0.3, { nivel: -16, que: "el lazo dorado cae sobre la caja" });
suena("chispa", LAZO_ABRE_5 + 0.08, { nivel: -13, que: "el lazo se abre como una flor" });
suena("campana", 19.75, { nivel: -14, que: "el regalo queda perfecto" });

// 6 · el jefe en la nube de pensamiento
suena("clic", SIGN3 + 0.16, { nivel: -15, que: "placa SIGN 3" });
suena("roce", PARA + 0.06, { nivel: -12, que: "Sam se para en seco y resopla vaho" });
suena("pop", NUBE - 0.12, { nivel: -13, que: "le nace la nube de pensamiento" });
suena("clic", UNO + 0.06, { nivel: -14, que: "aparece el calendario de una sola casilla" });
suena("confeti", FLASH + 0.04, { nivel: -12, que: "focos y confeti para el jefe" });

// 7 · la broma de la altura y la libreta
suena("clic", SIGN4 + 0.15, { nivel: -15, que: "placa SIGN 4" });
suena("pop", RISAS + 0.03, { nivel: -16, que: "saltan las risas HA HA" });
suena("pop", RISAS + 0.26, { nivel: -16, tono: 1.15 });
suena("pop", ALTURA - 0.08, { nivel: -15, tono: 0.9 });
suena("madera", ALTURA + 0.06, { nivel: -12, que: "la regla marca la altura sobre su cabeza" });
suena("zas", 28.15, { nivel: -17, tono: 0.9, que: "la cámara entra al macro de Sam" });
suena("baja", QUIETO - 0.25, { nivel: -16, tono: 0.75, que: "la luz baja y todo se queda quieto" });
suena("papel", SONRIE + 0.06, { nivel: -14, que: "saca la libreta verde" });
suena("desliza", ESCRIBE + 0.1, { nivel: -13, tono: 1.3, que: "escribe un renglón a toda velocidad sin mirarnos" });

// 8 · la mañana del 25
suena("madera", SALTO_1 + 0.02, { nivel: -14, que: "Teo baja saltando la escalera" });
suena("madera", REBOTE + 0.05, { nivel: -14, tono: 1.1 });
suena("muelle", SALTO_GRANDE + 0.02, { nivel: -10, que: "salta los dos últimos escalones con los brazos abiertos" });
suena("chispa", 33.05, { nivel: -14, que: "destellos de emoción en el salto" });
suena("golpe", ATERRIZA + 0.04, { nivel: -11, que: "aterriza ante el árbol" });
suena("baja", UNTIL + 0.15, { nivel: -17, tono: 0.7, que: "la luz cálida se enfría" });
suena("papel", 34.95, { nivel: -15, que: "se desprende la hoja del 24" });
suena("clic", DEC25 + 0.05, { nivel: -13, que: "el calendario marca DEC 25" });

// 9 · el regalo con el lazo más bonito
POP_FAMILIA.forEach((tp, i) => suena("pop", tp + 0.05, { nivel: -15 - (i % 2), tono: 0.9 + i * 0.12, que: i === 0 ? "la familia abre sus regalos" : undefined }));
suena("chispa", BRILLA_LAZO + 0.05, { nivel: -13, que: "aura dorada tras el regalo de Teo" });
suena("chispa", LAZO_ABRE_9 + 0.06, { nivel: -13, que: "el mismo lazo se abre como una flor" });
suena("campana", LAZO_ABRE_9 + 0.33, { nivel: -14, que: "el lazo más bonito de todos" });

// 10 · el carbón
suena("roce", TAPA_SUBE + 0.15, { nivel: -15, que: "levanta la tapa" });
suena("pop", POOF_CARBON, { nivel: -7, que: "la nube negra estalla en su cara" });
suena("crac", CARBON_SALE + 0.02, { nivel: -14, que: "aparece el trozo de carbón" });
suena("error", CARBON_SALE + 0.29, { nivel: -12, que: "la cara de ilusión se le cae" });
suena("tic", 43.4, { nivel: -17, que: "le caen los tiznes" });

// 11 · la lista interminable
suena("desliza", LISTA_SALE + 0.03, { nivel: -12, que: "la tira de papel sale de la caja sin parar" });
suena("roce", ENVUELVE - 0.28, { nivel: -12, que: "la lista cruza la alfombra y empieza a envolverlo" });
suena("papel", 45.88, { nivel: -14, que: "tarjeta con el chiste, la fecha y la hora" });
suena("clic", FECHA + 0.05, { nivel: -15, que: "se ilumina la columna DATE" });
suena("clic", HORA + 0.05, { nivel: -14, tono: 1.1, que: "se ilumina la columna TIME" });

// 12 · el despacho: Santa firma, Sam escribe
suena("desliza", FIRMA - 0.02, { nivel: -12, tono: 1.2, que: "el guante rojo firma sin mirar" });
suena("papel", DESLIZA_HOJA + 0.04, { nivel: -13, que: "aparta la hoja firmada" });
suena("zas-largo", 49.85, { desde: "inicio", nivel: -16, que: "la cámara se abre y revela el despacho" });
suena("tic", 50.3, { nivel: -17, que: "la pluma de Sam no para de escribir" });
suena("chispa", SONRISA_FINAL + 0.15, { nivel: -13, que: "Sam nos mira con la sonrisa de la cocina" });

// 13 · el perdón en la nieve
suena("roce", OFRECE + 0.08, { nivel: -14, que: "Teo le ofrece el regalo pésimo" });
suena("aplasta", SUSPIRO + 0.1, { nivel: -13, tono: 0.6, que: "Sam suspira una nube de vaho" });
suena("clic", TACHA + 0.03, { nivel: -12, que: "tacha un renglón de la libreta" });
suena("bien", TACHA + 0.22, { nivel: -13, que: "tacha el chiste: perdón concedido" });
suena("campana", 54.4, { nivel: -16, que: "final en la nieve" });

export default lista;
