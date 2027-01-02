// Los efectos de sonido: cada uno en lo que se mueve, en su fotograma (guia/sonido.md).
import { voz } from "#voz";

const lista = [];
const suena = (sonido, t, op = {}) => lista.push({ sonido, t, ...op });
const en = (n, palabra, nth) => voz.frase(n).en(palabra, nth);
// el contador suma un dólar: la moneda cae en la ranura y los dígitos cambian
const suma = (t, tono = 1) => {
  suena("metal", t + 0.02, { nivel: -16, tono: 1.5 * tono, que: "la moneda entra en la ranura" });
  suena("campana", t + 0.12, { nivel: -14, tono, que: "el contador suma un dólar" });
};
const cascada = (t, n, paso, nivel = -19) => { for (let i = 0; i < n; i++) suena("metal", t + i * paso, { nivel, tono: 1.5 + 0.12 * (i % 4), ...(i ? {} : { que: "botan las monedas" }) }); };

// 1 · el contador se enciende en el pasillo
suena("zas", 0.05, { desde: "inicio", nivel: -16, que: "la cámara se aleja de Nora" });
suena("clic", en(1, "dollar"), { nivel: -14, que: "se enciende la pantalla" });
suena("campana", en(1, "dollar") + 0.1, { nivel: -14 });
cascada(en(1, "every"), 5, 0.2);

// 2 · la puerta
suena("madera", 2.76, { nivel: -11, que: "Nora choca con la puerta" });
suena("pop", en(2, "bumped"), { nivel: -15, que: "la puerta abre los ojos" });
suma(en(2, "one"));

// 3 · el pisotón del metro
suena("pop", en(3, "sorry") + 0.12, { nivel: -16, que: "sale su «sorry!»" });
suena("aplasta", en(3, "stepped"), { nivel: -11, que: "le pisan el pie" });
suma(en(3, "two"), 1.06);

// 4 · la silla de la cocina
suena("pop", en(4, "sorry") + 0.12, { nivel: -16 });
suena("madera", en(4, "chair"), { nivel: -12, tono: 1.2, que: "la silla se tambalea" });
suma(en(4, "three"), 1.12);
suena("tic", en(4, "breakfast") + 0.1, { nivel: -17, que: "el reloj de la cocina" });

// 5 · ocho veces al día
suena("sube", en(5, "average") + 0.25, { nivel: -15, que: "el contador llena el cielo" });
["says", "sorry", "about"].forEach((x, i) => suena("pop", en(5, x), { nivel: -15, tono: 1 + i * 0.1, que: "burbuja de «sorry!»" }));
suena("golpe", en(5, "8") + 0.05, { nivel: -11, que: "late el 8" });

// 6 · el año entero
for (let i = 0; i < 6; i++) suena("papel", 12.62 + i * 0.33, { nivel: -18, tono: 1 + 0.05 * i, ...(i ? {} : { que: "vuelan las hojas del calendario" }) });
suena("bien", en(6, "2920") + 0.1, { nivel: -13, que: "2,920" });
cascada(en(6, "dollars") + 0.1, 4, 0.17);

// 7 · la corredora y la torre
suena("impulso", en(7, "and") + 0.15, { nivel: -16, que: "pasa Lola corriendo" });
["eight", "says", "sorry"].forEach((x, i) => suena("pop", en(7, x), { nivel: -16, tono: 1.1 + i * 0.1 }));
suena("golpe", en(7, "20") + 0.05, { nivel: -12, que: "late el 20" });
suena("sube", en(7, "thats") + 0.25, { nivel: -14, tono: 1.1, que: "crece la torre de billetes" });
suena("confeti", en(7, "7300") + 0.15, { nivel: -12, que: "7,300" });
cascada(en(7, "dollars") + 0.05, 4, 0.18);

// 8 · el que importa es gratis
suena("gota", en(8, "sorry"), { nivel: -16, que: "un «sorry!» bajito" });
suena("roce", en(8, "matters"), { nivel: -16, que: "el abrazo" });
suena("chispa", en(8, "free") + 0.05, { nivel: -13, que: "el contador se deshace en corazones" });

// 9 · el sillón
suena("roce", en(9, "this"), { nivel: -17, que: "abraza el sillón" });
suena("papel", en(9, "someone"), { nivel: -18, que: "caen billetes como hojas" });
suena("muelle", en(9, "apologizes") + 0.1, { nivel: -16, que: "el sillón se encoge de vergüenza" });
suena("campana", en(9, "furniture") + 0.1, { nivel: -14, que: "sonríe: final" });

export default lista;
