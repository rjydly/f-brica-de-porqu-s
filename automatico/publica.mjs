// Publica un vídeo ya hecho en las redes, gratis y con su miniatura, repartiéndolo entre tres servicios:
//   Zernio         2 cuentas, publicaciones sin límite, miniatura propia      → YouTube e Instagram
//   bundle.social  20 publicaciones al mes; una a varias redes cuenta como una, miniatura propia → las demás. (YouTube, no: su plan gratis da 0 al día)
//   Buffer         3 canales, sin límite al mes; no acepta miniatura, solo un fotograma: la portada va en el primero → cuando bundle.social no puede
// Cada red va al primer servicio que la tenga conectada. Si ese dice que no, se prueba el siguiente; si no se sabe si ha
// salido (se corta la conexión), no: saldría dos veces. Lo publicado se apunta en videos/<vídeo>/publicado.json.
// No lee ni ejecuta nada de lo que ha escrito Gemini: aquí están las claves de las redes.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { basename, join } from "node:path";
import { EnvHttpProxyAgent, FormData, fetch } from "undici";
import { ff, json } from "../nucleo/base.mjs";

const proxy = new EnvHttpProxyAgent(), AGENTE = "fabrica-de-porques/1.0";
const ORDEN = ["zernio", "bundle", "buffer"];
export const NOMBRES = { youtube: "YouTube", instagram: "Instagram", tiktok: "TikTok", facebook: "Facebook", threads: "Threads", pinterest: "Pinterest", bluesky: "Bluesky", linkedin: "LinkedIn" };
// A qué redes va cada vídeo, según para cuál se ha hecho. Se cambia con XARXES_YOUTUBE y XARXES_INSTAGRAM.
export const DESTINOS = { youtube: "youtube", instagram: "instagram,tiktok,facebook,threads" };
export const destinosDe = (red) => (process.env[`XARXES_${red.toUpperCase()}`] || DESTINOS[red]).toLowerCase().split(/[\s,]+/).filter(Boolean);

// Las etiquetas de YouTube: las de siempre más las del título («STUCK IN QUICKSAND? NEVER PULL YOUR LEG» → dos). Caben 500 caracteres.
const ETIQUETAS = ["panic for a minute", "what to do", "survival tips", "how to survive", "never do this", "explained", "animation", "animated shorts", "facts", "why"];
export function etiquetasDe(titulo) {
  const suyas = titulo.toLowerCase().split(/[?!.,:]+/).map((x) => x.replace(/["“”<>]/g, "").trim()).filter((x) => x && x.length <= 60);
  return [...new Set([...suyas, ...ETIQUETAS])].filter((x) => x.length > 2);
}

const espera = (s) => new Promise((ok) => setTimeout(ok, s * 1000 * Number(process.env.GEMINI_ESPERA ?? 1)));
const recorta = (s, n) => (s.length <= n ? s : `${s.slice(0, n - 1).trimEnd()}…`);

// Un error lleva `dudoso` si la petición pudo llegar a publicar aunque aquí no se sepa.
async function pide(url, { metodo = "GET", cabeceras = {}, cuerpo, minutos = 2, publica = false, intentos = 3 } = {}) {
  for (let i = 1; ; i++) {
    let r, error;
    try {
      const datos = cuerpo === undefined || cuerpo instanceof FormData || Buffer.isBuffer(cuerpo) ? cuerpo : JSON.stringify(cuerpo);
      r = await fetch(url, { method: metodo, body: datos, dispatcher: proxy, signal: AbortSignal.timeout(minutos * 60e3), headers: { "User-Agent": AGENTE, ...(typeof datos === "string" ? { "Content-Type": "application/json" } : {}), ...cabeceras } });
      const texto = await r.text();
      let j; try { j = JSON.parse(texto); } catch { j = {}; }
      if (r.ok) return Object.assign(j, { _estado: r.status });
      const dice = j.message || j.error?.message || j.error || j.errors?.[0]?.message || texto;
      error = Object.assign(new Error(`HTTP ${r.status}: ${String(typeof dice === "string" ? dice : JSON.stringify(dice)).slice(0, 240)}`), { estado: r.status });
    } catch (err) {
      if (err.estado) throw err;
      error = new Error(`sin conexión (${err.cause?.code || err.name})`); // sin la dirección, que puede llevar una firma
    }
    const pasajero = !error.estado || error.estado >= 500 || error.estado === 429;
    error.dudoso = publica && (!error.estado || error.estado >= 500);
    if (!pasajero || error.dudoso || i >= intentos) throw error;
    await espera(10 * i);
  }
}

// ---------------------------------------------------------------- los tres servicios: { redes(), publica(v, redes) → { red: { url } | { error, dudoso } } }

// Las claves pueden ser de una cuenta donde también hay redes de otros proyectos: solo se publica en las que se llaman como este.
const CUENTA = () => process.env.COMPTE || "Panic for a Minute";
const limpio = (x) => String(x || "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

class Zernio {
  constructor(clave) { this.base = process.env.ZERNIO_API_BASE || "https://zernio.com/api/v1"; this.cabeceras = { Authorization: `Bearer ${clave}` }; }
  async redes() {
    const r = await pide(`${this.base}/accounts`, { cabeceras: this.cabeceras });
    const mias = r.accounts.filter((x) => [x.username, x.displayName].some((n) => limpio(n).includes(limpio(CUENTA())))), otras = r.accounts.filter((x) => !mias.includes(x));
    if (otras.length) this.aviso = `no es toquen, perquè no es diuen «${CUENTA()}»: ${otras.map((x) => `${NOMBRES[x.platform] || x.platform} (${x.username || x.displayName || "sense nom"})`).join(", ")}`;
    this.cuentas = new Map(mias.map((x) => [x.platform, x._id || x.id]));
    return [...this.cuentas.keys()];
  }
  async sube(ruta, contentType) {
    const s = await pide(`${this.base}/media/presign`, { metodo: "POST", cabeceras: this.cabeceras, cuerpo: { filename: basename(ruta), contentType, size: statSync(ruta).size } });
    await pide(s.uploadUrl, { metodo: "PUT", cabeceras: { "Content-Type": contentType }, cuerpo: readFileSync(ruta), minutos: 15 });
    return s.publicUrl;
  }
  async publica(v, redes) {
    const video = await this.sube(v.mp4, "video/mp4"), portada = await this.sube(v.portada, "image/jpeg"), sale = {};
    for (const red of redes) {
      const datos = { youtube: { title: recorta(v.titulo, 100), visibility: "public", madeForKids: false, categoryId: "27" }, instagram: { instagramThumbnail: portada, shareToFeed: true } }[red] || {};
      const cuerpo = { content: red === "instagram" ? `${v.titulo}\n\n${v.texto}` : v.texto, mediaItems: [{ type: "video", url: video, thumbnail: portada }], platforms: [{ platform: red, accountId: this.cuentas.get(red), platformSpecificData: datos }], ...(v.cuando ? { scheduledFor: v.cuando } : { publishNow: true }), ...(red === "youtube" ? { tags: etiquetasDe(v.titulo) } : {}) };
      // con la misma llave no puede salir dos veces: aquí sí se puede repetir
      const llave = createHash("sha256").update(`${v.nombre} ${red} ${this.cuentas.get(red)} ${v.vez([red])}`).digest("hex").slice(0, 32);
      try {
        let r;
        for (let i = 0; ; i++) {
          try { r = await pide(`${this.base}/posts`, { metodo: "POST", cabeceras: { ...this.cabeceras, "Idempotency-Key": llave }, cuerpo, minutos: 12, publica: true }); break; }
          catch (err) { if (!(err.dudoso || err.estado === 409) || i >= 4) throw Object.assign(err, { dudoso: err.dudoso || err.estado === 409 }); await espera(60); }
        }
        const id = r.post?._id || r.post?.id;
        if (v.cuando && id && r.post.status === "scheduled") { sale[red] = { id, programado: v.cuando }; continue; }
        let p = r.post?.platforms?.find((x) => x.platform === red) || {};
        for (let i = 0; i < 20 && id && !["published", "failed"].includes(p.status); i++) { // sigue procesándose
          await espera(30);
          p = (await pide(`${this.base}/posts/${id}`, { cabeceras: this.cabeceras })).post?.platforms?.find((x) => x.platform === red) || p;
        }
        const fallo = p.errorMessage || r.platformResults?.find((x) => x.platform === red)?.error || p.status;
        sale[red] = p.status === "published" ? { id, url: p.platformPostUrl || "" } : { id, error: String(fallo || "no dice si ha salido"), dudoso: p.status !== "failed" || /did not confirm/i.test(fallo) };
      } catch (err) { sale[red] = { error: err.message, dudoso: !!err.dudoso }; }
    }
    return sale;
  }
  // Cómo ha acabado una programada: { url }, { error } o, si aún no ha salido, nada.
  async mira(id, red) {
    const { post } = await pide(`${this.base}/posts/${id}`, { cabeceras: this.cabeceras }), p = post?.platforms?.find((x) => x.platform === red) || {};
    return p.status === "published" ? { url: p.platformPostUrl || "" } : p.status === "failed" ? { error: String(p.errorMessage || "ha fallat") } : null;
  }
}

class Bundle {
  constructor(clave) { this.base = `${process.env.BUNDLE_API_BASE || "https://api.bundle.social"}/api/v1`; this.cabeceras = { "x-api-key": clave }; }
  async redes() {
    const { items } = await pide(`${this.base}/team/`, { cabeceras: this.cabeceras });
    const equipos = await Promise.all(items.map((x) => pide(`${this.base}/team/${x.id}`, { cabeceras: this.cabeceras })));
    this.equipo = equipos.sort((a, b) => (b.socialAccounts?.length || 0) - (a.socialAccounts?.length || 0))[0];
    return (this.equipo?.socialAccounts || []).map((x) => x.type.toLowerCase()).filter((x) => x !== "youtube"); // gratis no deja
  }
  async sube(ruta, type) {
    const f = new FormData();
    f.set("teamId", this.equipo.id);
    f.set("file", new Blob([readFileSync(ruta)], { type }), basename(ruta));
    return pide(`${this.base}/upload/`, { metodo: "POST", cabeceras: this.cabeceras, cuerpo: f, minutos: 15 });
  }
  async publica(v, redes) {
    const [video, portada] = [await this.sube(v.ligero(85e6), "video/mp4"), await this.sube(v.portada, "image/jpeg")];
    const comun = { text: v.texto, uploadIds: [video.id] }, thumbnail = portada.url;
    const datos = {
      instagram: { ...comun, type: "REEL", thumbnail, shareToFeed: true }, tiktok: { ...comun, type: "VIDEO", thumbnail, privacy: "PUBLIC_TO_EVERYONE" }, facebook: { ...comun, type: "REEL", thumbnail },
      pinterest: { ...comun, text: recorta(v.titulo, 100), description: v.texto, thumbnail, boardName: process.env.PINTEREST_TAULER || "" }, bluesky: { ...comun, text: recorta(v.texto, 300) }, linkedin: { ...comun, thumbnail },
    };
    const referenceKey = `${v.nombre}-${[...redes].sort().join("-")}-${v.vez(redes)}`.slice(-128);
    const cuerpo = { teamId: this.equipo.id, title: v.titulo, referenceKey, status: "SCHEDULED", postDate: new Date().toISOString(), socialAccountTypes: redes.map((x) => x.toUpperCase()), data: Object.fromEntries(redes.map((x) => [x.toUpperCase(), datos[x] || comun])) };
    let r;
    for (let i = 0; !r; i++) {
      try { r = await pide(`${this.base}/post/`, { metodo: "POST", cabeceras: this.cabeceras, cuerpo, publica: true }); } catch (err) {
        if (err.estado === 409) r = await pide(`${this.base}/post/reference-key/${encodeURIComponent(referenceKey)}`, { cabeceras: this.cabeceras });
        else if (err.dudoso && i < 3) await espera(30); // con su referencia, repetirla no la duplica
        else throw err;
      }
    }
    for (let i = 0; i < 40 && !["POSTED", "ERROR"].includes(r.status); i++) { await espera(30); r = await pide(`${this.base}/post/${r.id}`, { cabeceras: this.cabeceras }); }
    const acabado = ["POSTED", "ERROR"].includes(r.status);
    return Object.fromEntries(redes.map((x) => {
      const X = x.toUpperCase(), hecho = r.externalData?.[X];
      if (hecho?.id || hecho?.permalink || (r.status === "POSTED" && !r.errors?.[X])) return [x, { id: r.id, url: hecho?.permalink || "" }];
      return [x, { id: r.id, error: r.errors?.[X] || r.error || "no dice si ha salido", dudoso: !acabado }];
    }));
  }
}

// Con Buffer se publica solo en YouTube, si no se dice otra cosa: lo demás que haya en esa cuenta puede ser de otros proyectos.
const REDES_BUFFER = () => (process.env.BUFFER_XARXES || "youtube").toLowerCase().split(/[\s,]+/).filter((x) => x && x !== "pinterest");

class Buffer3 {
  constructor(clave) { this.base = process.env.BUFFER_API_BASE || "https://api.buffer.com"; this.subidas = process.env.BUFFER_UPLOADS_BASE || "https://uploads.buffer.com"; this.cabeceras = { Authorization: `Bearer ${clave}` }; }
  async consulta(query, variables, publica = false) {
    const r = await pide(this.base, { metodo: "POST", cabeceras: this.cabeceras, cuerpo: { query, variables }, publica });
    if (r.errors?.length) throw new Error(String(r.errors[0].message).slice(0, 240));
    return r.data;
  }
  async redes() {
    const o = (await this.consulta("query { account { organizations { id } } }")).account.organizations;
    this.org = o[0]?.id;
    const c = (await this.consulta("query ($o: OrganizationId!) { channels(input: { organizationId: $o }) { id service name displayName isDisconnected isLocked } }", { o: this.org })).channels;
    const van = c.filter((x) => !x.isDisconnected && !x.isLocked && REDES_BUFFER().includes(x.service));
    // En YouTube, solo el que se llama como este (o el de ese id).
    const busca = process.env.BUFFER_CANAL_YOUTUBE || CUENTA(), yt = c.filter((x) => x.service === "youtube");
    const mio = van.find((x) => x.service === "youtube" && (x.id === busca || [x.name, x.displayName].some((n) => limpio(n) === limpio(busca))));
    if (REDES_BUFFER().includes("youtube") && !mio) this.aviso = `cap canal de YouTube que es digui «${busca}» (hi ha: ${yt.map((x) => `${x.displayName || x.name}${x.isDisconnected ? ", desconnectat" : x.isLocked ? ", bloquejat" : ""}`).join("; ") || "cap"})`;
    this.canales = new Map(van.filter((x) => x.service !== "youtube" || x === mio).map((x) => [x.service, x.id]));
    return [...this.canales.keys()];
  }
  async sube(ruta) {
    const b64 = (s) => Buffer.from(s).toString("base64");
    return pide(`${this.subidas}/uploads`, { metodo: "POST", minutos: 15, cuerpo: readFileSync(ruta), cabeceras: { ...this.cabeceras, "Tus-Resumable": "1.0.0", "Content-Type": "application/offset+octet-stream", "Upload-Length": String(statSync(ruta).size), "Upload-Metadata": `filename ${b64(basename(ruta))},organizationId ${b64(this.org)}` } });
  }
  async publica(v, redes) {
    const subidos = {}, sale = {};
    for (const red of redes) {
      const metadata = { facebook: { facebook: { type: "reel" } }, instagram: { instagram: { type: "reel", shouldShareToFeed: true } }, youtube: { youtube: { type: "short", title: recorta(v.titulo, 100), categoryId: "27", privacy: "public", madeForKids: false } } }[red];
      const ruta = red === "youtube" ? v.mp4 : v.conPortada(); // en YouTube no deja elegir la miniatura: el vídeo va tal cual
      let a;
      try { a = subidos[ruta] ||= await this.sube(ruta); } catch (err) { sale[red] = { error: err.message }; continue; } // solo es el archivo: aún no hay nada publicado
      const input = { channelId: this.canales.get(red), text: red === "bluesky" ? recorta(v.texto, 300) : v.texto, schedulingType: "automatic", mode: "shareNow", assets: [{ video: { id: a.id, ...(["instagram", "tiktok"].includes(red) ? { metadata: { thumbnailOffset: 0 } } : {}) } }], ...(metadata ? { metadata } : {}) };
      try {
        const r = (await this.consulta("mutation ($i: CreatePostInput!) { createPost(input: $i) { ... on PostActionSuccess { post { id } } ... on MutationError { message } } }", { i: input }, true)).createPost;
        if (!r.post) throw new Error(r.message);
        let p = {};
        for (let i = 0; i < 20 && !["sent", "error"].includes(p.status); i++) { await espera(30); p = (await this.consulta("query ($i: PostId!) { post(input: { id: $i }) { status externalLink error { message } } }", { i: r.post.id })).post; }
        sale[red] = p.status === "sent" ? { id: r.post.id, url: p.externalLink || "" } : { id: r.post.id, error: p.error?.message || "no dice si ha salido", dudoso: p.status !== "error" };
      } catch (err) { sale[red] = { error: err.message, dudoso: !!err.dudoso }; }
    }
    return sale;
  }
}

const SERVICIOS = { zernio: ["Zernio", "ZERNIO_API_KEY", Zernio], bundle: ["bundle.social", "BUNDLE_SOCIAL_API_KEY", Bundle], buffer: ["Buffer", "BUFFER_ACCESS_TOKEN", Buffer3] };

// Los servicios que tienen clave, con las redes que hay conectadas en cada uno.
export async function conecta(log = console.log) {
  const hay = [];
  for (const k of ORDEN) {
    const [nombre, clave, Clase] = SERVICIOS[k];
    if (!process.env[clave]) continue;
    try {
      const s = new Clase(process.env[clave]);
      hay.push({ k, nombre, s, redes: await s.redes() });
      log(`${nombre}: ${hay.at(-1).redes.map((x) => NOMBRES[x] || x).join(", ") || "cap compte connectat"}${s.aviso ? ` · ${s.aviso}` : ""}`);
    } catch (err) { log(`${nombre}: no va (${err.message})`); }
  }
  return hay;
}

// carpeta: salida/<vídeo>, con el .mp4, portada.jpg y publicar.json. registro: videos/<vídeo>/publicado.json.
// cuando: fecha ISO para dejarlo programado. Solo Zernio lo programa; los demás publicarían ya, así que no se usan.
// Devuelve una línea por red, para el mensaje.
export async function publica(carpeta, registro, { servicios, cuando, log = console.log } = {}) {
  if (cuando) servicios = servicios.filter((x) => x.k === "zernio");
  const d = json.lee(join(carpeta, "publicar.json")), nombre = basename(carpeta), mp4 = join(carpeta, `${nombre}.mp4`);
  const hecho = existsSync(registro) ? json.lee(registro) : {}, faltan = destinosDe(d.red).filter((x) => !hecho[x]?.url && !hecho[x]?.id && !hecho[x]?.dudoso), fallos = {};
  const v = {
    vez: (redes) => redes.reduce((n, x) => n + (hecho.fallos?.[x] || 0), 0), // después de un fallo seguro, el siguiente intento es otra publicación
    cuando, nombre, mp4, portada: join(carpeta, "portada.jpg"), titulo: d.titulo, texto: d.texto,
    ligero(tope) {
      if (statSync(mp4).size <= tope) return mp4;
      const r = join(carpeta, "ligero.mp4");
      ff(["-i", mp4, "-c:v", "libx264", "-crf", "21", "-preset", "medium", "-maxrate", "9M", "-bufsize", "18M", "-c:a", "copy", "-movflags", "+faststart", r]);
      return r;
    },
    conPortada() { // la portada, un solo fotograma al principio: es el que se elige como miniatura
      const r = join(carpeta, "con-portada.mp4");
      if (!existsSync(r)) ff(["-i", mp4, "-i", this.portada, "-filter_complex", "[1:v]scale=1080:1920,setsar=1,format=yuv420p[p];[0:v][p]overlay=enable='eq(n,0)',format=yuv420p[v]", "-map", "[v]", "-map", "0:a", "-c:v", "libx264", "-crf", "19", "-preset", "medium", "-maxrate", "12M", "-bufsize", "24M", "-c:a", "copy", "-movflags", "+faststart", r]);
      return r;
    },
  };
  for (const { k, nombre: servicio, s, redes } of servicios) {
    const suyas = faltan.filter((x) => redes.includes(x));
    if (!suyas.length) continue;
    log(`${servicio}: ${suyas.join(", ")}…`);
    let r;
    try { r = await s.publica(v, suyas); } catch (err) { r = Object.fromEntries(suyas.map((x) => [x, { error: err.message, dudoso: !!err.dudoso }])); }
    for (const red of suyas) {
      const x = r[red];
      if (x.error) { log(`  ${red}: ${x.error}`); (fallos[red] ||= []).push(`${servicio}: ${x.error}`); }
      if (x.error && !x.dudoso) { hecho.fallos = { ...hecho.fallos, [red]: (hecho.fallos?.[red] || 0) + 1 }; json.escribe(registro, hecho); continue; }
      hecho[red] = { servicio: k, ...(x.id ? { id: x.id } : {}), ...(x.error ? { dudoso: x.error } : x.programado ? { programado: x.programado } : { url: x.url }), cuando: new Date().toISOString() };
      json.escribe(registro, hecho); // enseguida: si algo se corta después, no se publica otra vez
      faltan.splice(faltan.indexOf(red), 1);
    }
  }
  return destinosDe(d.red).map((red) => {
    const x = hecho[red], n = NOMBRES[red] || red;
    if (x?.dudoso) return `⚠️ ${n}: no se sap si ha sortit, mira-ho a l'app (${x.dudoso})`;
    if (x?.programado && !x.url) return `✓ ${n}: programat per al ${hora(x.programado)}`;
    if (x) return `✓ ${n}${x.url ? `: ${x.url}` : ""}`;
    return `✗ ${n}: ${fallos[red]?.join(" · ") || "no està connectat a cap servei"}`;
  });
}

export const hora = (iso) => new Date(iso).toLocaleString("ca-ES", { timeZone: "Europe/Madrid", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });

// Las programadas que ya tenían que haber salido: apunta su enlace, o quita la que ha fallado para poder repetirla.
export async function revisaProgramadas(registro, zernio) {
  const hecho = json.lee(registro), lineas = [];
  for (const [red, x] of Object.entries(hecho)) {
    if (!x?.programado || x.url || new Date(x.programado) > new Date()) continue;
    const r = await zernio.mira(x.id, red), n = NOMBRES[red] || red;
    if (!r) { lineas.push(`… ${n}: encara no ha sortit (tocava el ${hora(x.programado)})`); continue; }
    if (r.error) { delete hecho[red]; hecho.fallos = { ...hecho.fallos, [red]: (hecho.fallos?.[red] || 0) + 1 }; lineas.push(`✗ ${n}: ${r.error}`); }
    else { x.url = r.url; lineas.push(`✓ ${n}: ${r.url}`); }
    json.escribe(registro, hecho);
  }
  return lineas;
}
