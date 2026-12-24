// auto: el vídeo entero sin nadie delante. Un modelo gratuito (de OpenRouter o Gemini 3.8 Flash) busca el tema y escribe el
// guion, el plan y los sonidos; Gemini pone la voz, dibuja las escenas y las corrige mirando sus láminas; el motor lo prueba
// todo y hace el render.
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { CASA, Parada, carpetaVideo, config, ff, hoy, json, para, secretos, sinTildes } from "../nucleo/base.mjs";
import { normal } from "../nucleo/voz-viva.js";
import { aparte, aplica, fabrica, separa, vigila } from "../automatico/archivos.mjs";
import { Gemini, MODELO_VOZ } from "../automatico/gemini.mjs";
import * as P from "../automatico/prompts.mjs";
import * as telegram from "../automatico/telegram.mjs";
import { referente } from "../automatico/referente.mjs";
import { hayWeb, paginas, viral } from "../automatico/tavily.mjs";
import { actualidad, fuentes, oficiales, recorta } from "../automatico/wikipedia.mjs";
import { calendario, enLetra, escribeCalendario } from "../automatico/calendario.mjs";
import { INTENTOS, diaCuota, orden, toca } from "../automatico/toca.mjs";
import { corre as guion } from "./guion.mjs";
import { creaVideo } from "./nuevo.mjs";
import { corre as voz } from "./voz.mjs";

export const ayuda = `
node fabrica.mjs auto ["la idea"] [--red youtube|instagram] [--nuevo] [--pendientes] [--diario] [--hasta guion|voz|dibujo] [--publicable <video>] [--muestra]

Hace un vídeo entero sin preguntar nada: tema, guion con fuentes, voz, dibujos, revisión, efectos y render. Queda en
salida/<video>/ y, si hay TELEGRAM_BOT_TOKEN y TELEGRAM_CHAT_ID, lo manda por Telegram con su informe.
Necesita GEMINI_API_KEY (gratis: https://aistudio.google.com/apikey).
Sin idea, sigue el vídeo que se quedara a medias (por ejemplo, porque se acabó la cuota del día) y, si no hay ninguno,
elige un tema que no se haya hecho. --red: para qué red es (sus temas, en temas/; sin decirlo, youtube). --nuevo: empieza otro aunque haya uno a medias.
La idea puede empezar por la letra de un formato de temas/: «A: por qué...»; con la letra sola, el tema lo elige él.
Varias ideas, separadas por |: se apuntan en videos/cola.json y se hacen una detrás de otra. Si se acaba la cuota, las que
queden esperan ahí a la siguiente vez. --pendientes: termina lo que haya a medias y la cola, y nada más.
--diario: vídeos sin parar (lo pendiente y después nuevos, para la red que tenga menos) hasta que se acabe la cuota; es lo que lanza el horario.
--hasta: se para después de ese paso; la siguiente vez sigue desde ahí.
--publicable <video>: vuelve a hacer el render de un vídeo terminado y lo deja en salida/, listo para «publica».
--muestra: no gasta cuota de dibujo; mira las claves, hace el render del vídeo de ejemplo y manda el resultado por Telegram.
Con OPENROUTER_API_KEY (gratis: https://openrouter.ai/settings/keys), los textos los hace un modelo de OpenRouter.
Con TAVILY_API_KEY (gratis: https://app.tavily.com), además busca en la web.
Se ajusta con variables: XARXA, REFERENT, IDIOMA, ESTILO, NICHO, CIERRE, EFECTOS, RONDAS, GEMINI_VOZ, GEMINI_MODELOS, GEMINI_PENSAMIENTO,
GEMINI_LLAMADAS, OPENROUTER_MODELOS (README.md).
`;

const PASOS = ["tema", "guion", "voz", "plan", "escenas", "repaso", "efectos", "render"];
const HORAS_SEGUIDAS = 4; // después no se empieza otro: la máquina de GitHub se apaga a las 6
const DIAS_SIN_REPETIR = 120, POR_TANDA = 8; // escenas en una respuesta: con 8 caben de sobra en los 65.536 tokens de salida
const VIDEOS = join(CASA, "videos"), COLA = join(VIDEOS, "cola.json"), ESTADO = join(VIDEOS, "estat.json");
const CIERRE = "«Envíaselo a quien...» (en inglés, «Send this to someone who...»), adaptado al tema, en una frase corta con algo de humor.";

export async function corre({ libres, marcas }) {
  secretos();
  if (marcas.muestra) return muestra();
  if (marcas.publicable) return publicable(carpetaVideo(String(marcas.publicable)));
  if (marcas.hasta && !PASOS.includes(marcas.hasta) && marcas.hasta !== "dibujo") para(`--hasta: ${PASOS.join(", ")} o dibujo.`);
  const idea = ([...libres, marcas.nuevo].filter((x) => typeof x === "string").join(" ") || process.env.IDEA || "").trim();
  const g = new Gemini(process.env.GEMINI_API_KEY);
  const red = redDe(marcas), ideas = idea.split("|").map((x) => x.trim()).filter(Boolean);
  for (const x of ideas) nuevo(red, x); // si una pide un formato que no existe, se dice antes de empezar
  if (ideas.length > 1) json.escribe(COLA, [...cola(), ...ideas.map((x) => ({ red, idea: x }))]);
  if (marcas.diario) return diario(g);
  if (ideas.length > 1 || marcas.pendientes) return pendientes(g);
  return hace(g, (!idea && !marcas.nuevo && (aMedias(red) || deCola(red))) || nuevo(red, idea), marcas);
}

// Lo que lee «publica»: solo datos, para que las claves de las redes no estén donde se ejecuta el código de Gemini.
function apuntaPublicar(dir, e) {
  json.escribe(join(CASA, "salida", basename(dir), "publicar.json"), { red: e.red || "youtube", titulo: e.titulo || e.pregunta, texto: readFileSync(join(dir, "pie.txt"), "utf8").trim(), dudas: !!e.dudas });
}

const vozEnWav = (dir) => { if (!existsSync(join(dir, "voz", "voz.wav"))) ff(["-i", join(dir, "voz", "voz.mp3"), "-ar", "48000", "-ac", "1", join(dir, "voz", "voz.wav")]); };

// Un vídeo ya terminado, otra vez en salida/ (no se guarda en el repositorio), listo para publicarlo.
async function publicable(dir) {
  const e = json.lee(join(dir, "auto.json"));
  if (!e.hechos.includes("render")) para(`${basename(dir)} todavía no está terminado.`);
  vozEnWav(dir);
  for (const orden of [...(existsSync(join(dir, "efectos.js")) ? ["efectos"] : []), "render"]) { const m = await fabrica(orden, dir); if (!m.ok) para(`${orden} falla: ${(m.errores || m.salida).trim().slice(-600)}`); }
  apuntaPublicar(dir, e);
}

// Lo que está a medias y la cola, de cualquier red, hasta acabar o hasta que Gemini no dé para más.
async function pendientes(g, marcas = {}) {
  const vistos = new Set();
  let fallo = null;
  for (;;) {
    const v = aMedias(null, vistos) || deCola(null, vistos);
    if (!v) break;
    vistos.add(v.dir || v.cola.idea);
    try { await hace(g.otro(), v, marcas); } catch (err) {
      fallo = err;
      if (v.dir) vistos.add(v.dir);
      if (err.ajeno) break;
    }
  }
  if (fallo) throw fallo;
  if (!vistos.size) console.log("No hay nada pendiente.");
}

// Vídeos sin parar: lo pendiente y después uno nuevo tras otro, para la red que tenga menos guardados, hasta que se acabe la
// cuota de Gemini o el rato de la máquina. Con todo saturado, espera y sigue.
async function diario(g) {
  const estado = () => (existsSync(ESTADO) ? json.lee(ESTADO) : {}), apunta = (x) => json.escribe(ESTADO, { ...estado(), ...x });
  const marcas = { avisado: () => estado().avisado === diaCuota() }; // que queda a medias se dice una vez al día, no cada vez
  const fin = Date.now() + HORAS_SEGUIDAS * 36e5, vistos = new Set();
  let malos = 0, saturado = 0;
  try {
    while (Date.now() < fin) {
      const x = toca(VIDEOS);
      console.log(`\n${x.porque}`);
      if (!x.red) break;
      const v = aMedias(null, vistos) || deCola(null, vistos) || nuevo(x.red, "");
      try { await hace(g.otro(), v, marcas); malos = saturado = 0; } catch (err) {
        if (err.ajeno) {
          apunta({ avisado: diaCuota(), ...(err.cuota ? { sinCuota: diaCuota() } : {}) });
          if (err.cuota || ++saturado > 6) break;
          console.log("  Gemini está saturado: descanso 20 minutos y sigo");
          await new Promise((ok) => setTimeout(ok, 12e5 * Number(process.env.GEMINI_ESPERA ?? 1)));
        } else {
          vistos.add(v.dir || v.cola?.idea);
          if (++malos >= 3) throw err; // tres seguidos: algo va mal de verdad, y cada intento gasta cuota
        }
      }
    }
  } finally { escribeCalendario(VIDEOS); }
}

// Un vídeo por empezar. La idea puede traer delante la letra de su formato.
function nuevo(red, idea) {
  const [, formato, resto] = /^([A-Z])(?::\s*(.*))?$/s.exec(idea) || [];
  if (formato && !P.formatos(red).todos.has(formato)) para(`${P.REDES[red]} no tiene el formato ${formato} (temas/${red}.md).`);
  return { dir: null, estado: { idea: formato ? resto || "" : idea, ...(formato ? { formato } : {}), red, creado: hoy(), dia: diaCuota(), hechos: [], intentos: 0, notas: [], uso: [] } };
}

const cola = () => (existsSync(COLA) ? json.lee(COLA) : []);
const deCola = (red, vistos = new Set()) => {
  const x = cola().find((y) => (!red || y.red === red) && !vistos.has(y.idea));
  if (!x) return;
  const v = nuevo(x.red, x.idea);
  v.estado.deCola = true; // no cuenta como el vídeo del día
  return { ...v, cola: x };
};
// Sale de la cola cuando ya tiene su carpeta (desde ahí la sigue aMedias) o cuando ha fallado demasiadas veces.
function quitaDeCola(x) {
  const quedan = cola(), i = quedan.findIndex((y) => y.red === x.red && y.idea === x.idea);
  if (i >= 0) quedan.splice(i, 1);
  if (quedan.length) json.escribe(COLA, quedan); else rmSync(COLA, { force: true });
}

async function hace(g, v, marcas) {
  const e = v.estado;
  e.intentos++;
  if (v.dir) console.log(`Sigo con ${basename(v.dir)} (ya está: ${e.hechos.join(", ") || "nada"})`);
  const t = new Trabajo(g, v);
  const hasta = marcas.hasta === "dibujo" ? "repaso" : marcas.hasta || "render";
  try {
    for (const paso of PASOS) {
      if (!e.hechos.includes(paso)) {
        console.log(`\n── ${paso} ──`);
        await t[paso]();
        e.hechos.push(paso);
        t.guarda();
        if (paso === "tema" && v.cola) quitaDeCola(v.cola);
        v.dir = t.dir;
      }
      if (paso === hasta) break;
    }
  } catch (err) {
    e.error = String(err.message || err).slice(0, 1500);
    if (err.ajeno) e.intentos--;
    else if (v.cola && !t.dir) quitaDeCola(v.cola);
    t.guarda();
    const queda = t.dir ? e.intentos < INTENTOS : v.cola && err.ajeno;
    t.informe(`${err.ajeno ? "⏸ El vídeo queda a mitges." : "✗ El vídeo no ha sortit."}\n${e.error}\n${queda ? "El que ja està fet queda desat: la pròxima execució continua des d'aquí." : ""}`);
    if (!(err.ajeno && marcas.avisado?.())) await telegram.mensaje(t.resumen);
    throw err instanceof Parada ? err : Object.assign(new Parada(e.error), { cause: err, stack: err.stack });
  }
  delete e.error;
  t.guarda();
  if (hasta !== "render") return;
  t.informe("✓ Vídeo fet.");
  const dudas = e.dudas ? "⚠️ Hi ha dades que no he pogut comprovar amb la font: mira el missatge següent abans de publicar-lo.\n\n" : "";
  const suDia = calendario(VIDEOS).listos.find((x) => x.nombre === basename(t.dir))?.dia;
  const pie = `${dudas}Per a ${P.REDES[t.red]}${suDia ? ` · previst per ${enLetra(suDia)}` : ""}${e.titulo ? `\n${e.titulo}` : ""}\n\n${readFileSync(join(t.dir, "pie.txt"), "utf8").trim()}`;
  apuntaPublicar(t.dir, e);
  escribeCalendario(VIDEOS);
  await telegram.foto(join(CASA, "salida", basename(t.dir), "portada.jpg"));
  await telegram.video(join(CASA, "salida", basename(t.dir), `${basename(t.dir)}.mp4`), pie);
  await telegram.mensaje(t.resumen);
}

// Para qué red es el vídeo de hoy: --red instagram, o la variable XARXA. Cada una tiene sus temas en temas/.
function redDe(marcas) {
  const red = String(marcas.red || process.env.XARXA || "youtube").toLowerCase();
  if (!P.REDES[red]) para(`No hay temas para «${red}» (temas/). Están: ${Object.keys(P.REDES).join(", ")}.`);
  return red;
}

// El vídeo que se quedó a medias, si no se ha intentado ya demasiadas veces.
function todos() {
  if (!existsSync(VIDEOS)) return [];
  return readdirSync(VIDEOS).sort().map((x) => join(VIDEOS, x)).filter((d) => existsSync(join(d, "auto.json"))).map((dir) => ({ dir, estado: json.lee(join(dir, "auto.json")) }));
}
const aMedias = (red, vistos = new Set()) => todos().filter(({ dir, estado }) => !vistos.has(dir) && (!red || (estado.red || "youtube") === red) && !estado.descartado && !estado.aMano && !estado.hechos.includes("render") && estado.intentos < INTENTOS).sort(orden)[0];
const hechosAntes = () => {
  const limite = Date.now() - DIAS_SIN_REPETIR * 864e5;
  return ["Oil fire? Never use water (el ejemplo)", ...todos().filter(({ estado }) => Date.parse(estado.creado) > limite && estado.pregunta).map(({ estado }) => [estado.titulo, estado.pregunta].filter(Boolean).join(" · "))];
};

export class Trabajo {
  constructor(g, { dir, estado }) {
    this.g = g; this.dir = dir; this.e = estado;
    this.usoPrevio = estado.uso || [];
    const cfg = config();
    this.idioma = process.env.IDIOMA || cfg.voz?.idioma || "en";
    this.red = estado.red || "youtube";
    this.estilo = process.env.ESTILO || "viva";
    if (!existsSync(join(CASA, "estilos", this.estilo, "estilo.js"))) para(`No existe el estilo «${this.estilo}» (estilos/).`);
    const pref = join(CASA, "preferencias.md");
    this.preferencias = existsSync(pref) ? readFileSync(pref, "utf8").trim() : "";
  }

  guarda() {
    if (!this.dir) return;
    this.e.uso = [...this.usoPrevio, ...this.g.uso];
    json.escribe(join(this.dir, "auto.json"), this.e);
  }
  nota(texto) { console.log(`  nota: ${texto}`); this.e.notas.push(texto); }
  ruta(...r) { return join(this.dir, ...r); }

  // ---------------------------------------------------------------- 1 · tema y guion
  async tema() {
    this.chatGuion = this.g.chat(P.sistemaGuion(this));
    const refs = this.red === "youtube" && !this.e.idea ? await referente(process.env.REFERENT || undefined) : [];
    // El formato que toca, si esta red los alterna; con una idea dada, el que mejor le vaya.
    // Lo de actualidad no se elige solo: cuando le tocara salir ya sería viejo. Pidiéndolo («E» o «E: ...»), sí.
    const torn = P.formatos(this.red).torn.filter((x) => !/actualitat/i.test(P.formatoDe(this.red, x).nombre)), van = todos().filter(({ estado }) => estado.red === this.red && estado.formato).length;
    if (torn.length && !this.e.idea && !this.e.formato) this.e.formato = torn[van % torn.length];
    const formato = P.formatoDe(this.red, this.e.formato);
    if (formato.letra) console.log(`  formato: ${formato.letra} · ${formato.nombre}`);
    const esDeHoy = /actualitat/i.test(formato.nombre), deHoy = esDeHoy ? await actualidad() : [], enLaWeb = esDeHoy && !this.e.idea ? await viral() : [];
    if (esDeHoy) this.e.caduca ??= new Date(Date.now() + 10 * 864e5).toISOString().slice(0, 10);
    if (esDeHoy && !this.e.idea && !deHoy.length && !enLaWeb.length) para("No se ha podido leer lo que es actualidad. Se intenta otra vez en la próxima ejecución.");
    const r = this.lee(await this.chatGuion.di("tema", P.pideTema({
      idea: this.e.idea, nicho: process.env.NICHO, hechos: hechosAntes(), idioma: this.idioma, refs, formato, actualidad: deHoy, viral: enLaWeb, buscador: hayWeb(), sale: calendario(VIDEOS).libre[this.red],
    }), { esquema: P.ESQUEMA_TEMA }));
    Object.assign(this.e, { pregunta: r.elegido, titulo: r.titulo, busquedas: r.busquedas, paginas: r.paginas, web: r.web });
    console.log(`  ${r.elegido}`);
    const nombre = sinTildes(r.nombre || r.elegido).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "video";
    let libre = nombre;
    for (let i = 2; existsSync(join(VIDEOS, `${hoy()}-${libre}`)); i++) libre = `${nombre}-${i}`;
    this.dir = creaVideo(r.elegido, { nombre: libre, estilo: this.estilo });
    for (const f of ["video/escenas/01-gancho.js", "video/comun.js", "efectos.js", "plan.md", "notas.md"]) rmSync(this.ruta(f)); // las plantillas son para quien lo hace a mano
  }

  async guion() {
    const f = [...await oficiales(this.e.paginas || [], this.e.pregunta), ...await fuentes(this.e.busquedas || []), ...(P.formatoDe(this.red, this.e.formato).fuentes === "sense" ? [] : await paginas(this.e.web || [], recorta))];
    console.log(f.length ? `  fuentes: ${f.map((x) => x.titulo).join(", ")}` : "  sin fuentes");
    const formato = P.formatoDe(this.red, this.e.formato);
    if (!f.length && formato.fuentes === "amb") para("Sin fuentes, este vídeo no se cuenta. Se intenta otra vez en la próxima ejecución.");
    if (!f.length && formato.fuentes !== "sense") this.nota("No he trobat fonts: el guió va sense fonts, repassa les dades abans de publicar-lo.");
    const chat = this.chatGuion || this.g.chat(P.sistemaGuion(this)), esquema = { esquema: P.ESQUEMA_GUION };
    let r = this.lee(await chat.di("guion", P.pideGuion({ idea: this.e.idea, pregunta: this.e.pregunta, titulo: this.e.titulo, fuentes: f, cierre: process.env.CIERRE || CIERRE, idioma: this.idioma, formato }), esquema));
    r = this.lee(await chat.di("guion · repaso", P.repasaGuion(problemasGuion(r, f, this.idioma, formato)), esquema));
    let quedan = problemasGuion(r, f, this.idioma, formato);
    if (quedan.length && this.g.quedan() > 14) {
      console.log(quedan.map((x) => `  - ${x}`).join("\n"));
      r = this.lee(await chat.di("guion · arreglo", P.repasaGuion(quedan), esquema));
      quedan = problemasGuion(r, f, this.idioma, formato);
    }
    for (const q of quedan) this.nota(`Guió: ${q}`);
    this.e.dudas = quedan.some((q) => /^(El dato|La cita)/.test(q));
    if (r.frases.length < 5) para("El guion ha salido con menos de 5 frases.");
    for (const x of r.frases) x.resalta = palabraDe(x);
    this.escribeGuion(r, f);
    const nGancho = Math.max(1, Math.min(4, r.frases.findIndex((x) => !x.gancho)));
    await guion({ libres: [this.dir], marcas: { gancho: nGancho, idioma: this.idioma, estilo: this.estilo } });
    this.portada({ titular: String(r.portada || r.titulo).replace(/\s+/g, " ").trim() });
    rmSync(this.ruta("plan.md"), { force: true }); // el plan lo escribe quien dibuja, con los segundos de la voz
  }

  // El titular de la miniatura y el segundo del vídeo que lleva debajo.
  portada(cambios) {
    const g = json.lee(this.ruta("guion.json"));
    g.portada = { ...g.portada, ...cambios };
    json.escribe(this.ruta("guion.json"), g);
    return g.portada;
  }

  escribeGuion(r, f) {
    const celda = (s) => String(s).replace(/\|/g, "/").replace(/\s+/g, " ").trim(), [a, b] = r.ganchos;
    const cita = (x, letra) => x ? `**${letra}${r.elegido === letra ? " (el elegido)" : ""}**\n> ${x.frases.join(" ")}\n\nPrimer segundo: ${x.primer_segundo}\n` : "";
    writeFileSync(this.ruta("guion.md"), `# ${celda(r.titulo)}

**En una frase:** ${celda(r.en_una_frase)}

## Los dos ganchos

${cita(a, "A")}
${cita(b, "B")}
## Frase a frase

| # | Frase | Resalta | Lo que se ve |
|---|---|---|---|
${r.frases.map((x, i) => `| ${i + 1} | ${celda(x.dice)} | ${celda(x.resalta)} | ${celda(x.se_ve)} |`).join("\n")}

## Los sitios

${r.sitios.map((x) => `- ${celda(x)}`).join("\n")}

## Para leer de corrido

${r.frases.map((x) => x.dice.trim()).join(" ")}
`);
    writeFileSync(this.ruta("pie.txt"), r.pie.slice(0, 2).map((x) => x.trim()).join("\n") + "\n");
    writeFileSync(this.ruta("idea.md"), `# ${this.e.pregunta}\n\nHecho el ${this.e.creado}.\n\n## En una frase\n${r.en_una_frase}\n\n## Los datos y de dónde salen\n${r.datos.map((d) => `- ${d.dato} «${d.cita}» (${d.fuente})`).join("\n")}\n\n## Fuentes\n${f.map((x) => `- ${x.titulo}: ${x.url}`).join("\n") || "- Ninguna"}\n`);
  }

  lee(r) {
    try { return JSON.parse(r.texto.replace(/^\s*```(?:json)?|```\s*$/g, "")); } catch (err) { para(`Gemini no ha devuelto un JSON válido (${err.message}): ${r.texto.slice(0, 200)}`); }
  }

  // ---------------------------------------------------------------- 2 · la voz
  async voz() {
    const g = json.lee(this.ruta("guion.json")), motor = "gemini"; // siempre: si no responde, el vídeo espera
    g.voz = { ...(g.voz || {}), idioma: this.idioma, ...(process.env.GEMINI_VOZ ? { gemini: process.env.GEMINI_VOZ } : {}), ...(process.env.GEMINI_TONO ? { tono: process.env.GEMINI_TONO } : {}) };
    json.escribe(this.ruta("guion.json"), g);
    await voz({ libres: [this.dir], marcas: { motor } }, { gemini: this.g });
    ff(["-i", this.ruta("voz", "voz.wav"), "-c:a", "libmp3lame", "-b:a", "128k", this.ruta("voz", "voz.mp3")]); // la que se guarda en el repositorio
  }

  // ---------------------------------------------------------------- 3 · el dibujo
  // Abre la conversación de un paso, con el encargo y lo que ya está escrito y nada más: en un solo chat para todo, cada
  // mensaje volvía a mandar todos los de antes. dibujo: con los Gemini 4; si no, es un texto.
  abre(sistema, { dibujo = true } = {}) {
    vozEnWav(this.dir);
    this.chat = this.g.chat(sistema, { dibujo });
    this.delante = [P.encargo(this.dir), ...(existsSync(this.ruta("escenas.json")) ? [P.yaHecho(this.dir)] : [])];
  }

  // Pide archivos y los guarda. Si la respuesta se corta por el límite de salida, sigue en otro mensaje.
  // Devuelve { rutas, errores, texto } (errores: lo que no se ha guardado y por qué).
  // repaso: es opcional (espera poco a un modelo saturado) y no acepta un archivo que vuelve recortado.
  async archivos(etapa, partes, permite, { repaso = false } = {}) {
    const errores = [], rutas = [], completos = new Map(), parches = new Map();
    let dicho = "";
    let pide = [...(this.delante || []), ...[].concat(partes)];
    for (let i = 0; i < 4; i++) {
      if (this.g.quedan() <= 0) para(`Se han gastado las ${this.g.tope} peticiones de esta vez (GEMINI_LLAMADAS).`);
      const r = await this.chat.di(i ? `${etapa} · sigue` : etapa, pide, { opcional: repaso });
      dicho += `${r.texto}\n`;
      this.delante = null;
      if (repaso) r.texto = r.texto.replace(/^\W*PORTADA:\s*([\d.]+).*$/m, (_, s) => { this.portada({ segundo: Number(s) }); return ""; });
      const { archivos, cambios, aMedias } = separa(r.texto, r);
      for (const [k, x] of archivos) completos.set(ruta(k), x);
      for (const [k, x] of cambios) parches.set(ruta(k), [...(parches.get(ruta(k)) || []), ...x]);
      if (r.cortado) { pide = [P.seCorto([...completos.keys()], aMedias && ruta(aMedias))]; continue; }
      if (!completos.size && !parches.size && !/^\W*NADA\W*$/i.test(r.texto.trim()) && i < 2) { pide = [P.sinArchivos]; continue; }
      break;
    }
    // los cambios, sobre el archivo que acaba de llegar o sobre el que ya había
    for (const [k, bloques] of parches) {
      const hay = completos.get(k) ?? (existsSync(this.ruta(k)) ? readFileSync(this.ruta(k), "utf8") : null), r = hay === null ? { mal: "Ese archivo no existe todavía." } : aplica(hay, bloques);
      if (r.mal) { completos.delete(k); errores.push({ archivo: k, error: r.mal }); } else completos.set(k, r.texto);
    }
    for (const [k, x] of completos) {
      if (!permite(k, parches.has(k))) { console.log(`  no pedido, no se guarda: ${k}`); continue; }
      const mal = vigila(k, x);
      if (repaso && existsSync(this.ruta(k)) && x.length < 0.6 * readFileSync(this.ruta(k), "utf8").length) mal.push("Ha vuelto mucho más corto que antes: tiene que ir entero.");
      if (mal.length) { errores.push({ archivo: k, error: mal.join("\n") }); continue; }
      mkdirSync(dirname(this.ruta(k)), { recursive: true });
      writeFileSync(this.ruta(k), x);
      rutas.push(k);
    }
    console.log(`  ${rutas.length ? rutas.join(", ") : "sin cambios"}`);
    return { rutas, errores, texto: dicho };
  }

  async prueba(...args) {
    const r = await aparte([join(CASA, "automatico", "prueba.mjs"), this.dir, ...args], { minutos: 10, callado: true });
    const linea = r.salida.trim().split("\n").pop();
    try { return JSON.parse(linea); } catch {
      const que = r.tarde ? "Tarda demasiado en dibujarse: ¿un bucle que no acaba o miles de piezas por fotograma?" : (r.errores || r.salida).trim().split("\n").slice(-12).join("\n");
      return { errores: [{ archivo: "video/", error: que }], avisos: [], escenas: [] };
    }
  }

  foto() {
    const m = new Map(), mira = (r) => { if (existsSync(this.ruta(r))) m.set(r, readFileSync(this.ruta(r), "utf8")); };
    ["video/comun.js", "efectos.js"].forEach(mira);
    if (existsSync(this.ruta("video", "escenas"))) for (const f of readdirSync(this.ruta("video", "escenas"))) mira(`video/escenas/${f}`);
    return m;
  }
  vuelve(foto) { for (const [k, x] of foto) writeFileSync(this.ruta(k), x); }
  plan_() { return json.lee(this.ruta("escenas.json")); }

  // Lo que se le enseña antes de dibujar: el ejemplo terminado y las personas que hay, con sus posturas y sus caras.
  laminas() {
    return ["EL EJEMPLO (el principio, el medio y el final de cada escena):", { jpg: readFileSync(join(CASA, P.ejemploDe(this.estilo), "revisar", "escenas.jpg")) },
      "LAS PERSONAS de p.persona, con el nombre de cada postura y de cada cara:", { jpg: readFileSync(join(CASA, "guia", "personas.jpg")) }];
  }

  async plan() {
    // primero se piensa el vídeo entero, que es escribir, y después se dibujan sus piezas
    if (!existsSync(this.ruta("escenas.json"))) {
      this.abre(P.sistemaDibujo(this), { dibujo: false });
      await this.pideHasta("plan", [P.pidePlan(), ...this.laminas()], ["plan.md", "escenas.json"]);
    }
    this.abre(P.sistemaDibujo(this));
    const p = await this.pideHasta("piezas", [P.pideComun(), ...this.laminas()], ["video/comun.js"], ["plan.md", "escenas.json"]);
    json.escribe(this.ruta("escenas.json"), this.plan_().map((s, i) => ({ ...s, empieza: i ? s.empieza : 0, desde: p.escenas[i].empieza, hasta: p.escenas[i].acaba })));
  }

  // Pide unos archivos del plan y los prueba, con tres arreglos como mucho.
  async pideHasta(etapa, partes, quiere, tambien = []) {
    const permite = (r) => [...quiere, ...tambien].includes(r);
    const mira = async (mal) => {
      const faltan = quiere.filter((r) => !existsSync(this.ruta(r)) && !mal.some((x) => x.archivo === r));
      const errores = [...mal, ...faltan.map((archivo) => ({ archivo, error: "Falta este archivo." }))];
      return errores.length ? { errores } : this.prueba("plan");
    };
    let r = await this.archivos(etapa, partes, permite), p = await mira(r.errores);
    for (let i = 0; p.errores.length && i < 3; i++) {
      this.dice(p.errores);
      r = await this.archivos(`${etapa} · arreglo`, P.pideArreglo(p.errores), permite);
      p = await mira(r.errores);
    }
    if (p.errores.length && p.sobran?.length === p.errores.length && !p.sobran.includes(this.plan_()[0].archivo)) { // escenas demasiado cortas: la de antes sigue en su lugar
      json.escribe(this.ruta("escenas.json"), this.plan_().filter((s) => !p.sobran.includes(s.archivo)).map((s, i) => ({ ...s, archivo: s.archivo.replace(/^\d\d/, String(i + 1).padStart(2, "0")) })));
      p = await this.prueba("plan");
    }
    if (p.errores.length) { rmSync(this.ruta("escenas.json"), { force: true }); para(`El plan no ha salido bien: ${p.errores[0].error}`); }
    return p;
  }
  dice(errores) { for (const x of errores) console.log(`  ✗ ${x.archivo}: ${x.error.split("\n")[0]}`); }

  async escenas() {
    mkdirSync(this.ruta("video", "escenas"), { recursive: true });
    // las piezas comunes no se vuelven a escribir enteras: solo se les cambian líneas
    const permite = (r, parche) => (parche && r === "video/comun.js") || this.plan_().some((s) => r === `video/escenas/${s.archivo}`);
    const falta = (s) => !existsSync(this.ruta("video", "escenas", s.archivo));
    let hoja = null;
    for (;;) {
      const quedan = this.plan_().filter(falta), tanda = quedan.slice(0, quedan.length > POR_TANDA ? Math.ceil(quedan.length / 2) : POR_TANDA);
      if (!tanda.length) break;
      if (!hoja && quedan.length < this.plan_().length) hoja = (await this.prueba("escenas", this.plan_().filter((s) => !falta(s)).map((s) => s.archivo.replace(".js", "")).join(","))).hoja || null; // se sigue otro día
      this.abre(P.sistemaDibujo(this));
      const antes = this.foto(), n = (s) => s.archivo.slice(0, 2), nombre = tanda.length > 1 ? `${n(tanda[0])}-${n(tanda.at(-1))}` : n(tanda[0]);
      let r = await this.archivos(`escenas ${nombre}`, [P.pideEscenas(tanda, quedan.length === this.plan_().length), ...(hoja ? [{ jpg: readFileSync(hoja) }] : [])], permite);
      let p = await this.compruebaTanda(tanda, r.errores);
      for (let i = 0; p.errores.length && i < 2; i++) {
        this.dice(p.errores);
        r = await this.archivos(`escenas ${nombre} · arreglo`, P.pideArreglo(p.errores), permite);
        p = await this.compruebaTanda(tanda, r.errores);
      }
      if (p.errores.length) p = await this.salva(tanda, antes, p);
      hoja = p.hoja || null;
      this.guarda();
    }
  }

  async compruebaTanda(tanda, mal) {
    const faltan = tanda.filter((s) => !existsSync(this.ruta("video", "escenas", s.archivo)) && !mal.some((x) => x.archivo.endsWith(s.archivo)));
    const errores = [...mal, ...faltan.map((s) => ({ archivo: `video/escenas/${s.archivo}`, error: "Falta este archivo." }))];
    // aunque falte uno, se prueban los demás: todos los errores de una vez
    const p = readdirSync(this.ruta("video", "escenas")).length ? await this.prueba("escenas", tanda.map((s) => s.archivo.replace(".js", "")).join(",")) : { errores: [], avisos: [] };
    return { ...p, errores: [...errores, ...p.errores] };
  }

  // Lo que no hay forma de arreglar: se vuelve a lo que funcionaba y las escenas rotas se quitan (la de antes se alarga).
  async salva(tanda, antes, p) {
    const rotas = tanda.filter((s) => p.errores.some((x) => x.archivo.endsWith(s.archivo)));
    if (p.errores.some((x) => !x.archivo.startsWith("video/escenas/")) || !rotas.length) {
      for (const s of tanda) rmSync(this.ruta("video", "escenas", s.archivo), { force: true });
      this.vuelve(antes);
      para(`Las escenas ${tanda.map((s) => s.archivo).join(", ")} no funcionan:\n${p.errores[0].archivo}: ${p.errores[0].error}`);
    }
    for (const s of rotas) {
      rmSync(this.ruta("video", "escenas", s.archivo), { force: true });
      if (s === this.plan_()[0] || s.archivo.startsWith("01-")) para(`El gancho (${s.archivo}) no funciona: ${p.errores[0].error}`);
      this.nota(`L'escena ${s.archivo} no funcionava i s'ha tret: l'anterior dura més.`);
    }
    const plan = this.plan_().filter((s) => !rotas.some((r) => r.archivo === s.archivo));
    plan.forEach((s, i) => { if (plan[i + 1]) s.hasta = plan[i + 1].desde; });
    json.escribe(this.ruta("escenas.json"), plan);
    const q = await this.compruebaTanda(tanda.filter((s) => !rotas.includes(s)), []);
    if (q.errores.length) para(`${q.errores[0].archivo}: ${q.errores[0].error}`);
    return q;
  }

  // ---------------------------------------------------------------- 4 · mirarlo entero y arreglarlo
  async repaso() {
    const rondas = Number(process.env.RONDAS || 1);
    const permite = (r) => r === "video/comun.js" || (r.startsWith("video/escenas/") && existsSync(this.ruta(r)));
    for (let ronda = 1; ronda <= rondas; ronda++) {
      if (this.g.quedan() < 4) { this.nota("Sense peticions per a més repassos."); break; }
      const m = await fabrica("repaso", this.dir), p = await this.prueba("escenas");
      this.abre(P.sistemaDibujo({ ...this, corto: true }));
      if (!m.ok) para(`El repaso ha fallado: ${(m.errores || m.salida).slice(-600)}`);
      const texto = m.salida.split("\nLáminas:")[0].trim() + (p.avisos.length ? "\n" + p.avisos.map((x) => `  - ${x}`).join("\n") : "");
      const antes = this.foto();
      const { capturas = [] } = await this.prueba("capturas");
      const fotos = [...this.laminas().slice(0, 2), ...capturas.flatMap((x) => [`${x.t} s · ${x.escena}`, { jpg: readFileSync(x.ruta) }])];
      let r;
      try { r = await this.archivos(`repaso ${ronda}`, [...fotos, P.pideRepaso(texto, [...antes.keys()].filter((k) => k !== "efectos.js").join(", "), this.portada().titular)], permite, { repaso: true }); }
      catch (err) { this.nota(`Repàs ${ronda} no fet: ${String(err.message).split("\n")[0]}`); break; } // el vídeo ya funciona: se queda como está
      if (!r.rutas.length && !r.errores.length) break;
      const dice = [...r.texto.matchAll(/^\W*REPASO:\s*(.+?)\W*$/gm)].map((x) => x[1]), cambios = dice.length ? dice : r.rutas.map((k) => `${k}, sense explicació`);
      if (await this.oVuelve(`repaso ${ronda}`, r, antes, permite)) this.nota(`Repàs ${ronda}, corregit: ${cambios.join(" · ")}`);
      else { this.nota(`Els canvis del repàs ${ronda} trencaven el vídeo i s'han desfet.`); break; }
      this.guarda();
    }
  }

  // Prueba unos cambios; si rompen algo, una oportunidad de arreglarlos y, si no, todo como estaba.
  async oVuelve(etapa, r, antes, permite) {
    const mira = async (mal) => { const p = await this.prueba("escenas"); return [...mal, ...p.errores]; };
    let errores = await mira(r.errores);
    if (errores.length && this.g.quedan() > 2) {
      this.dice(errores);
      try { errores = await mira((await this.archivos(`${etapa} · arreglo`, P.pideArreglo(errores), permite, { repaso: true })).errores); } catch (err) { console.log(`  ${err.message}`); }
    }
    if (errores.length) { this.dice(errores); this.vuelve(antes); }
    return !errores.length;
  }

  async efectos() {
    if (/^(no|0|false)$/i.test(process.env.EFECTOS || "")) return;
    const permite = (r) => r === "efectos.js";
    this.abre(P.sistemaEfectos(), { dibujo: false }); // con el código de las escenas, para poner cada sonido en su momento
    try {
      let r = await this.archivos("efectos", P.pideEfectos(), permite);
      for (let i = 0; ; i++) {
        const m = r.errores.length || !r.rutas.length ? { ok: false, errores: r.errores[0]?.error || "Falta efectos.js" } : await fabrica("efectos", this.dir);
        const avisos = m.ok ? m.salida.split("\n").filter((l) => /^Más de 2 s sin|^  aviso:/.test(l)) : [];
        if (m.ok && (i || avisos.length < 2)) return;
        if (i >= 2) throw new Error(m.errores.slice(-300));
        r = await this.archivos("efectos · arreglo", P.pideArreglo([{ archivo: "efectos.js", error: m.ok ? avisos.join("\n") : (m.errores || m.salida).trim().split("\n").slice(0, 12).join("\n") }]), permite);
        if (m.ok && !r.rutas.length && !r.errores.length) return; // los avisos no son un error
      }
    } catch (err) {
      if (err.ajeno) throw err; // mejor mañana con sonidos que hoy sin ellos
      rmSync(this.ruta("efectos.js"), { force: true });
      this.nota(`Sense efectes de so: ${String(err.message).trim().split("\n").pop().slice(0, 200)}`);
    }
  }

  // ---------------------------------------------------------------- 5 · el vídeo
  async render() {
    vozEnWav(this.dir); // si se sigue otro día
    if (existsSync(this.ruta("efectos.js"))) { const m = await fabrica("efectos", this.dir); if (!m.ok) { rmSync(this.ruta("efectos.js")); this.nota("Els efectes de so fallaven i s'han tret."); } }
    let m = await fabrica("render", this.dir);
    if (!m.ok) { // un fotograma que la prueba no miró
      const permite = (r) => r === "video/comun.js" || (r.startsWith("video/escenas/") && existsSync(this.ruta(r)));
      const error = (m.errores || m.salida).trim().split("\n").slice(0, 14).join("\n");
      console.log(error);
      this.abre(P.sistemaDibujo({ ...this, corto: true }));
      const r = await this.archivos("render · arreglo", P.pideArreglo([{ archivo: "(el render, en un fotograma que no se había probado)", error }]), permite);
      const p = await this.prueba("escenas");
      if (r.errores.length || p.errores.length) para(`El render falla: ${error}`);
      m = await fabrica("render", this.dir);
      if (!m.ok) para(`El render falla: ${(m.errores || m.salida).trim().slice(-600)}`);
    }
    const saltos = /^Saltos de imagen.*: ([\d., ]+) s$/m.exec(m.salida);
    if (saltos) this.nota(`Possibles salts d'imatge als segons ${saltos[1]}.`);
  }

  // ---------------------------------------------------------------- el informe, en catalán: es para quien lleva el repositorio
  informe(cabecera) {
    const uso = [...this.usoPrevio, ...this.g.uso], miles = (n) => `${(n / 1000).toFixed(1)}k`;
    const suma = (k) => uso.reduce((s, x) => s + (x[k] || 0), 0);
    for (const x of this.g.fuera?.avisos || []) if (!this.e.notas.includes(x)) this.e.notas.push(x);
    const mas = uso.reduce((a, x) => Math.max(a, (x.salida || 0) + (x.piensa || 0)), 0);
    this.resumen = [
      cabecera, `Per a ${P.REDES[this.red]}`, this.e.pregunta ? `«${this.e.pregunta}»` : "", this.dir ? basename(this.dir) : "", "",
      ...(this.e.notas.length ? ["Per revisar:", ...this.e.notas.map((x) => `- ${x}`), ""] : []),
      ...uso.map((x) => `${x.etapa} · ${x.modelo} · ${miles(x.entrada)} entrada, ${miles(x.salida)} sortida, ${miles(x.piensa)} pensant${x.fin === "STOP" ? "" : ` · ${x.fin}`}`),
      uso.length ? `Total: ${uso.length} respostes · ${miles(suma("entrada"))} entrada · ${miles(suma("salida") + suma("piensa"))} sortida. La més llarga: ${miles(mas)} de 65,5k.` : "",
    ].join("\n").replace(/\n{3,}/g, "\n\n").trim();
    console.log(`\n${this.resumen}`);
    if (this.dir) writeFileSync(this.ruta("informe.md"), this.resumen.replace(/\n/g, "  \n") + "\n");
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, this.resumen.replace(/\n/g, "  \n") + "\n");
  }
}

// La ruta que ha escrito Gemini, con su carpeta si se la ha dejado.
function ruta(r) {
  if (/^(comun\.js|escenas\/)/.test(r)) return `video/${r}`;
  return /^\d\d-[\w-]+\.js$/.test(r) ? `video/escenas/${r}` : r;
}

const palabras = (s) => String(s).trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
const suelta = (w) => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
// La palabra que se marca, tal como está en la frase; si no está, la más larga.
function palabraDe({ dice, resalta }) {
  const w = palabras(dice), buena = w.find((x) => normal(x) === normal(resalta));
  return suelta(buena || [...w].sort((a, b) => suelta(b).length - suelta(a).length)[0]);
}

// Lo que se puede comprobar de un guion sin leerlo con criterio.
export function problemasGuion(r, f, idioma, { palabras: [min, max] } = P.formatoDe("")) {
  const mal = [], total = r.frases.reduce((n, x) => n + palabras(x.dice).length, 0);
  if (total < min * 0.8 || total > max * 1.08) mal.push(`Tiene ${total} palabras: tienen que ser de ${min} a ${max}.`);
  const g = r.frases.findIndex((x) => !x.gancho);
  if (g < 1 || g > 4 || r.frases.slice(g).some((x) => x.gancho)) mal.push("«gancho» tiene que ser true en las dos o tres primeras frases, y en ninguna más.");
  r.frases.forEach((x, i) => {
    if (idioma !== "en" && /\d/.test(x.dice)) mal.push(`Frase ${i + 1}: los números, en letra («${x.dice}»).`);
    if (/[—–"“”«»()[\]*_|#°%$€]/.test(x.dice)) mal.push(`Frase ${i + 1}: sin rayas, comillas, paréntesis ni símbolos.`);
    if (/\s/.test(x.resalta.trim()) || !palabras(x.dice).some((w) => normal(w) === normal(x.resalta))) mal.push(`Frase ${i + 1}: «resalta» tiene que ser una sola palabra de la frase, no «${x.resalta}».`);
    if (palabras(x.dice).length > 24) mal.push(`Frase ${i + 1}: es larga (${palabras(x.dice).length} palabras); pártela o recórtala.`);
  });
  if (r.pie.length < 2 || /#/.test(r.pie.join(""))) mal.push("«pie» son dos líneas sin hashtags.");
  const llano = (s) => normal(String(s).replace(/\s+/g, "")), textos = new Map(f.map((x) => [x.url, llano(x.texto)]));
  if (f.length) for (const d of r.datos) {
    const de = textos.get(d.fuente);
    if (!de) mal.push(`El dato «${d.dato}» no dice de qué fuente sale (tiene que ser una de las url que te he dado).`);
    else if (!String(d.cita).split(/\.{3}|…|\[.*?\]/).every((c) => de.includes(llano(c)))) mal.push(`La cita del dato «${d.dato}» no está en ${d.fuente}: o la copias letra por letra, o ese dato no se cuenta.`);
  }
  return mal;
}

async function muestra() {
  const lineas = ["✓ Prova de la Fábrica de Porqués: el motor funciona."];
  if (process.env.GEMINI_API_KEY) {
    const g = new Gemini(process.env.GEMINI_API_KEY), nombres = async (x) => (await g.elige(x)).map((m) => m.name.split("/").pop()).join(", ");
    lineas.push(`La clau de Gemini va bé. Text: ${await nombres(g.modelos)}. Dibuix: ${await nombres(g.modelosDibujo)}. Veu: ${await nombres([MODELO_VOZ])}.`);
    if (g.fuera) {
      const r = await g.fuera.genera("prova", { sistema: "Contestas en una palabra.", contents: [{ role: "user", parts: [{ text: "Di hola." }] }] }, []);
      lineas.push(r ? `OpenRouter va bé: els textos els fa ${r.modelo}.` : `OpenRouter no respon${g.fuera.agotado ? ` (${g.fuera.agotado})` : ""}: mentrestant, els textos els fa Gemini 3.8 Flash.`, ...g.fuera.avisos);
    } else lineas.push("Sense OpenRouter (falta el secret OPENROUTER_API_KEY, opcional): els textos els fa Gemini 3.8 Flash.");
  } else lineas.push("Falta el secret GEMINI_API_KEY: sense ell no es poden fer vídeos nous.");
  if (hayWeb()) {
    let falla = "";
    const l = await viral({ log: (x) => { falla += `${x} `; } }), p = await paginas(["CDC zombie preparedness campaign"], recorta, { log: (x) => { falla += `${x} `; } });
    lineas.push(falla || !l.length || !p.length ? `La cerca web falla: ${falla || "no troba res"}` : `La cerca web va bé: ${l.length} titulars i ${p.length} pàgines.`);
    console.log([...l.map((x) => `  viral: ${x.titulo} (${x.fecha}) ${x.url} · ${x.resumen}`), ...p.map((x) => `  página: ${x.titulo} ${x.url} · ${x.texto.length} letras: ${x.texto.slice(0, 160).replace(/\s+/g, " ")}`)].join("\n"));
  } else lineas.push("Sense cerca web (falta el secret TAVILY_API_KEY, opcional).");
  const m = await fabrica("render", "ejemplo/aceite");
  if (!m.ok) para(`El render del ejemplo falla: ${m.errores.slice(-600)}`);
  const mp4 = join(CASA, "salida", "aceite", "aceite.mp4");
  lineas.push(`Vídeo d'exemple: ${(statSync(mp4).size / 1e6).toFixed(1)} MB.`);
  console.log(`\n${lineas.join("\n")}`);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, lineas.join("  \n") + "\n");
  await telegram.mensaje(lineas.join("\n")); // el vídeo de ejemplo no se manda: su voz no es la de los vídeos
}
