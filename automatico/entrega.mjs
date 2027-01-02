// Manda por Telegram vídeos ya renderizados: lo lanza .github/workflows/entrega.yml.   node automatico/entrega.mjs <video>…
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { CASA, json } from "../nucleo/base.mjs";
import * as telegram from "./telegram.mjs";

let mal = 0;
for (const v of process.argv.slice(2)) {
  const sal = join(CASA, "salida", v), mp4 = join(sal, `${v}.mp4`);
  if (!existsSync(mp4)) { console.log(`✗ ${v}: no está hecho`); mal++; continue; }
  const e = json.lee(join(CASA, "videos", v, "auto.json"));
  await telegram.foto(join(sal, "portada.jpg"));
  await telegram.video(mp4, `${e.red === "instagram" ? "Instagram" : "YouTube"} · ${e.titulo}\n\n${readFileSync(join(sal, "texto-del-post.txt"), "utf8").trim()}`);
  console.log(`✓ ${v}`);
}
if (mal) process.exit(1);
