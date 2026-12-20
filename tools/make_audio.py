"""Genera las voces inglesas del juego (assets/audio/<clave>.mp3) con sintetizadores neuronales que funcionan sin internet.

Qué se dice lo saca de tools/speech.json, que se crea desde los datos del juego con:   node tools/export_speech.mjs
Solo regenera los clips nuevos o cambiados (tools/audio_manifest.json guarda con qué se hizo cada fichero).

Voces (ver REPARTO): cada clip pide un papel y cada papel se reparte a un motor y una voz.
  m   voz principal (británica, hombre): letras, palabras, frases y la persona A de los diálogos
  f   voz de mujer (británica): la persona B de los diálogos y de las llamadas
  mu / fu   las mismas dos personas con acento norteamericano: diálogos de los viajes por Estados Unidos y Canadá
  p0, p1, p2   las voces de «Oído fino»: cada palabra de un par mínimo se graba con tres voces distintas
Motores que sabe usar:
  kokoro  Kokoro-82M v1.0 (Apache 2.0). kokoro-v1.0.onnx y voices-v1.0.bin de
          https://github.com/thewh1teagle/kokoro-onnx/releases  (pip install kokoro-onnx)
  piper   Piper (MIT). Voces .onnx de https://huggingface.co/rhasspy/piper-voices (en/en_GB/<voz>/medium)  (pip install piper-tts)

uso:  python3 tools/make_audio.py <carpeta con los modelos> [--force] [--check] [--only=m,f,p0…] [claves...]
        --check   después de generar, un reconocedor de voz (faster-whisper) transcribe cada clip nuevo y avisa de los que no
                  dicen lo que deberían (se apuntan en tools/audio_check.json)
        --verify  no genera nada: comprueba igual los clips que ya hay. Se puede acotar con --kinds=pair,line,phrase,word
                  (clases de clip), con --only=… (papeles) y con --sample=200 (una muestra al azar)
necesita: ffmpeg con libmp3lame y el motor de cada voz del reparto
"""
import hashlib, json, os, re, subprocess, sys, tempfile, wave

import numpy as np

GAME = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
OUT = os.path.join(GAME, 'assets', 'audio')
LIST = os.path.join(GAME, 'tools', 'speech.json')
MANIFEST = os.path.join(GAME, 'tools', 'audio_manifest.json')
CHECK = os.path.join(GAME, 'tools', 'audio_check.json')

# papel → (motor, voz). Cambiar una voz aquí y volver a ejecutar regenera solo los clips de ese papel.
# Elegidas midiendo las voces británicas con las mismas palabras y frases y sus fonemas exactos, y pasando el audio por
# un reconocedor de voz (tools/voice_test.py; ver README, «Las voces»): bm_lewis 3,5 % de errores, bf_emma sin errores de
# palabra (el reconocedor solo añadía artículos); bm_george, bm_fable, bf_isabella, bf_alice y bf_lily, entre 18 y 42 %.
REPARTO = {
    'm': ('kokoro', 'bm_lewis'),
    'f': ('kokoro', 'bf_emma'),
    'mu': ('kokoro', 'am_michael'),
    'fu': ('kokoro', 'af_heart'),
    'p0': ('kokoro', 'bm_lewis'),
    'p1': ('kokoro', 'bf_emma'),
    'p2': ('kokoro', 'af_heart'),
}
# ritmo según lo que se dice (1 = el normal de la voz; menos = más despacio): las letras y las palabras sueltas, claras y lentas
PACE = {'letter': 0.82, 'spell': 0.8, 'word': 0.88, 'pair': 0.86, 'phrase': 0.94, 'line': 1.0}
RATE = 24000
FILTER = ('silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.02,areverse,'
          'silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.08,areverse,'
          'highpass=f=60,afade=t=in:d=0.008,adelay=25,apad=pad_dur=0.12,loudnorm=I=-17:TP=-1.5:LRA=11')


def sentence(text):
    """una palabra suelta se dice con punto final: así la voz baja el tono en vez de dejarla en el aire"""
    return text if re.search(r'[.!?…]$', text) else text + '.'


class Piper:
    def __init__(self, folder, name):
        from piper import PiperVoice
        self.v = PiperVoice.load(os.path.join(folder, f'{name}.onnx'))

    def say(self, text, pace, ph=None):
        from piper import SynthesisConfig
        chunks = list(self.v.synthesize(sentence(text), syn_config=SynthesisConfig(length_scale=1.06 / pace, noise_scale=0.6, noise_w_scale=0.8)))
        return np.concatenate([c.audio_float_array for c in chunks]), chunks[0].sample_rate


class Kokoro:
    """Kokoro v1.0: las voces que empiezan por b son británicas (bm_ hombre, bf_ mujer) y por a, norteamericanas."""
    model = None

    def __init__(self, folder, name):
        if Kokoro.model is None:
            from kokoro_onnx import Kokoro as K
            Kokoro.model = K(os.path.join(folder, 'kokoro-v1.0.onnx'), os.path.join(folder, 'voices-v1.0.bin'))
        self.name = name
        self.lang = 'en-gb' if name[0] == 'b' else 'en-us'

    def say(self, text, pace, ph=None):
        # ph: la pronunciación exacta, en fonemas (para las palabras que se escriben igual y suenan distinto: «live», «read»…)
        if ph:
            a, sr = Kokoro.model.create(ph, voice=self.name, speed=pace, is_phonemes=True)
        else:
            t = sentence(text).replace('’', "'").replace('…', '...').replace('–', '-').replace('«', '"').replace('»', '"')
            a, sr = Kokoro.model.create(t, voice=self.name, speed=pace, lang=self.lang)
        return np.asarray(a, dtype=np.float32), sr


ENGINES = {'piper': Piper, 'kokoro': Kokoro}


def write_mp3(audio, sr, dst):
    """recorta silencios, iguala el volumen y guarda el clip en mp3"""
    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, 'v.wav')
        with wave.open(wav, 'wb') as wf:
            wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(sr)
            wf.writeframes((np.clip(audio, -1, 1) * 32767).astype('<i2').tobytes())
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-af', FILTER, '-ar', str(RATE), '-ac', '1',
                        '-c:a', 'libmp3lame', '-q:a', '4', dst], check=True)


def signature(engine, name, pace, text, ph):
    return hashlib.sha1(f'{engine}|{name}|{pace}|{RATE}|{FILTER}|{text}|{ph or ""}'.encode()).hexdigest()[:16]


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not args:
        sys.exit(__doc__)
    folder, only = args[0], set(args[1:])
    force, check = '--force' in sys.argv, '--check' in sys.argv
    roles = next((set(a.split('=')[1].split(',')) for a in sys.argv if a.startswith('--only=')), None)
    items = json.load(open(LIST, encoding='utf-8'))
    if '--verify' in sys.argv:   # solo comprobar los clips que ya hay: todos, o los de unas clases, o una muestra al azar
        kinds = next((set(a.split('=')[1].split(',')) for a in sys.argv if a.startswith('--kinds=')), None)
        n = next((int(a.split('=')[1]) for a in sys.argv if a.startswith('--sample=')), 0)
        pick = [it for it in items if (not only or it['key'] in only) and (not roles or it.get('voice', 'm') in roles) and (not kinds or it['kind'] in kinds)]
        if n and n < len(pick):
            import random
            pick = random.Random(7).sample(pick, n)
        return verify(pick)
    man = json.load(open(MANIFEST, encoding='utf-8')) if os.path.exists(MANIFEST) else {}
    # la pronunciación exacta de cada clip, en fonemas (la escribe tools/make_pron.py desde el diccionario británico)
    PRON = json.load(open(os.path.join(GAME, 'tools', 'pron.json'), encoding='utf-8')) if os.path.exists(os.path.join(GAME, 'tools', 'pron.json')) else {}
    os.makedirs(OUT, exist_ok=True)
    voices, made = {}, []
    for it in items:
        key, text, kind, role = it['key'], it['text'], it['kind'], it.get('voice', 'm')
        ph = it.get('ph') or PRON.get(key)
        if (only and key not in only) or (roles and role not in roles):
            continue
        engine, name = REPARTO[role]
        pace = PACE.get(kind, 0.95)
        sig = signature(engine, name, pace, text, ph)
        dst = os.path.join(OUT, key + '.mp3')
        if not force and man.get(key) == sig and os.path.exists(dst):
            continue
        if (engine, name) not in voices:
            voices[(engine, name)] = ENGINES[engine](folder, name)
        audio, sr = voices[(engine, name)].say(text, pace, ph)
        write_mp3(audio, sr, dst)
        man[key] = sig
        made.append(it)
        if len(made) % 25 == 0:
            json.dump(man, open(MANIFEST, 'w', encoding='utf-8'), indent=0, sort_keys=True)
            print(f'{len(made):5d}  {key:30s} {text}', flush=True)
    # fuera los clips que ya no usa nadie
    keys = {it['key'] for it in items}
    if not only and not roles:
        for f in os.listdir(OUT):
            if f.endswith('.mp3') and f[:-4] not in keys:
                os.remove(os.path.join(OUT, f))
                man.pop(f[:-4], None)
    json.dump(man, open(MANIFEST, 'w', encoding='utf-8'), indent=0, sort_keys=True)
    print(f'{len(made)} clips nuevos; {len(keys)} en total en assets/audio/')
    if check and made:
        verify(made)


def verify(items):
    """un reconocedor de voz transcribe cada clip: si no entiende lo que debería decir, se apunta para revisarlo.
    Lo oído y el texto se comparan por cómo suenan (los dos se pasan a fonemas), no por cómo se escriben: así «knight» y
    «night», «colour» y «color» o «20» y «twenty» cuentan como lo mismo.
    Para ir rápido los oye encadenados, varios de una vez con un silencio entre ellos, y reparte lo que ha entendido por el
    momento en que suena; los que así no cuadran los vuelve a oír uno a uno antes de apuntarlos."""
    from faster_whisper import WhisperModel
    from piper.phonemize_espeak import EspeakPhonemizer
    asr = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=os.cpu_count() or 2)
    esp = EspeakPhonemizer()
    SR, GAP = 16000, 0.9

    def phones(t):
        t = re.sub(r"[^A-Za-z0-9' -]", ' ', t.replace('’', "'"))
        return re.sub(r'[^a-zæɑɒɔəɜɪʊʌθðʃʒŋɡ]', '', ''.join(sum(esp.phonemize('en-gb-x-rp', t), [])).replace('ɹ', 'r').replace('ɐ', 'ə').replace('ɛ', 'e'))

    def lev(a, b):
        d = list(range(len(b) + 1))
        for i, x in enumerate(a, 1):
            p, d[0] = d[0], i
            for j, y in enumerate(b, 1):
                p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
        return d[-1]

    def pcm(key):
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(OUT, key + '.mp3'), '-f', 's16le', '-ar', str(SR), '-ac', '1', '-'],
                             check=True, capture_output=True).stdout
        return np.frombuffer(raw, dtype='<i2').astype(np.float32) / 32768

    def hear(audio, words=False):
        """lo que se oye: el texto o, con words, cada palabra con el momento en que suena"""
        segs, _ = asr.transcribe(audio, language='en', beam_size=3, condition_on_previous_text=False, word_timestamps=words)
        if not words:
            return ' '.join(s.text for s in segs)
        return [(w.start, w.end, w.word) for s in segs for w in (s.words or [])]

    def wrong(it, heard):
        """None si lo oído suena como el texto (con un margen de un sonido de cada ocho); si no, lo que se oyó"""
        ref, hyp = phones(it['text']), phones(heard)
        return heard.strip() if lev(ref, hyp) > max(1, len(ref) // 8) else None

    # las letras y las palabras de una o dos letras no se comprueban: sueltas, el reconocedor se las inventa
    todo = [it for it in items if it['kind'] not in ('letter', 'spell') and len(re.sub(r'[^a-z]', '', it['text'].lower())) >= 3]
    bad = json.load(open(CHECK, encoding='utf-8')) if os.path.exists(CHECK) else {}
    doubt, done, group, length = [], 0, [], 0.0

    def flush():
        nonlocal group, length, done
        if not group:
            return
        t, spans, parts = 0.0, [], []
        for it, a in group:
            spans.append((t, t + len(a) / SR))
            parts += [a, np.zeros(int(GAP * SR), dtype=np.float32)]
            t += len(a) / SR + GAP
        got = [''] * len(group)
        for start, end, text in hear(np.concatenate(parts), words=True):
            mid = (start + end) / 2
            k = min(range(len(spans)), key=lambda i: 0 if spans[i][0] <= mid <= spans[i][1] else min(abs(mid - spans[i][0]), abs(mid - spans[i][1])))
            got[k] += text
        for (it, a), heard in zip(group, got):
            if wrong(it, heard) is None:
                bad.pop(it['key'], None)
            else:
                doubt.append((it, a))
        done += len(group)
        print(f'  comprobados {done}/{len(todo)}', flush=True)
        group, length = [], 0.0

    for it in todo:
        a = pcm(it['key'])
        if group and (len(group) >= 8 or length + len(a) / SR + GAP > 27):
            flush()
        group.append((it, a))
        length += len(a) / SR + GAP
    flush()
    for it, a in doubt:   # los dudosos, otra vez y por separado
        hyp = wrong(it, hear(a))
        if hyp is None:
            bad.pop(it['key'], None)
        else:
            bad[it['key']] = {'texto': it['text'], 'oido': hyp, 'voz': it.get('voice', 'm'), 'clase': it['kind']}
            print(f'  ? {it["key"]:30s} «{it["text"]}» → «{hyp}»', flush=True)
    json.dump(bad, open(CHECK, 'w', encoding='utf-8'), ensure_ascii=False, indent=1, sort_keys=True)
    print(f'{len(todo)} clips comprobados ({len(doubt)} repasados uno a uno); {len(bad)} por revisar (tools/audio_check.json)')


if __name__ == '__main__':
    main()
