// node automatico/pruebas/publica.mjs   La publicación, con Zernio, bundle.social y Buffer de mentira: no publica nada.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createCanvas } from "@napi-rs/canvas";
import { writeFileSync } from "node:fs";
import { ff, json } from "../../nucleo/base.mjs";
import { rotulo } from "../../nucleo/portada.mjs";
import { conecta, publica, revisaProgramadas } from "../publica.mjs";

assert.equal(rotulo(" Why the *ugly guy*  wins. "), "WHY THE UGLY GUY WINS");

const pedidos = [], modo = { bundle: "bien", zernio: "bien" };
let base;
const servidor = createServer((req, res) => {
  const trozos = [];
  req.on("data", (d) => trozos.push(d));
  req.on("end", () => {
    const b = Buffer.concat(trozos), manda = (x, s = 200) => { res.writeHead(s, { "content-type": "application/json" }); res.end(JSON.stringify(x)); };
    const j = /json/.test(req.headers["content-type"] || "") ? JSON.parse(b) : null, u = `${req.method} ${req.url}`;
    pedidos.push({ u, j, b, h: req.headers });
    if (u.startsWith("PUT /disco/")) return manda({});
    if (req.url.startsWith("/z/")) {
      if (req.headers.authorization !== "Bearer z") return manda({ error: "Unauthorized" }, 401);
      if (u === "GET /z/accounts") return manda({ accounts: [{ _id: "zy", platform: "youtube", displayName: "Panic for a Minute" }, { _id: "zi", platform: "instagram", username: "panicforaminute" }, { _id: "zx", platform: "instagram", username: "otro" }] });
      if (u === "POST /z/media/presign") return manda({ uploadUrl: `${base}/disco/${j.filename}`, publicUrl: `https://media.example/${j.filename}` });
      if (modo.zernio === "corta" && pedidos.filter((x) => x.u === u).length === 1) return manda({ error: "Bad gateway" }, 502);
      if (u === "GET /z/posts/prog") return manda({ post: { _id: "prog", platforms: [modo.programada] } });
      const red = j.platforms[0].platform;
      if (j.scheduledFor) return manda({ post: { _id: "prog", status: "scheduled", platforms: [{ platform: red, status: "pending" }] } }, 201);
      return manda({ post: { _id: "p1", platforms: [{ platform: red, status: "published", platformPostUrl: `https://${red}.example/1` }] } }, 201);
    }
    if (req.url.startsWith("/api/v1/")) {
      if (req.headers["x-api-key"] !== "b") return manda({ message: "Unauthorized" }, 401);
      if (u === "GET /api/v1/team/") return manda({ items: [{ id: "vacio" }, { id: "t1" }] });
      if (u.startsWith("GET /api/v1/team/")) return manda({ id: u.split("/").pop(), socialAccounts: u.endsWith("t1") ? ["YOUTUBE", "TIKTOK", "FACEBOOK", "THREADS"].map((type) => ({ type })) : [] });
      if (u === "POST /api/v1/upload/") { const jpg = b.includes("image/jpeg"); return manda({ id: jpg ? "ujpg" : "ump4", url: jpg ? "https://bundle.example/portada.jpg" : null }); }
      if (u === "POST /api/v1/post/") return modo.bundle === "lleno" ? manda({ message: "Monthly post limit reached" }, 403) : manda({ id: "bp", status: "SCHEDULED" });
      if (u === "GET /api/v1/post/bp") return manda({ id: "bp", status: "POSTED", externalData: { TIKTOK: { id: "1", permalink: "https://tiktok.example/1" }, FACEBOOK: { id: "2", permalink: "https://facebook.example/2" } }, errors: { THREADS: "caption" } });
    }
    if (u === "POST /subidas/uploads") return req.headers["upload-length"] === String(b.length) ? manda({ id: "asset1", status: "ready" }, 201) : manda({ message: "length" }, 400);
    if (u === "POST /buf") {
      if (j.query.includes("organizations")) return manda({ data: { account: { organizations: [{ id: "o1" }] } } });
      if (j.query.includes("channels(")) return manda({ data: { channels: [...["tiktok", "facebook", "threads"].map((x) => [x, x]), ["youtube", "Otro canal"], ...(modo.canal ? [["youtube", modo.canal]] : [])].map(([service, name]) => ({ id: service === "youtube" ? `c-${name}` : `c-${service}`, service, name, displayName: name, isDisconnected: false, isLocked: false })) } });
      if (j.query.includes("createPost")) return manda({ data: { createPost: j.variables.i.channelId === "c-threads" && modo.buffer === "no" ? { message: "no" } : { post: { id: j.variables.i.channelId } } } });
      return manda({ data: { post: { status: "sent", externalLink: `https://buffer.example/${j.variables.i}` } } });
    }
    manda({ message: `no sé contestar a ${u}` }, 404);
  });
});
await new Promise((ok) => servidor.listen(0, "127.0.0.1", ok));
base = `http://127.0.0.1:${servidor.address().port}`;
Object.assign(process.env, { NO_PROXY: "127.0.0.1", no_proxy: "127.0.0.1", GEMINI_ESPERA: "0", ZERNIO_API_BASE: `${base}/z`, BUNDLE_API_BASE: base, BUFFER_API_BASE: `${base}/buf`, BUFFER_UPLOADS_BASE: `${base}/subidas`, ZERNIO_API_KEY: "z", BUNDLE_SOCIAL_API_KEY: "b", BUFFER_ACCESS_TOKEN: "f" });
process.env.BUFFER_XARXES = "tiktok, facebook, threads";
for (const k of ["BUFFER_CANAL_YOUTUBE", "XARXES_YOUTUBE", "XARXES_INSTAGRAM", "PINTEREST_TAULER"]) delete process.env[k];

const casa = mkdtempSync(join(tmpdir(), "publica-"));
const video = (nombre, red) => {
  const d = join(casa, "salida", nombre);
  mkdirSync(d, { recursive: true }); mkdirSync(join(casa, "videos", nombre), { recursive: true });
  ff(["-f", "lavfi", "-i", "color=blue:s=1080x1920:r=60:d=1", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", "1", "-c:v", "libx264", "-c:a", "aac", "-pix_fmt", "yuv420p", join(d, `${nombre}.mp4`)]);
  const L = createCanvas(1080, 1920), c = L.getContext("2d"); c.fillStyle = "#ff0000"; c.fillRect(0, 0, 1080, 1920);
  writeFileSync(join(d, "portada.jpg"), L.toBuffer("image/jpeg"));
  json.escribe(join(d, "publicar.json"), { red, titulo: "El título", texto: "Dos líneas\nde texto", dudas: false });
  return [d, join(casa, "videos", nombre, "publicado.json")];
};
const color = (mp4, n) => [...execFileSync("ffmpeg", ["-v", "error", "-i", mp4, "-vf", `select=eq(n\\,${n}),scale=1:1`, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"])];
const callado = { log() {} };
try {
  const dice = [], servicios = await conecta((x) => dice.push(x));
  assert.deepEqual(dice, ["Zernio: YouTube, Instagram · no es toquen, perquè no es diuen «Panic for a Minute»: Instagram (otro)", "bundle.social: TikTok, Facebook, Threads", "Buffer: TikTok, Facebook, Threads"], "YouTube no va por bundle.social: gratis da 0 al día");

  // Instagram por Zernio; TikTok y Facebook, juntas, por bundle.social; lo que bundle.social no puede (Threads), por Buffer
  const [d, registro] = video("uno", "instagram");
  assert.deepEqual(await publica(d, registro, { servicios, ...callado }), ["✓ Instagram: https://instagram.example/1", "✓ TikTok: https://tiktok.example/1", "✓ Facebook: https://facebook.example/2", "✓ Threads: https://buffer.example/c-threads"]);
  const z = pedidos.find((x) => x.u === "POST /z/posts").j, bp = pedidos.filter((x) => x.u === "POST /api/v1/post/");
  assert.equal(z.platforms[0].platformSpecificData.instagramThumbnail, "https://media.example/portada.jpg");
  assert.equal(z.platforms[0].accountId, "zi", "la cuenta de otro proyecto, no");
  assert.equal(z.content, "El título\n\nDos líneas\nde texto");
  assert.equal(z.publishNow, true);
  assert.equal(bp.length, 1, "varias redes, una sola publicación de las 20");
  assert.deepEqual(bp[0].j.socialAccountTypes, ["TIKTOK", "FACEBOOK", "THREADS"]);
  assert.equal(bp[0].j.data.TIKTOK.thumbnail, "https://bundle.example/portada.jpg");
  const [r0, , b0] = color(join(d, "con-portada.mp4"), 0), [r1, , b1] = color(join(d, "con-portada.mp4"), 1);
  assert.ok(r0 > 200 && b0 < 60 && r1 < 60 && b1 > 200, "la portada es solo el primer fotograma");

  // otra vez: nada se repite
  const antes = pedidos.length;
  assert.equal((await publica(d, registro, { servicios, ...callado })).filter((x) => x.startsWith("✓")).length, 4);
  assert.equal(pedidos.length, antes);

  // sin publicaciones en bundle.social, todo a Buffer con la portada como miniatura
  modo.bundle = "lleno";
  const [d2, registro2] = video("dos", "instagram"), r2 = await publica(d2, registro2, { servicios, ...callado });
  assert.ok(r2.every((x) => x.startsWith("✓")), r2.join("\n"));
  const tk = pedidos.filter((x) => x.j?.variables?.i?.channelId === "c-tiktok").pop().j.variables.i;
  assert.deepEqual([tk.mode, tk.assets[0].video.metadata.thumbnailOffset], ["shareNow", 0]);
  assert.equal(json.lee(registro2).tiktok.servicio, "buffer");

  // Zernio se corta: se repite con la misma llave. Lo que nadie puede publicar se dice y se puede reintentar
  modo.zernio = "corta"; pedidos.length = 0;
  process.env.XARXES_YOUTUBE = "youtube, bluesky";
  const [d3, registro3] = video("tres", "youtube");
  assert.deepEqual(await publica(d3, registro3, { servicios, ...callado }), ["✓ YouTube: https://youtube.example/1", "✗ Bluesky: no està connectat a cap servei"]);
  const yt = pedidos.findLast((x) => x.u === "POST /z/posts" && x.j.platforms[0].platform === "youtube").j;
  assert.ok(yt.tags.includes("panic for a minute") && yt.tags.every((x) => x.length <= 100) && yt.tags.join(",").length <= 500, "YouTube lleva sus etiquetas");
  assert.equal(z.tags, undefined, "Instagram, no");
  const llaves = pedidos.filter((x) => x.u === "POST /z/posts").map((x) => x.h["idempotency-key"]);
  assert.ok(llaves.length === 2 && llaves[0] === llaves[1]);

  // un corte sin saber si ha salido no se repite, ni en otro servicio
  const cortado = [{ k: "bundle", nombre: "bundle.social", redes: ["tiktok"], s: { publica: async () => { throw Object.assign(new Error("sin conexión"), { dudoso: true }); } } }, servicios[2]];
  process.env.XARXES_INSTAGRAM = "tiktok";
  const [d4, registro4] = video("cuatro", "instagram"); pedidos.length = 0;
  assert.match((await publica(d4, registro4, { servicios: cortado, ...callado }))[0], /^⚠️ TikTok: no se sap/);
  assert.equal(pedidos.length, 0);

  // programado: solo Zernio, sin publicar ya; cuando toca, se apunta el enlace o se deja repetir
  process.env.XARXES_YOUTUBE = "youtube, tiktok"; modo.zernio = "bien"; pedidos.length = 0;
  const [d6, registro6] = video("seis", "youtube"), futuro = "2099-12-26T09:11:00.000Z";
  assert.deepEqual(await publica(d6, registro6, { servicios, cuando: futuro, ...callado }), ["✓ YouTube: programat per al 26 de desembre, a les 10:11", "✗ TikTok: no està connectat a cap servei"]);
  const p6 = pedidos.filter((x) => x.u === "POST /z/posts");
  assert.deepEqual([p6.length, p6[0].j.scheduledFor, p6[0].j.publishNow], [1, futuro, undefined]);
  await publica(d6, registro6, { servicios: servicios.slice(0, 1), cuando: futuro, ...callado });
  assert.equal(pedidos.filter((x) => x.u === "POST /z/posts").length, 1, "no se programa dos veces");
  assert.deepEqual(await revisaProgramadas(registro6, servicios[0].s), []);
  const pasada = () => json.escribe(registro6, { youtube: { servicio: "zernio", id: "prog", programado: "2020-01-01T09:11:00.000Z" } });
  pasada(); modo.programada = { platform: "youtube", status: "published", platformPostUrl: "https://youtube.example/6" };
  assert.deepEqual(await revisaProgramadas(registro6, servicios[0].s), ["✓ YouTube: https://youtube.example/6"]);
  assert.equal(json.lee(registro6).youtube.url, "https://youtube.example/6");
  pasada(); modo.programada = { platform: "youtube", status: "failed", errorMessage: "token" };
  assert.deepEqual(await revisaProgramadas(registro6, servicios[0].s), ["✗ YouTube: token"]);
  assert.deepEqual(json.lee(registro6), { fallos: { youtube: 1 } });

  // si no se dice otra cosa, Buffer solo publica en YouTube, y nunca en el canal de otro proyecto
  delete process.env.BUFFER_XARXES; for (const k of ["ZERNIO_API_KEY", "BUNDLE_SOCIAL_API_KEY", "XARXES_YOUTUBE", "XARXES_INSTAGRAM"]) delete process.env[k];
  const dice5 = [], [d5, registro5] = video("cinco", "youtube");
  assert.deepEqual((await conecta((x) => dice5.push(x)))[0].redes, []);
  assert.match(dice5[0], /cap canal de YouTube que es digui «Panic for a Minute» \(hi ha: Otro canal\)/);
  modo.canal = "Panic For A Minute"; pedidos.length = 0;
  assert.deepEqual(await publica(d5, registro5, { servicios: await conecta(callado.log), ...callado }), ["✓ YouTube: https://buffer.example/c-Panic For A Minute"]);
  const y5 = pedidos.filter((x) => x.j?.query?.includes("createPost"));
  assert.equal(y5.length, 1);
  assert.deepEqual([y5[0].j.variables.i.channelId, y5[0].j.variables.i.metadata.youtube.title, y5[0].j.variables.i.metadata.youtube.type], ["c-Panic For A Minute", "El título", "short"]);
  console.log("✓ la publicación va bien");
} finally { servidor.close(); rmSync(casa, { recursive: true, force: true }); }
