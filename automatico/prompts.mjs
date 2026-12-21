// Lo que se le dice a Gemini. El método, las guías, los pinceles y el ejemplo se leen de sus archivos: si cambian allí,
// cambia lo que recibe. Son dos conversaciones: la del guion (JSON) y la del dibujo (archivos).
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { CASA, json } from "../nucleo/base.mjs";

const lee = (...r) => readFileSync(join(CASA, ...r), "utf8").replace(/^\uFEFF/, "").trim();
// Los pasos de METODO.md que se piden (## Paso 4 · ...), tal cual.
const pasos = (...n) => lee("METODO.md").split(/^(?=## )/m).filter((s) => n.some((x) => s.startsWith(`## Paso ${x} `))).join("\n");
const archivo = (ruta, texto) => `=== ARCHIVO ${ruta} ===\n${texto.trim()}\n=== FIN ===`;

const IDIOMAS = { es: "español de España", "es-419": "español latinoamericano neutro", en: "inglés", ca: "catalán" };
export const idiomaDe = (i) => IDIOMAS[i] || i;

// ---------------------------------------------------------------- el guion
const texto = (description) => ({ type: "string", description });
const listaDe = (items, description) => ({ type: "array", items, description });
const objeto = (properties, description) => ({ type: "object", properties, required: Object.keys(properties), description });

export const ESQUEMA_TEMA = objeto({
  candidatos: listaDe(objeto({ pregunta: texto("la pregunta, como la diría la gente"), sorpresa: texto("por qué sorprende, en una línea"), se_ve: texto("qué pasa en pantalla en el primer segundo") }), "cinco temas distintos"),
  elegido: texto("la pregunta del mejor candidato: sorpresa, imagen y mecanismo que se puede dibujar"),
  nombre: texto("dos o tres palabras cortas para la carpeta, sin tildes, con guiones"),
  busquedas: listaDe(objeto({ idioma: texto("es o en"), texto: texto("el título más probable del artículo de Wikipedia") }), "de tres a cinco artículos de Wikipedia de donde sacar el mecanismo y las cifras; al menos dos en inglés"),
});

export const ESQUEMA_GUION = objeto({
  datos: listaDe(objeto({ dato: texto("el dato, como se va a contar"), fuente: texto("la url de la fuente"), cita: texto("de 5 a 25 palabras copiadas letra por letra de esa fuente, en su idioma") }), "cada cifra y cada afirmación del guion, con su fuente"),
  en_una_frase: texto("lo que cuenta el vídeo, en una sola frase"),
  ganchos: listaDe(objeto({ frases: listaDe(texto("una frase"), "dos o tres frases cortas"), primer_segundo: texto("lo que se ve del fotograma 0 al segundo 1"), pega: texto("lo más flojo de este gancho") }), "dos ganchos distintos"),
  elegido: { type: "string", enum: ["A", "B"], description: "el que antes pararía el pulgar de alguien" },
  titulo: texto("el título, corto"),
  frases: listaDe(objeto({ dice: texto("la frase, tal como se lee en voz alta"), resalta: texto("UNA palabra de la frase, tal como está escrita en ella"), se_ve: texto("lo que pasa en pantalla de su primera palabra a la última"), gancho: { type: "boolean", description: "true solo en las del gancho elegido, que son las primeras" } }), "el guion entero, frase a frase"),
  sitios: listaDe(texto("un sitio y las frases que pasan en él"), "los sitios"),
  pie: listaDe(texto("una línea"), "el texto del post: dos líneas, sin hashtags"),
});

export const sistemaGuion = ({ idioma, preferencias }) => `Escribes los guiones de Fábrica de Porqués: reels verticales de 30 a 60 segundos, dibujados, que contestan una pregunta que sorprende. Trabajas solo: no hay nadie a quien preguntar, así que donde el método dice que elige el creador, eliges tú con sus mismos criterios. Contestas siempre con el JSON que se te pide y nada más.

El guion se escribe en ${idiomaDe(idioma)}.
${preferencias ? `\nLo que quiere el creador para todos sus vídeos (manda sobre lo demás):\n${preferencias}\n` : ""}
# El método
${pasos(1, 2)}

${lee("guia", "guion.md")}

# Un guion terminado, para ver el nivel (su tema y sus frases no se copian)
${lee("ejemplo", "palomitas", "guion.md")}`;

export const pideTema = ({ idea, nicho, hechos, idioma }) => idea
  ? `El vídeo es sobre esto: «${idea}». Conviértelo en la mejor pregunta (los cinco candidatos son cinco formas de enfocarlo) y dime qué artículos de Wikipedia hacen falta para contarlo con datos ciertos.`
  : `Elige el tema del vídeo de hoy. El nicho: ${nicho}. Cinco candidatos muy distintos entre sí y el mejor. Un buen tema: algo que quien mira tiene en casa o ha visto mil veces, con una causa física que casi nadie sabe, que se puede dibujar pasando (cosas que explotan, se llenan, chocan, crecen, se deshacen) y que es ciencia firme, sin discusión. Nada de salud, política, sucesos ni personas reales.
${hechos.length ? `Ya están hechos, y ni estos ni nada parecido vale:\n${hechos.map((x) => `- ${x}`).join("\n")}\n` : ""}La pregunta, en ${idiomaDe(idioma)}.`;

export const pideGuion = ({ pregunta, fuentes, cierre }) => `La pregunta del vídeo: «${pregunta}».

${fuentes.length ? `Las fuentes. Todo dato del guion sale de aquí; lo que no esté, no se cuenta:\n\n${fuentes.map((f) => `### ${f.titulo}\n${f.url}\n${f.texto}`).join("\n\n")}` : "Hoy no hay fuentes: cuenta solo lo que está en cualquier libro de texto y sin cifras que puedan discutirse. En «fuente» y «cita» pon «sin fuente»."}

Escribe el guion entero. Además de lo que dice la guía:
- De 9 a 13 frases y de 100 a 150 palabras en total.
- Las primeras frases son, palabra por palabra, las del gancho elegido.
- Los números, siempre en letra («ciento ochenta grados»), y sin abreviaturas ni siglas: lo lee una voz.
- Sin rayas largas, comillas, paréntesis ni emojis dentro de las frases.
- «se_ve» lo va a dibujar un programa con formas planas: cosas concretas, grandes y con su movimiento; nada de caras ni de gestos finos, que salen mal.
- El cierre: ${cierre}`;

export const repasaGuion = (problemas) => `Ahora repásalo como quien no lo ha escrito y devuelve el JSON entero, ya corregido.
1. Dato a dato: ¿lo dice su fuente así, con esa cifra y para ese caso? Si no, cámbialo o quítalo. Mira que la cadena de causas sea correcta y no falte un paso.
2. El gancho: las cinco pruebas y la lista de «Nunca». ¿Se entiende a la primera? ¿Contesta demasiado pronto?
3. Cada frase: ¿se ve pasar algo distinto de la anterior? ¿Sobra? ¿La entiende un niño de diez años? ¿Suena a persona al leerla en voz alta?
4. ¿Hay un segundo «¡anda!» hacia la mitad y el final contesta del todo la pregunta?${problemas.length ? `\n\nY además hay que arreglar esto:\n${problemas.map((x) => `- ${x}`).join("\n")}` : ""}`;

// ---------------------------------------------------------------- el dibujo
const FORMATO = `# Cómo contestas
Solo archivos enteros, uno detrás de otro, cada uno entre estas dos líneas y sin nada más alrededor (ni explicaciones ni \`\`\`):

=== ARCHIVO video/escenas/01-nombre.js ===
(el archivo completo)
=== FIN ===

Solo los archivos que se te piden en cada mensaje. Nunca un trozo ni un «...resto igual»: el archivo se guarda tal cual y se ejecuta. Cuando se te pida corregir y no haya nada que corregir, contesta solo: NADA`;

const LIMITES = `# Lo que puede y no puede hacer el código
- JavaScript de módulo. Se importa solo "#pincel", "#estilo", "#voz" y, desde una escena, "../comun.js". Las escenas no se importan entre ellas.
- Nada de Math.random, Date, imágenes, tomas de Blender, red ni archivos: todo se dibuja con caminos.
- Los radios y los tamaños nunca negativos (\`Math.max(0, r)\`), y nada de NaN: cada fotograma, desde el primero de la escena hasta el último, se tiene que poder dibujar solo.
- Cada fotograma, en menos de 0,1 s: muchas partículas van juntas dentro de un solo \`e.objeto\`, no una por objeto.
- Las palabras de \`voz.en()\`, \`voz.frase(n).en()\` y \`empieza\` tienen que estar en el guion, escritas igual (sin tildes ni signos). En una frase concreta: \`voz.frase(5).en("vapor")\`, \`"vapor@5"\`.
- Los subtítulos los pone el motor. En pantalla, solo rótulos de una a tres palabras y cifras, en el idioma del vídeo.`;

const jsDe = (dir) => readdirSync(join(CASA, dir)).filter((f) => f.endsWith(".js")).sort();

export function sistemaDibujo({ estilo, preferencias }) {
  const ej = join("ejemplo", "palomitas");
  return `Dibujas con código los vídeos de Fábrica de Porqués. Trabajas solo y por mensajes: primero el plan y lo que comparten las escenas; luego las escenas, de pocas en pocas; luego los arreglos, mirando láminas de lo que has dibujado; al final, los sonidos. Lo que escribes se ejecuta tal cual, así que cada archivo va entero y sin errores. El nivel es el del ejemplo: cosas grandes, con sus piezas de verdad, moviéndose todo el rato porque lo dice la voz.
${preferencias ? `\nLo que quiere el creador para todos sus vídeos (manda sobre lo demás):\n${preferencias}\n` : ""}
${FORMATO}

${LIMITES}

# El método
${pasos(4, 7)}

${lee("guia", "dibujo.md").split("## Mirar lo que se dibuja")[0]}

# El código de los pinceles (#pincel): estas funciones y ninguna más
${jsDe("pinceles").filter((f) => f !== "toma.js").map((f) => archivo(`pinceles/${f}`, lee("pinceles", f))).join("\n\n")}

# El código de los estilos (#estilo): lo común y el de este vídeo, «${estilo}»
${archivo("estilos/comun.js", lee("estilos", "comun.js"))}

${archivo(`estilos/${estilo}/estilo.js`, lee("estilos", estilo, "estilo.js"))}

# El vídeo de ejemplo, entero. Enseña cómo se construye y hasta dónde se llega: sus dibujos no se copian a otro tema
${archivo("plan.md", lee(ej, "plan.md"))}

${archivo("video/comun.js", lee(ej, "video", "comun.js"))}

${readdirSync(join(CASA, ej, "video", "escenas")).sort().map((f) => archivo(`video/escenas/${f}`, lee(ej, "video", "escenas", f))).join("\n\n")}`;
}

// El guion y el segundo de cada palabra: lo que hay que dibujar.
export function encargo(dir) {
  const guion = json.lee(join(dir, "guion.json")), voz = json.lee(join(dir, "voz", "linea.json"));
  const tiempos = voz.frases.map((f) => `${f.n}. ${f.desde.toFixed(2)}-${f.hasta.toFixed(2)}  ${voz.palabras.filter((w) => w.frase === f.n).map((w) => `${w.dice}@${w.desde.toFixed(2)}`).join(" ")}`).join("\n");
  return `# El vídeo: ${guion.titulo}

Dura ${voz.dura.toFixed(2)} s. Estilo «${guion.estilo}». Cada frase, con el segundo en que empieza cada palabra:
${tiempos}

El guion con lo que se ve:
${readFileSync(join(dir, "guion.md"), "utf8").split("## Para leer de corrido")[0].trim()}`;
}

export const pidePlan = () => `La lámina es el ejemplo terminado (el principio, el medio y el final de cada escena), para que veas el nivel.

Escribe ahora tres archivos, en este orden:
1. \`plan.md\`: los sitios y la tabla frase a frase, como el del ejemplo.
2. \`escenas.json\`: la lista de escenas, de 6 a 11: \`[{ "archivo": "01-nombre.js", "empieza": 0, "frases": [1, 2], "que": "lo que pasa, en una línea" }, ...]\`. Numeradas en orden, con nombres en minúsculas y sin tildes. \`empieza\` es 0 en la primera y \`"palabra@frase"\` en las demás. Cada escena es un sitio distinto y dura 2 s o más; si dos seguidas son el mismo sitio, son una sola con la cámara moviéndose.
3. \`video/comun.js\`: todo lo que sale en más de una escena y las cosas principales del vídeo, cada una como una función con su tamaño, su giro y sus estados (abierta, tostada, llena...). Es lo que más se ve: dale a cada cosa sus piezas de verdad, su volumen y sus proporciones, hasta que se reconozca sin rótulo. Escribe arriba de cada función sus medidas y qué hace cada parámetro: las escenas dependen de eso.`;

export const pideEscenas = (tanda, primera) => `${primera ? "Los archivos cargan bien." : "La lámina son las escenas anteriores, tal y como se ven: seis momentos de cada una, del principio al final. Míralas con los ojos de «Lo que suele fallar, búscalo». Si algo se ve claramente mal (no parece lo que es, vacío, pequeño, cortado, debajo de los subtítulos), devuelve también ese archivo corregido, entero, antes de los nuevos."}

Escribe estas escenas, cada una en su archivo:
${tanda.map((s) => `- \`video/escenas/${s.archivo}\` · de ${s.desde.toFixed(2)} a ${s.hasta.toFixed(2)} s · \`empieza = ${JSON.stringify(s.empieza)}\` · frases ${[].concat(s.frases || []).join(", ")} · ${s.que || ""}`).join("\n")}

Su primer fotograma ya enseña lo que es; algo grande se mueve durante toda la frase; y al final la imagen reposa 0,2 s antes del cambio.${tanda.some((s) => s.archivo.startsWith("01-")) ? " La primera es el gancho: en el fotograma 0 ya está pasando lo más espectacular, enorme, y en menos de un segundo ha cambiado del todo." : ""} Exporta los segundos en que algo golpea, revienta, aparece o salta: luego llevarán sonido.`;

export const pideArreglo = (errores) => `Eso no funciona todavía. Devuelve enteros y corregidos solo los archivos que haga falta tocar:

${errores.map((e) => `### ${e.archivo}\n${e.error}`).join("\n\n")}`;

export const pideRepaso = (salida, ronda) => `${ronda > 1 ? "Así queda después de tus arreglos." : "Ya están todas las escenas."} Dos láminas: cada frase, de su primera palabra a la última; y cada cambio de escena, de 0,6 s antes a 0,4 s después. Y lo que ha medido el motor:

${salida}

Repasa el vídeo entero como alguien con prisa que va pasando vídeos: ¿en qué segundo se iría? Busca lo que dice «Lo que suele fallar» y compáralo con el nivel del ejemplo. ${ronda > 1 ? "Corrige solo lo que siga mal de verdad" : "Arregla lo que más se note, empezando por el gancho y por lo que no parece lo que es"}: devuelve enteros los archivos que cambies, sin tocar cuándo empieza cada escena ni los nombres que exportan. Si está todo bien, contesta solo: NADA`;

export const pideEfectos = () => `La imagen está terminada. Falta \`efectos.js\`, con los sonidos.

${lee("guia", "sonido.md")}

${lee("sonidos", "LEEME.md").split("Para añadir uno nuevo")[0]}

El del ejemplo:
${archivo("efectos.js", lee("ejemplo", "palomitas", "efectos.js"))}

Escribe \`efectos.js\` para este vídeo. Importa los momentos de las escenas solo si la escena los exporta con ese nombre exacto; si no, usa \`voz.frase(n).en("palabra")\`.`;

export const seCorto = (completos, aMedias) => `Se ha llegado al límite de una respuesta. Ya tengo enteros: ${completos.length ? completos.join(", ") : "ninguno"}. Sigue con lo que falta, sin repetir esos${aMedias ? `: empieza otra vez «${aMedias}» desde su primera línea` : ""}. El mismo formato.`;
export const sinArchivos = "No he podido leer ningún archivo en tu respuesta. Mándalos con el formato exacto: una línea «=== ARCHIVO ruta ===», el archivo entero y una línea «=== FIN ===».";

// Para seguir otro día: lo que ya estaba hecho, como si fuera de esta conversación.
export function yaHecho(dir) {
  const rutas = ["plan.md", "escenas.json", "video/comun.js", ...(existsSync(join(dir, "video", "escenas")) ? readdirSync(join(dir, "video", "escenas")).filter((f) => f.endsWith(".js")).sort().map((f) => `video/escenas/${f}`) : [])];
  return `Esto ya está escrito y funciona:\n\n${rutas.filter((r) => existsSync(join(dir, r))).map((r) => archivo(r, readFileSync(join(dir, r), "utf8"))).join("\n\n")}`;
}
