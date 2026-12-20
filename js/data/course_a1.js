// Segundo viaje: inglés de nivel A1. De Escocia a Gales bajando por el oeste de Gran Bretaña.
// Formato de cada lección: ver course.js. Las explicaciones y los huecos insisten en los errores típicos de quien
// habla español: comerse el sujeto («Is from Spain»), «tener» años, el adjetivo detrás del nombre, la -s de la
// tercera persona, do / does para preguntar y negar, his / her, in / on / at…
// Cada diálogo usa solo lo aprendido hasta esa lección.
export const A1 = [
  // ---------------------------------------------------------------- 1 · Glasgow: saludar y presentarse
  {
    id: 'glasgow',
    st: {
      name: 'Glasgow', es: 'Glasgow', title: 'Saludar y presentarse', mi: 47, disc: 'Hello!',
      fact: 'Glasgow es la ciudad más grande de Escocia. En sus astilleros del río Clyde se construyó buena parte de los barcos del mundo, y su metro, de 1896, es el tercero más antiguo que existe, después de los de Londres y Budapest.',
    },
    words: `
      hello | hola | 👋
      hi | hola (entre amigos) | 🙋
      goodbye | adiós | 🖐️
      bye | chao | ✌️
      please | por favor | 🙏
      thank you | gracias | 🙂
      sorry | perdón, lo siento | 🙇
      yes | sí | ✅
      no | no | 🙅
      I | yo | 🙋‍♂️
      you | tú, usted, vosotros | 🫵
      name | nombre | 🏷️
      friend | amigo | 🤝
      student | estudiante | 🧑‍🎓
      teacher | profesor | 👩‍🏫
      Spain | España | 🇪🇸
      England | Inglaterra | 🏴󠁧󠁢󠁥󠁮󠁧󠁿
      good morning | buenos días | 🌅`,
    say: `
      Hello! I'm Tom. | ¡Hola! Soy Tom.
      What's your name? | ¿Cómo te llamas?
      My name is Anna. | Me llamo Anna.
      Nice to meet you. | Encantado de conocerte.
      Where are you from? | ¿De dónde eres?
      I'm from Spain. | Soy de España.
      Are you a student? | ¿Eres estudiante?
      Yes, I am. | Sí, lo soy.
      No, I'm not. | No, no lo soy.
      How are you? | ¿Qué tal estás?
      I'm fine, thank you. | Estoy bien, gracias.
      See you later! | ¡Hasta luego!`,
    fill: `
      [I'm/I/Am] from Spain. | Soy de España. | En inglés el verbo nunca va solo: hacen falta el sujeto y el verbo, <b class="en">I am</b>, que al hablar se juntan en <b class="en">I'm</b>.
      What's [your/you/my] name? | ¿Cómo te llamas? | Se pregunta «¿cuál es tu nombre?», y «tu» es <b class="en">your</b>. <b class="en">You</b> es «tú».
      My name [is/am/are] Anna. | Me llamo Anna. | <b class="en">My name</b> es una cosa (it), y con él, ella o ello va <b class="en">is</b>.
      Where [are/is/am] you from? | ¿De dónde eres? | Con <b class="en">you</b> va siempre <b class="en">are</b>, sea tú, usted o vosotros.
      I'm [a/—/the] student. | Soy estudiante. | Con lo que uno es (estudiante, profesor, médico) el inglés pide <b class="en">a</b>: «soy un estudiante».
      Nice to [meet/know/go] you. | Encantado de conocerte. | Al presentarse se dice <b class="en">Nice to meet you</b>. <b class="en">Know</b> es conocer a alguien de antes.
      Are you from England? No, [I'm not/I not/I no]. | ¿Eres de Inglaterra? No. | La respuesta corta repite el verbo: <b class="en">Yes, I am</b> o <b class="en">No, I'm not</b>.`,
    order: `
      My name is Anna. | am
      I'm from Spain. | of
      Where are you from? | is
      Nice to meet you. | name`,
    notes: [
      { t: 'To be: ser y estar a la vez', p: `<p>El inglés tiene un solo verbo para «ser» y «estar»: <b class="en">to be</b>. Y hay una regla de oro: <b>el sujeto no se puede quitar</b>. Nosotros decimos «Soy de España»; en inglés hay que decir <b class="en">I am from Spain</b>. Al hablar se acorta:</p>
        <div class="forms">{I'm|yo soy · estoy}{you're|tú eres · estás}{he's|él es · está}{she's|ella es · está}{it's|(eso) es · está}{we're|somos · estamos}{they're|son · están}</div>
        <p><b class="en">I</b> (yo) se escribe siempre con mayúscula.</p>` },
      { t: 'Preguntar y negar', p: `<p>Para preguntar, el verbo salta delante del sujeto. Para negar, se añade <b class="en">not</b> detrás del verbo. No hay signo de apertura: solo el del final.</p>
        <div class="chips">{You are a student.|Eres estudiante.}{Are you a student?|¿Eres estudiante?}{I'm not a student.|No soy estudiante.}</div>
        <p>Se contesta con una respuesta corta, no solo con «sí» o «no»:</p>
        <div class="chips">{Yes, I am.|Sí, lo soy.}{No, I'm not.|No, no lo soy.}</div>` },
      { t: 'Tú y usted: siempre you', p: `<p>No hay «usted»: <b class="en">you</b> sirve para un amigo, para un desconocido y también para «vosotros». La cortesía se pone con <b class="en">please</b>, <b class="en">thank you</b> y <b class="en">sorry</b>, que se dicen muchísimo más que en español.</p>
        <div class="chips">{hello|hola}{hi|hola (entre amigos)}{good morning|buenos días}{goodbye|adiós}{bye|chao}</div>` },
    ],
    dialog: `
      # El primer día de clase
      @ Tom, Anna
      A: Hello! I'm Tom. What's your name? | ¡Hola! Soy Tom. ¿Cómo te llamas?
      B: Hi, Tom! My name is Anna. | ¡Hola, Tom! Me llamo Anna.
      A: Nice to meet you, Anna. Where are you from? | Encantado, Anna. ¿De dónde eres?
      B: I'm from Spain. Are you a student? | Soy de España. ¿Eres estudiante?
      A: No, I'm not. I'm a teacher. | No. Soy profesor.
      B: Oh, sorry! Nice to meet you. | ¡Ay, perdón! Encantada.
      ? ¿De dónde es Anna? | De España | De Inglaterra | No lo dice
      ? ¿Qué es Tom? | Profesor | Estudiante | Un amigo de Anna`,
  },

  // ---------------------------------------------------------------- 2 · Carlisle: ¿qué es esto? a / an, this / that, el plural
  {
    id: 'carlisle',
    st: {
      name: 'Carlisle', es: 'Carlisle', title: '¿Qué es esto? A, an y el plural', mi: 150, disc: 'What?',
      fact: 'Carlisle está pegada a la frontera con Escocia. A las afueras pasa el Muro de Adriano, que los romanos levantaron hacia el año 122 de costa a costa: 117 kilómetros de muralla para cerrar el imperio por el norte.',
    },
    words: `
      book | libro | 📕
      pen | bolígrafo | 🖊️
      bag | bolso, bolsa | 👜
      phone | teléfono | 📱
      key | llave | 🔑
      watch | reloj (de pulsera) | ⌚
      umbrella | paraguas | ☂️
      apple | manzana | 🍎
      orange | naranja | 🍊
      car | coche | 🚗
      house | casa | 🏠
      box | caja | 📦
      man | hombre | 👨 | pl. men
      woman | mujer | 👩 | pl. women
      child | niño | 🧒 | pl. children
      this | esto, este, esta | 👇
      that | eso, ese, esa | 👉
      what | qué | ❔`,
    say: `
      What's this? | ¿Qué es esto?
      It's a book. | Es un libro.
      It's an apple. | Es una manzana.
      What's that? | ¿Qué es eso?
      That's my car. | Ese es mi coche.
      Is this your phone? | ¿Es este tu teléfono?
      Yes, it is. | Sí, lo es.
      No, it isn't. | No, no lo es.
      These are my keys. | Estas son mis llaves.
      Those are two boxes. | Esas son dos cajas.
      They are children. | Son niños.`,
    fill: `
      It's [an/a/—] umbrella. | Es un paraguas. | Delante de un sonido de vocal, <b class="en">a</b> se convierte en <b class="en">an</b>: an umbrella, an apple, an orange.
      It's [a/an/one] book. | Es un libro. | Delante de consonante, <b class="en">a</b>. «Un» casi nunca es <b class="en">one</b>: eso es el número uno.
      [It's/Is/It] a key. | Es una llave. | El sujeto no se puede quitar: para las cosas es <b class="en">it</b>. «Es una llave» → <b class="en">It is a key</b>.
      These are two [boxes/boxs/box]. | Estas son dos cajas. | El plural se hace con <b>-s</b>; si la palabra acaba en s, x, ch o sh, con <b>-es</b>: boxes, watches.
      They are [children/childs/childrens]. | Son niños. | Tres plurales irregulares que hay que saberse: <b class="en">man → men</b>, <b class="en">woman → women</b>, <b class="en">child → children</b>.
      [These/This/That] are my keys. | Estas son mis llaves. | <b class="en">This</b> y <b class="en">that</b> son para una sola cosa. Para varias: <b class="en">these</b> (cerca) y <b class="en">those</b> (lejos).
      Is this your pen? Yes, [it is/is/it's]. | ¿Es este tu bolígrafo? Sí. | En la respuesta corta afirmativa no se contrae: <b class="en">Yes, it is</b>.`,
    order: `
      It's an apple. | a
      Is this your phone? | you
      These are my keys. | this
      That's my car. | I`,
    notes: [
      { t: 'A y an: «un, una»', p: `<p>El inglés no tiene género: «un» y «una» son lo mismo. Se dice <b class="en">a</b> delante de consonante y <b class="en">an</b> delante de vocal, para que no choquen dos vocales.</p>
        <div class="forms">{a book|un libro}{a car|un coche}{a key|una llave}{an apple|una manzana}{an orange|una naranja}{an umbrella|un paraguas}</div>
        <p>Para preguntar qué es algo: <b class="en">What's this?</b> Y se contesta con <b class="en">It's…</b>, nunca con el verbo solo.</p>` },
      { t: 'El plural: -s', p: `<p>Casi todo el plural es añadir <b>-s</b>. Detrás de s, x, ch y sh se añade <b>-es</b>, que suena «is». En plural no hay <b class="en">a</b> ni <b class="en">an</b>.</p>
        <div class="forms">{books|libros}{keys|llaves}{apples|manzanas}{boxes|cajas}{watches|relojes}{houses|casas}</div>
        <p>Y los irregulares más usados:</p>
        <div class="forms">{men|hombres}{women|mujeres}{children|niños}</div>` },
      { t: 'This, that, these, those', p: `<p>Como «este» y «ese», pero sin género. Cambian con el número:</p>
        <div class="forms">{this book|este libro}{these books|estos libros}{that car|ese coche}{those cars|esos coches}</div>
        <p>Con el plural, el verbo es <b class="en">are</b>: <b class="en">These are my keys</b>. Y «son» sin más es <b class="en">They are</b>: el sujeto, otra vez, no se quita.</p>` },
    ],
    dialog: `
      # En la oficina de objetos perdidos
      @ Tom, Anna
      A: Good morning. Is this your bag? | Buenos días. ¿Es este tu bolso?
      B: Yes, it is. Thank you! | Sí, lo es. ¡Gracias!
      A: And what's this? Is it your phone? | ¿Y esto qué es? ¿Es tu teléfono?
      B: No, it isn't. That's my phone. | No, no lo es. Ese es mi teléfono.
      A: These are keys. Are they your keys? | Esto son llaves. ¿Son tus llaves?
      B: Yes, they are. And that's my umbrella! | Sí, lo son. ¡Y ese es mi paraguas!
      ? ¿De quién es el bolso? | De Anna | De Tom | De un niño
      ? ¿Qué más recupera Anna? | Las llaves y el paraguas | Un libro y un reloj | Solo el teléfono`,
  },

  // ---------------------------------------------------------------- 3 · Windermere: la familia, los posesivos, have got y la 's
  {
    id: 'windermere',
    st: {
      name: 'Windermere', es: 'Windermere', title: 'La familia. His, her y have got', mi: 200, disc: 'Have got',
      fact: 'Windermere es el lago natural más grande de Inglaterra: mide unos 17 kilómetros de largo y apenas kilómetro y medio de ancho. Está en el Distrito de los Lagos, el paisaje que inspiró al poeta Wordsworth y donde Beatrix Potter ambientó muchos de sus cuentos de animales.',
    },
    words: `
      mother | madre | 👩 | en casa: mum
      father | padre | 👨 | en casa: dad
      sister | hermana | 👧
      brother | hermano | 👦
      son | hijo | 🧑
      daughter | hija | 👧
      husband | marido | 🤵
      wife | mujer, esposa | 👰 | pl. wives
      grandmother | abuela | 👵 | en casa: grandma
      grandfather | abuelo | 👴 | en casa: grandad
      uncle | tío | 🧔
      aunt | tía | 👩‍🦰
      cousin | primo, prima | 🧑‍🤝‍🧑
      his | su (de él) | 🙋‍♂️
      her | su (de ella) | 🙋‍♀️
      our | nuestro | 👫
      their | su (de ellos) | 👥
      who | quién | 🕵️`,
    say: `
      This is my family. | Esta es mi familia.
      I've got two brothers and a sister. | Tengo dos hermanos y una hermana.
      Have you got a brother? | ¿Tienes un hermano?
      No, I haven't. | No, no tengo.
      She's got a son and a daughter. | Tiene un hijo y una hija.
      He hasn't got a car. | No tiene coche.
      Who's that? | ¿Quién es ese?
      He's Anna's father. | Es el padre de Anna.
      This is Tom's wife. Her name is Kate. | Esta es la mujer de Tom. Se llama Kate.
      His sister is a doctor. | Su hermana es médica.
      Their grandmother is from England. | Su abuela es de Inglaterra.
      Our parents are teachers. | Nuestros padres son profesores.`,
    fill: `
      Anna and [her/his/your] brother are students. | Anna y su hermano son estudiantes. | Manda el dueño, no lo que tiene: Anna es una mujer, así que <b class="en">her</b>, aunque el hermano sea un chico. <b class="en">His</b> sería «de él».
      This is Tom and this is [his/her/their] mother. | Este es Tom y esta es su madre. | Tom es un hombre: <b class="en">his mother</b>, aunque la madre sea una mujer. Nuestro «su» no distingue; el inglés, sí.
      [Their/Theirs/They] parents are from Spain. | Sus padres son de España. | Los posesivos no tienen plural: <b class="en">their parents</b>, <b class="en">my brothers</b>, <b class="en">our children</b>. Nada de añadirles una -s como en «sus» o «mis».
      She [has/have/is] got a baby. | Tiene un bebé. | Con <b class="en">he</b>, <b class="en">she</b> e <b class="en">it</b> se dice <b class="en">has got</b>. Con los demás, <b class="en">have got</b>.
      We [haven't/aren't/not] got a car. | No tenemos coche. | <b class="en">Have got</b> se niega con <b class="en">haven't got</b> o <b class="en">hasn't got</b>: el <b class="en">not</b> se pega a <b class="en">have</b>.
      Has he got a sister? Yes, he [has/have/is]. | ¿Tiene una hermana? Sí. | La respuesta corta repite el verbo de la pregunta, sin <b class="en">got</b>: <b class="en">Yes, he has</b> o <b class="en">No, he hasn't</b>.
      This is [Tom's/Tom/the Tom's] sister. | Esta es la hermana de Tom. | Primero el dueño con <b class="en">'s</b> y después lo suyo, sin <b class="en">the</b>: <b class="en">Tom's sister</b> es «la hermana de Tom».
      [Who/What/How] is that man? He's my uncle. | ¿Quién es ese hombre? Es mi tío. | Para preguntar por una persona se usa <b class="en">who</b>. <b class="en">What</b> pregunta por cosas.`,
    order: `
      I've got two brothers and a sister. | have has
      He's Anna's father. | of the
      Have you got a brother? | do
      Their grandmother is from England. | they theirs`,
    notes: [
      { t: 'My, your, his, her…: de quién es', p: `<p>Los posesivos van delante del nombre y <b>no cambian nunca</b>: ni plural ni género. «Mi libro» y «mis libros» son <b class="en">my book</b> y <b class="en">my books</b>.</p>
        <div class="forms">{my|mi}{your|tu, vuestro}{his|su (de él)}{her|su (de ella)}{its|su (de una cosa o un animal)}{our|nuestro}{their|su (de ellos)}</div>
        <p>La trampa es nuestro «su», que vale para todo. En inglés hay que mirar <b>quién es el dueño</b>: si es un hombre, <b class="en">his</b>; si es una mujer, <b class="en">her</b>. Da igual lo que tenga.</p>
        <div class="chips col">{Tom and his sister|Tom y su hermana}{Anna and her brother|Anna y su hermano}{my parents and their dog|mis padres y su perro}</div>` },
      { t: 'Have got: tener', p: `<p>Para decir lo que uno tiene, los británicos dicen <b class="en">have got</b>. Con <b class="en">he</b>, <b class="en">she</b> e <b class="en">it</b> es <b class="en">has got</b>. Al hablar se acorta:</p>
        <div class="forms">{I've got|tengo}{you've got|tienes}{he's got|tiene (él)}{she's got|tiene (ella)}{it's got|tiene (una cosa)}{we've got|tenemos}{they've got|tienen}</div>
        <p>Para negar, <b class="en">haven't got</b> o <b class="en">hasn't got</b>. Para preguntar, <b class="en">have</b> o <b class="en">has</b> saltan delante del sujeto, y en la respuesta corta no se repite <b class="en">got</b>:</p>
        <div class="chips">{I haven't got a car.|No tengo coche.}{Has she got a sister?|¿Tiene una hermana?}{Yes, she has.|Sí, tiene.}{No, she hasn't.|No, no tiene.}</div>` },
      { t: 'La \'s: el padre de Anna', p: `<p>Para decir de quién es algo, el inglés pone <b>primero al dueño</b>, con <b class="en">'s</b>, y después lo suyo. Justo al revés que en español, y sin <b class="en">the</b>:</p>
        <div class="chips col">{Anna's father|el padre de Anna}{Tom's car|el coche de Tom}{my sister's husband|el marido de mi hermana}</div>
        <p>Por una persona se pregunta con <b class="en">who</b>. Y en casa casi nadie dice «mother» y «father»:</p>
        <div class="chips">{Who's that?|¿Quién es ese?}{She's Tom's wife.|Es la mujer de Tom.}{mum|mamá}{dad|papá}</div>` },
    ],
    dialog: `
      # Una foto de familia
      @ Tom, Anna
      A: Is this your family, Anna? | ¿Esta es tu familia, Anna?
      B: Yes, it is. These are my parents, and this is my brother, Pablo. | Sí. Estos son mis padres, y este es mi hermano Pablo.
      A: Who's that woman? Is she your sister? | ¿Quién es esa mujer? ¿Es tu hermana?
      B: No, I haven't got a sister. She's Pablo's wife. Her name is Laura. | No, no tengo hermanas. Es la mujer de Pablo. Se llama Laura.
      A: Have they got children? | ¿Tienen hijos?
      B: Yes, they've got a son, Carlos. And that's their dog. | Sí, tienen un hijo, Carlos. Y ese es su perro.
      A: Has the dog got a name? | ¿El perro tiene nombre?
      B: Yes. Its name is Tom. Sorry! | Sí. Se llama Tom. ¡Perdón!
      ? ¿Quién es Laura? | La mujer del hermano de Anna | La hermana de Anna | La madre de Anna
      ? ¿Cuántos hijos tienen Pablo y Laura? | Uno | Dos | Ninguno
      ? ¿Cómo se llama el perro? | Tom | Carlos | Pablo`,
  },

  // ---------------------------------------------------------------- 4 · Lancaster: los números, la edad y los precios
  {
    id: 'lancaster',
    st: {
      name: 'Lancaster', es: 'Lancaster', title: 'Números, edad y precios', mi: 235, disc: 'How old?',
      fact: 'Lancaster dio nombre a la casa de la rosa roja, que en el siglo XV disputó el trono a la de York, la de la rosa blanca, en la Guerra de las Dos Rosas. Su castillo medieval fue cárcel hasta 2011, y el rey de Inglaterra sigue llevando el título de duque de Lancaster.',
    },
    words: `
      eleven | once | 🔢
      twelve | doce | 🔢
      thirteen | trece | 🔢
      fifteen | quince | 🔢
      twenty | veinte | 🔢
      thirty | treinta | 🔢
      forty | cuarenta | 🔢 | sin u: forty
      fifty | cincuenta | 🔢
      hundred | cien, ciento | 💯
      thousand | mil | 🔢
      year | año | 📆
      age | edad | 🎂
      how much | cuánto | 🤑
      price | precio | 🏷️
      pound | libra | 💷 | se escribe £
      pence | peniques | 🪙 | uno: a penny
      cheap | barato | 🪙
      expensive | caro | 💎`,
    say: `
      How old are you? | ¿Cuántos años tienes?
      I'm twenty-five. | Tengo veinticinco años.
      My son is ten years old. | Mi hijo tiene diez años.
      How old is your grandmother? | ¿Cuántos años tiene tu abuela?
      She's eighty-one. | Tiene ochenta y un años.
      How much is it? | ¿Cuánto cuesta?
      It's twelve pounds fifty. | Son doce libras con cincuenta.
      How much are these apples? | ¿Cuánto cuestan estas manzanas?
      They're ninety pence. | Cuestan noventa peniques.
      That's very expensive! | ¡Eso es muy caro!
      What's your phone number? | ¿Cuál es tu número de teléfono?
      It's oh seven double five, three one eight. | Es el 07 55 318.`,
    fill: `
      I [am/have/have got] thirty years old. | Tengo treinta años. | En inglés los años no se «tienen»: uno «es» de esa edad, con <b class="en">to be</b>. «I have thirty years» es el error más famoso de los españoles.
      How old [is/has/have] your father? | ¿Cuántos años tiene tu padre? | La edad se pregunta con <b class="en">How old</b> y <b class="en">to be</b>: literalmente, «¿cómo de viejo es tu padre?».
      She's forty [years old/years/year old]. | Tiene cuarenta años. | O el número solo (<b class="en">She's forty</b>) o entero: <b class="en">forty years old</b>. Quedarse en «forty years» no vale.
      How much [are/is/has] these oranges? | ¿Cuánto cuestan estas naranjas? | Si son varias cosas, el verbo va en plural: <b class="en">How much are…?</b> Para una sola, <b class="en">How much is…?</b>
      It's fifty [pence/pences/penny]. | Son cincuenta peniques. | <b class="en">Pence</b> ya es el plural de <b class="en">penny</b>: no se le añade otra -s («pences» no existe).
      It's two [hundred/hundreds/hundred of] pounds. | Son doscientas libras. | Detrás de un número, <b class="en">hundred</b> y <b class="en">thousand</b> no llevan -s ni <b class="en">of</b>: two hundred, five thousand.
      Twenty and twenty is [forty/fourty/fourteen]. | Veinte y veinte son cuarenta. | <b class="en">Forty</b> se escribe sin u, aunque venga de <b class="en">four</b>: «fourty» es una falta. <b class="en">Fourteen</b> es catorce.
      [How much/How old/Who] is this bag? It's nine pounds. | ¿Cuánto cuesta este bolso? Nueve libras. | El precio se pregunta con <b class="en">How much</b>. <b class="en">How old</b> pregunta por la edad.`,
    order: `
      How old are you? | have
      My son is ten years old. | has
      How much are these apples? | is
      It's twelve pounds fifty. | pound`,
    notes: [
      { t: 'Los números del 1 al 100', p: `<p>Del 1 al 12 no hay truco: se aprenden uno a uno.</p>
        <div class="forms">{one|uno}{two|dos}{three|tres}{four|cuatro}{five|cinco}{six|seis}{seven|siete}{eight|ocho}{nine|nueve}{ten|diez}{eleven|once}{twelve|doce}</div>
        <p>Del 13 al 19 acaban en <b>-teen</b> y las decenas, en <b>-ty</b>. Se parecen mucho: en los primeros la voz carga al final (thir<b>TEEN</b>) y en las decenas, al principio (<b>THIR</b>ty).</p>
        <div class="forms">{thirteen|trece}{fourteen|catorce}{fifteen|quince}{sixteen|dieciséis}{seventeen|diecisiete}{eighteen|dieciocho}{nineteen|diecinueve}</div>
        <div class="forms">{twenty|veinte}{thirty|treinta}{forty|cuarenta}{fifty|cincuenta}{sixty|sesenta}{seventy|setenta}{eighty|ochenta}{ninety|noventa}</div>
        <p>Decenas y unidades se unen con un guion. Con los cientos, los británicos meten un <b class="en">and</b>:</p>
        <div class="chips">{twenty-one|veintiuno}{forty-five|cuarenta y cinco}{a hundred|cien}{a hundred and twenty|ciento veinte}{two hundred|doscientos}{a thousand|mil}</div>` },
      { t: 'La edad: se es, no se tiene', p: `<p>En español «tenemos» años. En inglés uno <b>es</b> de una edad, con <b class="en">to be</b>, y se pregunta con <b class="en">How old…?</b> («¿cómo de viejo…?»).</p>
        <div class="chips col">{How old are you?|¿Cuántos años tienes?}{I'm twenty.|Tengo veinte años.}{I'm twenty years old.|Tengo veinte años.}{My daughter is six.|Mi hija tiene seis años.}</div>
        <p>Vale el número solo, o el número con <b class="en">years old</b>. Lo que no vale es quedarse a medias («I'm twenty years») ni usar <b class="en">have</b>.</p>` },
      { t: 'Precios y teléfonos', p: `<p>El precio se pregunta con <b class="en">How much is it?</b> (una cosa) o <b class="en">How much are they?</b> (varias). Una libra (£1) son cien peniques: <b class="en">a hundred pence</b>.</p>
        <div class="chips col">{How much are they?|¿Cuánto cuestan?}{It's five pounds.|Son cinco libras.}{twelve pounds fifty|doce libras con cincuenta (£12.50)}{eighty pence|ochenta peniques (80p)}</div>
        <p>Un teléfono se dice cifra a cifra. El cero se llama <b class="en">oh</b>, como la letra o, y dos cifras iguales seguidas son <b class="en">double</b>:</p>
        <div class="chips">{oh|cero (en un teléfono)}{double five|cinco, cinco}{oh seven double five|07 55}</div>` },
    ],
    dialog: `
      # En el mercado de Lancaster
      @ Ben, Anna
      A: Good morning! These apples are very cheap: ninety pence. | ¡Buenos días! Estas manzanas están muy baratas: noventa peniques.
      B: No, thank you. How much is that watch? | No, gracias. ¿Cuánto cuesta ese reloj?
      A: It's two hundred pounds. It's a hundred years old! | Son doscientas libras. ¡Tiene cien años!
      B: Two hundred? That's very expensive. And this umbrella? | ¿Doscientas? Es muy caro. ¿Y este paraguas?
      A: It's thirteen pounds fifty. | Son trece libras con cincuenta.
      B: Thirty pounds fifty? It isn't cheap! | ¿Treinta con cincuenta? ¡No es barato!
      A: No, no. Thirteen, not thirty! | No, no. ¡Trece, no treinta!
      B: Oh! Thirteen fifty. That's fine, thank you. | ¡Ah! Trece con cincuenta. Está bien, gracias.
      ? ¿Cuánto cuesta el reloj? | 200 libras | 100 libras | 90 peniques
      ? ¿Qué entiende mal Anna? | Oye «treinta» donde le dicen «trece» | Oye «trece» donde le dicen «treinta» | Cree que el reloj es nuevo
      ? ¿Cuánto cuesta el paraguas? | 13,50 libras | 30,50 libras | 15 libras`,
  },

  // ---------------------------------------------------------------- 5 · Liverpool: el presente simple (I work, she works, do / does)
  {
    id: 'liverpool',
    st: {
      name: 'Liverpool', es: 'Liverpool', title: 'El presente: I work, she works', mi: 290, disc: 'She works',
      fact: 'Liverpool es la ciudad de los Beatles, que se dieron a conocer en un sótano llamado The Cavern. Por su puerto salieron millones de emigrantes hacia América, y en 1830 estrenó la primera línea de tren de pasajeros entre dos ciudades: la de Liverpool a Mánchester.',
    },
    words: `
      get up | levantarse | ⏰
      have breakfast | desayunar | 🥐
      go | ir | 🚶 | he goes
      work | trabajar | 💼
      start | empezar | 🚦
      finish | terminar | 🏁 | he finishes
      live | vivir | 🏠 | | VERB
      study | estudiar | 📖 | he studies
      speak | hablar | 🗣️
      understand | entender | 💡
      read | leer | 📰 | | VERB
      play | jugar, tocar | 🎮
      watch | ver, mirar | 📺 | he watches
      do | hacer | 🛠️ | he does
      want | querer | 🤲
      go to bed | acostarse | 🛏️
      every day | todos los días | 📅
      office | oficina | 🏢`,
    say: `
      I get up at seven. | Me levanto a las siete.
      I work in an office. | Trabajo en una oficina.
      She works in a hospital. | Trabaja en un hospital.
      He goes to work by bus. | Va al trabajo en autobús.
      Do you speak English? | ¿Hablas inglés?
      Yes, I do. | Sí.
      My brother doesn't eat meat. | Mi hermano no come carne.
      Does he work every day? | ¿Trabaja todos los días?
      No, he doesn't. | No.
      What do you do? | ¿A qué te dedicas?
      She studies English every day. | Estudia inglés todos los días.
      Where do you live? | ¿Dónde vives?`,
    fill: `
      She [works/work/working] in a bank. | Trabaja en un banco. | Con <b class="en">he</b>, <b class="en">she</b> e <b class="en">it</b> el verbo lleva <b>-s</b>: she works. Es la falta que más nos cuesta quitarnos, porque en las demás personas no cambia nada.
      My father [goes/go/gos] to work by car. | Mi padre va al trabajo en coche. | <b class="en">My father</b> es «él», así que -s. Y <b class="en">go</b> y <b class="en">do</b> la hacen con <b>-es</b>: goes, does. «Gos» no existe.
      She [has/haves/have] breakfast at eight. | Desayuna a las ocho. | <b class="en">Have</b> es irregular con he, she e it: <b class="en">has</b>, no «haves».
      We [don't/not/aren't] live in England. | No vivimos en Inglaterra. | Para negar no basta con <b class="en">not</b>: hace falta <b class="en">don't</b> (do not) delante del verbo. Y no es <b class="en">to be</b>: «We aren't live» no existe.
      She doesn't [eat/eats/eating] fish. | No come pescado. | Detrás de <b class="en">doesn't</b> el verbo va sin -s: la -s ya se la ha llevado <b class="en">does</b>.
      [Do/Are/Does] you live in Liverpool? | ¿Vives en Liverpool? | Se pregunta con <b class="en">Do</b> delante del sujeto. <b class="en">Are</b> es solo para <b class="en">to be</b> y <b class="en">Does</b>, para he, she e it.
      [Does/Do/Is] your sister work in an office? | ¿Tu hermana trabaja en una oficina? | <b class="en">Your sister</b> es «ella»: la pregunta se hace con <b class="en">Does</b>, y el verbo se queda sin -s.
      Do you speak English? Yes, I [do/speak/am]. | ¿Hablas inglés? Sí. | La respuesta corta repite el ayudante, no el verbo: <b class="en">Yes, I do</b> o <b class="en">No, I don't</b>.`,
    order: `
      She works in a hospital. | work
      My brother doesn't eat meat. | don't eats
      Does he work every day? | do works
      Where do you live? | are`,
    notes: [
      { t: 'El presente simple: lo de todos los días', p: `<p>Sirve para las costumbres y para lo que es siempre así. El verbo no cambia… salvo con <b class="en">he</b>, <b class="en">she</b> e <b class="en">it</b>, que le añaden una <b>-s</b>. Y el sujeto, como siempre, no se quita.</p>
        <div class="forms">{I work|trabajo}{you work|trabajas}{he works|trabaja (él)}{she works|trabaja (ella)}{it works|funciona}{we work|trabajamos}{they work|trabajan}</div>
        <p>Algunos verbos hacen esa -s de otra manera: <b>-es</b> detrás de o, s, sh, ch y x; <b>-ies</b> si acaban en consonante + y; y <b class="en">have</b> se convierte en <b class="en">has</b>.</p>
        <div class="forms">{she goes|va}{he does|hace}{she watches|ve}{he finishes|termina}{she studies|estudia}{he has|tiene}</div>` },
      { t: 'Negar: don\'t y doesn\'t', p: `<p>En español basta con poner «no». En inglés el verbo necesita un ayudante, <b class="en">do</b>: se dice <b class="en">don't</b> + verbo y, con he, she e it, <b class="en">doesn't</b> + verbo.</p>
        <div class="chips col">{I don't work.|No trabajo.}{They don't eat meat.|No comen carne.}{She doesn't work.|No trabaja.}{He doesn't understand.|No entiende.}</div>
        <p>Fíjate: detrás de <b class="en">doesn't</b> el verbo pierde la -s. Solo cabe una, y se la queda <b class="en">does</b>. Nada de «She doesn't works».</p>` },
      { t: 'Preguntar: Do…? y Does…?', p: `<p>Para preguntar, el ayudante se pone delante del sujeto: <b class="en">Do</b> o, con he, she e it, <b class="en">Does</b>. El verbo va detrás, sin -s. Se contesta repitiendo el ayudante:</p>
        <div class="chips">{Do you work?|¿Trabajas?}{Yes, I do.|Sí.}{No, I don't.|No.}{Does she work?|¿Trabaja?}{Yes, she does.|Sí.}{No, she doesn't.|No.}</div>
        <p>Las palabras de pregunta van delante de todo:</p>
        <div class="chips">{Where do you live?|¿Dónde vives?}{What do you do?|¿A qué te dedicas?}{What does he want?|¿Qué quiere?}</div>
        <p>Ojo: <b class="en">to be</b> y <b class="en">have got</b> no necesitan ayudante. Se sigue diciendo <b class="en">Are you…?</b> y <b class="en">Have you got…?</b></p>` },
    ],
    dialog: `
      # ¿A qué te dedicas?
      @ Jack, Emma
      A: What do you do, Emma? | ¿A qué te dedicas, Emma?
      B: I'm a nurse. I work in a hospital. And you? | Soy enfermera. Trabajo en un hospital. ¿Y tú?
      A: I play the guitar in a hotel. I start at nine in the evening. | Toco la guitarra en un hotel. Empiezo a las nueve de la noche.
      B: And what time do you finish? | ¿Y a qué hora terminas?
      A: At two. I go to bed at three and I get up at twelve. | A las dos. Me acuesto a las tres y me levanto a las doce.
      B: Does your wife work in the hotel? | ¿Tu mujer trabaja en el hotel?
      A: No, she doesn't. She's a teacher. She gets up at six! | No. Es profesora. ¡Se levanta a las seis!
      B: You have breakfast and she has lunch! | ¡Tú desayunas y ella come!
      ? ¿Dónde trabaja Emma? | En un hospital | En un hotel | En una escuela
      ? ¿A qué hora se levanta Jack? | A las doce | A las seis | A las tres
      ? ¿A qué se dedica la mujer de Jack? | Es profesora | Es enfermera | Toca la guitarra`,
  },

  // ---------------------------------------------------------------- 6 · Mánchester: la casa, there is / there are y las preposiciones de lugar
  {
    id: 'manchester',
    st: {
      name: 'Manchester', es: 'Mánchester', title: 'La casa. There is y there are', mi: 325, disc: 'There is',
      fact: 'Mánchester fue la primera gran ciudad industrial del mundo: en el siglo XIX la llamaban «Cottonopolis» por sus fábricas de algodón. En su universidad funcionó en 1948 el primer ordenador que guardaba el programa en la memoria, y allí se aisló el grafeno en 2004.',
    },
    words: `
      flat | piso | 🏢 | EE. UU.: apartment
      kitchen | cocina | 🍳
      living room | salón | 🛋️
      bedroom | dormitorio | 🛏️
      bathroom | cuarto de baño | 🛁
      garden | jardín | 🌷
      floor | suelo, planta | 🟫
      wardrobe | armario (de ropa) | 👗
      cupboard | armario | 🗄️ | el de la cocina
      desk | escritorio | 🖥️
      in | en, dentro de | 📥
      on | en, encima de | 🔝
      under | debajo de | ⬇️
      next to | al lado de | ➡️
      between | entre | ↔️
      behind | detrás de | 🔙
      in front of | delante de | 🧍
      opposite | enfrente de | 🪞`,
    say: `
      There's a table in the kitchen. | Hay una mesa en la cocina.
      There are two bedrooms. | Hay dos dormitorios.
      Is there a garden? | ¿Hay jardín?
      Yes, there is. | Sí, hay.
      There aren't any chairs. | No hay sillas.
      How many bedrooms are there? | ¿Cuántos dormitorios hay?
      Where's my phone? | ¿Dónde está mi teléfono?
      It's on the table. | Está encima de la mesa.
      The cat is under the bed. | El gato está debajo de la cama.
      The bathroom is next to the bedroom. | El baño está al lado del dormitorio.
      The sofa is between the door and the window. | El sofá está entre la puerta y la ventana.
      There's a park opposite my flat. | Hay un parque enfrente de mi piso.`,
    fill: `
      [There's/Is/Have] a sofa in the living room. | Hay un sofá en el salón. | «Hay» se dice <b class="en">there is</b> (<b class="en">there's</b>). No vale el verbo solo, ni tampoco <b class="en">have</b>, que es «tener».
      There [are/is/have] three chairs in the kitchen. | Hay tres sillas en la cocina. | Nuestro «hay» no cambia; el inglés, sí: <b class="en">there is</b> para una cosa y <b class="en">there are</b> para varias.
      [Is there/There is/Is it] a shower in the bathroom? | ¿Hay ducha en el baño? | Para preguntar, el verbo salta delante: <b class="en">Is there…?</b> en singular y <b class="en">Are there…?</b> en plural.
      Is there a garden? No, there [isn't/aren't/not]. | ¿Hay jardín? No, no hay. | La respuesta corta repite <b class="en">there</b> y el verbo: <b class="en">Yes, there is</b> o <b class="en">No, there isn't</b>.
      How many rooms [are there/there are/is there]? | ¿Cuántas habitaciones hay? | Es una pregunta, así que el verbo va delante de <b class="en">there</b>; y <b class="en">rooms</b> es plural: <b class="en">are there</b>.
      The picture is [on/in/between] the wall. | El cuadro está en la pared. | Nuestro «en» son dos: <b class="en">in</b> (dentro de algo) y <b class="en">on</b> (sobre una superficie, también una pared o el suelo).
      The bank is next [to/of/—] the hotel. | El banco está al lado del hotel. | «Al lado de» es <b class="en">next to</b>. El «de» nos empuja a decir «next of», pero no existe.
      The car is in front [of/to/—] the house. | El coche está delante de la casa. | <b class="en">In front of</b> va siempre entero, con su <b class="en">of</b>. Y significa «delante de», no «enfrente de».`,
    order: `
      There's a table in the kitchen. | it's have
      The cat is under the bed. | of
      How many bedrooms are there? | is much
      There aren't any chairs. | isn't no`,
    notes: [
      { t: 'There is, there are: «hay»', p: `<p>Nuestro «hay» vale para una cosa o para veinte. En inglés tiene singular y plural, y no tiene nada que ver con <b class="en">have</b>:</p>
        <div class="forms">{there's|hay (una cosa)}{there are|hay (varias cosas)}</div>
        <div class="chips col">{There's a sofa in the living room.|Hay un sofá en el salón.}{There are two beds.|Hay dos camas.}</div>
        <p>Cuando ya sabemos de qué cosa hablamos y decimos dónde <b>está</b>, vuelve <b class="en">to be</b> de siempre: <b class="en">The sofa is in the living room</b>.</p>` },
      { t: 'No hay, ¿hay?, ¿cuántos hay?', p: `<p>Se niega con <b class="en">not</b> y se pregunta dando la vuelta, como con <b class="en">to be</b>. En plural, la negación y la pregunta llevan <b class="en">any</b> delante del nombre (lo verás a fondo en Conwy).</p>
        <div class="chips col">{There isn't a garden.|No hay jardín.}{There aren't any chairs.|No hay sillas.}{Is there a lift?|¿Hay ascensor?}{Are there any shops?|¿Hay tiendas?}</div>
        <p>Respuestas cortas, y la pregunta por la cantidad, <b class="en">How many…?</b>:</p>
        <div class="chips">{Yes, there is.|Sí, hay.}{No, there isn't.|No, no hay.}{No, there aren't.|No, no hay.}{How many rooms are there?|¿Cuántas habitaciones hay?}</div>` },
      { t: '¿Dónde está? In, on, under…', p: `<p>Para decir dónde está algo:</p>
        <div class="forms">{in|en, dentro de}{on|en, encima de}{under|debajo de}{next to|al lado de}{between|entre}{behind|detrás de}{in front of|delante de}{opposite|enfrente de}</div>
        <p>Nuestro «en» se reparte entre dos: <b class="en">in</b> es «dentro» y <b class="en">on</b>, «sobre una superficie», aunque sea una pared.</p>
        <div class="chips">{in the box|en la caja}{on the table|en la mesa}{on the wall|en la pared}{on the floor|en el suelo}</div>
        <p>Tres trampas: es <b class="en">next to</b> (no «next of»); <b class="en">opposite</b> no lleva nada detrás (<b class="en">opposite the bank</b>); y <b class="en">in front of</b> es «delante de», no «enfrente de».</p>` },
    ],
    dialog: `
      # Un piso muy barato
      @ Mark, Anna
      A: This is the flat. There's a living room, a kitchen and a bathroom. | Este es el piso. Hay un salón, una cocina y un cuarto de baño.
      B: Where's the bedroom? | ¿Dónde está el dormitorio?
      A: There isn't a bedroom. The bed is in the living room, next to the fridge. | No hay dormitorio. La cama está en el salón, al lado de la nevera.
      B: Next to the fridge? Is there a shower in the bathroom? | ¿Al lado de la nevera? ¿Hay ducha en el baño?
      A: No, there isn't. The shower is in the kitchen, behind the door. | No, no hay. La ducha está en la cocina, detrás de la puerta.
      B: In the kitchen! And how much is the flat? | ¡En la cocina! ¿Y cuánto cuesta el piso?
      A: It's nine hundred pounds a month. It's very cheap! | Son novecientas libras al mes. ¡Es muy barato!
      B: Nine hundred? No, thank you. Goodbye! | ¿Novecientas? No, gracias. ¡Adiós!
      ? ¿Dónde está la cama? | En el salón, al lado de la nevera | En el dormitorio | En la cocina
      ? ¿Dónde está la ducha? | En la cocina | En el cuarto de baño | No hay ducha
      ? ¿Cuánto cuesta el piso al mes? | 900 libras | 90 libras | 190 libras`,
  },

  // ---------------------------------------------------------------- 7 · Chester: adjetivos y colores; describir cosas y personas
  {
    id: 'chester',
    st: {
      name: 'Chester', es: 'Chester', title: 'Adjetivos y colores', mi: 365, disc: 'Colours',
      fact: 'Chester nació hacia el año 79 como Deva, una fortaleza romana. Conserva la muralla más completa de Gran Bretaña, de unos tres kilómetros, por la que se puede rodear a pie el centro, y sus calles tienen galerías medievales de dos pisos con fachadas de entramado blanco y negro.',
    },
    words: `
      red | rojo | 🔴
      blue | azul | 🔵
      green | verde | 🟢
      black | negro | ⚫
      white | blanco | ⚪
      big | grande | 🐘
      small | pequeño | 🐜
      old | viejo | 👴
      new | nuevo | ✨
      tall | alto | 🦒
      short | corto | 🩳 | de persona: bajo
      long | largo | 📏
      good | bueno | 👍
      bad | malo | 👎
      nice | simpático, bonito | 😊
      quite | bastante | 👌
      really | muy, de verdad | ‼️
      but | pero | ↩️`,
    say: `
      The house is old, but it's very big. | La casa es vieja, pero es muy grande.
      I've got a new red car. | Tengo un coche rojo nuevo.
      What colour is it? | ¿De qué color es?
      It's blue and white. | Es azul y blanco.
      What's your flat like? | ¿Cómo es tu piso?
      It's quite small. | Es bastante pequeño.
      What's your teacher like? | ¿Cómo es tu profesora?
      She's very nice. | Es muy simpática.
      She's got long dark hair. | Tiene el pelo largo y oscuro.
      He's tall and he's got blue eyes. | Es alto y tiene los ojos azules.
      These shoes are really nice. | Estos zapatos son muy bonitos.
      They're very good students. | Son muy buenos estudiantes.`,
    fill: `
      I've got a [red car/car red/red cars]. | Tengo un coche rojo. | En inglés el adjetivo va <b>delante</b> del nombre: <b class="en">a red car</b>. Decir «a car red» es calcar el orden del español.
      They've got two [big dogs/bigs dogs/dogs big]. | Tienen dos perros grandes. | El adjetivo no tiene plural: <b class="en">big dogs</b>. La -s se pone solo en el nombre.
      It's [an/a/—] old house. | Es una casa vieja. | <b class="en">A</b> o <b class="en">an</b> depende del sonido que venga justo detrás, aunque sea un adjetivo: <b class="en">an old house</b>, <b class="en">a big apple</b>.
      [What's/How's/Where's] your new flat like? | ¿Cómo es tu piso nuevo? | Para pedir una descripción se dice <b class="en">What's … like?</b> Con <b class="en">How</b> no lleva <b class="en">like</b>, y se pregunta otra cosa: qué tal está alguien.
      [What/Of what/How] colour is your car? | ¿De qué color es tu coche? | Se pregunta <b class="en">What colour…?</b>, sin ningún «de» delante.
      She's got [—/the/a] blue eyes. | Tiene los ojos azules. | Al describir a alguien no se pone <b class="en">the</b>: <b class="en">She's got blue eyes</b>, <b class="en">He's got short hair</b>.
      That watch is [very/much/many] expensive. | Ese reloj es muy caro. | «Muy» delante de un adjetivo es <b class="en">very</b>. <b class="en">Much</b> y <b class="en">many</b> son «mucho» y «muchos».
      He's got long dark [hair/hairs/a hair]. | Tiene el pelo largo y oscuro. | <b class="en">Hair</b>, cuando es «el pelo», no tiene plural ni lleva <b class="en">a</b>.`,
    order: `
      I've got a new red car. | have the
      What's your flat like? | how is
      She's got long dark hair. | the has
      They're very good students. | goods much`,
    notes: [
      { t: 'El adjetivo: delante y sin cambiar', p: `<p>En español decimos «un coche rojo» y «unas casas grandes». En inglés es al revés, y más fácil: el adjetivo va <b>delante del nombre</b> y <b>no cambia nunca</b>, ni en plural ni en femenino.</p>
        <div class="chips">{a red car|un coche rojo}{two red cars|dos coches rojos}{a tall boy|un chico alto}{tall girls|chicas altas}</div>
        <p>Detrás de <b class="en">to be</b> tampoco cambia. Y para graduarlo se pone delante <b class="en">very</b>, <b class="en">quite</b> o <b class="en">really</b>:</p>
        <div class="chips">{The houses are big.|Las casas son grandes.}{very big|muy grande}{quite big|bastante grande}{really big|grande de verdad}</div>` },
      { t: 'Los colores', p: `<p>Son adjetivos como los demás: delante del nombre y sin plural.</p>
        <div class="forms">{red|rojo}{blue|azul}{green|verde}{yellow|amarillo}{orange|naranja}{pink|rosa}{purple|morado}{brown|marrón}{black|negro}{white|blanco}{grey|gris}</div>
        <p>Se pregunta con <b class="en">What colour…?</b>, sin «de». Para matizar, <b class="en">dark</b> (oscuro) y <b class="en">light</b> (claro) van delante del color:</p>
        <div class="chips col">{What colour is your car?|¿De qué color es tu coche?}{It's dark blue.|Es azul oscuro.}{It's light green.|Es verde claro.}</div>` },
      { t: '¿Cómo es? What\'s it like?', p: `<p>Para pedir que te describan algo o a alguien: <b class="en">What's … like?</b> No lo confundas con <b class="en">How is…?</b>, que pregunta qué tal está alguien.</p>
        <div class="chips col">{What's your sister like?|¿Cómo es tu hermana?}{She's tall and very nice.|Es alta y muy simpática.}{How's your sister?|¿Qué tal está tu hermana?}</div>
        <p>Lo que uno <b>es</b> va con <b class="en">to be</b>. El pelo y los ojos se <b>tienen</b>, con <b class="en">have got</b> y sin <b class="en">the</b>:</p>
        <div class="chips col">{He's short and quite young.|Es bajo y bastante joven.}{She's got long dark hair.|Tiene el pelo largo y oscuro.}{He's got fair hair and brown eyes.|Tiene el pelo rubio y los ojos marrones.}</div>` },
    ],
    dialog: `
      # ¿Cómo es tu prima?
      @ Tom, Anna
      A: What's your cousin like, Anna? | ¿Cómo es tu prima, Anna?
      B: She's tall and she's got long dark hair. | Es alta y tiene el pelo largo y oscuro.
      A: Is that your cousin, next to the white car? | ¿Es esa tu prima, la de al lado del coche blanco?
      B: No, it isn't. That woman is quite short. | No. Esa mujer es bastante baja.
      A: And the tall girl in front of the shop? She's got a big red bag. | ¿Y la chica alta de delante de la tienda? Tiene un bolso rojo grande.
      B: Yes, that's Lucy! Oh! Her hair is short and… blue! | ¡Sí, es Lucy! ¡Anda! Tiene el pelo corto y… ¡azul!
      A: Blue hair? It's really nice! | ¿El pelo azul? ¡Es muy bonito!
      B: Her mother isn't very happy! | ¡Su madre no está muy contenta!
      ? ¿Cómo dice Anna que es su prima? | Alta, con el pelo largo y oscuro | Baja, con el pelo corto | Alta, con el pelo rubio
      ? ¿De qué color tiene ahora el pelo Lucy? | Azul | Rojo | Negro
      ? ¿Dónde está Lucy? | Delante de la tienda | Al lado del coche blanco | Detrás de un taxi`,
  },

  // ---------------------------------------------------------------- 8 · Conwy: la comida; like / would like; some y any
  {
    id: 'conwy',
    st: {
      name: 'Conwy', es: 'Conwy', title: 'La comida. Like y would like', mi: 410, disc: "I'd like",
      fact: 'Conwy, ya en Gales, vive a la sombra del castillo que Eduardo I mandó levantar a finales del siglo XIII, hoy Patrimonio de la Humanidad. En el muelle está la casa más pequeña de Gran Bretaña: una fachada roja de 1,8 metros de ancho en la que vivió un pescador que medía 1,90.',
    },
    words: `
      like | gustar | 👍
      love | encantar | 😍
      hate | odiar | 🤢
      some | algo de, unos | 🤏
      any | algún, ningún | ❔
      or | o | 🔀
      bread | pan | 🍞
      cheese | queso | 🧀
      meat | carne | 🥩
      fish | pez, pescado | 🐟
      egg | huevo | 🥚
      milk | leche | 🥛
      water | agua | 💧
      tea | té | 🍵
      chips | patatas fritas | 🍟
      salad | ensalada | 🥗
      menu | carta, menú | 📋
      bill | cuenta | 🧾`,
    say: `
      I like cheese. | Me gusta el queso.
      I don't like fish. | No me gusta el pescado.
      Do you like cooking? | ¿Te gusta cocinar?
      She loves chocolate. | Le encanta el chocolate.
      He hates getting up early. | Odia madrugar.
      What would you like? | ¿Qué desea?
      I'd like a coffee, please. | Quería un café, por favor.
      Would you like some tea? | ¿Quieres un poco de té?
      Tea or coffee? | ¿Té o café?
      We haven't got any bread. | No tenemos pan.
      Are there any eggs? | ¿Hay huevos?
      Can I have the bill, please? | ¿Me trae la cuenta, por favor?`,
    fill: `
      [I like/Me likes/It likes me] chocolate. | Me gusta el chocolate. | En español el chocolate «me gusta a mí»; en inglés el sujeto eres tú: <b class="en">I like chocolate</b>. Ni «Me likes» ni «It likes me».
      I like [—/the/a] cheese. | Me gusta el queso. | Cuando se habla de algo en general, el inglés no pone <b class="en">the</b>: <b class="en">I like cheese</b>, <b class="en">I hate fish</b>, <b class="en">She loves music</b>.
      My sister loves [swimming/swim/swims]. | A mi hermana le encanta nadar. | Detrás de <b class="en">like</b>, <b class="en">love</b> y <b class="en">hate</b>, el verbo va en <b>-ing</b>: <b class="en">I like cooking</b>.
      [I'd like/I like/I'm like] a coffee, please. | Quería un café, por favor. | Para pedir se dice <b class="en">I'd like</b> (I would like), «quería». <b class="en">I like</b> es «me gusta», en general, y no sirve para pedir.
      [Would/Do/Are] you like a cup of tea? | ¿Quieres una taza de té? | Se ofrece con <b class="en">Would you like…?</b> Con <b class="en">Do you like…?</b> se pregunta por los gustos: <b class="en">Do you like tea?</b>
      Would you like a sandwich? Yes, [please/I like/I am]. | ¿Quieres un sándwich? Sí, por favor. | A un ofrecimiento se contesta <b class="en">Yes, please</b> o <b class="en">No, thank you</b>.
      There's [some/a/any] milk in the fridge. | Hay leche en la nevera. | La leche no se cuenta: no puede llevar <b class="en">a</b>. En frases afirmativas se usa <b class="en">some</b>; <b class="en">any</b> es para negar y preguntar.
      We haven't got [any/some/a] bread. | No tenemos pan. | En las frases negativas, <b class="en">any</b>. Y <b class="en">bread</b> no se cuenta: nunca «a bread».`,
    order: `
      I don't like fish. | doesn't not
      Would you like some tea? | do are
      We haven't got any bread. | some a
      He hates getting up early. | get hate`,
    notes: [
      { t: 'Like, love, hate: los gustos', p: `<p>«Me gusta el queso»: en español manda el queso. En inglés el sujeto es la persona, y <b class="en">like</b> es un verbo normal y corriente: <b class="en">she likes</b>, <b class="en">I don't like</b>, <b class="en">Do you like…?</b></p>
        <div class="chips col">{I like cheese.|Me gusta el queso.}{She doesn't like tea.|No le gusta el té.}{Do you like fish?|¿Te gusta el pescado?}</div>
        <p>Dos detalles: al hablar en general no se pone <b class="en">the</b>, y si lo que gusta es hacer algo, el verbo va en <b>-ing</b>.</p>
        <div class="chips col">{I love chocolate.|Me encanta el chocolate.}{I like cooking.|Me gusta cocinar.}{He hates getting up early.|Odia madrugar.}</div>` },
      { t: 'I\'d like: pedir y ofrecer', p: `<p><b class="en">I like</b> es «me gusta», siempre. <b class="en">I'd like</b> (I would like) es «quería», ahora: así se piden las cosas. <b class="en">I want</b> existe, pero suena brusco.</p>
        <div class="chips col">{I'd like a coffee, please.|Quería un café, por favor.}{What would you like?|¿Qué desea?}{Would you like some cake?|¿Quieres tarta?}</div>
        <p>Cuando te ofrecen algo se contesta así, no con «Yes, I like»:</p>
        <div class="chips">{Yes, please.|Sí, por favor.}{No, thank you.|No, gracias.}</div>` },
      { t: 'Some y any: lo que se cuenta y lo que no', p: `<p>Los huevos se cuentan: <b class="en">an egg</b>, <b class="en">two eggs</b>. El pan, la leche, el agua, el queso o el dinero, no: no llevan <b class="en">a</b> ni plural. Para una cantidad sin precisar se usa <b class="en">some</b> en las frases afirmativas y <b class="en">any</b> en las negativas y en las preguntas.</p>
        <div class="chips col">{There's some milk.|Hay leche.}{There are some eggs.|Hay huevos.}{There isn't any bread.|No hay pan.}{Are there any tomatoes?|¿Hay tomates?}</div>
        <p>Al ofrecer y al pedir, <b class="en">some</b>: <b class="en">Would you like some tea?</b> Y lo que no se cuenta se puede pedir por tazas y vasos:</p>
        <div class="chips">{a cup of tea|una taza de té}{a glass of water|un vaso de agua}{some chips|unas patatas fritas}</div>` },
    ],
    dialog: `
      # En un café de Conwy
      @ David, Anna
      A: Good morning. What would you like? | Buenos días. ¿Qué desea?
      B: I'd like a cheese sandwich, please. | Quería un sándwich de queso, por favor.
      A: Sorry, we haven't got any cheese today. | Lo siento, hoy no tenemos queso.
      B: Oh. Have you got any soup? | Vaya. ¿Tienen sopa?
      A: Yes, there's some fish soup. It's very good. | Sí, hay sopa de pescado. Está muy buena.
      B: I don't like fish. I'd like some cake and a cup of tea, please. | No me gusta el pescado. Quería tarta y una taza de té, por favor.
      A: Sorry, there isn't any cake. Would you like some chips? | Lo siento, no hay tarta. ¿Quiere unas patatas fritas?
      B: Chips and tea? Yes, please. I'm really hungry! | ¿Patatas fritas con té? Sí, por favor. ¡Tengo muchísima hambre!
      ? ¿Por qué no puede tomar Anna el sándwich? | Porque no hay queso | Porque no le gusta el queso | Porque es muy caro
      ? ¿Por qué no quiere la sopa? | Porque no le gusta el pescado | Porque no tiene hambre | Porque no hay sopa
      ? ¿Qué acaba pidiendo? | Patatas fritas y té | Tarta y té | Sopa de pescado`,
  },

  // ---------------------------------------------------------------- 9 · Birmingham: en la ciudad; el imperativo, las indicaciones y can
  {
    id: 'birmingham',
    st: {
      name: 'Birmingham', es: 'Birmingham', title: 'En la ciudad. Can y el imperativo', mi: 525, disc: 'Turn left',
      fact: 'Birmingham es la segunda ciudad del Reino Unido. Fue el gran taller de la Revolución Industrial, y de aquella época conserva unos 56 kilómetros de canales: más que Venecia, como les gusta recordar a sus vecinos. Aquí pasó su infancia J. R. R. Tolkien, el autor de «El Señor de los Anillos».',
    },
    words: `
      can | poder, saber | 💪
      turn | girar | ↪️
      take | coger, llevar | 🫴
      left | izquierda | ⬅️
      right | derecha | ➡️
      straight on | todo recto | ⬆️
      corner | esquina | 📐
      traffic lights | semáforo | 🚦
      near | cerca (de) | 📍
      here | aquí | 👇
      there | allí | 👉
      supermarket | supermercado | 🛒
      chemist | farmacia | 💊 | también: chemist's
      museum | museo | 🏛️
      cinema | cine | 🎬
      restaurant | restaurante | 🍽️
      library | biblioteca | 📚 | no es «librería»
      post office | oficina de correos | 📮`,
    say: `
      Excuse me, where's the station? | Perdone, ¿dónde está la estación?
      Go straight on. | Siga todo recto.
      Turn left at the traffic lights. | Gire a la izquierda en el semáforo.
      Take the second street on the right. | Coja la segunda calle a la derecha.
      It's on the corner, next to the bank. | Está en la esquina, al lado del banco.
      Is there a chemist near here? | ¿Hay una farmacia cerca de aquí?
      Don't turn right. | No gires a la derecha.
      I can drive. | Sé conducir.
      She can't cook. | No sabe cocinar.
      Can you help me, please? | ¿Puede ayudarme, por favor?
      Can I have a map, please? | ¿Me da un mapa, por favor?
      Can I sit here? | ¿Puedo sentarme aquí?`,
    fill: `
      She can [swim/to swim/swimming]. | Sabe nadar. | Detrás de <b class="en">can</b> el verbo va tal cual, sin <b class="en">to</b>: <b class="en">She can swim</b>.
      My brother [can/cans/is can] speak English. | Mi hermano sabe hablar inglés. | <b class="en">Can</b> es igual para todas las personas: no lleva -s con he, she o it.
      I [can't/don't can/no can] cook. | No sé cocinar. | Se niega con <b class="en">can't</b> (cannot). <b class="en">Can</b> no necesita <b class="en">don't</b>.
      [Can you/Do you can/Are you can] help me, please? | ¿Puede ayudarme, por favor? | Para preguntar, <b class="en">can</b> salta delante del sujeto, sin <b class="en">do</b>: <b class="en">Can you…?</b>, <b class="en">Can I…?</b>
      [Turn/To turn/Turns] left at the bank. | Gira a la izquierda en el banco. | Para dar una instrucción se usa el verbo solo, sin sujeto y sin <b class="en">to</b>. Es la única vez que el inglés se come el sujeto.
      [Don't/No/Not] turn right. | No gires a la derecha. | La instrucción negativa se hace con <b class="en">Don't</b> + verbo: <b class="en">Don't go</b>, <b class="en">Don't turn</b>.
      Turn [left/to left/the left] at the traffic lights. | Gire a la izquierda en el semáforo. | Con <b class="en">turn</b> no hay preposición: <b class="en">turn left</b>, <b class="en">turn right</b>. Nuestro «a la» sobra.
      The cinema is [on/in/of] the right. | El cine está a la derecha. | Para decir dónde está algo: <b class="en">on the right</b>, <b class="en">on the left</b>. Siempre con <b class="en">on</b>.`,
    order: `
      Turn left at the traffic lights. | to in
      Take the second street on the right. | in
      Can you help me, please? | do to | Please, can you help me?
      She can't cook. | doesn't cooks`,
    notes: [
      { t: 'El imperativo: Go! Turn! Don\'t…!', p: `<p>Para dar instrucciones se usa el verbo tal cual, <b>sin sujeto</b>: es la única vez que el inglés lo quita. Vale igual para tú, para usted y para vosotros. Para prohibir, <b class="en">Don't</b> delante.</p>
        <div class="chips col">{Go straight on.|Siga todo recto.}{Turn left.|Gire a la izquierda.}{Turn right.|Gire a la derecha.}{Take the first street on the left.|Coja la primera calle a la izquierda.}{Don't turn here.|No gire aquí.}</div>
        <p>Un <b class="en">please</b> lo convierte en algo amable: <b class="en">Sit here, please</b>.</p>` },
      { t: 'Preguntar el camino', p: `<p>A un desconocido se le aborda con <b class="en">Excuse me</b>. Después, <b class="en">Where's…?</b> o <b class="en">Is there a … near here?</b></p>
        <div class="chips col">{Excuse me, where's the museum?|Perdone, ¿dónde está el museo?}{Is there a bank near here?|¿Hay un banco cerca de aquí?}{It's on the left.|Está a la izquierda.}{It's on the corner.|Está en la esquina.}{It isn't far.|No está lejos.}</div>
        <p>Fíjate en la diferencia: se gira sin preposición (<b class="en">turn left</b>), pero las cosas están <b class="en">on the left</b>. Y un falso amigo: <b class="en">library</b> es la biblioteca; la librería es <b class="en">bookshop</b>.</p>` },
      { t: 'Can: saber, poder y pedir', p: `<p><b class="en">Can</b> es un verbo especial: es igual para todas las personas (sin -s), el verbo que le sigue va sin <b class="en">to</b>, se niega con <b class="en">can't</b> y pregunta él solo, sin <b class="en">do</b>.</p>
        <div class="chips">{I can swim.|Sé nadar.}{She can't drive.|No sabe conducir.}{Can you cook?|¿Sabes cocinar?}{Yes, I can.|Sí, sé.}{No, I can't.|No, no sé.}</div>
        <p>Sirve para lo que uno sabe hacer, y también para pedir permiso y para pedir cosas:</p>
        <div class="chips col">{Can I sit here?|¿Puedo sentarme aquí?}{Can I have a coffee, please?|¿Me pone un café, por favor?}{Can you help me?|¿Puedes ayudarme?}</div>` },
    ],
    dialog: `
      # Perdida en Birmingham
      @ Ben, Anna
      B: Excuse me, can you help me? Where's the museum? | Perdone, ¿puede ayudarme? ¿Dónde está el museo?
      A: Yes. Go straight on and turn left at the traffic lights. | Sí. Siga todo recto y gire a la izquierda en el semáforo.
      B: Left at the traffic lights. Is it near here? | A la izquierda en el semáforo. ¿Está cerca de aquí?
      A: Yes, it is. Take the second street on the right. It's on the corner. | Sí. Coja la segunda calle a la derecha. Está en la esquina.
      B: Thank you! Do you live in Birmingham? | ¡Gracias! ¿Vive usted en Birmingham?
      A: No, I don't. I'm a tourist. I've got a very good map! | No. Soy turista. ¡Tengo un mapa muy bueno!
      B: Oh! Can I look at your map, please? | ¡Anda! ¿Puedo mirar su mapa, por favor?
      A: Yes. Look: we're here… and the museum is closed today! | Sí. Mire: estamos aquí… ¡y hoy el museo está cerrado!
      ? ¿Qué busca Anna? | El museo | El cine | La estación
      ? ¿Dónde hay que girar a la izquierda? | En el semáforo | En la esquina | En la segunda calle
      ? ¿Por qué sabe el camino el hombre? | Porque tiene un buen mapa | Porque vive en Birmingham | Porque trabaja en el museo`,
  },

  // ---------------------------------------------------------------- 10 · Stratford-upon-Avon: la hora, los días y los meses; in / on / at; always, never…
  {
    id: 'stratford',
    st: {
      name: 'Stratford-upon-Avon', es: 'Stratford-upon-Avon', title: 'La hora, los días y los meses', mi: 550, disc: "o'clock",
      fact: 'En Stratford-upon-Avon nació William Shakespeare en 1564 y aquí murió en 1616; la tradición dice que las dos cosas ocurrieron un 23 de abril. Se pueden visitar la casa donde nació y la iglesia donde está enterrado, y la Royal Shakespeare Company representa sus obras junto al río Avon.',
    },
    words: `
      Monday | lunes | 🌙
      Tuesday | martes | ✌️
      Wednesday | miércoles | 🐫
      Thursday | jueves | ⚡
      Friday | viernes | 🎉
      Saturday | sábado | 🪐
      Sunday | domingo | ☀️
      weekend | fin de semana | 🎈
      hour | hora | ⏳ | la h no suena
      minute | minuto | ⏱️ | | NOUN
      o'clock | en punto | 🕘
      half past | y media | 🕤
      afternoon | tarde | 🌇 | de 12 a 6
      always | siempre | ♾️
      usually | normalmente | 🔁
      often | a menudo | 📈
      sometimes | a veces | 🎲
      never | nunca | 🚫`,
    say: `
      What time is it? | ¿Qué hora es?
      It's three o'clock. | Son las tres en punto.
      It's half past seven. | Son las siete y media.
      It's quarter past ten. | Son las diez y cuarto.
      It's quarter to nine. | Son las nueve menos cuarto.
      School starts at ten to nine. | El colegio empieza a las nueve menos diez.
      I don't work on Saturdays. | No trabajo los sábados.
      My birthday is in May. | Mi cumpleaños es en mayo.
      I always have breakfast at home. | Siempre desayuno en casa.
      She's usually at home in the evening. | Normalmente está en casa por la tarde.
      We sometimes go to the cinema at the weekend. | A veces vamos al cine el fin de semana.
      I never drink coffee at night. | Nunca tomo café por la noche.`,
    fill: `
      [It's/They're/Are] ten o'clock. | Son las diez. | La hora se dice siempre con <b class="en">It's</b>, en singular y con su sujeto, aunque en español digamos «son».
      It's half [past/and/to] six. | Son las seis y media. | «Y media» es <b class="en">half past</b>: literalmente, «media pasada de las seis».
      It's quarter [to/less/at] nine. | Son las nueve menos cuarto. | Nuestro «menos» de la hora no es «less»: es <b class="en">to</b>. Y el orden es el contrario: primero los minutos y luego la hora.
      I get up [at/in/on] seven o'clock. | Me levanto a las siete. | Con las horas, <b class="en">at</b>: at seven, at half past two.
      I don't work [on/in/at] Sundays. | No trabajo los domingos. | Con los días de la semana, <b class="en">on</b>: on Sunday, on Mondays. En español no ponemos nada; en inglés hace falta.
      My birthday is [in/on/at] August. | Mi cumpleaños es en agosto. | Con los meses, <b class="en">in</b>: in August, in May.
      She [is always/always is/always] happy. | Siempre está contenta. | <b class="en">Always</b>, <b class="en">never</b> y compañía van <b>detrás</b> de <b class="en">to be</b>… pero delante de los demás verbos.
      He [never drinks/drinks never/doesn't never drink] coffee. | Nunca toma café. | <b class="en">Never</b> va delante del verbo y ya es negativo: no admite otro <b class="en">not</b>. «No toma nunca» es <b class="en">He never drinks</b>.`,
    order: `
      It's half past seven. | and to
      I don't work on Saturdays. | in at
      My birthday is in May. | on at
      I never drink coffee at night. | don't in | At night I never drink coffee.`,
    notes: [
      { t: 'La hora', p: `<p>Se pregunta <b class="en">What time is it?</b> y se contesta siempre con <b class="en">It's…</b> Las horas en punto llevan <b class="en">o'clock</b>. Para lo demás se dicen <b>primero los minutos y después la hora</b>: con <b class="en">past</b> hasta la media y con <b class="en">to</b> («para») después.</p>
        <div class="chips col">{It's three o'clock.|Son las tres en punto.}{It's five past three.|Son las tres y cinco.}{It's quarter past three.|Son las tres y cuarto.}{It's half past three.|Son las tres y media.}{It's twenty to four.|Son las cuatro menos veinte.}{It's quarter to four.|Son las cuatro menos cuarto.}</div>
        <p>«¿A qué hora…?» es <b class="en">What time…?</b>, y «a las…», <b class="en">at</b>:</p>
        <div class="chips">{What time do you start?|¿A qué hora empiezas?}{At nine o'clock.|A las nueve.}</div>` },
      { t: 'Días y meses, con in, on y at', p: `<p>Los días y los meses se escriben siempre con <b>mayúscula</b>.</p>
        <div class="forms">{Monday|lunes}{Tuesday|martes}{Wednesday|miércoles}{Thursday|jueves}{Friday|viernes}{Saturday|sábado}{Sunday|domingo}</div>
        <div class="forms">{January|enero}{February|febrero}{March|marzo}{April|abril}{May|mayo}{June|junio}{July|julio}{August|agosto}{September|septiembre}{October|octubre}{November|noviembre}{December|diciembre}</div>
        <p>Cada cosa tiene su preposición: <b class="en">at</b> para las horas, <b class="en">on</b> para los días e <b class="en">in</b> para los meses, las estaciones y las partes del día.</p>
        <div class="chips">{at six o'clock|a las seis}{on Monday|el lunes}{on Fridays|los viernes}{in July|en julio}{in summer|en verano}{in the morning|por la mañana}{in the afternoon|por la tarde}</div>
        <p>Dos que se salen de la regla: <b class="en">at night</b> y <b class="en">at the weekend</b>.</p>
        <div class="chips">{at night|por la noche}{at the weekend|el fin de semana}</div>` },
      { t: 'Always, usually, sometimes, never', p: `<p>De más a menos:</p>
        <div class="forms">{always|siempre}{usually|normalmente}{often|a menudo}{sometimes|a veces}{never|nunca}</div>
        <p>Su sitio es <b>delante del verbo</b>, entre el sujeto y él. Con <b class="en">to be</b>, al revés: van detrás.</p>
        <div class="chips col">{I always get up at seven.|Siempre me levanto a las siete.}{He never eats meat.|Nunca come carne.}{Do you often cook?|¿Cocinas a menudo?}{She's always happy.|Siempre está contenta.}</div>
        <p>Y cuidado con <b class="en">never</b>: ya es una negación, así que el verbo va en afirmativo. Nada de «He doesn't never eat».</p>` },
    ],
    dialog: `
      # Dos entradas para Hamlet
      @ David, Anna
      A: Good afternoon. Can I help you? | Buenas tardes. ¿Puedo ayudarla?
      B: Yes, please. What time does Hamlet start today? | Sí, por favor. ¿A qué hora empieza hoy Hamlet?
      A: At half past seven. But there aren't any tickets, sorry. | A las siete y media. Pero no quedan entradas, lo siento.
      B: Oh. And on Saturday? | Vaya. ¿Y el sábado?
      A: On Saturdays it starts at quarter to eight and it finishes at twelve. | Los sábados empieza a las ocho menos cuarto y termina a las doce.
      B: At twelve? I usually go to bed at eleven! | ¿A las doce? ¡Normalmente me acuesto a las once!
      A: It's four hours, but it's really good. People never sleep! | Son cuatro horas, pero es buenísima. ¡La gente nunca se duerme!
      B: Good! I'd like two tickets, please. | ¡Bien! Quería dos entradas, por favor.
      ? ¿Por qué no puede ir Anna hoy? | Porque no quedan entradas | Porque empieza muy tarde | Porque es muy caro
      ? ¿A qué hora empieza la obra los sábados? | A las ocho menos cuarto | A las siete y media | A las ocho y cuarto
      ? ¿A qué hora suele acostarse Anna? | A las once | A las doce | A las ocho`,
  },

  // ---------------------------------------------------------------- 11 · Oxford: ahora mismo, el presente continuo; la ropa y el tiempo que hace
  {
    id: 'oxford',
    st: {
      name: 'Oxford', es: 'Oxford', title: 'Ahora mismo: el presente continuo', mi: 605, disc: '-ing',
      fact: 'Oxford tiene la universidad más antigua del mundo de habla inglesa: ya se daban clases en 1096. Aquí enseñaba matemáticas Lewis Carroll, que inventó «Alicia en el país de las maravillas» durante un paseo en barca por el río, para entretener a las hijas de su decano.',
    },
    words: `
      now | ahora | ⏱️
      wear | llevar puesto | 🧣
      wait | esperar | ⏳
      listen | escuchar | 🎧
      shirt | camisa | 👔
      T-shirt | camiseta | 👕
      jumper | jersey | 🧶
      trousers | pantalones | 👖
      skirt | falda | 👗
      dress | vestido | 💃
      coat | abrigo | 🧥
      boots | botas | 🥾
      hat | sombrero | 🎩
      weather | tiempo (clima) | 🌦️
      rain | lluvia | 🌧️ | it's raining: llueve
      sunny | soleado | ☀️
      cloudy | nublado | ☁️
      warm | templado | 🌤️`,
    say: `
      What are you doing? | ¿Qué estás haciendo?
      I'm reading a book. | Estoy leyendo un libro.
      She's wearing a red dress. | Lleva un vestido rojo.
      He isn't working today. | Hoy no trabaja.
      Are you waiting for the bus? | ¿Estás esperando el autobús?
      The children are playing in the garden. | Los niños están jugando en el jardín.
      What's the weather like? | ¿Qué tiempo hace?
      It's raining. | Está lloviendo.
      It's sunny and warm. | Hace sol y buena temperatura.
      It's cold today. Take a coat. | Hoy hace frío. Coge un abrigo.
      I usually wear jeans, but today I'm wearing a skirt. | Normalmente llevo vaqueros, pero hoy llevo falda.
      It often rains here, but it isn't raining now. | Aquí llueve a menudo, pero ahora no está lloviendo.`,
    fill: `
      Anna [is reading/reading/is read] a book now. | Anna está leyendo un libro ahora. | El presente continuo necesita las dos piezas: <b class="en">to be</b> y el verbo en <b>-ing</b>. Como «está leyendo».
      He [isn't/doesn't/don't] working today. | Hoy no trabaja. | El continuo se niega como <b class="en">to be</b>: <b class="en">isn't working</b>. <b class="en">Doesn't</b> es para el presente simple: <b class="en">He doesn't work</b>.
      [Are/Do/Is] you listening to music? | ¿Estás escuchando música? | La pregunta también se hace con <b class="en">to be</b>, que salta delante: <b class="en">Are you listening?</b>
      Look! It [is raining/rains/rain]. | ¡Mira! Está lloviendo. | Lo que está pasando ahora mismo va en continuo. <b class="en">It rains</b> es para lo que pasa siempre: <b class="en">It often rains here</b>.
      She usually [wears/is wearing/wear] jeans. | Normalmente lleva vaqueros. | Con <b class="en">usually</b>, <b class="en">always</b> o <b class="en">every day</b> hablamos de costumbres: presente simple, con su -s.
      The cat is [sitting/siting/sit] on the sofa. | El gato está sentado en el sofá. | Si el verbo acaba en consonante, vocal y consonante, la última se dobla: <b class="en">sitting</b>, <b class="en">running</b>, <b class="en">swimming</b>. «Siting» es una falta.
      She's [writing/writeing/writting] a letter. | Está escribiendo una carta. | La -e final se cae al añadir -ing: <b class="en">write → writing</b>. Ni «writeing» ni «writting».
      [It's/It makes/Is] cold today. | Hoy hace frío. | El tiempo se dice con <b class="en">It's</b> y un adjetivo. Nuestro «hace» no se traduce: «It makes cold» no existe.`,
    order: `
      What are you doing? | do is
      She's wearing a red dress. | wear wears
      He isn't working today. | doesn't work | Today he isn't working.
      What's the weather like? | how does`,
    notes: [
      { t: 'El presente continuo: lo que pasa ahora', p: `<p>Es nuestro «estar + -ando, -iendo»: <b class="en">to be</b> y el verbo acabado en <b>-ing</b>. Hacen falta las dos piezas.</p>
        <div class="forms">{I'm working|estoy trabajando}{you're working|estás trabajando}{he's working|está trabajando (él)}{she's working|está trabajando (ella)}{we're working|estamos trabajando}{they're working|están trabajando}</div>
        <p>Se niega y se pregunta como <b class="en">to be</b>, sin <b class="en">do</b>:</p>
        <div class="chips">{I'm not working.|No estoy trabajando.}{Is she working?|¿Está trabajando?}{Yes, she is.|Sí.}{No, she isn't.|No.}{What are you doing?|¿Qué estás haciendo?}</div>
        <p>Al añadir <b>-ing</b>, la -e final se cae (<b class="en">write → writing</b>) y los verbos cortos acabados en consonante, vocal y consonante doblan la última (<b class="en">sit → sitting</b>).</p>
        <div class="chips">{writing|escribiendo}{having|tomando}{sitting|sentado}{running|corriendo}{swimming|nadando}</div>` },
      { t: '¿I work o I\'m working?', p: `<p>El presente simple es para las <b>costumbres</b> (always, usually, every day). El continuo, para lo que pasa <b>ahora</b> (now, today, Look!). En español podemos decir «¿Qué haces?» para las dos cosas; en inglés hay que elegir.</p>
        <div class="chips col">{I usually wear jeans.|Normalmente llevo vaqueros.}{Today I'm wearing a dress.|Hoy llevo un vestido.}{It often rains here.|Aquí llueve a menudo.}{It's raining now.|Ahora está lloviendo.}</div>
        <p>La misma pregunta cambia de sentido:</p>
        <div class="chips col">{What do you do?|¿A qué te dedicas?}{What are you doing?|¿Qué estás haciendo?}</div>` },
      { t: 'La ropa y el tiempo que hace', p: `<p>«Llevar puesto» es <b class="en">wear</b>, y lo que llevas hoy se dice en continuo: <b class="en">I'm wearing a jumper</b>. Los pantalones son siempre plural: <b class="en">These trousers are new</b>.</p>
        <p>El tiempo se pregunta con <b class="en">What's the weather like?</b> y se contesta con <b class="en">It's</b> + adjetivo, o con <b class="en">It's raining</b> o <b class="en">It's snowing</b>. Nuestro «hace» no se traduce.</p>
        <div class="chips">{It's sunny.|Hace sol.}{It's cloudy.|Está nublado.}{It's windy.|Hace viento.}{It's hot.|Hace calor.}{It's warm.|Hace bueno.}{It's cold.|Hace frío.}{It's snowing.|Está nevando.}</div>` },
    ],
    dialog: `
      # Una llamada desde Oxford
      @ Tom, Anna
      A: Hi, Anna! Where are you? What are you doing? | ¡Hola, Anna! ¿Dónde estás? ¿Qué estás haciendo?
      B: I'm in Oxford. I'm sitting in a boat on the river. | Estoy en Oxford. Estoy sentada en una barca en el río.
      A: Nice! What's the weather like? Is it sunny? | ¡Qué bien! ¿Qué tiempo hace? ¿Hace sol?
      B: No, it isn't. It's raining and I'm not wearing a coat. | No. Está lloviendo y no llevo abrigo.
      A: Oh no! Have you got an umbrella? | ¡Vaya! ¿Tienes paraguas?
      B: Yes, but Lucy has got it. She's sleeping under my umbrella! | Sí, pero lo tiene Lucy. ¡Está durmiendo debajo de mi paraguas!
      A: And what are you doing? | ¿Y tú qué estás haciendo?
      B: I'm talking to you. And my hair is really wet! | Estoy hablando contigo. ¡Y tengo el pelo empapado!
      ? ¿Dónde está Anna? | En una barca en el río | En un café de Oxford | En casa de Tom
      ? ¿Qué tiempo hace? | Está lloviendo | Hace sol | Está nevando
      ? ¿Quién tiene el paraguas? | Lucy, que duerme debajo | Tom | Nadie: Anna no tiene paraguas`,
  },

  // ---------------------------------------------------------------- 12 · Bath: ayer, el pasado simple (was / were, -ed, irregulares y did)
  {
    id: 'bath',
    st: {
      name: 'Bath', es: 'Bath', title: 'Ayer: el pasado simple', mi: 675, disc: 'Yesterday',
      fact: 'Los romanos levantaron aquí hace casi dos mil años unas termas, Aquae Sulis, sobre las únicas fuentes termales calientes de Gran Bretaña: el agua sigue brotando a 46 grados. Toda la ciudad, de piedra dorada del siglo XVIII, es Patrimonio de la Humanidad, y en ella vivió Jane Austen.',
    },
    words: `
      yesterday | ayer | ⏪
      last | pasado, último | 🔚
      ago | hace (tiempo) | ⌛
      when | cuándo | 🗓️
      why | por qué | 🤷
      because | porque | 💡
      have | tener | 🤲 | pasado: had
      see | ver | 👀 | pasado: saw
      come | venir | 🚶‍♂️ | pasado: came
      eat | comer | 🍽️ | pasado: ate
      drink | beber | 🥤 | pasado: drank
      buy | comprar | 🛒 | pasado: bought
      get | conseguir | 🎁 | pasado: got
      visit | visitar | 🏛️
      arrive | llegar | 🛬
      stay | quedarse | 🏨
      tired | cansado | 😫
      late | tarde | 🐌 | lo contrario de early`,
    say: `
      I was at home yesterday. | Ayer estuve en casa.
      Where were you last night? | ¿Dónde estuviste anoche?
      I visited my grandmother last week. | Visité a mi abuela la semana pasada.
      We went to Bath two days ago. | Fuimos a Bath hace dos días.
      I bought a new coat yesterday. | Ayer me compré un abrigo nuevo.
      He came home late. | Llegó tarde a casa.
      Did you see Tom yesterday? | ¿Viste a Tom ayer?
      Yes, I did. | Sí.
      I didn't go to work. | No fui a trabajar.
      What did you do at the weekend? | ¿Qué hiciste el fin de semana?
      Why were you late? | ¿Por qué llegaste tarde?
      Because I got up late. | Porque me levanté tarde.`,
    fill: `
      My parents [were/was/did] in London last week. | Mis padres estuvieron en Londres la semana pasada. | El pasado de <b class="en">to be</b> tiene dos formas: <b class="en">was</b> (I, he, she, it) y <b class="en">were</b> (you, we, they).
      [Were/Did/Was] you at school yesterday? | ¿Estuviste ayer en el colegio? | <b class="en">To be</b> pregunta él solo también en pasado, sin <b class="en">did</b>: <b class="en">Were you…?</b>, <b class="en">Was she…?</b>
      Yesterday we [visited/visit/visiting] a museum. | Ayer visitamos un museo. | El pasado de los verbos regulares se hace con <b>-ed</b>, igual para todas las personas: visited, worked, arrived.
      She [went/goed/go] to the cinema last Friday. | Fue al cine el viernes pasado. | <b class="en">Go</b> es irregular: su pasado es <b class="en">went</b>. «Goed» no existe; los irregulares se aprenden de memoria.
      I didn't [see/saw/seen] Anna. | No vi a Anna. | Detrás de <b class="en">didn't</b> el verbo vuelve a su forma simple: el pasado ya lo marca <b class="en">did</b>.
      [Did/Was/Were] you buy the tickets yesterday? | ¿Compraste ayer las entradas? | Con cualquier verbo que no sea <b class="en">to be</b>, el pasado pregunta con <b class="en">Did</b> y el verbo en forma simple.
      I arrived [two days ago/ago two days/last two days]. | Llegué hace dos días. | <b class="en">Ago</b> es nuestro «hace», pero va <b>detrás</b> del tiempo: two days ago, a year ago.
      I saw Tom [last/the last/past] week. | Vi a Tom la semana pasada. | «La semana pasada» es <b class="en">last week</b>, sin <b class="en">the</b>: last night, last year, last Monday.`,
    order: `
      We went to Bath two days ago. | go | Two days ago we went to Bath.
      I didn't go to work. | went don't
      Did you see Tom yesterday? | saw do
      Where were you last night? | was did`,
    notes: [
      { t: 'Was y were: el pasado de to be', p: `<p>«Era», «estaba», «fui» y «estuve» son lo mismo en inglés: <b class="en">was</b> o <b class="en">were</b>.</p>
        <div class="forms">{I was|yo era · estaba}{you were|tú eras · estabas}{he was|él era · estaba}{she was|ella era · estaba}{it was|era · estaba}{we were|éramos · estábamos}{they were|eran · estaban}</div>
        <p>Se niega con <b class="en">wasn't</b> y <b class="en">weren't</b> y se pregunta dándole la vuelta, sin ningún ayudante:</p>
        <div class="chips">{I wasn't at home.|No estaba en casa.}{Were you tired?|¿Estabas cansado?}{Yes, I was.|Sí.}{No, I wasn't.|No.}{Where were you?|¿Dónde estabas?}{I was born in Spain.|Nací en España.}</div>` },
      { t: 'El pasado simple: -ed y los irregulares', p: `<p>Sirve para lo que ya terminó: ayer, la semana pasada, hace un año. Es <b>igual para todas las personas</b>, sin -s. Los verbos regulares añaden <b>-ed</b> (solo -d si acaban en e; -ied si acaban en consonante + y).</p>
        <div class="forms">{I worked|trabajé}{she visited|visitó}{we arrived|llegamos}{he studied|estudió}{they stayed|se quedaron}</div>
        <p>Esa e casi nunca suena: <b class="en">worked</b> es una sola sílaba. Solo se oye detrás de t o d, como en <b class="en">visited</b>.</p>
        <p>Los más usados son irregulares, y no hay más remedio que aprenderlos:</p>
        <div class="forms">{go, went|ir · fui}{have, had|tener · tuve}{do, did|hacer · hice}{see, saw|ver · vi}{get, got|conseguir · conseguí}{come, came|venir · vine}{eat, ate|comer · comí}{drink, drank|beber · bebí}{buy, bought|comprar · compré}{say, said|decir · dije}{make, made|hacer · hice}</div>` },
      { t: 'Negar y preguntar: did', p: `<p>El ayudante del pasado es <b class="en">did</b>, el mismo para todas las personas. Se niega con <b class="en">didn't</b> y se pregunta con <b class="en">Did…?</b>, y el verbo vuelve a su forma simple: el pasado solo se marca una vez. Nada de «I didn't went».</p>
        <div class="chips">{I didn't go.|No fui.}{She didn't see Tom.|No vio a Tom.}{Did you go?|¿Fuiste?}{Yes, I did.|Sí.}{No, I didn't.|No.}{What did you do?|¿Qué hiciste?}</div>
        <p>Las palabras que piden pasado. Ojo: <b class="en">last</b> va sin <b class="en">the</b>, y <b class="en">ago</b>, detrás.</p>
        <div class="chips">{yesterday|ayer}{last night|anoche}{last week|la semana pasada}{last year|el año pasado}{two days ago|hace dos días}</div>` },
    ],
    dialog: `
      # ¿Qué tal el fin de semana?
      @ Tom, Anna
      A: Hi, Anna! Where were you at the weekend? | ¡Hola, Anna! ¿Dónde estuviste el fin de semana?
      B: I was in Bath. I went by train on Saturday. | Estuve en Bath. Fui en tren el sábado.
      A: Nice! Did you see the Roman baths? | ¡Qué bien! ¿Viste las termas romanas?
      B: Yes, I did. They were beautiful, but the water was green! | Sí. Eran preciosas, ¡pero el agua estaba verde!
      A: Green? Did you swim in the baths? | ¿Verde? ¿Te bañaste en las termas?
      B: No, I didn't! I had a hot bath in the hotel. | ¡No! Me di un baño caliente en el hotel.
      A: And what did you do on Sunday? | ¿Y qué hiciste el domingo?
      B: I got up late, ate a big breakfast and came home. I was really tired! | Me levanté tarde, desayuné mucho y volví a casa. ¡Estaba cansadísima!
      ? ¿Cómo fue Anna a Bath? | En tren | En coche | En autobús
      ? ¿De qué color estaba el agua de las termas? | Verde | Azul | Marrón
      ? ¿Qué hizo Anna el domingo? | Se levantó tarde, desayunó mucho y volvió a casa | Nadó en las termas | Visitó un museo`,
  },
];
