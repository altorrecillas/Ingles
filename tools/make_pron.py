"""Calcula cómo se pronuncia todo lo que el juego dice (tools/speech.json; antes: node tools/export_speech.mjs).

Escribe dos cosas:
  tools/pron.json      clave → fonemas para el sintetizador (los usa tools/make_audio.py con las voces de Kokoro)
  js/data/pron.js      clave → transcripción fonética como la de un diccionario (/ˈhæpi/), la que enseña el juego
y, con --dict, el diccionario del «Pronunciador»:  assets/pron/dict.json  (palabra → transcripción)

De dónde sale la pronunciación (acento británico estándar, el de los diccionarios para estudiantes):
  · palabras sueltas: del léxico británico de misaki (gb_gold.json y gb_silver.json, Apache 2.0), el mismo con el que se
    entrenaron las voces de Kokoro. Si una palabra se escribe igual que otra y suena distinto (live, read, close…), se
    elige por su clase (VERB, NOUN, ADJ…), que viene en el vocabulario.
  · frases: eSpeak NG (voz en-gb-x-rp) decide qué palabras van fuertes y cuáles débiles; las fuertes se sustituyen por
    la forma del léxico para que una palabra suene igual sola que dentro de una frase.
  · tools/pron_fix.json: correcciones a mano (palabras y frases concretas). Ver «LISTA DE REVISIÓN» al ejecutar.
  · las voces norteamericanas (diálogos de Estados Unidos y Canadá) usan eSpeak NG con la voz en-us.

uso:  python3 tools/make_pron.py <carpeta con gb_gold.json y gb_silver.json> [--dict] [--review]
        --review  lista las decisiones dudosas: palabras con dos pronunciaciones dentro de frases y palabras que no
                  están en el léxico
necesita: piper-tts (trae eSpeak NG). El léxico: pip download misaki --no-deps; dentro del .whl, misaki/data/gb_*.json
"""
import json, os, re, sys

GAME = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
LIST = os.path.join(GAME, 'tools', 'speech.json')
FIX = os.path.join(GAME, 'tools', 'pron_fix.json')
OUT_PH = os.path.join(GAME, 'tools', 'pron.json')
OUT_JS = os.path.join(GAME, 'js', 'data', 'pron.js')
OUT_DICT = os.path.join(GAME, 'assets', 'pron', 'dict.json')

VOW = 'AIQWYOaeiouæɑɒɔəɛɜɪʊʌᵊᵻɐ'
PUNCT = '.,!?;:—–…'

# ---------------------------------------------------------------- eSpeak → alfabeto de Kokoro (misaki)
GB = [('ʲ', ''), ('aɪə', 'Iə'), ('aʊə', 'Wə'), ('eɪ', 'A'), ('aɪ', 'I'), ('aʊ', 'W'), ('ɔɪ', 'Y'), ('əʊ', 'Q'), ('tʃ', 'ʧ'), ('dʒ', 'ʤ'),
      ('iə', 'ɪə'), ('eə', 'ɛː'), ('æ', 'a'), ('ɐ', 'ə'), ('e', 'ɛ')]
US = [('ʲ', ''), ('eɪ', 'A'), ('aɪ', 'I'), ('aʊ', 'W'), ('ɔɪ', 'Y'), ('oʊ', 'O'), ('tʃ', 'ʧ'), ('dʒ', 'ʤ'), ('ɜː', 'ɜɹ'), ('ɚ', 'əɹ'), ('ɐ', 'ə'),
      ('ɾ', 'T'), ('ː', ''), ('e', 'ɛ')]


def conv(s, table):
    for a, b in table:
        s = s.replace(a, b)
    return s


def gb_token(tok):
    t = conv(tok, GB)
    # la «y» final de happy, city, twenty: i breve, no ɪ
    t = re.sub(r'(?<=[^ˈˌAIQWYaeiouɑɒɔəɛɜɪʊʌː])ɪ$', 'i', t) if len(t) > 2 and 'ˈ' in t[:-1] else t
    return {'wˈɒn': 'wˈʌn', 'wˌɒn': 'wˌʌn', 'ðɪ': 'ði'}.get(t, t)


# ---------------------------------------------------------------- alfabeto de Kokoro → transcripción de diccionario
SHOW = [('a', 'æ'), ('ɛː', 'eə'), ('ɛ', 'e'), ('A', 'eɪ'), ('I', 'aɪ'), ('W', 'aʊ'), ('Y', 'ɔɪ'), ('Q', 'əʊ'), ('ʧ', 'tʃ'), ('ʤ', 'dʒ'),
        ('ɹ', 'r'), ('ɡ', 'g'), ('ᵊ', 'ə'), ('ɐ', 'ə')]
UNSHOW = [('eɪ', 'A'), ('aɪ', 'I'), ('aʊ', 'W'), ('ɔɪ', 'Y'), ('əʊ', 'Q'), ('tʃ', 'ʧ'), ('dʒ', 'ʤ'), ('eə', 'ɛː'), ('e', 'ɛ'), ('æ', 'a'), ('r', 'ɹ'), ('g', 'ɡ')]
# formas débiles: así suenan de verdad estas palabras cuando no llevan el acento de la frase (y así las enseñamos)
WEAK = {'can': 'kən', 'and': 'ənd', 'of': 'əv', 'from': 'frəm', 'for': 'fə', 'at': 'ət', 'was': 'wəz', 'were': 'wə', 'them': 'ðəm',
        'than': 'ðən', 'as': 'əz', 'us': 'əs', 'shall': 'ʃəl', 'a': 'ə', 'an': 'ən', 'the': 'ðə', 'to': 'tə', 'some': 'səm', 'must': 'məst',
        'am': 'əm', 'but': 'bət', 'that': 'ðət', 'there': 'ðə', 'her': 'hə', 'your': 'jə', 'you': 'ju', 'do': 'du', 'does': 'dəz',
        'have': 'həv', 'has': 'həz', 'had': 'həd', 'would': 'wəd', 'should': 'ʃəd', 'could': 'kəd', 'are': 'ə', 'or': 'ɔː', 'be': 'bi',
        'been': 'bɪn', 'he': 'hi', 'she': 'ʃi', 'we': 'wi', 'me': 'mi'}
# solo estas se enseñan débiles siempre que no llevan acento (las demás dependen demasiado de la frase)
WEAK_SHOWN = {'can', 'and', 'of', 'from', 'for', 'at', 'was', 'were', 'them', 'than', 'as', 'a', 'an', 'the', 'to'}
ONSETS = {'pl', 'pr', 'bl', 'br', 'tr', 'dr', 'kl', 'kr', 'gl', 'gr', 'fl', 'fr', 'θr', 'ʃr', 'sp', 'st', 'sk', 'sm', 'sn', 'sl', 'sw', 'sf',
          'spr', 'str', 'skr', 'spl', 'skw', 'tw', 'dw', 'kw', 'gw', 'θw', 'pj', 'bj', 'tj', 'dj', 'kj', 'gj', 'fj', 'vj', 'mj', 'nj', 'hj',
          'lj', 'sj', 'zj', 'θj', 'stj', 'spj', 'skj'}
DVOW = ['aɪə', 'aʊə', 'eɪ', 'aɪ', 'ɔɪ', 'aʊ', 'əʊ', 'ɪə', 'eə', 'ʊə', 'iː', 'ɑː', 'ɔː', 'uː', 'ɜː', 'ɪ', 'i', 'e', 'æ', 'ʌ', 'ɒ', 'ʊ', 'u', 'ə']
DCON = ['tʃ', 'dʒ'] + list('pbtdkgfvθðszʃʒhmnŋlrjw')


def segments(w):
    """«kəmpjˈuːtə» (ya con símbolos de diccionario) → [(símbolo, es_vocal, acento)]"""
    out, i, st = [], 0, ''
    while i < len(w):
        if w[i] in 'ˈˌ':
            st = w[i]; i += 1; continue
        for v in DVOW:
            if w.startswith(v, i):
                out.append((v, True, st)); st = ''; i += len(v); break
        else:
            for c in DCON:
                if w.startswith(c, i):
                    out.append((c, False, '')); i += len(c); break
            else:
                i += 1
    return out


def show_word(ph, mono_plain=True):
    """una palabra en el alfabeto de Kokoro → como en el diccionario: «kəmpjˈuːtə» → «kəmˈpjuːtə»"""
    seg = segments(conv(ph, SHOW))
    nv = sum(1 for s in seg if s[1])
    out = []
    for k, (p, isv, st) in enumerate(seg):
        if isv and st and not (nv == 1 and mono_plain):
            # el acento se pone delante de la sílaba: se lleva las consonantes que pueden empezar sílaba en inglés
            j = len(out)
            cons = []
            while j > 0 and out[j - 1][1] is False:
                cons.insert(0, out[j - 1][0]); j -= 1
            take = 0
            if j == 0:
                take = len(cons)
            else:
                for n in range(min(3, len(cons)), 0, -1):
                    cl = ''.join(cons[-n:])
                    if n == 1 and cl != 'ŋ' or cl in ONSETS:
                        take = n; break
            out.insert(len(out) - take, (st, None))
        out.append((p, isv))
    return ''.join(p for p, _ in out)


def unstress(ph):
    return ph.replace('ˈ', '').replace('ˌ', '')


# ---------------------------------------------------------------- léxico
class Lex:
    def __init__(self, folder, fixes):
        self.gold = json.load(open(os.path.join(folder, 'gb_gold.json'), encoding='utf-8'))
        self.silver = json.load(open(os.path.join(folder, 'gb_silver.json'), encoding='utf-8'))
        self.fix = fixes.get('words', {})
        self.missing = set()

    def entry(self, w):
        for d in (self.gold, self.silver):
            for k in (w, w.lower(), w.capitalize(), w.lower().capitalize()):
                if k in d and d[k]:
                    return d[k]
        return None

    def hetero(self, w):
        e = self.entry(w)
        return isinstance(e, dict) and len({v for k, v in e.items() if v and k != 'None'}) > 1

    def get(self, w, pos='', stressed=True):
        """la pronunciación de una palabra (None si no está): pos elige entre las variantes"""
        w = w.replace('’', "'")
        key = f'{w.lower()}:{pos.upper()}' if pos else w.lower()
        if key in self.fix:
            return self.fix[key]
        if not pos and w.lower() in self.fix:
            return self.fix[w.lower()]
        e = self.entry(w)
        if e is None:
            # plurales, terceras personas y pasados regulares que no vienen: se construyen sobre la palabra base
            for suf, fn in (("'s", self.add_s), ('s', self.add_s), ('es', self.add_s), ('ed', self.add_ed), ('d', self.add_ed), ('ing', lambda b: b + 'ɪŋ')):
                if w.lower().endswith(suf) and len(w) > len(suf) + 2:
                    base = self.get(w[:-len(suf)], pos, stressed)
                    if base:
                        return fn(base)
            return None
        if isinstance(e, dict):
            p = pos.upper()
            alias = {'VERB': ['VERB', 'VBP', 'VBD'], 'VBD': ['VBD', 'VBN'], 'VBN': ['VBN', 'VBD'], 'NOUN': ['NOUN'], 'ADJ': ['ADJ'], 'ADV': ['ADV']}
            for k in alias.get(p, [p]):
                if e.get(k):
                    return e[k]
            return (e.get('None') if stressed else None) or e.get('DEFAULT') or next(v for v in e.values() if v)
        return e

    @staticmethod
    def add_s(b):
        last = b[-1]
        return b + ('ɪz' if last in 'szʃʒʧʤ' else 's' if last in 'ptkfθ' else 'z')

    @staticmethod
    def add_ed(b):
        last = b[-1]
        return b + ('ɪd' if last in 'td' else 't' if last in 'pkfθsʃʧ' else 'd')


# ---------------------------------------------------------------- frases
VERB_BEFORE = {'i', 'you', 'we', 'they', 'he', 'she', 'it', 'to', "don't", "doesn't", "didn't", 'will', "won't", 'would', "wouldn't", 'can', "can't",
               'could', "couldn't", 'should', "shouldn't", 'must', "mustn't", 'may', 'might', "let's", 'not', 'never', 'always', 'usually', 'often',
               'sometimes', 'please', "i'll", "you'll", "we'll", "they'll", "he'll", "she'll", "i'd", "you'd", "we'd", 'who', 'people', 'and', 'or', 'do',
               'does', 'did', 'just', 'still', 'really', 'also', 'ever', 'already'}
NOUN_BEFORE = {'a', 'an', 'the', 'my', 'your', 'his', 'her', 'its', 'our', 'their', 'this', 'that', 'these', 'those', 'some', 'any', 'no', 'of', 'in',
               'on', 'at', 'for', 'with', 'new', 'old', 'good', 'big', 'small', 'first', 'last', 'next', 'every', 'each', 'one', 'two', 'three', 'world',
               'birthday', 'christmas', 'much', 'many', 'more', "the", 'great', 'little'}
PAST_HINT = re.compile(r"\b(yesterday|ago|last (night|week|month|year|summer|time)|when i was|already|have|has|had|'ve|haven't|hasn't|hadn't|been|was|were|did)\b", re.I)


class Phon:
    def __init__(self, lex, fixes):
        from piper.phonemize_espeak import EspeakPhonemizer
        self.e = EspeakPhonemizer()
        self.lex, self.fixes = lex, fixes
        self.review = []
        self._alone = {}

    def esp(self, text, voice):
        return ' '.join(''.join(s) for s in self.e.phonemize(voice, text))

    def alone(self, w):
        if w not in self._alone:
            self._alone[w] = unstress(self.esp(w, 'en-gb-x-rp').replace(' ', ''))
        return self._alone[w]

    def resplit(self, words, raw):
        """eSpeak dice de un tirón algunas parejas («on the», «there are»): se parten por donde acaba la primera palabra"""
        out, i = [], 0
        for t in raw:
            if i >= len(words):
                return raw
            left = len(words) - i - 1
            rest = len(raw) - len(out) - 1
            if left > rest and i + 1 < len(words):
                a = self.alone(words[i])
                bare = unstress(t)
                # la primera palabra, tal cual o con su forma débil (ðeə → ðə, tuː → tə)
                cands = [a, a.replace('ɐ', 'ə')] + ([a[:-1]] if a.endswith('ː') else [])
                cut = next((len(c) for c in cands if c and bare.startswith(c) and len(bare) > len(c)), 0)
                if cut and len(self.esp(f'{words[i]} {words[i + 1]}', 'en-gb-x-rp').split()) == 1:
                    # el corte, contado sobre el texto con marcas de acento
                    k = n = 0
                    while n < cut:
                        if t[k] not in 'ˈˌ':
                            n += 1
                        k += 1
                    first, second = t[:k], t[k:]
                    if second.startswith('ɹ') and not self.alone(words[i + 1]).startswith('ɹ'):
                        second = second[1:]   # la r de enlace (there‿are) no es de ninguna de las dos
                    out += [first, second]; i += 2
                    continue
            out.append(t); i += 1
        return out if len(out) == len(words) else raw

    def guess_pos(self, words, i, text):
        """clase probable de una palabra con dos pronunciaciones, por lo que tiene alrededor"""
        w, prev = words[i].lower(), (words[i - 1].lower() if i else '')
        e = self.lex.entry(w)
        keys = set(e)
        if w == 'read':
            return 'VBD' if PAST_HINT.search(text) else ''
        if w in ('used',):
            return 'VBD' if i + 1 < len(words) and words[i + 1].lower() == 'to' else ''
        if w == 'close':
            return 'VERB' if (i == 0 or prev in VERB_BEFORE) else 'ADJ' if 'ADJ' in keys else ''
        if w in ('live', 'lives'):
            return '' if prev in ('a', 'the') else 'VERB'
        if w == 'use':
            return 'NOUN' if prev in NOUN_BEFORE else ''
        if w in ('object', 'objects') and i + 1 < len(words) and words[i + 1].lower() == 'to':
            return 'VERB'  # object to paying: el verbo, con el acento al final
        if w in ('excuse',):
            return 'NOUN' if prev in NOUN_BEFORE else ''
        if w in ('minute', 'minutes'):
            return ''
        if 'VERB' in keys:
            return 'VERB' if (i == 0 and len(words) > 1 and words[1].lower() in NOUN_BEFORE | {'me', 'it', 'him', 'her', 'us', 'them'}) or prev in VERB_BEFORE else ''
        if 'NOUN' in keys:
            return 'NOUN' if prev in NOUN_BEFORE else ''
        return ''

    def chunk(self, text, key):
        """un trozo de frase sin signos → (fonemas para la voz, transcripción para enseñar)"""
        words = [w for w in re.split(r'[\s]+', text.replace('-', ' ').strip()) if re.search(r"[A-Za-z0-9]", w)]
        raw = self.esp(text.replace('-', ' '), 'en-gb-x-rp').split()
        if len(raw) < len(words):
            raw = self.resplit(words, raw)
        toks = [gb_token(t) for t in raw]
        posfix = self.fixes.get('pos', {}).get(key, {})
        if len(toks) != len(words):
            # eSpeak ha juntado o separado palabras (números, «there are»…): se queda su versión, sin cruzarla con el léxico
            return ' '.join(toks), ' '.join(show_word(t, False) for t in toks)
        ph, shown = [], []
        for i, (w, t) in enumerate(zip(words, toks)):
            wl = re.sub(r"[^a-z']", '', w.lower().replace('’', "'"))
            strong = 'ˈ' in t
            last = i == len(words) - 1
            nxt = re.sub(r"[^a-z']", '', words[i + 1].lower()) if not last else ''
            # el auxiliar de las preguntas (Do you…? What does he…?) no lleva acento
            if wl in ('do', 'does', 'did') and nxt in ('you', 'we', 'they', 'i', 'he', 'she', 'it'):
                strong, t = False, unstress(t)
            out = t
            if re.fullmatch(r"[A-Za-z']+", w):
                pos = posfix.get(wl, None)
                if pos is None and self.lex.hetero(wl):
                    pos = self.guess_pos(words, i, text)
                    self.review.append((key, text, wl, pos or 'DEFAULT'))
                # a principio de frase la mayúscula no hace nombre propio: «More cars…» es more, no el apellido More
                lw = w.lower() if i == 0 and len(w) > 1 and w.istitle() and self.lex.entry(w.lower()) is not None else w
                lx = self.lex.get(lw, pos or '', strong) if (strong or pos) else None
                if lx:
                    out = lx if strong else unstress(lx)
                elif strong and wl not in ('i',):
                    self.lex.missing.add(w)
            # «did you use to…?», «didn't use to»: como «used to», con s sorda (juːs), no la z del verbo
            if wl == 'use' and nxt == 'to' and words[i - 1].lower().replace('’', "'") in ('you', 'we', 'they', 'i', 'he', 'she', 'it', "didn't", 'never'):
                out = 'jˈuːs' if strong else 'juːs'
            ph.append(out)
            weak = not strong and not last and wl in WEAK_SHOWN
            if wl == 'the':
                shown.append('ði' if out == 'ði' else 'ðə')
            elif wl == 'to' and not strong:
                shown.append('tə' if out == 'tə' else 'tu')
            else:
                shown.append(WEAK[wl] if weak else show_word(out, False))
        return ' '.join(ph), ' '.join(shown)

    def sentence(self, text, key):
        if key in self.fixes.get('clips', {}):
            f = self.fixes['clips'][key]
            return f, ' '.join(show_word(t, False) for t in re.sub(f'[{re.escape(PUNCT)}]', ' ', f).split())
        t = text.replace('’', "'").replace('…', '.').replace('«', '').replace('»', '').replace('"', '')
        parts = re.split(f'([{re.escape(PUNCT)}]+)', t)
        ph, shown = '', []
        for p in parts:
            if not p.strip():
                continue
            if re.fullmatch(f'[{re.escape(PUNCT)}]+', p.strip()):
                ph = ph.rstrip() + {'—': ',', '–': ',', ';': ',', ':': ','}.get(p.strip()[0], p.strip()[0]) + ' '
                continue
            a, b = self.chunk(p, key)
            ph += a + ' '
            shown.append(b)
        ph = ph.strip()
        if ph and ph[-1] not in '.!?':
            ph += '.'
        return ph, ' '.join(shown)

    def us(self, text):
        t = text.replace('’', "'").replace('…', '.').replace('«', '').replace('»', '').replace('"', '')
        parts = re.split(f'([{re.escape(PUNCT)}]+)', t)
        ph = ''
        for p in parts:
            if not p.strip():
                continue
            if re.fullmatch(f'[{re.escape(PUNCT)}]+', p.strip()):
                ph = ph.rstrip() + {'—': ',', '–': ',', ';': ',', ':': ','}.get(p.strip()[0], p.strip()[0]) + ' '
                continue
            ph += ' '.join(conv(x, US) for x in self.esp(p, 'en-us').split()) + ' '
        ph = ph.strip()
        return ph if ph and ph[-1] in '.!?' else ph + '.'


def from_show(ipa):
    """transcripción de diccionario → alfabeto de Kokoro (para los nombres de las letras)"""
    s = conv(ipa, UNSHOW)
    if 'ˈ' not in s:
        m = re.search(f'[{VOW}]', s)
        s = s[:m.start()] + 'ˈ' + s[m.start():]
    else:   # en el diccionario el acento va delante de la sílaba; aquí, delante de la vocal
        i = s.index('ˈ'); rest = s[i + 1:]
        m = re.search(f'[{VOW}]', rest)
        s = s[:i] + rest[:m.start()] + 'ˈ' + rest[m.start():]
    return s


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not args:
        sys.exit(__doc__)
    fixes = json.load(open(FIX, encoding='utf-8')) if os.path.exists(FIX) else {}
    lex = Lex(args[0], fixes)
    P = Phon(lex, fixes)
    items = json.load(open(LIST, encoding='utf-8'))
    letters = {it['text']: from_show(it['ipa']) for it in items if it['kind'] == 'letter'}
    digits = dict(zip('0123456789', 'zero one two three four five six seven eight nine'.split()))
    ph, shown = {}, {}
    for it in items:
        key, text, kind, role = it['key'], it['text'], it['kind'], it.get('voice', 'm')
        if role in ('mu', 'fu'):
            ph[key] = P.us(text)
            continue
        if kind == 'letter':
            ph[key] = letters[text] + '.'
            continue
        if kind == 'spell':
            ph[key] = ', '.join(letters[c] if c in letters else lex.get(digits[c]) for c in it['spell']) + '.'
            continue
        single = re.fullmatch(r"[A-Za-z']+", text.strip())
        if single and key in fixes.get('clips', {}):
            ph[key] = fixes['clips'][key]; shown[key] = show_word(ph[key].rstrip('.'))
        elif single:
            lx = lex.get(text.strip(), it.get('pos', ''))
            if lx is None:
                lex.missing.add(text.strip())
                lx = ' '.join(gb_token(t) for t in P.esp(text, 'en-gb-x-rp').split())
            ph[key] = lx + '.'
            shown[key] = show_word(lx)
        else:
            a, b = P.sentence(text, key)
            ph[key] = a
            shown[key] = b
        if role != 'm' or kind in ('pair', 'line'):
            shown.pop(key, None)
    json.dump(ph, open(OUT_PH, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True)
    body = ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in sorted(shown.items()))
    open(OUT_JS, 'w', encoding='utf-8').write(
        '// Cómo se pronuncia cada palabra y cada frase del juego (símbolos fonéticos AFI, acento británico de referencia).\n'
        '// Generado por tools/make_pron.py a partir de tools/speech.json: no se edita a mano (las correcciones, en tools/pron_fix.json).\n'
        f'export const PRON = {{\n{body},\n}};\n')
    print(f'{len(ph)} clips con fonemas → tools/pron.json;  {len(shown)} transcripciones → js/data/pron.js')
    if lex.missing:
        print(f'\nNo están en el léxico (se usa eSpeak): {", ".join(sorted(lex.missing))}')
    if '--review' in sys.argv:
        print('\nLISTA DE REVISIÓN · palabras con dos pronunciaciones dentro de frases (clave · palabra → clase elegida)')
        for key, text, w, pos in P.review:
            print(f'  {w:10s} {pos:8s} {text}   [{key}]')
    if '--dict' in sys.argv:
        make_dict(lex)


def make_dict(lex):
    """el diccionario del «Pronunciador»: las 85.000 palabras del léxico «oro» (las revisadas), con su transcripción de
    diccionario. El «plata» (110.000 más, casi todas raras) duplicaría el fichero para muy poco."""
    out = {}
    for src in (lex.gold,):
        for w, e in src.items():
            if not re.fullmatch(r"[A-Za-z][A-Za-z'-]*", w) or len(w) > 22:
                continue
            if isinstance(e, dict):
                vs = []
                for k in ('DEFAULT', 'None', 'NOUN', 'VERB', 'ADJ', 'ADV', 'VBD', 'VBN', 'VBP'):
                    v = e.get(k)
                    if v and show_word(v) not in vs:
                        vs.append(show_word(v))
                val = '|'.join(vs[:3])
            elif e:
                val = show_word(e)
            else:
                continue
            k = w if w[0].isupper() and w.lower() not in src else w.lower()
            out[k.lower()] = val
    for k, v in lex.fix.items():
        if ':' not in k:
            out[k] = show_word(v)
    os.makedirs(os.path.dirname(OUT_DICT), exist_ok=True)
    json.dump(out, open(OUT_DICT, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'), sort_keys=True)
    print(f'{len(out)} palabras → assets/pron/dict.json ({os.path.getsize(OUT_DICT) // 1024} KB)')


if __name__ == '__main__':
    main()
