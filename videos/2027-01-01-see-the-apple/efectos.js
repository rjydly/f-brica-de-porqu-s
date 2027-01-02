// Los efectos de sonido: cada uno en lo que se mueve, en su fotograma (guia/sonido.md).
import { voz } from "#voz";
import { ESTALLA_INICIO, BURBUJA, MANZANA, VE, ASIENTE } from "./video/escenas/01-cara.js";
import { CAE, UNO, CINCO, FOTO, DUDA, GUARDA } from "./video/escenas/02-regla.js";
import { ENTRAN, DISTINTO, TODOS } from "./video/escenas/03-numeros.js";
import { ESTUDIO, ENCIENDE, PORCIENTO, NADA } from "./video/escenas/04-multitud.js";
import { CIFRA4, BORROSO } from "./video/escenas/05-borroso.js";
import { NOMBRE, DOSMIL15, GOLPE } from "./video/escenas/06-sello.js";
import { VE_GALTON, MIL880, OLVIDA, SIGLO } from "./video/escenas/07-galton.js";
import { ADULTOS, SUELTA_MOVIL } from "./video/escenas/08-sofa.js";
import { ROJO, DESCRIBE, TALLO, NUNCA } from "./video/escenas/09-palabras.js";
import { NO, MODO, CEREBRO, FUNCIONA } from "./video/escenas/10-cerebro.js";
import { MSG1, MSG2, MSG3, TECLEA, ENVIA, PIDE, THEIRS } from "./video/escenas/11-chat.js";
import { APRENDE, OSCURO, MODO_OSCURO } from "./video/escenas/12-dark.js";
import { SIEMPRE, IMAGINA } from "./video/escenas/13-bar.js";

const lista = [];
const suena = (sonido, t, op = {}) => lista.push({ sonido, t, ...op });
const f = (n) => voz.frase(n);

// 1-2 · la cara y la manzana gigante
suena("boom", ESTALLA_INICIO + 0.02, { nivel: -7, que: "estalla la manzana en el fotograma 0 (el gancho)" });
suena("chispa", ESTALLA_INICIO + 0.14, { nivel: -13, que: "las estrellitas saltan alrededor" });
suena("pop", BURBUJA + 0.02, { nivel: -13, tono: 1.2, que: "asoma la burbuja de pensamiento" });
suena("pop", MANZANA + 0.02, { nivel: -10, tono: 0.85, que: "la manzana vuelve a estallar y crece" });
suena("chispa", MANZANA + 0.12, { nivel: -15, que: "el destello que la barre" });
suena("zas", VE - 0.06, { desde: "inicio", nivel: -16, tono: 0.8, que: "la cámara se acerca a la manzana" });
suena("chispa", ASIENTE + 0.06, { nivel: -14, que: "Nora asiente y la manzana gira" });

// 3-4 · la regla del 1 al 5 y el bolsillo
suena("zas", CAE + 0.14, { desde: "inicio", nivel: -16, tono: 0.8, que: "la regla cae del techo" });
suena("golpe", CAE + 0.39, { nivel: -11, que: "se posa con rebote" });
suena("pop", UNO + 0.04, { nivel: -13, tono: 0.85, que: "se enciende la nube negra del 1" });
suena("chispa", CINCO + 0.05, { nivel: -14, que: "la manzana perfecta del 5" });
suena("papel", FOTO - 0.03, { nivel: -13, que: "cae el marco de foto" });
suena("chispa", FOTO + 0.18, { nivel: -15, que: "el destello barre la foto" });
suena("tic", DUDA + 0.08, { nivel: -16, que: "la mano duda entre el 4 y el 5" });
suena("tic", DUDA + 0.33, { nivel: -17, tono: 1.15 });
suena("pop", GUARDA + 0.01, { nivel: -11, tono: 1.3, que: "arranca el disco del 5" });
suena("aplasta", GUARDA + 0.36, { nivel: -13, que: "se lo guarda en el bolsillo" });
suena("chispa", GUARDA + 0.58, { nivel: -16, que: "destello dorado del 5 guardado" });

// 5 · los dos números
suena("pop", ENTRAN + 0.32, { nivel: -12, que: "saltan el 5 y el 1 gigantes" });
suena("clic", DISTINTO + 0.08, { nivel: -14, que: "irrumpe el signo ≠" });
suena("latido", TODOS + 0.06, { nivel: -13, que: "laten fuerte los dos números" });

// 6 · la multitud del estudio
suena("pop", ESTUDIO - 0.14, { nivel: -17, tono: 1.2, que: "burbujitas con manzana en la multitud" });
suena("clic", ESTUDIO + 0.04, { nivel: -14, que: "rótulo 2022 STUDY" });
suena("pop", ESTUDIO + 0.46, { nivel: -18, tono: 1.35, que: "otra manzanita en la multitud" });
suena("pop", ENCIENDE + 0.05, { nivel: -12, que: "se enciende la silueta y brota su burbuja negra" });
suena("clic", PORCIENTO + 0.04, { nivel: -14, que: "rótulo 0.8%" });
suena("oleada", NADA + 0.05, { nivel: -12, que: "la burbuja negra crece y traga el destello" });

// 7 · las manzanas borrosas
suena("zas", f(7).desde + 0.13, { desde: "inicio", nivel: -16, tono: 0.85, que: "las cuatro siluetas entran hacia la cámara" });
suena("clic", CIFRA4 + 0.12, { nivel: -15, que: "rótulo ~4%" });
suena("tic", CIFRA4 + 1.03, { nivel: -18, tono: 1.1, que: "las manzanas grises aparecen y desaparecen" });
suena("tic", CIFRA4 + 1.43, { nivel: -18, tono: 0.9 });
suena("aplasta", BORROSO + 0.02, { nivel: -13, tono: 0.8, que: "se deshacen en manchas grises" });

// 8 · el sello y APHANTASIA
suena("zas", NOMBRE + 0.06, { nivel: -16, que: "el sello entra volando" });
suena("clic", DOSMIL15, { nivel: -15, que: "rótulo 2015" });
suena("sube", DOSMIL15 + 0.61, { nivel: -14, que: "el sello se alza en tensión" });
suena("golpe-grave", GOLPE, { nivel: -7, que: "estampa APHANTASIA (el golpe más grande)" });
suena("confeti", GOLPE + 0.1, { nivel: -11, apaga: 20.15, que: "confeti de letras por todo el encuadre" });

// 9 · Galton, 1880 y el siglo olvidado
suena("zas", VE_GALTON + 0.06, { nivel: -17, que: "Galton señala la burbuja" });
suena("clic", MIL880, { nivel: -15, que: "rótulo 1880" });
suena("impulso", OLVIDA + 0.12, { nivel: -12, que: "se desploma dormido sobre la mesa" });
suena("tic", OLVIDA + 0.67, { nivel: -17, tono: 1.2, que: "las primeras Z" });
suena("oleada", SIGLO + 0.08, { nivel: -13, tono: 0.8, apaga: 24.28, que: "la burbuja se cubre de telarañas y polvo" });

// 10 · el sofá: el descubrimiento
suena("zas", SUELTA_MOVIL + 0.04, { nivel: -17, tono: 0.8, que: "suelta el móvil" });
suena("aplasta", SUELTA_MOVIL + 0.3, { nivel: -13, tono: 1.15, que: "rebota en el cojín del sofá" });
suena("latido", ADULTOS + 0.06, { nivel: -12, que: "su burbuja negra late fuerte" });

// 11 · RED, STEM y el apagón
suena("chispa", f(11).desde + 0.29, { nivel: -17, que: "chispitas al trazar la manzana en el aire" });
suena("clic", ROJO + 0.05, { nivel: -14, que: "rótulo RED" });
suena("tic", DESCRIBE + 0.1, { nivel: -17, tono: 1.1, que: "sigue trazando el contorno" });
suena("clic", TALLO + 0.05, { nivel: -14, tono: 1.15, que: "rótulo STEM" });
suena("baja", NUNCA + 0.06, { nivel: -13, que: "la burbuja se apaga en negro" });

// 12 · la cabeza abierta y el café
suena("clic", NO + 0.08, { nivel: -14, que: "aparece la cruz médica tachada" });
suena("sube", MODO + 0.04, { nivel: -13, que: "se levanta la tapa de la cabeza" });
suena("chispa", CEREBRO + 0.08, { nivel: -14, que: "late el cerebro junto a la pantalla apagada" });
suena("aplasta", FUNCIONA + 0.04, { nivel: -17, tono: 1.2, que: "sorbe el café" });

// 13 · el chat: 5, 5, 4 y su 1
suena("aviso", MSG1 + 0.08, { nivel: -11, que: "llega el primer bocadillo con un 5" });
suena("aviso", MSG2 + 0.2, { nivel: -13, tono: 1.15, que: "los bocadillos siguen llegando" });
suena("tecla", TECLEA + 0.1, { nivel: -14, que: "el pulgar teclea el 1" });
suena("enter", ENVIA + 0.08, { nivel: -12, que: "envía su 1" });
suena("pop", PIDE + 0.16, { nivel: -13, que: "se envía el Yours?" });
suena("tic", THEIRS + 0.06, { nivel: -17, tono: 1.2, que: "los puntos de espera de las amigas" });

// 14 · el chat en modo oscuro
suena("pop", MSG1 + 22.71, { nivel: -13, que: "irrumpen las tarjetas del grupo" });
suena("pop", MSG1 + 22.91, { nivel: -14, tono: 1.15, que: "entra la tarjeta de Iris" });
suena("pop", MSG1 + 23.11, { nivel: -15, tono: 1.3, que: "entra la tarjeta de Lola" });
suena("zas", APRENDE - 0.05, { desde: "inicio", nivel: -17, tono: 0.8, que: "la cámara se acerca al avatar de Teo" });
suena("latido", OSCURO + 0.06, { nivel: -12, que: "la burbuja de Teo salta al negro" });
suena("clic", MODO_OSCURO + 0.12, { nivel: -13, que: "se activa el interruptor DARK MODE" });

// 15 · el bar: picture this
suena("chispa", f(15).desde + 0.42, { nivel: -17, que: "el marco de aire de Teo se dibuja" });
suena("clic", SIEMPRE + 0.12, { nivel: -15, que: "el marco se completa" });
suena("pop", IMAGINA + 0.02, { nivel: -12, tono: 0.8, que: "aparece la burbuja negra de Teo" });
suena("latido", IMAGINA + 0.18, { nivel: -13, que: "late frente a la manzana de Nora" });
suena("chispa", 42.25, { nivel: -15, que: "brilla la manzana roja de Nora" });
suena("campana", 42.75, { nivel: -13, que: "final: la manzana y el negro, juntos" });

export default lista;
