// «In the basement, your phone buzzes one last time. Mom is sheltering at her office.»
// Sótano a oscuras: la única luz fuerte es el móvil, que zumba una última vez e ilumina la cara de Teo;
// aparece el mensaje de Mom con corazón e «I am inside» y Teo suelta el aire y se deja caer sentado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SUELO_SOTANO, TEO, sombra, sotano, telefono } from "../comun.js";

export const empieza = "in@10";
const F = voz.frase(10);
export const ZUMBA = F.en("buzzes");
export const ULTIMA = F.en("last");
export const MAMA_TXT = F.en("mom");
export const OFICINA = F.en("office");

export function pinta(c, t) {
  const enciende = p.suaviza(p.rango(t, ZUMBA - 0.08, ZUMBA + 0.22));
  const alivio = p.suaviza(p.rango(t, MAMA_TXT + 0.28, OFICINA + 0.25));
  const vibra = p.visible(t, ZUMBA - 0.02, ULTIMA + 0.45, 0.1) * (0.85 + 0.15 * p.latido(t, ULTIMA, 0.2));
  const cardK = p.rango(t, MAMA_TXT - 0.08, MAMA_TXT + 0.22);

  // Acercamiento íntimo hacia el mensaje de Mom y reposo final
  const zoom = p.recorrido([
    [F.desde, 1.0],
    [ZUMBA + 0.25, 1.04],
    [MAMA_TXT + 0.25, 1.06],
    [30.85, 1.03],
    [31.15, 1.03],
  ])(t);

  p.pantalla(c, { x: 540, y: 1005, zoom }, () => {
    sotano(c, t, {
      luz: "oscura",
      rayosVerdes: 0.14 + 0.04 * Math.sin(t * 2.5),
      estanterias: true,
      ventana: true,
    });

    // Teo apoyado en la oscuridad, luego levanta el móvil y se deja caer sentado de alivio
    // x=315, alto=1010 -> hombroD ~(416, 1135..1245 según se sienta), alcance max 283 px
    const tx = 315;
    const ty = SUELO_SOTANO + 25 * alivio;
    const pose = t < MAMA_TXT + 0.26 ? ["agachado", "quieto", 0.65 * enciende] : ["quieto", "sentado", alivio];
    const cara = t < ZUMBA ? "triste" : t < MAMA_TXT - 0.04 ? "susto" : t < MAMA_TXT + 0.4 ? "duda" : "contento";
    const mira = t < ZUMBA ? 0.2 : t < MAMA_TXT ? 0.85 : p.mezcla(0.85, 0.62, alivio);
    const miraY = t < ZUMBA ? 0.35 : p.mezcla(0.18, -0.35, cardK * (1 - alivio * 0.45));

    const manoD = [
      p.mezcla(p.mezcla(470, 540, enciende), 515, alivio),
      p.mezcla(p.mezcla(1275, 1165, enciende), 1255, alivio),
    ];

    const pxMovil = manoD[0] + 28;
    const pyMovil = manoD[1] - 66;

    // Resplandor grande de la pantalla iluminando la oscuridad y la cara de Teo
    if (enciende > 0.02) {
      const pulsoLuz = 0.88 + 0.12 * Math.sin(t * 9) * vibra;
      const gl = c.createRadialGradient(pxMovil, pyMovil, 24, pxMovil - 95, pyMovil - 140, 660 * enciende);
      gl.addColorStop(0, p.alfa("#d4f5ff", 0.72 * enciende * pulsoLuz));
      gl.addColorStop(0.32, p.alfa("#6fd3ff", 0.34 * enciende * pulsoLuz));
      gl.addColorStop(0.68, p.alfa("#45a6ff", 0.1 * enciende));
      gl.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = gl;
      c.fillRect(-200, -100, 1500, 2100);
    }

    sombra(c, tx, ty + 8, 190, 0.38);
    let rTeo;
    e.objeto(c, (c) => {
      rTeo = p.persona(c, e, {
        x: tx,
        suelo: ty,
        alto: 1010,
        quien: TEO,
        pose,
        cara,
        mira,
        miraY,
        t,
        manoD,
      });
    });

    // Móvil sostenido hacia cámara (dibujado después para que la mano no tape el texto)
    e.objeto(c, (c) => {
      telefono(c, rTeo.manoD[0] + 28, rTeo.manoD[1] - 66, 235, {
        modo: enciende > 0.15 ? "mama" : "apagado",
        ang: 0.14 - 0.05 * alivio,
        t,
        vibra,
        brillo: enciende * 0.95,
      });
    });

    // Ondas del último zumbido saliendo del móvil
    if (vibra > 0.05) {
      e.ondas(c, pxMovil, pyMovil - 35, t, {
        n: 3,
        r0: 105,
        paso: 46,
        ang: -0.45,
        abre: 1.8,
        papel: "claro",
        grosor: 11,
        velocidad: 1.4,
      });
    }

    // Luz suave cálida encima de la mejilla de Teo mirando el móvil
    if (enciende > 0.05) {
      const gf = c.createRadialGradient(tx + 95, ty - 730, 10, tx + 70, ty - 750, 210);
      gf.addColorStop(0, p.alfa("#dff7ff", 0.32 * enciende));
      gf.addColorStop(1, "rgba(223,247,255,0)");
      c.fillStyle = gf;
      p.circulo(c, tx + 70, ty - 750, 210);
      c.fill();
    }

    // Tarjeta grande y legible del mensaje de Mom emergiendo del móvil
    if (cardK > 0.01) {
      const s = p.rebota(cardK);
      const cx = 735, cy = 785, w = 420, h = 258;
      c.save();
      c.translate(cx, cy);
      c.scale(s, s);

      // Cola del globo apuntando hacia el móvil
      e.pieza(
        c,
        (g) => {
          g.beginPath();
          g.moveTo(-140, h / 2 - 22);
          g.lineTo(-175, h / 2 + 58);
          g.lineTo(-82, h / 2 - 12);
          g.closePath();
        },
        "#f4f7fc",
        { plano: true, grosor: 8 },
      );

      e.objeto(c, (c) => {
        e.caja(c, -w / 2, -h / 2, w, h, 34, "#f4f7fc", { plano: true, grosor: 8 });
        // Cabecera verde recortada dentro de la tarjeta
        c.save();
        p.rectRedondo(c, -w / 2, -h / 2, w, h, 34);
        c.clip();
        c.fillStyle = "#20996c";
        c.fillRect(-w / 2, -h / 2, w, 86);
        c.restore();

        // Avatar mínimo de Mom
        e.bola(c, -148, -h / 2 + 43, 28, "#f0b48a", { plano: true, grosor: 4 });
        c.fillStyle = "#2c2029";
        p.circulo(c, -148, -h / 2 + 23, 18);
        c.fill();
        c.beginPath();
        c.arc(-148, -h / 2 + 43, 28, Math.PI, 0);
        c.fill();

        // Nombre "Mom" y corazón latiendo
        c.fillStyle = "#ffffff";
        c.font = e.letra("fuerte", 54);
        c.textAlign = "left";
        c.textBaseline = "middle";
        c.fillText("Mom", -104, -h / 2 + 45);

        const hk = 1 + 0.14 * Math.sin(t * 7);
        c.save();
        c.translate(148, -h / 2 + 44);
        c.scale(hk, hk);
        p.corazon(c, 0, 0, 56);
        c.fillStyle = "#ff5c72";
        c.fill();
        c.lineWidth = 4;
        c.strokeStyle = "#ffffff";
        c.stroke();
        c.restore();

        // Texto principal grande del mensaje
        c.fillStyle = "#1f1b3d";
        c.font = e.letra("fuerte", 60);
        c.textAlign = "center";
        c.fillText("I am inside", 0, 38);
      });

      // Pastilla «AT OFFICE» al decir «office»
      if (t > OFICINA - 0.12) {
        const os = p.rebota(p.rango(t, OFICINA - 0.12, OFICINA + 0.16));
        c.save();
        c.translate(78, h / 2 + 24);
        c.scale(os, os);
        e.cifra(c, 0, 0, "AT OFFICE", { tam: 36, papel: "acento" });
        c.restore();
      }
      c.restore();
    }
  });
}
