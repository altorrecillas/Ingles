// Los sonidos del inglés (acento británico de referencia) vistos desde el español, y el abecedario para deletrear.
//
// Cada sonido:  s símbolo fonético (AFI) · fig cómo lo escribimos «a la española» · kind (amigo, parecido, nuevo)
//               ex palabra de ejemplo · sp cómo se suele escribir · tip truco para quien habla español
// kind:  amigo    existe igual en español
//        parecido se parece a uno nuestro, pero no es igual (y ahí está el acento extranjero)
//        nuevo    no existe en español: hay que aprender a oírlo y a hacerlo
export const KINDS = {
  amigo: { name: 'Sonido amigo', short: 'Amigos', desc: 'Suenan igual que en español. No hay que aprender nada nuevo.' },
  parecido: { name: 'Sonido parecido', short: 'Parecidos', desc: 'Se parecen a un sonido nuestro, pero no son iguales: afínalos y perderás el acento.' },
  nuevo: { name: 'Sonido nuevo', short: 'Nuevos', desc: 'No existen en español. Primero hay que aprender a oírlos; después salen solos.' },
};

const S = (s, fig, kind, v, ex, sp, tip) => ({ s, fig, kind, v, ex, sp, tip });
export const SOUNDS = [
  // ---------------------------------------------------------------- vocales
  S('iː', 'i:', 'parecido', 1, 'tree', 'ee, ea, e, ie', 'Nuestra i, pero larga y tensa: estira los labios como al sonreír. Los dos puntos avisan de que la vocal se alarga.'),
  S('ɪ', 'i', 'nuevo', 1, 'fish', 'i, y', 'Corta y relajada, a medio camino entre la i y la e. Si la alargas, «ship» (barco) se convierte en «sheep» (oveja).'),
  S('e', 'e', 'amigo', 1, 'bed', 'e, ea', 'Nuestra e de «mesa», un poco más abierta.'),
  S('æ', 'a', 'nuevo', 1, 'cat', 'a', 'Entre la a y la e: abre la boca como para decir «a» y di «e» sonriendo.'),
  S('ʌ', 'a', 'nuevo', 1, 'cup', 'u, o, ou', 'Una a corta y seca, con la boca poco abierta. Se escribe casi siempre con u: bus, sun, but.'),
  S('ɑː', 'a:', 'parecido', 1, 'car', 'ar, a', 'Una a larga y profunda, desde el fondo de la boca: la del médico, «di aaah». La r de detrás no suena.'),
  S('ɒ', 'o', 'parecido', 1, 'hot', 'o, a', 'Una o corta y muy abierta, casi una a con los labios redondeados.'),
  S('ɔː', 'o:', 'parecido', 1, 'door', 'or, aw, a, ou', 'Una o larga, con los labios muy redondeados y hacia fuera.'),
  S('ʊ', 'u', 'nuevo', 1, 'book', 'oo, u, ou', 'Una u corta y relajada, que tira hacia la o. No saques los labios.'),
  S('uː', 'u:', 'parecido', 1, 'blue', 'oo, u, ue, ew', 'Nuestra u, pero larga y con los labios en pico.'),
  S('ə', 'ə', 'nuevo', 1, 'banana', 'a, e, o, er…', 'La schwa: el sonido más frecuente del inglés. Boca medio abierta, sin tensión: ni a ni e. Nunca lleva el acento; es en lo que se quedan las vocales débiles.'),
  S('ɜː', 'ə:', 'nuevo', 1, 'bird', 'ir, ur, er, or', 'Una schwa larga: boca entreabierta, labios quietos. No digas «berd» ni «bird»: no hay ni e, ni i, ni r.'),
  // ---------------------------------------------------------------- diptongos
  S('eɪ', 'ei', 'amigo', 1, 'day', 'a, ay, ai, ea', 'Como en «ley» o «seis».'),
  S('aɪ', 'ai', 'amigo', 1, 'time', 'i, y, igh', 'Como en «hay» o «baile».'),
  S('ɔɪ', 'oi', 'amigo', 1, 'boy', 'oy, oi', 'Como en «hoy» o «soy».'),
  S('aʊ', 'au', 'amigo', 1, 'house', 'ou, ow', 'Como en «causa» o «jaula».'),
  S('əʊ', 'ou', 'parecido', 1, 'phone', 'o, oa, ow', 'Empieza en la schwa y acaba en una u suave. Lo escribimos «ou», pero no cargues la o.'),
  S('ɪə', 'iə', 'nuevo', 1, 'ear', 'ear, eer, ere', 'Una i que se deja caer en la schwa. La r escrita no suena.'),
  S('eə', 'eə', 'nuevo', 1, 'hair', 'air, are, ear', 'Una e que se deja caer en la schwa; muchos británicos dicen ya una e larga.'),
  S('ʊə', 'uə', 'nuevo', 1, 'tour', 'our, ure', 'Una u que se deja caer en la schwa. Es el diptongo menos frecuente.'),
  // ---------------------------------------------------------------- consonantes
  S('p', 'p', 'parecido', 0, 'pen', 'p', 'Como la nuestra, pero al principio de palabra suelta un soplo de aire: pon la mano delante de la boca y nótalo.'),
  S('b', 'b', 'parecido', 0, 'book', 'b', 'Siempre con los labios bien cerrados, como en «¡bomba!». Nunca la b suave de «lobo».'),
  S('t', 't', 'parecido', 0, 'tea', 't', 'La punta de la lengua toca las encías, no los dientes, y al principio lleva un soplo de aire.'),
  S('d', 'd', 'parecido', 0, 'dog', 'd', 'Siempre fuerte y en las encías, como en «¡dame!». Nunca la d suave de «nada»: esa es otro sonido en inglés.'),
  S('k', 'k', 'amigo', 0, 'key', 'c, k, ck, ch', 'Nuestra k, con un poco de aire al principio de palabra.'),
  S('g', 'g', 'parecido', 0, 'go', 'g', 'Siempre fuerte, como en «gato» o «¡gol!». Nunca la g suave de «lago».'),
  S('f', 'f', 'amigo', 0, 'fish', 'f, ph, gh', 'Nuestra f.'),
  S('v', 'v', 'nuevo', 0, 'very', 'v', 'Los dientes de arriba rozan el labio de abajo, como en la f, pero con voz: tiene que vibrar. En inglés B y V son sonidos distintos.'),
  S('θ', 'z', 'amigo', 0, 'think', 'th', 'La zeta de «zapato» tal y como se dice en media España: la lengua entre los dientes.'),
  S('ð', 'd', 'parecido', 0, 'this', 'th', 'La d suave de «nada» o «todo»: la lengua asoma entre los dientes y vibra.'),
  S('s', 's', 'amigo', 0, 'sun', 's, c, ss', 'Nuestra s. Ojo al principio de palabra: «Spain» empieza por s, sin e delante.'),
  S('z', 's', 'nuevo', 0, 'zoo', 'z, s', 'Una s con voz: el zumbido de una abeja, zzz. Así suena la s de «is», «his» o «dogs».'),
  S('ʃ', 'sh', 'nuevo', 0, 'she', 'sh, ti, ci', 'El sonido de mandar callar: ¡shhh! Los labios, redondeados hacia fuera.'),
  S('ʒ', 'sh', 'nuevo', 0, 'television', 'si, su, ge', 'La «sh» con voz, como la j francesa. Es el sonido menos frecuente del inglés.'),
  S('tʃ', 'ch', 'amigo', 0, 'chair', 'ch, tch, tu', 'Nuestra ch.'),
  S('dʒ', 'dch', 'nuevo', 0, 'job', 'j, g, dge', 'Una ch con voz: como la y de «cónyuge» dicha con fuerza. Así suenan la J y muchas G: job, age.'),
  S('h', 'j', 'parecido', 0, 'house', 'h', 'Solo aire, como al empañar un cristal. No raspes la garganta como en la jota… y no te la comas: la h inglesa suena.'),
  S('m', 'm', 'amigo', 0, 'man', 'm', 'Nuestra m. Al final de palabra, cierra bien los labios: «time», no «tain».'),
  S('n', 'n', 'amigo', 0, 'nine', 'n, kn', 'Nuestra n.'),
  S('ŋ', 'ng', 'parecido', 0, 'sing', 'ng, n', 'La n de «banco» o «tengo»: la lengua atrás, y sin llegar a decir la g.'),
  S('l', 'l', 'amigo', 0, 'leg', 'l, ll', 'Nuestra l. Al final de sílaba suena más oscura.'),
  S('r', 'r', 'nuevo', 0, 'red', 'r, wr', 'La lengua se curva hacia atrás sin tocar nada y los labios se redondean. No vibra nunca. En el inglés británico solo suena delante de vocal.'),
  S('j', 'y', 'parecido', 0, 'yes', 'y, u', 'Una i muy breve, como en «hielo». No la refuerces como nuestra y de «yo».'),
  S('w', 'w', 'parecido', 0, 'water', 'w, wh, u', 'Una u muy breve con los labios en pico, como en «huevo», pero sin la g que a veces le ponemos.'),
].map((x, i) => ({ ...x, i }));
export const SOUND = Object.fromEntries(SOUNDS.map((x) => [x.s, x]));

// sonidos que se confunden entre sí (para las opciones falsas de los ejercicios)
export const CONFUSE = [
  ['iː', 'ɪ', 'e'], ['æ', 'ʌ', 'ɑː'], ['ɒ', 'ɔː', 'əʊ'], ['ʊ', 'uː'], ['ə', 'ɜː', 'e'], ['eɪ', 'aɪ', 'ɔɪ'], ['aʊ', 'əʊ'], ['ɪə', 'eə', 'ʊə'],
  ['b', 'v', 'f'], ['s', 'z', 'θ'], ['ʃ', 'tʃ', 'dʒ', 'ʒ'], ['θ', 'ð', 't', 'd'], ['j', 'dʒ'], ['h', 'w'], ['n', 'ŋ', 'm'], ['r', 'l'], ['p', 'b'], ['k', 'g'], ['w', 'v'],
];
export function confusables(s) {
  const out = new Set();
  for (const g of CONFUSE) if (g.includes(s)) g.forEach((x) => x !== s && out.add(x));
  return [...out];
}

// ---------------------------------------------------------------- el abecedario: cómo se llama cada letra
// Hace falta para deletrear el nombre, el correo o una matrícula. Las letras se agrupan por la vocal de su nombre.
const L = (u, ipa, fig, tip = '') => ({ u, l: u.toLowerCase(), ipa, fig, tip });
export const LETTERS = [
  L('A', 'eɪ', 'ei', 'No es «a»: se llama «ei».'), L('B', 'biː', 'bi:'), L('C', 'siː', 'si:'), L('D', 'diː', 'di:'),
  L('E', 'iː', 'i:', 'La trampa número uno: la E se llama «i:». Si dices «e», entenderán la A.'), L('F', 'ef', 'ef'),
  L('G', 'dʒiː', 'dchi:', 'G es «dchi:» y J es «dchei»: justo al revés de lo que pide el cuerpo.'), L('H', 'eɪtʃ', 'eich'),
  L('I', 'aɪ', 'ai', 'La I se llama «ai», como el pronombre «I» (yo).'), L('J', 'dʒeɪ', 'dchei', 'Rima con la A y la K: «dchei».'),
  L('K', 'keɪ', 'kei'), L('L', 'el', 'el'), L('M', 'em', 'em'), L('N', 'en', 'en'), L('O', 'əʊ', 'ou'), L('P', 'piː', 'pi:'),
  L('Q', 'kjuː', 'kiu:'), L('R', 'ɑː', 'a:', 'La R se llama «a:», una a larga. Si dices «a», entenderán la R.'), L('S', 'es', 'es'), L('T', 'tiː', 'ti:'),
  L('U', 'juː', 'yu:', 'Como «you» (tú).'), L('V', 'viː', 'vi:', 'Con los dientes en el labio: si no, sonará a B.'),
  L('W', 'ˈdʌbəljuː', 'dábəlyu:', 'Literalmente «doble u».'), L('X', 'eks', 'eks'), L('Y', 'waɪ', 'wai', 'Como «why» (¿por qué?).'),
  L('Z', 'zed', 'sed', 'En el Reino Unido, «zed»; en Estados Unidos, «zi:».'),
].map((x, i) => ({ ...x, i }));
export const LETTER = Object.fromEntries(LETTERS.map((x) => [x.u, x]));
export const letterKey = (u) => `L_${LETTER[u.toUpperCase()].i}`;
// grupos para aprenderlas: las letras de cada grupo riman
export const LETTER_GROUPS = [
  { v: 'ei', t: 'Riman con «day»', ls: 'AHJK' },
  { v: 'i:', t: 'Riman con «tree»', ls: 'BCDEGPTV' },
  { v: 'e', t: 'Empiezan por «e»', ls: 'FLMNSXZ' },
  { v: 'ai', t: 'Riman con «my»', ls: 'IY' },
  { v: 'ou', t: 'Como «go»', ls: 'O' },
  { v: 'u:', t: 'Riman con «you»', ls: 'QUW' },
  { v: 'a:', t: 'Como «car»', ls: 'R' },
];
// letras cuyo nombre se confunde (por cómo suenan o por lo que esperamos en español)
export const LETTER_CONFUSE = [['A', 'E', 'I', 'R'], ['G', 'J'], ['B', 'V', 'P', 'D'], ['C', 'S', 'Z'], ['K', 'Q'], ['M', 'N'], ['U', 'W', 'Y'], ['E', 'I', 'Y'], ['A', 'H', 'K'], ['F', 'S', 'X']];
export function letterConfusables(u) {
  const out = new Set();
  for (const g of LETTER_CONFUSE) if (g.includes(u)) g.forEach((x) => x !== u && out.add(x));
  return [...out];
}
