#!/usr/bin/env python3
"""El segundo de cada palabra de la voz, con Whisper en local (gratis, sin clave ni cuota).

  python automatico/palabras.py <audio> <guion.json> <salida.json>

guion.json: {"idioma": "es", "palabras": ["¿Por", "qué", ...]}   las palabras que se han mandado leer, en orden
salida.json: {"inicio": s, "oidas": n, "coinciden": 0-1, "palabras": [{"dice", "desde", "hasta"}]}

El texto es siempre el del guion (Whisper no lo cambia) y los tiempos son los de Whisper; lo que Whisper oye distinto
(«180» por «ciento ochenta») se reparte por letras dentro de su tramo.
"""
import difflib
import json
import os
import re
import subprocess
import sys
import unicodedata

import numpy as np

SR = 16000


def normal(palabra):
    s = unicodedata.normalize("NFD", palabra.lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in s if not unicodedata.combining(c)))


def lee_audio(ruta):
    # con ffmpeg y no con PyAV: sus versiones nuevas rompen el lector de faster-whisper
    crudo = subprocess.run(["ffmpeg", "-v", "error", "-i", ruta, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                           capture_output=True, check=True).stdout
    return np.frombuffer(crudo, dtype=np.float32)


def oye(audio, idioma, texto):
    from faster_whisper import WhisperModel

    modelo = WhisperModel(os.environ.get("WHISPER_MODELO") or "small", device="cpu", compute_type="int8")
    trozos, _ = modelo.transcribe(audio, language=idioma.split("-")[0], word_timestamps=True, beam_size=5,
                                  initial_prompt=texto[:800], condition_on_previous_text=False)
    return [{"dice": w.word.strip(), "desde": float(w.start), "hasta": float(w.end)}
            for t in trozos for w in (t.words or []) if normal(w.word)]


def donde_empieza(guion, oidas):
    """Índice de la palabra oída con la que empieza el guion (0 si la voz no dice nada antes)."""
    a, b = [normal(w) for w in guion[:6]], [normal(o["dice"]) for o in oidas]
    mejor, donde = 0.0, 0
    for i in range(len(b)):
        r = difflib.SequenceMatcher(a=a, b=b[i:i + len(a)], autojunk=False).ratio()
        if r > mejor:
            mejor, donde = r, i
    return donde if mejor >= 0.6 and donde >= 3 else 0


def reparte(palabras, desde, hasta):
    pesos = [len(normal(p)) + 2 for p in palabras]
    total, t, fuera = sum(pesos), desde, []
    for p in pesos:
        d = (hasta - desde) * p / total
        fuera.append((t, t + d))
        t += d
    return fuera


def alinea(guion, oidas, dura):
    """Los tiempos (desde, hasta) de cada palabra del guion, y qué parte coincide tal cual con lo oído."""
    sm = difflib.SequenceMatcher(a=[normal(w) for w in guion], b=[normal(o["dice"]) for o in oidas], autojunk=False)
    fuera, iguales = [None] * len(guion), 0
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == "equal":
            iguales += i2 - i1
            for k in range(i2 - i1):
                fuera[i1 + k] = (oidas[j1 + k]["desde"], oidas[j1 + k]["hasta"])
        elif op == "replace":
            fuera[i1:i2] = reparte(guion[i1:i2], oidas[j1]["desde"], oidas[j2 - 1]["hasta"])
    i = 0
    while i < len(fuera):  # las que Whisper no oyó: entre sus vecinas
        if fuera[i] is not None:
            i += 1
            continue
        j = i
        while j < len(fuera) and fuera[j] is None:
            j += 1
        desde = fuera[i - 1][1] if i else 0.0
        hasta = fuera[j][0] if j < len(fuera) else min(dura, desde + 0.3 * (j - i))
        fuera[i:j] = reparte(guion[i:j], desde, max(hasta, desde + 0.05 * (j - i)))
        i = j
    limpio, antes = [], 0.0
    for desde, hasta in fuera:  # siempre hacia delante
        desde = max(desde, antes)
        hasta = max(hasta, desde + 0.04)
        limpio.append((desde, hasta))
        antes = desde + 0.02
    return limpio, iguales / max(1, len(guion))


def main():
    ruta, entrada, salida = sys.argv[1:4]
    with open(entrada, encoding="utf-8") as f:
        pedido = json.load(f)
    guion = pedido["palabras"]
    audio = lee_audio(ruta)
    oidas = oye(audio, pedido.get("idioma") or "es", " ".join(guion))
    if not oidas:
        sys.exit("Whisper no ha oído ninguna palabra en la voz.")
    k = donde_empieza(guion, oidas)
    tiempos, coinciden = alinea(guion, oidas[k:], len(audio) / SR)
    with open(salida, "w", encoding="utf-8") as f:
        json.dump({"inicio": oidas[k]["desde"] if k else 0, "oidas": len(oidas), "coinciden": round(coinciden, 3),
                   "palabras": [{"dice": w, "desde": round(a, 3), "hasta": round(b, 3)} for w, (a, b) in zip(guion, tiempos)]},
                  f, ensure_ascii=False)


if __name__ == "__main__":
    main()
