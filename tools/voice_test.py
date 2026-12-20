"""Mide voces inglesas con las mismas palabras y frases del curso, para elegir el reparto de tools/make_audio.py.

Cada voz dice la misma lista (letras sueltas, palabras cortas, pares mínimos y frases). Un reconocedor de voz
(faster-whisper) transcribe cada clip y se cuentan las letras que no coinciden con el texto. Es una medida automática:
sirve para comparar voces, no sustituye a oírlas.

uso:  python3 tools/voice_test.py <carpeta con los modelos> [voz ...]
      las voces se escriben motor:nombre  (kokoro:bm_george, piper:en_GB-cori-medium…); sin voces, prueba todas las de VOCES
"""
import os, re, sys, time

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_audio import ENGINES  # noqa: E402

VOCES = ['kokoro:bm_george', 'kokoro:bm_lewis', 'kokoro:bm_daniel', 'kokoro:bm_fable', 'kokoro:bf_emma', 'kokoro:bf_isabella',
         'kokoro:bf_alice', 'kokoro:bf_lily', 'kokoro:af_heart', 'kokoro:am_michael', 'kokoro:af_bella', 'kokoro:am_fenrir',
         'piper:en_GB-cori-medium', 'piper:en_GB-northern_english_male-medium', 'piper:en_GB-alba-medium', 'piper:en_US-ljspeech-medium']
TEXTOS = [
    'ship', 'sheep', 'cat', 'cut', 'think', 'three', 'very', 'berry', 'house', 'water', 'thirty', 'thirteen',
    'vegetable', 'comfortable', 'Wednesday', 'knife', 'enough', 'daughter',
    'Nice to meet you.', 'How old are you?', "I'm from Spain.", 'She works in a bank.', 'Where do you live?',
    "I don't like coffee.", 'There are two books on the table.', 'Can you help me, please?',
    'I have lived here for three years.', 'If I had more time, I would travel.', 'What time does the train leave?',
    "I've never been to Scotland.", 'Could you tell me where the station is?', 'The alarm has gone off at your house.',
]


def norm(t):
    t = t.lower().replace('’', "'")
    for a, b in (("i'm", 'i am'), ("don't", 'do not'), ("i've", 'i have'), ("can't", 'cannot'), ("it's", 'it is')):
        t = t.replace(a, b)
    return re.sub(r'[^a-z ]', '', t).strip()


def lev(a, b):
    d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, y in enumerate(b, 1):
            p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
    return d[-1]


def resample(a, sr, to=16000):
    n = int(len(a) * to / sr)
    return np.interp(np.linspace(0, len(a) - 1, n), np.arange(len(a)), a).astype(np.float32)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not args:
        sys.exit(__doc__)
    folder, voces = args[0], args[1:] or VOCES
    from faster_whisper import WhisperModel
    asr = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=os.cpu_count() or 2)
    rows = []
    for v in voces:
        engine, name = v.split(':')
        try:
            voice = ENGINES[engine](folder, name)
        except Exception as e:   # falta el modelo de esa voz
            print(f'{v:44s} no disponible: {e}', flush=True)
            continue
        errs = total = 0
        secs = dur = 0.0
        bad = []
        for t in TEXTOS:
            t0 = time.time()
            audio, sr = voice.say(t, 0.95 if ' ' in t else 0.88)
            secs += time.time() - t0
            dur += len(audio) / sr
            segs, _ = asr.transcribe(resample(audio, sr), language='en', beam_size=3, condition_on_previous_text=False)
            heard = norm(' '.join(s.text for s in segs))
            ref = norm(t)
            e = lev(ref.replace(' ', ''), heard.replace(' ', ''))
            errs += e
            total += len(ref.replace(' ', ''))
            if e:
                bad.append(f'{t} → {heard}')
        rows.append((errs / total, v, secs / dur, bad))
        print(f'{v:44s} errores de letra {100 * errs / total:5.1f} %   {secs / dur:4.2f} s de cálculo por s de audio   {"; ".join(bad[:6])}', flush=True)
    print('\nDe mejor a peor:')
    for e, v, rtf, _ in sorted(rows):
        print(f'  {v:44s} {100 * e:5.1f} %   ×{rtf:4.2f}')


if __name__ == '__main__':
    main()
