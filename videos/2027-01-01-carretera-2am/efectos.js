// Los efectos de sonido: cada uno en lo que se mueve, en su fotograma (guia/sonido.md).
import { voz } from "#voz";
import { MUERE, EMERGENCIAS, RELOJ_EN, PUERTA, NUNCA, FAROS_GOLPE } from "./video/escenas/01-para.js";
import { AYUDA, TREINTA } from "./video/escenas/02-hermana.js";
import { SEGURO, ESCUDO_EN } from "./video/escenas/03-escudo.js";
import { CHOQUES, PORCENTAJE } from "./video/escenas/04-cenital.js";
import { MIRA_ABAJO, DERIVA, SESENTA } from "./video/escenas/05-distraido.js";
import { ARRANCA, IMPACTO, TREINTA as TREINTA_MURO } from "./video/escenas/06-muro.js";
import { VIENE, ESQUIVA, ESCUDO_ROMPE, CHOQUE, BARRERA, PARA } from "./video/escenas/07-esquiva.js";
import { REBOBINA, PUERTA as PUERTA8, DESPIERTA, LADO } from "./video/escenas/08-despierta.js";
import { SALTA_IRIS, SALTA_NORA, LLAMA, CINTA, PIES } from "./video/escenas/09-barrera.js";
import { IOWA, MUEVE, FRENA, LUCES } from "./video/escenas/10-iowa.js";
import { HORA, GRUA_PARA, FRIO, ENFADO, BIEN } from "./video/escenas/11-grua.js";
import { ABRE, CAPO, DOS, FAROS_FIN } from "./video/escenas/12-capo.js";

const lista = [];
const suena = (sonido, t, op = {}) => lista.push({ sonido, t, ...op });
const f = (n) => voz.frase(n);

// 1 · el coche muere en el arcén
suena("zas", 0.05, { desde: "inicio", nivel: -16, que: "el coche entra rodando de noche" });
suena("baja", MUERE + 0.02, { nivel: -14, que: "mueren los faros" });
suena("latido", EMERGENCIAS + 0.02, { nivel: -15, que: "las emergencias rojas empiezan a latir" });
suena("golpe", EMERGENCIAS + 0.42, { nivel: -14, tono: 1.1, que: "el coche se detiene en el arcén" });
suena("clic", RELOJ_EN + 0.03, { nivel: -15, que: "aparece el reloj: 2:00" });
suena("zas", PUERTA - 0.22, { nivel: -16, que: "pasa el primer muro de faros" });
suena("roce", PUERTA + 0.03, { nivel: -15, que: "se abre la puerta del conductor" });
suena("error", NUNCA + 0.02, { nivel: -13, que: "parpadea NEVER sobre el hueco" });
suena("zas", FAROS_GOLPE + 0.04, { nivel: -14, tono: 1.1, que: "el muro de faros sacude la cámara" });

// 2 · Iris dormida y la grúa a 30 minutos
suena("gota", f(3).en("asleep") - 0.05, { nivel: -18, que: "gotas en la ventanilla mojada" });
suena("gota", f(3).en("asleep") + 0.65, { nivel: -19, tono: 1.15 });
suena("roce", f(3).en("and") + 0.02, { nivel: -16, que: "entra Nora con el móvil" });
suena("aviso", AYUDA + 0.02, { nivel: -13, que: "el móvil avisa: grúa a 30 minutos" });
suena("pitido", TREINTA + 0.02, { nivel: -14, que: "el reloj se vuelve cuenta atrás" });
for (let i = 0; i < 3; i++) suena("tic", TREINTA + 0.3 + i * 0.4, { nivel: -18, tono: 1.2, que: i === 0 ? "corre la cuenta atrás" : undefined });

// 3 · el escudo dorado
suena("tic", SEGURO - 0.5, { nivel: -18, que: "sigue la cuenta atrás" });
suena("chispa", SEGURO + 0.02, { nivel: -12, que: "crece el escudo dorado sobre el coche" });
suena("zas", SEGURO + 0.5, { nivel: -18, tono: 1.1, que: "pasan los faros por debajo" });
suena("tic", SEGURO + 0.9, { nivel: -18 });
suena("campana", ESCUDO_EN + 0.02, { nivel: -13, que: "el escudo brilla entero" });

// 4 · la autopista desde arriba
suena("zas", CHOQUES[0] - 0.37, { nivel: -17, que: "corre el tráfico de noche" });
suena("golpe", CHOQUES[0] + 0.02, { nivel: -11, tono: 1.15, que: "primer choque por alcance" });
suena("crac", CHOQUES[0] + 0.05, { nivel: -16 });
suena("pop", PORCENTAJE - 0.01, { nivel: -12, que: "se estampa el 29%" });
suena("golpe", CHOQUES[1] + 0.02, { nivel: -13, tono: 0.9, que: "segundo choque" });
suena("golpe", CHOQUES[2] + 0.02, { nivel: -12, tono: 1.2, que: "tercer choque" });
suena("golpe", CHOQUES[3] + 0.02, { nivel: -12, tono: 0.95, que: "cuarto choque" });

// 5 · dentro del coche distraído
suena("zas-largo", f(6).desde + 0.12, { desde: "inicio", nivel: -17, tono: 0.8, apaga: 16.15, que: "la carretera corre por el parabrisas" });
suena("baja", MIRA_ABAJO + 0.02, { nivel: -14, que: "la cabeza cae sobre el móvil" });
suena("roce", DERIVA + 0.02, { nivel: -14, que: "cruza la línea blanca" });
for (let i = 0; i < 3; i++) suena("tic", DERIVA + 0.1 + i * 0.2, { nivel: -16 - (i % 2), tono: 1.2 + i * 0.12, que: i === 0 ? "traquetea en las bandas sonoras" : undefined });
suena("clic", SESENTA + 0.02, { nivel: -13, que: "se estampa el 60" });

// 6 · contra el muro de ladrillo
suena("tic", ARRANCA - 0.5, { nivel: -16, que: "vibra el motor listo" });
suena("tic", ARRANCA - 0.2, { nivel: -17, tono: 1.25 });
suena("zas", ARRANCA + 0.54, { nivel: -15, tono: 0.85, que: "acelera contra el muro" });
suena("impulso", IMPACTO - 0.06, { nivel: -12, que: "se lanza el coche parado" });
suena("golpe-grave", IMPACTO + 0.04, { nivel: -8, que: "embiste el muro de ladrillo" });
suena("crac", IMPACTO + 0.06, { nivel: -13, que: "se agrietan los ladrillos" });
suena("crac", IMPACTO + 0.3, { nivel: -17, tono: 0.8, que: "caen dos ladrillos" });
suena("clic", TREINTA_MURO + 0.04, { nivel: -13, que: "se estampa el 30" });

// 7 · el coche gris viene recto al hueco
suena("latido", f(8).desde + 0.22, { nivel: -16, que: "late el hueco rojo tras el maletero" });
suena("oleada", VIENE + 0.11, { nivel: -12, que: "los faros crecen hacia el hueco" });
suena("impulso", ESQUIVA + 0.07, { nivel: -12, que: "Nora se lanza a un lado" });
suena("crac", ESCUDO_ROMPE, { nivel: -12, que: "el escudo se rompe en pedazos" });
suena("golpe-grave", CHOQUE + 0.02, { nivel: -7, que: "el coche gris embiste al rojo" });
suena("chispazo", CHOQUE + 0.25, { nivel: -15, que: "chispas del patinazo" });
suena("metal", BARRERA + 0.3, { nivel: -14, tono: 0.85, que: "dobla el poste de la barrera" });
suena("golpe", PARA + 0.08, { nivel: -14, tono: 1.2, que: "los dos coches se paran sobre el hueco" });

// 8 · rebobinado y despertar de Iris
suena("zas", REBOBINA + 0.06, { alReves: true, nivel: -13, tono: 0.8, apaga: REBOBINA + 0.36, que: "rebobinado a la parada" });
suena("roce", PUERTA8 + 0.01, { nivel: -15, que: "se abre la puerta del acompañante" });
suena("muelle", DESPIERTA + 0.06, { nivel: -13, que: "Iris se incorpora de un sobresalto" });
suena("clic", LADO + 0.04, { nivel: -13, que: "rótulo PASSENGER" });
suena("roce", f(9).en("side") + 0.5, { nivel: -16, que: "Iris se inclina para salir" });

// 9 · cruzar la barrera y los 40 pies
suena("muelle", SALTA_IRIS + 0.02, { nivel: -13, que: "Iris salta la barrera" });
suena("pop", SALTA_NORA + 0.2, { nivel: -16, que: "Nora cae a la hierba" });
suena("aviso", LLAMA + 0.08, { nivel: -14, que: "marca el teléfono" });
suena("pitido", LLAMA + 0.41, { nivel: -16, que: "tono de llamada" });
suena("desliza", CINTA + 0.04, { nivel: -13, tono: 0.9, que: "la cinta métrica se desenrolla" });
suena("clic", PIES + 0.04, { nivel: -13, que: "rótulo 40 FEET" });

// 10 · las emergencias puestas: cambian de carril
suena("clic", IOWA + 0.02, { nivel: -13, que: "rótulo HAZARDS ON" });
suena("zas", IOWA + 0.46, { nivel: -17, que: "pasan los coches por la autopista" });
suena("desliza", MUEVE + 0.04, { nivel: -14, tono: 1.2, que: "la flecha dibuja el arco" });
suena("roce", FRENA + 0.06, { nivel: -15, tono: 0.85, que: "el coche frena junto a las luces" });
suena("pitido", LUCES + 0.04, { nivel: -16, que: "parpadean las luces de emergencia" });
suena("zas", LUCES + 0.56, { nivel: -17, que: "siguen cambiando de carril" });

// 11 · la grúa a las 2:34
suena("clic", HORA + 0.04, { nivel: -13, que: "el reloj pasa a 2:34" });
suena("zas", HORA + 0.56, { nivel: -15, tono: 0.75, que: "se acerca la grúa rugiendo" });
suena("golpe", GRUA_PARA + 0.07, { nivel: -12, tono: 0.9, que: "la grúa se detiene detrás del coche" });
suena("clic", FRIO - 0.02, { nivel: -15, que: "rótulo COLD" });
suena("tic", FRIO + 0.21, { nivel: -17, tono: 1.3, que: "Iris tirita de frío" });
suena("pop", ENFADO - 0.02, { nivel: -15, que: "rótulo GRUMPY" });
suena("bien", BIEN + 0.04, { nivel: -13, que: "Iris relaja la cara: fine" });

// 12 · el capó a las 2 de la mañana
suena("clic", ABRE + 0.02, { nivel: -15, que: "cede el pestillo del capó" });
suena("metal", CAPO - 0.05, { nivel: -13, que: "el capó salta abierto" });
suena("clic", DOS + 0.06, { nivel: -14, que: "el reloj marca 2:00 de nuevo" });
suena("zas", FAROS_FIN + 0.2, { nivel: -14, tono: 0.9, que: "rugen los faros tras él" });
suena("latido", FAROS_FIN + 0.57, { nivel: -15, que: "las emergencias siguen latiendo" });

export default lista;
