// Efectos de sonido de POWER LINE ON CAR? NEVER STEP OUT.
// Solo usa grabaciones reales de sonidos/, colocadas en los momentos exportados por cada escena y en voz.frase(n).en().
import { voz } from "#voz";
import { QUIEBRE, IMPACTO, GOLPE_COCHE } from "./video/escenas/01-cae.js";
import { EQUIS, STEP, MUERTO } from "./video/escenas/02-no-salgas.js";
import { OLVIDA, PERSONA } from "./video/escenas/03-persona.js";
import { SMART, VE, ELECTRICIDAD } from "./video/escenas/04-corriente.js";
import { V_BAJO, V_ALTO, LEJOS, V_120 } from "./video/escenas/05-voltios.js";
import { VIVO as VIVO_CAR, TOCA, TOCA_CAR, SUELO_GOLPE, CAMINO } from "./video/escenas/06-camino.js";
import { EXPANDE, PIE35, COCHES3, MOJADO } from "./video/escenas/07-anillos.js";
import { DESVANECE, PASO, PUENTE, PARA as PARA_HEART, CORAZON } from "./video/escenas/08-paso.js";
import { QUEDATE, N911 } from "./video/escenas/09-llama.js";
import { FUEGO, SALTA, ATERRIZA, JUNTOS, DESLIZA } from "./video/escenas/10-salta.js";
import { QUIETO, VIVO as VIVO_REVIVE, SEGUNDOS } from "./video/escenas/11-revive.js";
import { AMAS, GRITA, PARA as PARA_NORA, VICTIMA } from "./video/escenas/12-frena.js";
import { DESABROCHA, ANTES, PARA as PARA_COCHE } from "./video/escenas/13-cinturon.js";

const lista = [];
const suena = (sonido, t, op = {}) => lista.push({ sonido, t, ...op });
const f = (n) => voz.frase(n);

// 1 · cae el poste y el cable golpea el techo del coche (gancho)
suena("crac", QUIEBRE + 0.08, { nivel: -12, tono: 0.85, que: "se quiebra el poste de madera" });
suena("golpe-grave", IMPACTO, { nivel: -7, que: "el cable golpea el techo del coche" });
suena("chispazo", IMPACTO + 0.02, { nivel: -10, tono: 1.05, que: "chispas al impactar el cable" });
suena("chispazo", GOLPE_COCHE + 0.12, { nivel: -15, tono: 1.25, que: "arcos eléctricos en el capó" });

// 2 · equis roja frena a Teo y el cable parece apagado
suena("error", EQUIS + 0.10, { nivel: -11, que: "cae la equis roja" });
suena("golpe", STEP + 0.25, { nivel: -14, tono: 1.15, que: "Teo retrocede hacia el asiento" });
suena("roce", f(2).en("even") + 0.05, { nivel: -17, tono: 0.8, que: "la cámara apunta al cable" });
suena("baja", MUERTO, { nivel: -15, tono: 0.85, que: "el cable queda inmóvil y silencioso" });

// 3 · la carretera se abre y Nora aparece corriendo como silueta
suena("roce", f(3).en("almost") + 0.12, { nivel: -17, tono: 0.9, que: "la carretera se abre" });
suena("clic", OLVIDA, { nivel: -14, que: "se remarca la silueta de Nora" });
suena("pop", PERSONA, { nivel: -11, tono: 1.05, que: "brota el signo de interrogación" });

// 4 · desde dentro, Teo acerca la mano al pestillo y el coche se ilumina azul eléctrico
suena("clic", SMART + 0.04, { nivel: -14, que: "Teo asiente decidido a salir" });
suena("chispazo", VE - 0.04, { nivel: -13, tono: 1.3, que: "primer chispazo en la manilla" });
suena("chispazo", ELECTRICIDAD, { nivel: -8, tono: 0.95, que: "la carrocería se enciende azul eléctrico" });
suena("metal", ELECTRICIDAD + 0.06, { nivel: -13, tono: 1.25, que: "descarga en el marco metálico" });
suena("chispazo", ELECTRICIDAD + 0.68, { nivel: -16, tono: 1.18, que: "arcos eléctricos residuales" });

// 5 · comparación: poste de 4,000–34,500 V contra enchufe diminuto de 120 V
suena("chispazo", f(5).en("lines") + 0.05, { nivel: -16, tono: 1.15, que: "zumbido en las líneas aéreas" });
suena("clic", V_BAJO, { nivel: -14, que: "aparece 4,000 V" });
suena("pop", V_ALTO, { nivel: -11, tono: 0.9, que: "crece a 4,000–34,500 V" });
suena("chispazo", V_ALTO + 0.04, { nivel: -14, tono: 0.95, que: "sube la barra de alto voltaje" });
suena("oleada", f(5).en("volts") + 0.02, { nivel: -16, tono: 0.85, que: "contraste del poste encendido" });
suena("zas", LEJOS + 0.08, { desde: "inicio", nivel: -16, tono: 0.85, que: "la cámara se abre hacia el enchufe" });
suena("clic", V_120, { nivel: -13, tono: 1.2, que: "aparece el enchufe de 120 V" });
suena("tic", f(5).en("outlet") + 0.15, { nivel: -17, tono: 1.3, que: "la barra mínima de 120 V" });

// 6 · silueta amarilla translúcida como camino eléctrico de mano a suelo
suena("chispazo", VIVO_CAR, { nivel: -11, tono: 1.0, que: "el coche metálico queda energizado" });
suena("roce", TOCA, { nivel: -16, tono: 0.9, que: "entra la silueta amarilla" });
suena("chispazo", TOCA_CAR, { nivel: -14, tono: 1.25, que: "la mano toca el metal vivo" });
suena("gota", SUELO_GOLPE, { nivel: -13, tono: 0.85, que: "el pie apoya en el asfalto mojado" });
suena("chispazo", CAMINO - 0.02, { nivel: -8, tono: 0.85, que: "rayo amarillo de mano a pie" });
suena("golpe", CAMINO + 0.04, { nivel: -13, tono: 1.1, que: "aparece PATH" });

// 7 · vista aérea: anillos de 35 ft sobre 3 coches y expansión por charcos
suena("oleada", EXPANDE, { nivel: -14, tono: 0.9, apaga: 28.20, que: "se expanden los anillos de voltaje" });
suena("clic", PIE35, { nivel: -13, que: "medida 35 ft" });
suena("pop", COCHES3, { nivel: -15, tono: 1.0, que: "coche de referencia 1" });
suena("pop", COCHES3 + 0.34, { nivel: -15, tono: 1.12, que: "coche de referencia 2" });
suena("pop", COCHES3 + 0.68, { nivel: -15, tono: 1.24, que: "coche de referencia 3" });
suena("gota", MOJADO - 0.08, { nivel: -12, tono: 0.95, que: "charcos de lluvia en el asfalto" });
suena("oleada", MOJADO + 0.05, { nivel: -14, tono: 0.78, apaga: 28.22, que: "los anillos se estiran con el agua" });

// 8 · zancada entre dos voltajes y parada del corazón
suena("clic", DESVANECE + 0.16, { nivel: -15, tono: 0.95, que: "etiquetas HIGH y LOW" });
suena("golpe", PASO, { nivel: -14, tono: 1.2, que: "la zancada une dos anillos" });
suena("chispazo", PUENTE, { nivel: -9, tono: 0.92, que: "rayo entre los dos zapatos" });
suena("latido", PUENTE + 0.55, { nivel: -12, tono: 1.0, que: "latido acelerado del corazón" });
suena("latido", f(8).en("and") + 0.15, { nivel: -12, tono: 0.95, que: "segundo latido" });
suena("latido", PARA_HEART, { nivel: -11, tono: 0.8, que: "último latido antes de frenarse" });
suena("crac", CORAZON, { nivel: -12, tono: 0.85, que: "el corazón se detiene" });

// 9 · quedarse dentro y llamar al 911
suena("golpe", QUEDATE + 0.10, { nivel: -12, tono: 0.85, que: "la puerta se cierra firme" });
suena("aviso", N911, { nivel: -12, tono: 1.0, que: "pantalla grande mostrando 911" });
suena("pitido", N911 + 0.42, { nivel: -16, tono: 1.05, que: "señal de llamada" });

// 10 · excepción de incendio: saltar sin tocar metal, pies juntos y deslizar
suena("oleada", FUEGO, { nivel: -13, tono: 0.85, grave: 2000, que: "llamas bajo el capó" });
suena("muelle", SALTA, { nivel: -11, tono: 1.05, que: "Teo salta limpio" });
suena("zas", SALTA + 0.16, { desde: "inicio", nivel: -16, tono: 1.15, que: "vuela despejado del coche" });
suena("chispazo", f(10).en("metal"), { nivel: -16, tono: 1.2, que: "evita la chapa cargada" });
suena("golpe", ATERRIZA, { nivel: -11, tono: 0.9, que: "aterriza con los pies juntos" });
suena("clic", JUNTOS, { nivel: -14, tono: 1.05, que: "FEET TOGETHER" });
suena("roce", DESLIZA, { nivel: -14, tono: 0.85, que: "desliza los pies sin levantarlos" });
suena("roce", DESLIZA + 0.56, { nivel: -15, tono: 0.92, que: "sigue deslizándose" });
suena("bien", 40.78, { nivel: -15, tono: 1.0, que: "sale fuera de los anillos" });

// 11 · el cable quieto vuelve a estallar vivo en segundos
suena("tic", QUIETO + 0.02, { nivel: -16, tono: 1.0, que: "tic del cronómetro" });
suena("tic", QUIETO + 0.42, { nivel: -15, tono: 1.05, que: "tic del cronómetro" });
suena("tic", QUIETO + 0.82, { nivel: -14, tono: 1.1, que: "tic del cronómetro" });
suena("boom", VIVO_REVIVE, { nivel: -7, grave: 1600, apaga: 44.20, que: "el cable apagado vuelve a estallar vivo" });
suena("chispazo", VIVO_REVIVE + 0.02, { nivel: -10, tono: 0.95, que: "fogonazo amarillo sobre el asfalto" });
suena("chispazo", SEGUNDOS, { nivel: -14, tono: 1.2, que: "chispas finales del cable vivo" });

// 12 · Nora corre, Teo golpea el cristal gritando STOP y ella frena justo a tiempo
suena("roce", f(12).en("person"), { nivel: -16, tono: 1.1, que: "Nora corre hacia el coche" });
suena("latido", AMAS, { nivel: -15, tono: 1.0, que: "peligro para alguien cercano" });
suena("cristal", GRITA, { nivel: -12, tono: 0.95, que: "Teo golpea el cristal sin tocar metal" });
suena("golpe", PARA_NORA, { nivel: -11, tono: 1.05, que: "aparece STOP y frenazo" });
suena("roce", PARA_NORA + 0.04, { nivel: -14, tono: 1.2, que: "derrape de zapatillas antes del anillo" });
suena("bien", VICTIMA - 0.15, { nivel: -15, tono: 1.0, que: "Nora se salva a salvo" });

// 13 · cierre cómico en calle soleada: cinturón, cartel WAIT y portazo
suena("roce", f(13).en("someone") - 0.12, { nivel: -17, tono: 0.85, que: "el coche rueda despacio hacia el bordillo" });
suena("metal", DESABROCHA, { nivel: -11, tono: 1.25, que: "Bruno se desabrocha el cinturón" });
suena("papel", ANTES + 0.02, { nivel: -12, tono: 1.05, que: "Teo levanta el cartel WAIT" });
suena("golpe", PARA_COCHE + 0.02, { nivel: -10, tono: 0.88, que: "portazo de Bruno" });
suena("campana", PARA_COCHE + 0.65, { nivel: -15, tono: 1.0, que: "remate final" });

export default lista;
