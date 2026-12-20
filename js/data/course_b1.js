// Cuarto viaje: inglés de nivel B1 (el del B1 Preliminary de Cambridge). Estados Unidos de costa a costa en tren,
// de Nueva York a San Francisco. Formato de cada lección: ver course.js.
// El alumno llega con el A1 y el A2 hechos: aquí se afina. Las explicaciones y los huecos insisten en los errores
// típicos de quien habla español a este nivel: «I'm living here since…», «I use to» para «suelo», «he said me»,
// la pasiva donde el español dice «se…», will detrás de when / if, «the man which», «turn off it», los falsos amigos…
// Los diálogos transcurren en Estados Unidos y suenan con voces de allí: la ortografía sigue siendo la británica,
// pero en ellos se evitan las palabras que se escriben distinto en los dos países y el vocabulario solo británico.
// Cada diálogo usa solo lo aprendido hasta esa lección.
export const B1 = [
  // ---------------------------------------------------------------- 1 · Nueva York: present perfect continuous, for y since
  {
    id: 'newyork',
    st: {
      name: 'New York', es: 'Nueva York', title: 'Llevo dos horas esperando', mi: 0, disc: 'How long?',
      fact: 'El metro de Nueva York, abierto en 1904, tiene 472 estaciones, más que ningún otro del mundo, y no cierra de noche. Y la estación Grand Central presume de otro récord: 44 andenes, más que ninguna otra estación del planeta.',
    },
    words: `
      skyscraper | rascacielos | 🏙️
      neighbourhood | barrio | 🏘️ | EE. UU.: neighborhood
      suburb | barrio de las afueras | 🏡
      crowded | abarrotado | 👥
      rush hour | hora punta | 🕗
      traffic jam | atasco | 🚗
      commute | ir y venir del trabajo | 🚇
      career | carrera profesional | 📈
      salary | sueldo | 💵
      colleague | compañero de trabajo | 🧑‍💼
      employee | empleado | 🪪
      apply for | solicitar | 📝
      interview | entrevista | 🎙️
      deadline | fecha límite | ⏳
      promotion | ascenso | 🪜
      overtime | horas extra | 🌙
      lately | últimamente | 🗓️
      exhausted | agotado | 😩`,
    say: `
      I've been waiting for an hour. | Llevo una hora esperando.
      How long have you been living here? | ¿Cuánto tiempo llevas viviendo aquí?
      She's been working here since March. | Trabaja aquí desde marzo.
      It's been raining all day. | Lleva todo el día lloviendo.
      I've known him for ten years. | Lo conozco desde hace diez años.
      What have you been doing lately? | ¿Qué has estado haciendo últimamente?
      I've been looking for a flat for months. | Llevo meses buscando piso.
      He's applied for three jobs this week. | Ha solicitado tres trabajos esta semana.
      You look exhausted. Have you been working overtime? | Pareces agotado. ¿Has estado haciendo horas extra?
      We've been stuck in a traffic jam since eight. | Estamos metidos en un atasco desde las ocho.
      My colleague has just got a promotion. | A mi compañera le acaban de dar un ascenso.
      I haven't been sleeping well lately. | Últimamente no duermo bien.`,
    fill: `
      [I've been living/I'm living/I live] in this neighbourhood since 2019. | Vivo en este barrio desde 2019. | En español basta el presente («vivo aquí desde…»), pero en inglés lo que empezó en el pasado y sigue ahora pide <b class="en">have been + -ing</b>. Con <b class="en">since</b> no valen ni <b class="en">I live</b> ni <b class="en">I'm living</b>: es el error más típico.
      How long [have/are/do] you been waiting? | ¿Cuánto tiempo llevas esperando? | «Llevar + tiempo + -ando» es <b class="en">have been + -ing</b>. Detrás de <b class="en">How long</b> el auxiliar es <b class="en">have</b>, que salta delante del sujeto.
      She's been working overtime [for/since/during] three weeks. | Lleva tres semanas haciendo horas extra. | <b class="en">For</b> + lo que dura (three weeks, a long time). <b class="en">Since</b> es para el momento en que empezó, y <b class="en">during</b> no responde a «¿cuánto tiempo?».
      We've been commuting together [since/for/from] January. | Vamos juntos al trabajo desde enero. | <b class="en">Since</b> + el punto de partida (January, Monday, 2019). Con <b class="en">for</b> diríamos la duración: for six months.
      I've [known/been knowing/know] my boss for years. | Conozco a mi jefa desde hace años. | Los verbos de estado (<b class="en">know, be, like, want, have</b> = tener) no admiten la forma continua. No se dice <b class="en">been knowing</b>: se quedan en el present perfect simple.
      I've [called/been calling/calling] him three times today. | Lo he llamado tres veces hoy. | Si dices <b>cuántas veces</b> o <b>cuántas cosas</b>, cuenta el resultado y va el simple. El continuo es para la actividad y lo que dura: <b class="en">I've been calling him all day</b>.
      It's [been raining/raining/rains] since this morning. | Está lloviendo desde esta mañana. | «Está lloviendo desde…» no es <b class="en">It's raining since</b>: con <b class="en">since</b> hace falta <b class="en">It has been raining</b>. Aquí <b class="en">It's</b> es <b class="en">It has</b>.
      I'm tired because I've been [working/worked/work] all day. | Estoy cansado porque llevo todo el día trabajando. | Detrás de <b class="en">have been</b>, el verbo va en <b>-ing</b>. Este tiempo explica muchas veces algo que se nota ahora: el cansancio, las manos sucias, el suelo mojado.`,
    order: `
      I've been waiting for an hour. | since am
      How long have you been living here? | are do
      She's been working here since March. | for work | Since March she's been working here.
      I've known him for ten years. | since am`,
    notes: [
      { t: 'Have been + -ing: «llevo… -ando»', p: `<p>El <b>present perfect continuous</b> habla de una actividad que empezó en el pasado y <b>sigue ahora</b> (o acaba de terminar y se nota). Se forma con <b class="en">have / has + been + -ing</b>. Es justo nuestro «llevo dos horas esperando» o «estoy esperando desde las seis»:</p>
        <div class="chips col">{I've been waiting for two hours.|Llevo dos horas esperando.}{She's been working here since March.|Trabaja aquí desde marzo.}{Have you been waiting long?|¿Llevas mucho esperando?}{I haven't been sleeping well.|No estoy durmiendo bien.}</div>
        <p>La trampa: el español usa el <b>presente</b> («vivo aquí desde 2019») y el inglés no puede. Ni <b class="en">I live here since 2019</b> ni <b class="en">I'm living here since 2019</b>: siempre <b class="en">I've been living here since 2019</b>.</p>` },
      { t: '¿Simple o continuo?', p: `<p>El <b>continuo</b> mira la <b>actividad</b> y lo que dura (<b class="en">how long</b>). El <b>simple</b> mira el <b>resultado</b>: lo que ya está hecho y cuánto (<b class="en">how many, how much</b>).</p>
        <div class="chips col">{I've been writing emails all morning.|Llevo toda la mañana escribiendo correos.}{I've written ten emails.|He escrito diez correos.}{I've been painting the kitchen.|He estado pintando la cocina.}{I've painted the kitchen.|He pintado la cocina (ya está).}</div>
        <p>Los verbos de estado (<b class="en">know, be, like, want, believe</b> y <b class="en">have</b> cuando es «tener») no se ponen en continuo. Con ellos, el simple hace los dos papeles:</p>
        <div class="chips col">{I've known her for years.|La conozco desde hace años.}{We've had this car since 2020.|Tenemos este coche desde 2020.}</div>` },
      { t: 'How long…? For y since', p: `<p>Para preguntar «¿cuánto tiempo llevas…?» se usa <b class="en">How long have you been…?</b> Y se contesta con <b class="en">for</b> o con <b class="en">since</b>, que en español se confunden porque decimos «desde» y «desde hace»:</p>
        <p><b class="en">For</b> + <b>cuánto dura</b>:</p>
        <div class="chips">{for two hours|desde hace dos horas}{for six months|desde hace seis meses}{for a long time|desde hace mucho}</div>
        <p><b class="en">Since</b> + <b>cuándo empezó</b>:</p>
        <div class="chips">{since Monday|desde el lunes}{since 2019|desde 2019}{since I was a child|desde que era niño}</div>
        <div class="chips col">{How long have you been here?|¿Cuánto tiempo llevas aquí?}</div>` },
    ],
    dialog: `
      # Dos viejos amigos se encuentran en Manhattan
      @ Daniel, Rachel
      A: Rachel? I don't believe it! How long have you been living in New York? | ¿Rachel? ¡No me lo creo! ¿Cuánto tiempo llevas viviendo en Nueva York?
      B: Daniel! For three years. I've been working at a bank since 2023. | ¡Daniel! Tres años. Trabajo en un banco desde 2023.
      A: Three years! And how's life in the big city? | ¡Tres años! ¿Y qué tal la vida en la gran ciudad?
      B: Crowded! I've been looking for a bigger place for months. | ¡Abarrotada! Llevo meses buscando una casa más grande.
      A: I've only been here for a week and I'm already exhausted. | Yo solo llevo aquí una semana y ya estoy agotado.
      B: A week? What have you been doing? | ¿Una semana? ¿Qué has estado haciendo?
      A: Walking! I haven't taken the subway yet. I always get lost. | ¡Andar! Todavía no he cogido el metro. Siempre me pierdo.
      B: Then you've seen more of New York than me! | ¡Pues entonces has visto más Nueva York que yo!
      ? ¿Cuánto tiempo lleva Rachel viviendo en Nueva York? | Tres años | Una semana | Unos meses
      ? ¿Qué lleva meses buscando Rachel? | Una casa más grande | Un trabajo en un banco | A su amigo Daniel
      ? ¿Por qué va Daniel andando a todas partes? | Porque se pierde en el metro | Porque le encanta pasear | Porque el metro está abarrotado`,
  },

  // ---------------------------------------------------------------- 2 · Filadelfia: used to y would (hábitos del pasado)
  {
    id: 'philadelphia',
    st: {
      name: 'Philadelphia', es: 'Filadelfia', title: 'Antes solía… used to y would', mi: 91, disc: 'used to',
      fact: 'En Filadelfia nació Estados Unidos: en el Independence Hall se firmó la Declaración de Independencia en 1776 y se redactó la Constitución en 1787. Fue la capital del país de 1790 a 1800 y todavía guarda la Campana de la Libertad, con su famosa grieta.',
    },
    words: `
      childhood | infancia | 🧸
      memory | recuerdo, memoria | 💭
      remind | recordar (a alguien) | 🎗️
      old-fashioned | anticuado | 📻
      teenager | adolescente | 🧑‍🎤
      generation | generación | 👨‍👩‍👧
      century | siglo | 🕰️
      independence | independencia | 🗽
      freedom | libertad | 🕊️
      bell | campana | 🔔
      strict | estricto | 📏
      naughty | travieso | 😈
      cartoon | dibujos animados | 📺
      nickname | apodo | 🏷️
      hide | esconder, esconderse | 🙈 | hid · hidden
      playground | parque infantil, patio | 🛝
      in those days | en aquella época | 📜
      no longer | ya no | 🚫`,
    say: `
      I used to live in a small village. | Antes vivía en un pueblo pequeño.
      Did you use to play in the street? | ¿Jugabas en la calle?
      We didn't use to have a television. | Antes no teníamos televisión.
      My grandfather would tell us stories every night. | Mi abuelo nos contaba cuentos todas las noches.
      She used to be very naughty at school. | Era muy traviesa en el colegio.
      I usually get up at seven. | Suelo levantarme a las siete.
      There used to be a cinema here. | Aquí antes había un cine.
      What did you use to watch as a child? | ¿Qué veías de niño?
      In those days, teachers were very strict. | En aquella época, los profesores eran muy estrictos.
      I no longer live with my parents. | Ya no vivo con mis padres.
      This song reminds me of my childhood. | Esta canción me recuerda a mi infancia.
      He never used to eat vegetables. | Antes nunca comía verdura.`,
    fill: `
      I [used to/use to/used] play football every day. | Antes jugaba al fútbol todos los días. | En afirmativa es siempre <b class="en">used to</b> + infinitivo, con su <b>-d</b> y su <b class="en">to</b>. <b class="en">I use to</b> no existe: esta expresión solo vive en pasado.
      Did you [use to/used to/using to] have a nickname? | ¿Tenías algún apodo? | Detrás de <b class="en">did</b> el verbo vuelve al infinitivo, como siempre: <b class="en">Did you use to…?</b>, sin <b>-d</b>. El pasado ya lo marca <b class="en">did</b>.
      We [didn't use to/didn't used to/not used to] go on holiday. | Antes no nos íbamos de vacaciones. | La negación se hace con <b class="en">didn't</b>, y detrás va <b class="en">use to</b> sin <b>-d</b>: <b class="en">We didn't use to go</b>.
      These days I [usually/use to/used to] have coffee at eleven. | Ahora suelo tomar café a las once. | «Suelo» (en presente) no es <b class="en">I use to</b>: es <b class="en">usually</b> + presente simple. <b class="en">Used to</b> habla solo de lo que pasaba antes y ya no.
      When I was a child, my dad [would/will/used] read to me. | Cuando era niño, mi padre me leía. | <b class="en">Would</b> + infinitivo cuenta lo que se repetía en el pasado: «me leía». <b class="en">Will</b> es futuro, y <b class="en">used</b> necesitaría su <b class="en">to</b>: <b class="en">used to read</b>.
      I [used to have/would have/was having] long hair as a teenager. | De adolescente tenía el pelo largo. | <b class="en">Would</b> solo sirve para acciones que se repetían. Para estados (<b class="en">have, be, live, like, know</b>) hace falta <b class="en">used to</b>.
      I [started/used to start/would start] school in 2005. | Empecé el colegio en 2005. | Lo que pasó <b>una sola vez</b>, en un momento concreto, va en pasado simple. <b class="en">Used to</b> y <b class="en">would</b> son para costumbres.
      There [used to be/used to have/use to be] a playground here. | Aquí antes había un parque infantil. | «Había» es <b class="en">there was</b>, y «antes había» <b class="en">there used to be</b>. El verbo de <b class="en">there is</b> es siempre <b class="en">be</b>, nunca <b class="en">have</b>.`,
    order: `
      I used to live in a small village. | use lived
      Did you use to play in the street? | used played
      We didn't use to have a television. | used had
      There used to be a cinema here. | use have`,
    notes: [
      { t: 'Used to: antes sí, ahora no', p: `<p><b class="en">Used to</b> + infinitivo cuenta costumbres y situaciones del pasado que <b>ya no son así</b>. Es nuestro imperfecto («vivía», «jugaba») o «solía», con la idea de «antes» incluida.</p>
        <div class="chips col">{I used to live in a small village.|Antes vivía en un pueblo pequeño.}{She used to be very naughty.|Antes era muy traviesa.}</div>
        <p>Para negar y preguntar entra <b class="en">did</b>, y entonces se escribe <b class="en">use to</b>, sin <b>-d</b>:</p>
        <div class="chips col">{We didn't use to have a car.|Antes no teníamos coche.}{Did you use to play here?|¿Jugabas aquí?}{What did you use to watch?|¿Qué veías?}{I never used to eat fish.|Antes nunca comía pescado.}</div>` },
      { t: 'Would: «nos contaba cuentos»', p: `<p>Al recordar, el inglés usa también <b class="en">would</b> + infinitivo (al hablar, <b class="en">'d</b>) para lo que <b>se repetía</b>. Suena a relato, a «cuando yo era pequeño…»:</p>
        <div class="chips col">{My grandfather would tell us stories.|Mi abuelo nos contaba cuentos.}{We'd play in the street for hours.|Jugábamos en la calle durante horas.}</div>
        <p>Pero <b class="en">would</b> solo vale para <b>acciones</b>. Con estados (<b class="en">be, have, live, like</b>) se usa <b class="en">used to</b>. Y lo que pasó una sola vez va en pasado simple:</p>
        <div class="chips col">{I used to have a dog.|Antes tenía un perro.}{We moved here in 2015.|Nos mudamos aquí en 2015.}</div>` },
      { t: '«Suelo» no es «I use to»', p: `<p>Cuidado con «soler». En pasado es <b class="en">used to</b>; en <b>presente</b>, esa forma no existe: se dice <b class="en">usually</b> con el presente simple.</p>
        <div class="chips col">{I usually get up at seven.|Suelo levantarme a las siete.}{I used to get up at ten.|Antes me levantaba a las diez.}</div>
        <p>Y para decir que algo se acabó, <b class="en">no longer</b> (delante del verbo) o <b class="en">not… any more</b> (al final):</p>
        <div class="chips col">{I no longer live with my parents.|Ya no vivo con mis padres.}{I don't live there any more.|Ya no vivo allí.}</div>` },
    ],
    dialog: `
      # Delante de la Campana de la Libertad
      @ Frank, Amy
      A: When I was a child, we used to come here every summer. | Cuando era niño, veníamos aquí todos los veranos.
      B: Really, Grandpa? Did you use to live in Philadelphia? | ¿De verdad, abuelo? ¿Vivías en Filadelfia?
      A: Yes. My father would bring us to see the bell and then buy us ice cream. | Sí. Mi padre nos traía a ver la campana y luego nos compraba un helado.
      B: Was the bell already broken in those days? | ¿La campana ya estaba rota en aquella época?
      A: Very funny! It broke long before I was born. I'm not that old. | ¡Muy graciosa! Se rompió mucho antes de que yo naciera. No soy tan viejo.
      B: And what did you use to do here all day? | ¿Y qué hacíais aquí todo el día?
      A: We'd play in the park and hide from my mother. I was very naughty. | Jugábamos en el parque y nos escondíamos de mi madre. Yo era muy travieso.
      B: You, naughty? But you're so strict with me! | ¿Tú, travieso? ¡Pero si conmigo eres muy estricto!
      ? ¿Cuándo iba Frank a ver la campana? | Todos los veranos, de niño | Todos los domingos | Solo una vez, con el colegio
      ? ¿Qué les compraba su padre después? | Un helado | Un juguete | Una campana pequeña
      ? ¿Qué le sorprende a Amy? | Que su abuelo fuera travieso | Que la campana esté rota | Que su abuelo sea tan viejo`,
  },

  // ---------------------------------------------------------------- 3 · Washington: el pasado perfecto (had + participio)
  {
    id: 'washington',
    st: {
      name: 'Washington, D.C.', es: 'Washington', title: 'El pasado del pasado: had + participio', mi: 225, disc: 'had done',
      fact: 'Washington no pertenece a ningún estado: es el Distrito de Columbia, creado en 1790 para albergar la capital. Una ley de 1910 limita la altura de los edificios y por eso no tiene rascacielos: sobre la ciudad destaca el obelisco del Monumento a Washington, de 169 metros.',
    },
    words: `
      government | gobierno | 🏛️
      law | ley | ⚖️
      vote | votar | 🗳️
      election | elecciones | ☑️
      mayor | alcalde | 🎖️
      citizen | ciudadano | 🧑‍🤝‍🧑
      headline | titular | 📰
      journalist | periodista | 🎤
      article | artículo | 📄
      announce | anunciar | 📢
      speech | discurso | 🗣️
      crowd | multitud | 👥
      witness | testigo | 👁️
      court | tribunal | 🧑‍⚖️
      human rights | derechos humanos | ✊
      take place | tener lugar, celebrarse | 📍 | took · taken
      demonstration | manifestación | 🪧
      according to | según | 📑`,
    say: `
      When we arrived, the speech had already started. | Cuando llegamos, el discurso ya había empezado.
      I had never seen so many people before. | Nunca había visto a tanta gente.
      By the time the police came, the crowd had left. | Para cuando llegó la policía, la multitud se había ido.
      She was nervous because she hadn't voted before. | Estaba nerviosa porque no había votado nunca.
      Had you read the article before the meeting? | ¿Habías leído el artículo antes de la reunión?
      After he had finished his speech, everyone stood up. | Cuando terminó el discurso, todos se levantaron.
      The mayor announced that she had won the election. | La alcaldesa anunció que había ganado las elecciones.
      According to the witness, the car hadn't stopped. | Según el testigo, el coche no había parado.
      I remembered I had left my passport at the hotel. | Me acordé de que me había dejado el pasaporte en el hotel.
      The demonstration took place in front of the court. | La manifestación tuvo lugar delante del tribunal.
      The museum had closed when we got there. | El museo había cerrado cuando llegamos.
      It was the best speech I had ever heard. | Era el mejor discurso que había oído nunca.`,
    fill: `
      When I got to the station, the train [had left/has left/was left]. | Cuando llegué a la estación, el tren se había ido. | Hay dos momentos del pasado: primero se fue el tren y luego llegué yo. Lo que pasó antes va con <b class="en">had</b> + participio. <b class="en">Has left</b> mira desde ahora, no desde aquel momento.
      By the time we arrived, the speech had already [begun/began/begin]. | Para cuando llegamos, el discurso ya había empezado. | Detrás de <b class="en">had</b> va el participio (la tercera columna): <b class="en">begin · began · begun</b>. <b class="en">Began</b> es el pasado simple.
      She told the journalist that she [hadn't seen/didn't saw/hasn't seen] anything. | Le dijo al periodista que no había visto nada. | «No había visto» es <b class="en">hadn't seen</b>. Lo contó en el pasado y lo que no vio era anterior: por eso no vale <b class="en">hasn't</b>.
      [Had you/Did you had/Have you] visited Washington before that trip? | ¿Habías visitado Washington antes de aquel viaje? | Para preguntar, <b class="en">had</b> salta delante del sujeto y no hace falta <b class="en">did</b>. <b class="en">That trip</b> ya es pasado, así que <b class="en">have you</b> no encaja.
      After the mayor [had spoken/has spoken/had spoke], the crowd went home. | Después de hablar la alcaldesa, la multitud se fue a casa. | <b class="en">After</b> + pasado perfecto deja claro qué fue primero. El participio de <b class="en">speak</b> es <b class="en">spoken</b>; <b class="en">spoke</b> es el pasado simple.
      I was hungry because I [hadn't eaten/haven't eaten/hadn't ate] all day. | Tenía hambre porque no había comido en todo el día. | La causa es anterior a aquel momento del pasado: <b class="en">hadn't</b> + participio (<b class="en">eat · ate · eaten</b>).
      It was the first time I [had visited/have visited/visit] the capital. | Era la primera vez que visitaba la capital. | Detrás de <b class="en">It was the first time</b> el inglés pone pasado perfecto, aunque el español diga «visitaba». No valen ni el presente <b class="en">visit</b> ni <b class="en">have visited</b>.
      I had never [been/be/was] to a demonstration before. | Nunca había estado en una manifestación. | <b class="en">Had never</b> + participio: el de <b class="en">be</b> es <b class="en">been</b>. Es el mismo <b class="en">I've never been</b> que ya conoces, pero visto desde el pasado.`,
    order: `
      I had never seen so many people before. | have saw | I had never before seen so many people.
      Had you read the article before the meeting? | did have | Before the meeting, had you read the article?
      The museum had closed when we got there. | has did | When we got there, the museum had closed.
      It was the best speech I had ever heard. | have never`,
    notes: [
      { t: 'Had + participio: «había hecho»', p: `<p>El <b>pasado perfecto</b> es el pasado del pasado: sirve para contar algo que ocurrió <b>antes</b> de otro momento que ya es pasado. Coincide con nuestro «había + participio», y es fácil: <b class="en">had</b> para todas las personas (al hablar, <b class="en">'d</b>).</p>
        <div class="chips col">{I had left my passport at the hotel.|Me había dejado el pasaporte en el hotel.}{She'd never voted before.|Nunca había votado.}{They hadn't read the article.|No habían leído el artículo.}{Had you been there before?|¿Habías estado allí antes?}</div>
        <p>Ojo: <b class="en">I'd</b> puede ser <b class="en">I had</b> o <b class="en">I would</b>. Lo aclara lo que viene detrás: <b class="en">I'd seen</b> (participio: había visto), <b class="en">I'd play</b> (infinitivo: jugaba, jugaría).</p>` },
      { t: 'Ordenar un relato', p: `<p>Con <b class="en">when, before, after, by the time</b> (para cuando) y <b class="en">already</b> se cuenta qué pasó primero. Compara estas dos frases: solo cambia el tiempo del segundo verbo.</p>
        <div class="chips col">{When I arrived, she left.|Cuando llegué, se fue (después).}{When I arrived, she had left.|Cuando llegué, ya se había ido (antes).}</div>
        <div class="chips col">{By the time we got there, it had closed.|Para cuando llegamos, había cerrado.}{The speech had already started.|El discurso ya había empezado.}{After she had spoken, we went home.|Cuando terminó de hablar, nos fuimos a casa.}</div>` },
      { t: 'Has done o had done', p: `<p>El present perfect (<b class="en">has done</b>) mira hacia atrás <b>desde ahora</b>. El pasado perfecto (<b class="en">had done</b>) mira hacia atrás <b>desde un momento del pasado</b>.</p>
        <div class="chips col">{I've lost my keys.|He perdido las llaves (ahora no las tengo).}{I had lost my keys.|Había perdido las llaves (entonces).}</div>
        <p>Y no hay que abusar: si cuentas las cosas <b>en el orden en que pasaron</b>, basta el pasado simple.</p>
        <div class="chips col">{I got up, had breakfast and left.|Me levanté, desayuné y me fui.}</div>` },
    ],
    dialog: `
      # Tarde a la visita del Capitolio
      @ Kevin, Linda
      A: Sorry I'm late! Has the tour of the Capitol started? | ¡Perdona el retraso! ¿Ha empezado la visita al Capitolio?
      B: Started? When I got here, the group had already gone inside. | ¿Empezado? Cuando llegué, el grupo ya había entrado.
      A: Oh no! I'd left the tickets at the hotel, so I had to go back. | ¡Ay, no! Me había dejado las entradas en el hotel y tuve que volver.
      B: And you hadn't looked at your phone? I called you five times. | ¿Y no habías mirado el teléfono? Te llamé cinco veces.
      A: I hadn't heard it. It was at the bottom of my bag. | No lo había oído. Estaba en el fondo de la mochila.
      B: Well, I asked the guide. He said the next tour is at three. | Bueno, le pregunté al guía. Dijo que la siguiente visita es a las tres.
      A: Great! Then we have time for lunch. I'm paying. | ¡Genial! Entonces tenemos tiempo para comer. Pago yo.
      B: Of course you are. I had decided that before you arrived! | Claro que pagas tú. ¡Eso lo había decidido yo antes de que llegaras!
      ? ¿Por qué llegó tarde Kevin? | Porque tuvo que volver al hotel a por las entradas | Porque se había quedado dormido | Porque se perdió por el camino
      ? ¿Qué había pasado cuando llegó Linda? | El grupo ya había entrado | Habían cancelado la visita | Kevin ya estaba dentro
      ? ¿Quién va a pagar la comida? | Kevin | Linda | El guía`,
  },

  // ---------------------------------------------------------------- 4 · Pittsburgh: deducir y suponer (must, might, can't) · look, seem, sound
  {
    id: 'pittsburgh',
    st: {
      name: 'Pittsburgh', es: 'Pittsburgh', title: 'Deducir: must, might, can\'t', mi: 525, disc: 'must be',
      fact: 'Pittsburgh nace donde los ríos Allegheny y Monongahela se juntan para formar el Ohio. Fue la gran capital del acero de Estados Unidos, y de ahí su apodo: la Ciudad del Acero. También la llaman la Ciudad de los Puentes, porque tiene más de cuatrocientos.',
    },
    words: `
      reliable | fiable, de fiar | 🤝
      stubborn | cabezota | 🫏
      generous | generoso | 🎁
      selfish | egoísta | 🙄
      confident | seguro de sí mismo | 😎
      cheerful | alegre | 😄
      anxious | inquieto, angustiado | 😰
      upset | disgustado | 😢
      proud | orgulloso | 🦚
      jealous | celoso | 😒
      disappointed | decepcionado | 😞
      annoyed | molesto, enfadado | 😤
      relieved | aliviado | 😌
      lonely | solo (que se siente solo) | 🥺
      honest | honrado | 🫶
      easy-going | tranquilo, de trato fácil | 🧘
      mood | humor, estado de ánimo | 🎭
      seem | parecer | 🤨`,
    say: `
      He must be tired. He's been driving all day. | Debe de estar cansado. Lleva todo el día conduciendo.
      It can't be true! | ¡No puede ser verdad!
      She might be at home, but I'm not sure. | Puede que esté en casa, pero no estoy seguro.
      You must be joking! | ¡Tienes que estar de broma!
      They could be on holiday. | Puede que estén de vacaciones.
      He can't be the boss. He's too young. | No puede ser el jefe. Es demasiado joven.
      You look upset. What's wrong? | Pareces disgustado. ¿Qué te pasa?
      That sounds like a good idea. | Eso parece buena idea.
      She seems very confident, but she's quite anxious. | Parece muy segura de sí misma, pero está bastante inquieta.
      He looks like his father. | Se parece a su padre.
      She may not know about the meeting. | Puede que no sepa lo de la reunión.
      He's in a bad mood. He must be worried about something. | Está de mal humor. Debe de estar preocupado por algo.`,
    fill: `
      Her light is on. She [must/can/has] be at home. | Tiene la luz encendida. Debe de estar en casa. | Cuando por lo que ves estás casi seguro, <b class="en">must</b>: «debe de estar». <b class="en">Can</b> no sirve para suponer en afirmativa.
      He [can't/mustn't/doesn't] be forty. He looks so young! | No puede tener cuarenta años. ¡Parece muy joven! | «Seguro que no» es <b class="en">can't</b>. En las deducciones, lo contrario de <b class="en">must</b> no es <b class="en">mustn't</b>, que significa «está prohibido». Y <b class="en">doesn't</b> no puede ir con <b class="en">be</b>.
      I'm not sure, but she [might/must/can] be Tom's sister. | No estoy seguro, pero puede que sea la hermana de Tom. | Si dudas, <b class="en">might</b>, <b class="en">may</b> o <b class="en">could</b>: «puede que sea». <b class="en">Must</b> sería estar casi seguro, y <b class="en">can</b> no se usa para esto.
      They must [be/to be/are] very proud of their daughter. | Deben de estar muy orgullosos de su hija. | Detrás de un modal (<b class="en">must, might, may, could, can't</b>) el verbo va en infinitivo <b>sin to</b>.
      Take an umbrella. It [might rain/can rain/might to rain] later. | Llévate un paraguas. Puede que llueva luego. | «Puede que llueva» es <b class="en">it might rain</b>. Para una posibilidad concreta no vale <b class="en">can</b>, y detrás de <b class="en">might</b> no hay <b class="en">to</b>.
      You [look/look like/seem like] tired. | Pareces cansado. | <b class="en">Look</b> + adjetivo: <b class="en">You look tired</b>. <b class="en">Look like</b> y <b class="en">seem like</b> piden detrás un nombre, no un adjetivo.
      She looks [like/as/—] her mother. | Se parece a su madre. | Delante de un nombre, <b class="en">look like</b>: «parecerse a». Nuestro «como» nos empuja a decir <b class="en">as</b>, pero aquí es <b class="en">like</b>.
      Your new job [sounds/listens/hears] great. | Lo de tu nuevo trabajo suena genial. | Lo que te cuentan «suena» bien o mal: <b class="en">sound</b> + adjetivo. <b class="en">Listens</b> y <b class="en">hears</b> serían lo que hace alguien con los oídos: escuchar y oír.`,
    order: `
      It can't be true! | mustn't to
      She might be at home, but I'm not sure. | can to | I'm not sure, but she might be at home.
      He looks like his father. | as look
      That sounds like a good idea. | as is`,
    notes: [
      { t: 'Must, might, can\'t: de lo seguro a lo imposible', p: `<p>Para decir lo que <b>supones</b> a partir de lo que ves, el inglés usa los modales. Según lo seguro que estés:</p>
        <div class="chips col">{He must be tired.|Debe de estar cansado (casi seguro).}{He might be tired.|Puede que esté cansado (quizá).}{He can't be tired.|No puede estar cansado (imposible).}</div>
        <p>Para el «quizá» valen igual <b class="en">might</b>, <b class="en">may</b> y <b class="en">could</b>. Detrás va siempre el infinitivo sin <b class="en">to</b>, y si es algo que está pasando ahora, <b class="en">be + -ing</b>:</p>
        <div class="chips col">{They could be on holiday.|Puede que estén de vacaciones.}{She must be working.|Debe de estar trabajando.}{You must be joking!|¡Tienes que estar de broma!}</div>` },
      { t: 'Dos trampas: mustn\'t y can', p: `<p><b>Una.</b> Lo contrario de <b class="en">must be</b> es <b class="en">can't be</b>. <b class="en">Mustn't</b> no supone nada: prohíbe.</p>
        <div class="chips col">{It must be true.|Tiene que ser verdad.}{It can't be true.|No puede ser verdad.}{You mustn't park here.|No se puede aparcar aquí.}</div>
        <p><b>Dos.</b> «Puede que…» no es <b class="en">can</b>: es <b class="en">might</b> o <b class="en">may</b>. Y «puede que no» es <b class="en">might not</b> o <b class="en">may not</b>, que no es lo mismo que <b class="en">can't</b>:</p>
        <div class="chips col">{She may not know.|Puede que no lo sepa.}{She can't know.|Es imposible que lo sepa.}</div>` },
      { t: 'Look, seem, sound: parecer', p: `<p>«Parecer» se reparte en tres verbos: <b class="en">look</b> (por lo que ves), <b class="en">sound</b> (por lo que oyes o te cuentan) y <b class="en">seem</b> (en general). Detrás va directamente el <b>adjetivo</b>:</p>
        <div class="chips">{You look tired.|Pareces cansado.}{It sounds great.|Suena genial.}{She seems nice.|Parece simpática.}</div>
        <p>Si lo que sigue es un <b>nombre</b>, hace falta <b class="en">like</b>:</p>
        <div class="chips col">{He looks like his father.|Se parece a su padre.}{That sounds like a good idea.|Eso parece buena idea.}{It seems like a nice place.|Parece un sitio agradable.}</div>` },
    ],
    dialog: `
      # Steve no llega a la cena
      @ Brian, Megan
      A: It's eight thirty. Where's Steve? He can't still be at work. | Son las ocho y media. ¿Dónde está Steve? No puede seguir en el trabajo.
      B: He might be stuck in traffic. There's a big game tonight. | Puede que esté en un atasco. Esta noche hay un partido importante.
      A: Or he may be lost. He's too stubborn to look at a map. | O puede que se haya perdido. Es demasiado cabezota para mirar un mapa.
      B: Wait, he's calling me. Hello, Steve? You sound upset. | Espera, me está llamando. ¿Sí, Steve? Pareces disgustado.
      A: What's wrong? He must be in trouble. | ¿Qué pasa? Debe de tener algún problema.
      B: No! He's been waiting at the restaurant across the street for an hour. | ¡No! Lleva una hora esperando en el restaurante de enfrente.
      A: You must be joking! He must be really annoyed with us. | ¡Tienes que estar de broma! Debe de estar muy enfadado con nosotros.
      B: He was, but he says the burgers there look great, so he's cheerful again. | Lo estaba, pero dice que allí las hamburguesas tienen muy buena pinta, así que vuelve a estar alegre.
      ? ¿Dónde estaba Steve en realidad? | En el restaurante de enfrente | En un atasco | Todavía en el trabajo
      ? ¿Por qué cree Brian que Steve puede haberse perdido? | Porque es demasiado cabezota para mirar un mapa | Porque no conoce la ciudad | Porque no lleva teléfono
      ? ¿Cómo está Steve al final? | Alegre otra vez | Muy disgustado | Preocupado por el partido`,
  },

  // ---------------------------------------------------------------- 5 · Cleveland: la voz pasiva
  {
    id: 'cleveland',
    st: {
      name: 'Cleveland', es: 'Cleveland', title: 'La voz pasiva: «se fabrica aquí»', mi: 665, disc: 'is made',
      fact: 'En Cleveland se instaló en 1914 uno de los primeros semáforos eléctricos del mundo. Y aquí trabajaba el locutor Alan Freed, que a principios de los años cincuenta popularizó el nombre «rock and roll»: por eso la ciudad acoge desde 1995 el Salón de la Fama del Rock.',
    },
    words: `
      invent | inventar | 🧑‍🔬
      invention | invento | 🧪
      factory | fábrica | 🏭
      steel | acero | 🔩
      manufacture | fabricar | 🛠️
      produce | producir | 📦 | | VERB
      develop | desarrollar | 📈
      discover | descubrir | 🔭
      engineer | ingeniero | 👷
      device | aparato, dispositivo | 📟
      electricity | electricidad | ⚡
      light bulb | bombilla | 💡
      record | grabar | ⏺️ | | VERB
      lyrics | letra (de una canción) | 📝
      stage | escenario | 🎪
      audience | público | 👏
      perform | actuar, interpretar | 🎭
      award | premio | 🏆`,
    say: `
      This guitar was made in Spain. | Esta guitarra se fabricó en España.
      English is spoken all over the world. | El inglés se habla en todo el mundo.
      Penicillin was discovered by Alexander Fleming in 1928. | La penicilina la descubrió Alexander Fleming en 1928.
      The album was recorded in 1969. | El disco se grabó en 1969.
      Thousands of cars are produced here every year. | Aquí se producen miles de coches al año.
      The new museum will be opened next month. | El nuevo museo se inaugurará el mes que viene.
      My bike has been stolen! | ¡Me han robado la bici!
      Where was this photo taken? | ¿Dónde se hizo esta foto?
      The concert has been cancelled. | Se ha cancelado el concierto.
      Tickets are sold online. | Las entradas se venden por internet.
      The lyrics weren't written by the singer. | La letra no la escribió el cantante.
      Was the award given to the whole band? | ¿Le dieron el premio a todo el grupo?`,
    fill: `
      Steel [is made/makes/is make] in this factory. | En esta fábrica se fabrica acero. | Nuestro «se fabrica» es en inglés una pasiva: <b class="en">be</b> + participio. El acero no hace nada: lo hacen. Por eso no vale <b class="en">makes</b>, ni tampoco <b class="en">is make</b>: el participio es <b class="en">made</b>.
      The band's first album [was recorded/recorded/was record] in Cleveland. | El primer disco del grupo se grabó en Cleveland. | En pasado, <b class="en">was / were</b> + participio. Sin <b class="en">was</b>, sería el disco el que grabó algo.
      This device was invented [by/for/from] a young engineer. | Este aparato lo inventó un joven ingeniero. | Quien hace la acción se presenta con <b class="en">by</b>, nuestro «por»: <b class="en">invented by…, written by…</b>
      The new stage [will be built/will build/will be build] next year. | El nuevo escenario se construirá el año que viene. | En futuro, <b class="en">will be</b> + participio. Con <b class="en">will build</b> sería el escenario el que construye algo, y <b class="en">will be build</b> olvida el participio, que es <b class="en">built</b>.
      Two awards [have been given/have given/has been given] to the band. | Le han dado dos premios al grupo. | En present perfect, <b class="en">have / has been</b> + participio. Y como <b class="en">two awards</b> es plural, <b class="en">have</b>.
      Spanish [is spoken/speaks/is spoke] in more than twenty countries. | El español se habla en más de veinte países. | «Se habla» → <b class="en">is spoken</b>. Hace falta el participio (<b class="en">speak · spoke · spoken</b>), no el pasado.
      When [was the telephone/did the telephone/the telephone was] invented? | ¿Cuándo se inventó el teléfono? | Para preguntar, <b class="en">was</b> salta delante del sujeto. No se usa <b class="en">did</b>, porque el auxiliar ya es <b class="en">be</b>.
      My phone [was stolen/stole/has stolen] last night. | Anoche me robaron el teléfono. | Si no sabes quién lo hizo, el español dice «me robaron» y el inglés usa la pasiva: <b class="en">was stolen</b>. Con <b class="en">stole</b> o <b class="en">has stolen</b>, el ladrón sería el teléfono.`,
    order: `
      English is spoken all over the world. | speaks speak | All over the world English is spoken.
      Where was this photo taken? | did took
      My bike has been stolen! | have was
      The album was recorded in 1969. | did record | In 1969 the album was recorded.`,
    notes: [
      { t: 'Be + participio', p: `<p>En la pasiva, lo importante no es quién hace algo, sino <b>a qué se le hace</b>: eso pasa a ser el sujeto. Se forma con <b class="en">be</b> en el tiempo que toque y el <b>participio</b>:</p>
        <div class="chips col">{Cars are made here.|Aquí se fabrican coches.}{This car was made in 1960.|Este coche se fabricó en 1960.}{A new car has been made.|Se ha fabricado un coche nuevo.}{More cars will be made.|Se fabricarán más coches.}</div>
        <p>El tiempo lo lleva solo <b class="en">be</b>; el participio no cambia nunca.</p>` },
      { t: 'Donde el español dice «se…»', p: `<p>El español huye de la pasiva: decimos «se habla», «se vende», «me han robado», «lo construyeron en 1930». El inglés no tiene ese «se», y cuando no se sabe o no importa quién lo hace, usa la pasiva con toda naturalidad:</p>
        <div class="chips col">{Spanish is spoken here.|Aquí se habla español.}{Tickets are sold online.|Las entradas se venden por internet.}{My bike has been stolen.|Me han robado la bici.}{The bridge was built in 1930.|El puente lo construyeron en 1930.}</div>
        <p>Así que, cuando vayas a traducir un «se…» o un «me han…», piensa en la pasiva.</p>` },
      { t: 'By, preguntar y negar', p: `<p>Si quieres decir <b>quién</b> lo hizo, se añade al final con <b class="en">by</b>. Solo cuando aporta algo: <b class="en">My bike was stolen by someone</b> no dice nada.</p>
        <div class="chips col">{It was written by a teenager.|Lo escribió un adolescente.}{Who was it written by?|¿Quién lo escribió?}</div>
        <p>Para preguntar y negar se trabaja con <b class="en">be</b>, sin <b class="en">do</b> ni <b class="en">did</b>:</p>
        <div class="chips col">{Where was it made?|¿Dónde se hizo?}{Is breakfast included?|¿Está incluido el desayuno?}{It wasn't recorded here.|No se grabó aquí.}</div>` },
    ],
    dialog: `
      # En el museo del rock
      @ Jason, Nicole
      A: Look at this guitar! It was played at a famous concert in 1969. | ¡Mira esta guitarra! La tocaron en un concierto famoso en 1969.
      B: Wow. And these lyrics were written on the back of a ticket! | ¡Hala! ¡Y esta letra se escribió en la parte de atrás de una entrada!
      A: Was this museum built in Cleveland because of a singer? | ¿Este museo se construyó en Cleveland por algún cantante?
      B: No. The words rock and roll were made popular by a radio DJ from here. | No. Las palabras «rock and roll» las hizo populares un locutor de radio de aquí.
      A: Really? I thought the name was invented by a band. | ¿De verdad? Yo creía que el nombre lo había inventado un grupo.
      B: You haven't been listening to the guide! | ¡No has estado escuchando al guía!
      A: I can't hear him! Music is played everywhere in this building. | ¡Es que no lo oigo! En este edificio suena música por todas partes.
      B: Then read. Everything is explained on the walls! | Pues lee. ¡Está todo explicado en las paredes!
      ? ¿Dónde se escribió la letra de la canción? | En la parte de atrás de una entrada | En una guitarra | En la pared del museo
      ? ¿Quién hizo popular el nombre «rock and roll»? | Un locutor de radio de Cleveland | Un grupo de música | Un cantante famoso
      ? ¿Por qué no oye Jason al guía? | Porque suena música por todas partes | Porque está mirando el teléfono | Porque el guía habla muy bajo`,
  },

  // ---------------------------------------------------------------- 6 · Chicago: el futuro con precisión · when, as soon as, until, unless
  {
    id: 'chicago',
    st: {
      name: 'Chicago', es: 'Chicago', title: 'El futuro, con precisión', mi: 1005, disc: 'unless',
      fact: 'Tras el gran incendio de 1871, Chicago se reconstruyó mirando hacia arriba: aquí se levantó en 1885 el Home Insurance Building, de diez pisos, considerado el primer rascacielos del mundo. Y en 1900 sus ingenieros lograron invertir el curso del río Chicago.',
    },
    words: `
      schedule | horario, programa | 📅
      arrange | organizar, concertar | 🗂️
      deal | trato, acuerdo | 🤝
      contract | contrato | 📃 | | NOUN
      firm | empresa | 🏢
      launch | lanzar | 🚀
      conference | congreso | 🎤
      branch | sucursal | 🏬
      headquarters | sede central | 🏛️
      architect | arquitecto | 📐
      skyline | perfil de la ciudad | 🌆
      design | diseño | ✏️
      postpone | aplazar | ⏭️
      attend | asistir a | 🙋
      due | previsto (para una fecha) | ⏰
      storey | planta, piso | 🏗️ | EE. UU.: story
      as soon as | en cuanto | ⚡
      in advance | con antelación | 🎟️`,
    say: `
      I'll call you as soon as I arrive. | Te llamo en cuanto llegue.
      The train leaves at 6.15 tomorrow morning. | El tren sale mañana a las 6.15.
      I'm meeting a client at ten on Friday. | He quedado con un cliente el viernes a las diez.
      We're going to open a new branch in Chicago. | Vamos a abrir una sucursal nueva en Chicago.
      Look at those clouds. It's going to rain. | Mira esas nubes. Va a llover.
      Don't worry, I'll help you with the contract. | No te preocupes, yo te ayudo con el contrato.
      I won't go unless you come with me. | No iré a no ser que vengas conmigo.
      Wait here until I come back. | Espera aquí hasta que vuelva.
      When I finish this report, I'll go home. | Cuando termine este informe, me iré a casa.
      What are you doing this weekend? | ¿Qué haces este fin de semana?
      The conference starts on Monday and finishes on Friday. | El congreso empieza el lunes y acaba el viernes.
      The report is due on Thursday. | El informe hay que entregarlo el jueves.`,
    fill: `
      I'll phone you when I [get/will get/am going to get] to the hotel. | Te llamaré cuando llegue al hotel. | Detrás de <b class="en">when</b>, aunque se hable del futuro, va el <b>presente</b>: nunca <b class="en">will</b>. Es nuestro subjuntivo: «cuando llegue».
      As soon as the meeting [finishes/will finish/finish], we'll have lunch. | En cuanto acabe la reunión, comeremos. | Con <b class="en">as soon as</b> pasa lo mismo que con <b class="en">when</b>: presente simple (y con su <b>-s</b> de tercera persona). El <b class="en">will</b> va solo en la otra mitad.
      We'll postpone the meeting until the architect [arrives/will arrive/arrive]. | Aplazaremos la reunión hasta que llegue la arquitecta. | <b class="en">Until</b> («hasta que») tampoco admite <b class="en">will</b>: presente simple, aunque en español sea «llegue».
      You'll miss the train [unless/if/when] you leave now. | Perderás el tren a no ser que salgas ya. | <b class="en">Unless</b> es «a no ser que», o sea, <b class="en">if… not</b>: <b class="en">if you don't leave now</b>. Con <b class="en">if</b> a secas la frase diría lo contrario, y <b class="en">when</b> aquí no tiene sentido.
      My flight [leaves/is leave/will leaves] at 7.40 tomorrow. | Mi vuelo sale mañana a las 7.40. | Los horarios (trenes, vuelos, clases, cines) se dicen en presente simple aunque sean futuros, igual que en español.
      I can't come on Tuesday. I [am attending/attend/will to attend] a conference. | El martes no puedo ir. Asisto a un congreso. | Un plan ya organizado, con su fecha, va en presente continuo. Y «asistir a» es <b class="en">attend</b>, sin preposición: <b class="en">assist</b> es «ayudar».
      That bag looks heavy. [I'll/I/I'm] carry it for you. | Esa bolsa parece pesada. Te la llevo yo. | Lo que decides u ofreces en el momento va con <b class="en">will</b>. En español usamos el presente («te la llevo»), pero <b class="en">I carry it</b> no vale aquí.
      Look at the sky! It [is going to/will to/goes to] rain. | ¡Mira el cielo! Va a llover. | Cuando ya se ve venir (las nubes están ahí), la predicción se hace con <b class="en">be going to</b>.`,
    order: `
      I'll call you as soon as I arrive. | will arrives | As soon as I arrive, I'll call you.
      Wait here until I come back. | will to | Until I come back, wait here.
      When I finish this report, I'll go home. | will finished | I'll go home when I finish this report.
      I won't go unless you come with me. | if will | Unless you come with me, I won't go.`,
    notes: [
      { t: 'Cuatro maneras de decir el futuro', p: `<p>El inglés no tiene un solo futuro: elige según <b>cómo de decidido</b> está lo que cuentas.</p>
        <p><b class="en">Will</b>: lo que decides en el momento, lo que ofreces o prometes y lo que crees que pasará.</p>
        <div class="chips col">{I'll help you with the contract.|Yo te ayudo con el contrato.}{I think they'll love the design.|Creo que les encantará el diseño.}</div>
        <p><b class="en">Be going to</b>: lo que ya tienes intención de hacer, y lo que se ve venir.</p>
        <div class="chips col">{We're going to open a new branch.|Vamos a abrir una sucursal nueva.}{It's going to rain.|Va a llover.}</div>
        <p><b>Presente continuo</b>: lo que ya está organizado (con hora, con otra gente). <b>Presente simple</b>: horarios.</p>
        <div class="chips col">{I'm meeting a client at ten.|He quedado con un cliente a las diez.}{The train leaves at 6.15.|El tren sale a las 6.15.}</div>` },
      { t: 'When, as soon as, until: sin will', p: `<p>Detrás de <b class="en">when, as soon as, until, before</b> y <b class="en">after</b> no se pone <b class="en">will</b>, aunque se hable del futuro: va el <b>presente simple</b>. El español usa ahí el subjuntivo («cuando llegue», «hasta que vuelva»); el inglés, el presente. Es lo mismo que ya sabes de <b class="en">if</b>.</p>
        <div class="chips col">{I'll call you when I arrive.|Te llamo cuando llegue.}{As soon as I know, I'll tell you.|En cuanto lo sepa, te lo digo.}{Wait here until I come back.|Espera aquí hasta que vuelva.}{I'll finish it before I go home.|Lo acabaré antes de irme a casa.}</div>
        <p>El error típico: <b class="en">when I will arrive</b>.</p>` },
      { t: 'Unless: «a no ser que»', p: `<p><b class="en">Unless</b> significa <b class="en">if… not</b>. Detrás, también presente simple. Y como ya lleva el «no» dentro, el verbo va en afirmativo:</p>
        <div class="chips col">{I won't go unless you come.|No iré a no ser que vengas.}{I won't go if you don't come.|No iré si no vienes.}{Unless it rains, we'll walk.|A no ser que llueva, iremos andando.}</div>` },
    ],
    dialog: `
      # Un día muy organizado en Chicago
      @ Greg, Hannah
      A: The boat tour of the skyline leaves at two. I've booked the tickets in advance. | El paseo en barco para ver los rascacielos sale a las dos. He reservado las entradas con antelación.
      B: Great. But I'm meeting the architects at eleven, remember? | Genial. Pero he quedado con los arquitectos a las once, ¿te acuerdas?
      A: I know. As soon as your meeting finishes, call me and I'll get a taxi. | Ya lo sé. En cuanto acabe tu reunión, me llamas y cojo un taxi.
      B: It won't finish before one unless they love my design immediately. | No acabará antes de la una a no ser que les encante mi diseño a la primera.
      A: They'll love it. And if they don't, we'll take the four o'clock boat. | Les va a encantar. Y si no, cogemos el barco de las cuatro.
      B: It's going to rain at four. Look at those clouds! | A las cuatro va a llover. ¡Mira qué nubes!
      A: Then I'll buy two umbrellas while I'm waiting for you. | Pues compro dos paraguas mientras te espero.
      B: You won't stop until we're on that boat! | ¡No vas a parar hasta que estemos en ese barco!
      ? ¿A qué hora sale el paseo en barco que ha reservado Greg? | A las dos | A las once | A las cuatro
      ? ¿Qué hará Greg en cuanto Hannah termine la reunión? | Coger un taxi | Comprar las entradas | Ir a ver a los arquitectos
      ? ¿Qué problema tiene el barco de las cuatro? | Que va a llover | Que no quedan entradas | Que Hannah tiene otra reunión`,
  },

  // ---------------------------------------------------------------- 7 · Omaha: lo hipotético (segunda condicional, wish, if only)
  {
    id: 'omaha',
    st: {
      name: 'Omaha', es: 'Omaha', title: 'Si tuviera… If I had, I would', mi: 1505, disc: 'If I were',
      fact: 'Omaha, a orillas del río Misuri, fue la puerta del Oeste. Desde aquí empezaron a tenderse, en la década de 1860, las vías del primer ferrocarril transcontinental, que en 1869 unió por fin las dos costas de Estados Unidos.',
    },
    words: `
      afford | permitirse (pagar) | 💸
      income | ingresos | 📥
      mortgage | hipoteca | 🏠
      owe | deber (dinero) | 🧾
      earn | ganar (dinero) | 💼
      waste | malgastar | 🗑️
      debt | deuda | ⛓️
      loan | préstamo | 🏦
      cash | dinero en efectivo | 💵
      refund | reembolso | ↩️
      tax | impuesto | 🏛️
      wealthy | rico, adinerado | 💎
      be broke | estar sin un duro | 🫙
      be worth | valer | 🏷️
      invest | invertir | 📈
      budget | presupuesto | 📊
      savings | ahorros | 🐖
      bargain | ganga | 🛍️`,
    say: `
      If I had more money, I would travel around the world. | Si tuviera más dinero, viajaría por todo el mundo.
      I'd pay in cash if I were you. | Yo que tú, pagaría en efectivo.
      What would you do if you won the lottery? | ¿Qué harías si te tocara la lotería?
      I wish I had a bigger flat. | Ojalá tuviera un piso más grande.
      I wish I could afford a new car. | Ojalá pudiera permitirme un coche nuevo.
      If only I didn't owe so much money! | ¡Ojalá no debiera tanto dinero!
      We can't afford to go on holiday this year. | Este año no podemos permitirnos ir de vacaciones.
      Can I borrow your pen? | ¿Me dejas el boli?
      She would be happier if she earned a better salary. | Sería más feliz si ganara un sueldo mejor.
      If he didn't waste his money, he wouldn't be broke. | Si no malgastara el dinero, no estaría sin un duro.
      How much is this painting worth? | ¿Cuánto vale este cuadro?
      If I were you, I wouldn't lend him any money. | Yo que tú, no le prestaría dinero.`,
    fill: `
      If I [had/would have/have] a car, I'd drive to work. | Si tuviera coche, iría al trabajo en coche. | En la mitad del <b class="en">if</b> va el pasado simple, nunca <b class="en">would</b>. Es como en español: «si tuviera», no «si tendría».
      If I won the lottery, I [would buy/will buy/bought] a house by the sea. | Si me tocara la lotería, me compraría una casa junto al mar. | En la otra mitad, <b class="en">would</b> + infinitivo: «compraría». <b class="en">Will</b> es para lo que ves posible: <b class="en">If I win…, I will buy…</b>
      If I [were/would be/am] you, I'd pay that bill today. | Yo que tú, pagaría esa factura hoy. | Para aconsejar, <b class="en">If I were you</b>: «yo que tú». En esta frase hecha se dice <b class="en">were</b> también con <b class="en">I</b>.
      I wish I [had/have/would have] more free time. | Ojalá tuviera más tiempo libre. | Detrás de <b class="en">I wish</b>, para lo que te gustaría que fuera distinto ahora, va el pasado simple: «ojalá tuviera».
      I wish I [could/can/would can] lend you the money. | Ojalá pudiera prestarte el dinero. | «Ojalá pudiera» es <b class="en">I wish I could</b>: el pasado de <b class="en">can</b>. Y dos modales seguidos no caben.
      Can you [lend/borrow/owe] me ten euros until Friday? | ¿Me prestas diez euros hasta el viernes? | <b class="en">Lend</b> es dar prestado y <b class="en">borrow</b> es tomar prestado: <b class="en">Can you lend me…?</b> pero <b class="en">Can I borrow…?</b> El español usa «prestar» o «dejar» para los dos.
      What [would you do/will you do/did you do] if you lost your job? | ¿Qué harías si perdieras el trabajo? | Es una situación imaginaria: <b class="en">if</b> + pasado y, en la pregunta, <b class="en">would you do</b>. El pasado <b class="en">lost</b> ya te avisa de que no toca <b class="en">will</b>.
      If only I [didn't spend/don't spend/wouldn't spend] so much on clothes! | ¡Ojalá no gastara tanto en ropa! | <b class="en">If only</b> es un «ojalá» con más fuerza y funciona como <b class="en">I wish</b>: detrás, pasado simple.`,
    order: `
      I'd pay in cash if I were you. | am would | If I were you, I'd pay in cash.
      What would you do if you won the lottery? | will did | If you won the lottery, what would you do?
      I wish I had a bigger flat. | have would
      I wish I could afford a new car. | can would`,
    notes: [
      { t: 'Si tuviera…: la segunda condicional', p: `<p>Para imaginar algo que <b>no es real</b> o que ves muy poco probable: <b class="en">if</b> + <b>pasado simple</b>, y en la otra mitad <b class="en">would</b> + infinitivo (al hablar, <b class="en">'d</b>). Ese pasado no habla del pasado: hace de nuestro subjuntivo «tuviera».</p>
        <div class="chips col">{If I had more money, I'd travel.|Si tuviera más dinero, viajaría.}{I wouldn't do it if I were you.|Yo que tú no lo haría.}{What would you do if you won?|¿Qué harías si ganaras?}</div>
        <p>Compárala con la primera condicional, la de lo posible:</p>
        <div class="chips col">{If I have time, I'll help you.|Si tengo tiempo, te ayudo.}{If I had time, I'd help you.|Si tuviera tiempo, te ayudaría.}</div>
        <p>Y recuerda: <b class="en">would</b> nunca va en la mitad del <b class="en">if</b>.</p>` },
      { t: 'If I were you: «yo que tú»', p: `<p>Con <b class="en">be</b>, en estas frases se usa <b class="en">were</b> para todas las personas: <b class="en">if I were, if he were…</b> La más útil es <b class="en">If I were you</b>, que sirve para dar consejos:</p>
        <div class="chips col">{If I were you, I'd pay in cash.|Yo que tú, pagaría en efectivo.}{If I were rich, I'd never cook again.|Si fuera rico, no volvería a cocinar.}</div>
        <p>En lugar de <b class="en">would</b> pueden ir <b class="en">could</b> (podría) o <b class="en">might</b> (quizá):</p>
        <div class="chips col">{If we had a car, we could go today.|Si tuviéramos coche, podríamos ir hoy.}</div>` },
      { t: 'Wish e if only: «ojalá»', p: `<p>Para lamentar cómo son las cosas <b>ahora</b>: <b class="en">I wish</b> + <b>pasado simple</b>. Otra vez el pasado hace de subjuntivo: «ojalá tuviera», «ojalá pudiera».</p>
        <div class="chips col">{I wish I had more time.|Ojalá tuviera más tiempo.}{I wish I could help you.|Ojalá pudiera ayudarte.}{I wish I didn't have to work.|Ojalá no tuviera que trabajar.}</div>
        <p><b class="en">If only</b> dice lo mismo con más sentimiento:</p>
        <div class="chips col">{If only I were taller!|¡Ojalá fuera más alto!}</div>
        <p>El error típico es poner el presente: <b class="en">I wish I have</b>.</p>` },
    ],
    dialog: `
      # Un billete de lotería en la estación
      @ Paul, Sandra
      A: I've just bought a lottery ticket. What would you do if we won? | Acabo de comprar un billete de lotería. ¿Qué harías si nos tocara?
      B: If we won, I'd pay all our debts first. Then I'd invest the rest. | Si nos tocara, primero pagaría todas nuestras deudas. Luego invertiría el resto.
      A: Invest? I'd buy a boat and travel around the world! | ¿Invertir? ¡Yo me compraría un barco y daría la vuelta al mundo!
      B: You can't swim, Paul. If I were you, I'd buy a house. | Paul, no sabes nadar. Yo que tú, me compraría una casa.
      A: I wish you were more fun! Wouldn't you waste a little on something crazy? | ¡Ojalá fueras más divertida! ¿No malgastarías un poco en alguna locura?
      B: Sure. If I were wealthy, I'd never cook again. How much was the ticket? | Claro. Si fuera rica, no volvería a cocinar. ¿Cuánto ha costado el billete?
      A: Two dollars. And… could you lend me two dollars? I'm broke. | Dos dólares. Y… ¿me podrías prestar dos dólares? Estoy sin un duro.
      B: So we're already in debt. Great start! | O sea, que ya tenemos deudas. ¡Empezamos bien!
      ? ¿Qué haría Sandra primero si les tocara la lotería? | Pagar todas las deudas | Comprar un barco | Dejar de trabajar
      ? ¿Por qué no le convence el barco a Sandra? | Porque Paul no sabe nadar | Porque cuesta demasiado | Porque prefiere el tren
      ? ¿Qué le pide Paul al final? | Que le preste dos dólares | Que cocine ella | Que compre otro billete`,
  },

  // ---------------------------------------------------------------- 8 · Denver: el estilo indirecto (say y tell, cambios de tiempo, preguntas y órdenes)
  {
    id: 'denver',
    st: {
      name: 'Denver', es: 'Denver', title: 'Dijo que… el estilo indirecto', mi: 2043, disc: 'She said',
      fact: 'A Denver la llaman la Ciudad de la Milla de Altura: está exactamente a una milla (1609 metros) sobre el nivel del mar, y uno de los escalones del Capitolio de Colorado lo señala. Justo detrás de la ciudad se levantan de golpe las Montañas Rocosas.',
    },
    words: `
      broadcast | emitir | 📡 | broadcast · broadcast
      channel | canal | 📺
      advert | anuncio | 📣 | tb. advertisement
      rumour | rumor | 🤫 | EE. UU.: rumor
      gossip | cotilleo | 🗯️
      mention | mencionar | 💬
      complain | quejarse | 😠
      current affairs | actualidad | 🌐
      warn | avisar, advertir | ⚠️
      admit | reconocer, admitir | 🙋
      deny | negar | 🙅
      reply | contestar | ↩️
      presenter | presentador | 🎙️
      weather forecast | pronóstico del tiempo | 🌦️
      programme | programa | 📻 | EE. UU.: program
      episode | capítulo | 🎬
      subtitles | subtítulos | 🔡
      social media | redes sociales | 📱`,
    say: `
      She said that she was tired. | Dijo que estaba cansada.
      He told me that he worked for a TV channel. | Me dijo que trabajaba para un canal de televisión.
      They said they would reply the next day. | Dijeron que contestarían al día siguiente.
      She asked me where I lived. | Me preguntó dónde vivía.
      He asked if I had seen the last episode. | Preguntó si había visto el último capítulo.
      The presenter told us to wait. | El presentador nos dijo que esperáramos.
      My mother told me not to believe the rumours. | Mi madre me dijo que no me creyera los rumores.
      The weather forecast said it would snow. | El pronóstico del tiempo decía que nevaría.
      She promised to send me the photos. | Prometió mandarme las fotos.
      He admitted that he had made a mistake. | Reconoció que había cometido un error.
      I asked him to speak more slowly. | Le pedí que hablara más despacio.
      She said she couldn't hear me. | Dijo que no me oía.`,
    fill: `
      He [told me/said me/told to me] that he was a journalist. | Me dijo que era periodista. | Si dices <b>a quién</b>, el verbo es <b class="en">tell</b>, y la persona va pegada, sin <b class="en">to</b>: <b class="en">told me</b>. <b class="en">Said me</b> es el error clásico de quien traduce «me dijo».
      She [said/told/said us] that the programme started at nine. | Dijo que el programa empezaba a las nueve. | Sin persona detrás, <b class="en">say</b>: <b class="en">She said that…</b> <b class="en">Tell</b> necesita siempre a alguien: <b class="en">She told us that…</b>
      Last week Tom said he [was/is/be] ill, but he's fine now. | La semana pasada Tom dijo que estaba enfermo, pero ya está bien. | Al contar lo que alguien dijo, el verbo da un paso atrás: <b class="en">I am ill</b> pasa a <b class="en">he was ill</b>. Igual que en español: «dijo que estaba».
      They said they [would/will/are going to] come, but they didn't. | Dijeron que vendrían, pero no vinieron. | <b class="en">Will</b> da el paso atrás y se convierte en <b class="en">would</b>: «dijeron que vendrían».
      She asked me where [I lived/did I live/I did live]. | Me preguntó dónde vivía. | Una pregunta indirecta ya no es una pregunta: orden normal (sujeto + verbo) y sin <b class="en">do, does</b> ni <b class="en">did</b>.
      He asked me [if/that/what] I liked the programme. | Me preguntó si me gustaba el programa. | Las preguntas de sí o no se cuentan con <b class="en">if</b> (o <b class="en">whether</b>): «preguntó si…».
      The presenter told us [to wait/wait/that we wait] outside. | El presentador nos dijo que esperáramos fuera. | Las órdenes se cuentan con <b class="en">tell</b> + persona + <b class="en">to</b> + infinitivo. Nuestro «que esperáramos» no se traduce con <b class="en">that</b>.
      My boss told me [not to/don't/no to] mention it to anyone. | Mi jefa me dijo que no se lo mencionara a nadie. | Si la orden era negativa, <b class="en">not</b> va delante de <b class="en">to</b>: <b class="en">told me not to mention it</b>.`,
    order: `
      She asked me where I lived. | did said
      The presenter told us to wait. | said that
      She said that she was tired. | is to
      He asked if I had seen the last episode. | that did | I asked if he had seen the last episode.`,
    notes: [
      { t: 'Say y tell', p: `<p>Los dos son «decir», pero se construyen distinto. <b class="en">Say</b> + lo que se dice. <b class="en">Tell</b> + <b>a quién</b> + lo que se dice.</p>
        <div class="chips col">{She said that she was tired.|Dijo que estaba cansada.}{She told me that she was tired.|Me dijo que estaba cansada.}</div>
        <p>Por eso «me dijo» no puede ser <b class="en">he said me</b>: es <b class="en">he told me</b>. Y <b class="en">tell</b> no va nunca solo: siempre con la persona. <b class="en">That</b> se puede quitar.</p>
        <p><b class="en">Tell</b> sirve además para «contar»:</p>
        <div class="chips">{tell the truth|decir la verdad}{tell a story|contar una historia}{tell a joke|contar un chiste}</div>` },
      { t: 'Un paso atrás en el tiempo', p: `<p>Cuando cuentas lo que alguien <b>dijo</b>, cada tiempo retrocede un paso, como en español («estoy» → «dijo que estaba»):</p>
        <div class="chips col">{I'm tired.|Estoy cansada.}{She said she was tired.|Dijo que estaba cansada.}</div>
        <div class="chips col">{I've seen it.|Lo he visto.}{He said he had seen it.|Dijo que lo había visto.}</div>
        <div class="chips col">{I'll call you.|Te llamaré.}{She said she would call me.|Dijo que me llamaría.}</div>
        <div class="chips col">{I can't hear you.|No te oigo.}{He said he couldn't hear me.|Dijo que no me oía.}</div>
        <p>Cambian también las personas (<b class="en">I → she, you → me</b>) y las palabras de tiempo: <b class="en">tomorrow → the next day</b>, <b class="en">yesterday → the day before</b>.</p>` },
      { t: 'Preguntas y órdenes indirectas', p: `<p><b>Preguntas.</b> Se cuentan con <b class="en">ask</b>. Las de sí o no llevan <b class="en">if</b>; las demás conservan su <b class="en">where, what, when…</b> En todas, el orden es el de una frase normal y desaparecen <b class="en">do</b> y <b class="en">did</b>:</p>
        <div class="chips col">{Where do you live?|¿Dónde vives?}{She asked me where I lived.|Me preguntó dónde vivía.}{Do you like it?|¿Te gusta?}{He asked if I liked it.|Preguntó si me gustaba.}</div>
        <p><b>Órdenes y peticiones.</b> <b class="en">Tell</b> (decir, mandar) o <b class="en">ask</b> (pedir) + persona + <b class="en">to</b> + infinitivo. Donde el español dice «que + subjuntivo»:</p>
        <div class="chips col">{He told us to wait.|Nos dijo que esperáramos.}{She told me not to worry.|Me dijo que no me preocupara.}{I asked him to help me.|Le pedí que me ayudara.}</div>` },
    ],
    dialog: `
      # El pronóstico decía que haría sol
      @ Eric, Julie
      A: You told me it would be sunny in Denver! Look at all this snow. | ¡Me dijiste que en Denver haría sol! Mira cuánta nieve.
      B: I didn't say that. The weather forecast said it would be sunny. | Yo no dije eso. Fue el pronóstico del tiempo el que dijo que haría sol.
      A: And the man at the hotel said we wouldn't need our coats! | ¡Y el hombre del hotel dijo que no nos harían falta los abrigos!
      B: I asked him if it ever snowed in May. He said it almost never did. | Le pregunté si alguna vez nevaba en mayo. Dijo que casi nunca.
      A: Almost never! My mother told me to bring a coat. She warned me. | ¡Casi nunca! Mi madre me dijo que trajera un abrigo. Me avisó.
      B: And you told me that your mother worried too much. | Y tú me dijiste que tu madre se preocupaba demasiado.
      A: OK, I admit I was wrong. Can I borrow your scarf? | Vale, reconozco que me equivoqué. ¿Me dejas tu bufanda?
      B: Only if you promise to tell her she was right. | Solo si prometes decirle que tenía razón.
      ? ¿Quién dijo que haría sol? | El pronóstico del tiempo | Julie | La madre de Eric
      ? ¿Qué le había dicho a Eric su madre? | Que llevara un abrigo | Que no fuera a Denver | Que no se creyera el pronóstico
      ? ¿Qué tiene que prometer Eric para que Julie le deje la bufanda? | Decirle a su madre que tenía razón | Comprarle otra bufanda | No quejarse más`,
  },

  // ---------------------------------------------------------------- 9 · Glenwood Springs: oraciones de relativo
  {
    id: 'glenwood',
    st: {
      name: 'Glenwood Springs', es: 'Glenwood Springs', title: 'Who, which, that: los relativos', mi: 2228, disc: 'who/which',
      fact: 'El tren llega a Glenwood Springs por un cañón del río Colorado. El pueblo vive de sus aguas termales: su gran piscina, abierta en 1888, pasa por ser la mayor del mundo de agua termal. Aquí murió en 1887 el pistolero Doc Holliday, que había venido buscando curarse.',
    },
    words: `
      valley | valle | 🏞️
      peak | cumbre, pico | 🏔️
      canyon | cañón | 🏜️
      stream | arroyo | 💦
      meadow | prado | 🌼
      hot spring | fuente termal | ♨️
      cave | cueva | 🕳️
      trail | sendero, ruta | 🥾
      wildlife | fauna | 🦌
      scenery | paisaje, vistas | 🌄
      slope | ladera, pendiente | ⛷️
      steep | empinado | 📐
      peaceful | tranquilo | 🕊️
      breathe | respirar | 😮‍💨
      hike | hacer senderismo | 🎒
      surrounded by | rodeado de | ⭕
      fresh air | aire puro | 🍃
      wellbeing | bienestar | 💆`,
    say: `
      The woman who works at the hotel is very friendly. | La mujer que trabaja en el hotel es muy simpática.
      This is the path that goes to the waterfall. | Este es el sendero que va a la cascada.
      That's the village where I grew up. | Ese es el pueblo donde crecí.
      I met a man whose son is a mountain guide. | Conocí a un hombre cuyo hijo es guía de montaña.
      The cave we visited was amazing. | La cueva que visitamos era increíble.
      Is this the train which goes to Denver? | ¿Es este el tren que va a Denver?
      My sister, who lives in Colorado, loves hiking. | Mi hermana, que vive en Colorado, adora el senderismo.
      The pool, which opened in 1888, is enormous. | La piscina, que abrió en 1888, es enorme.
      The people I met there were very kind. | La gente que conocí allí era muy amable.
      I need a place where I can breathe fresh air. | Necesito un sitio donde pueda respirar aire puro.
      That's the peak that we climbed yesterday. | Esa es la cumbre a la que subimos ayer.
      A guide is someone who shows you the way. | Un guía es alguien que te enseña el camino.`,
    fill: `
      The guide [who/which/whose] took us to the cave was great. | El guía que nos llevó a la cueva era estupendo. | Para personas, <b class="en">who</b> (o <b class="en">that</b>). <b class="en">Which</b> es solo para cosas y animales: el «que» español vale para todo y por eso nos confundimos.
      This is the stream [which/who/where] runs through the valley. | Este es el arroyo que atraviesa el valle. | Para cosas, <b class="en">which</b> (o <b class="en">that</b>). <b class="en">Who</b> es solo para personas.
      That's the hotel [where/which/who] we stayed last year. | Ese es el hotel donde nos alojamos el año pasado. | Para lugares, cuando quieres decir «donde» o «en el que», <b class="en">where</b>.
      I met a woman [whose/who/which] husband works at the hot springs. | Conocí a una mujer cuyo marido trabaja en las aguas termales. | <b class="en">Whose</b> es «cuyo, cuya»: indica de quién es algo. Detrás va siempre un nombre: <b class="en">whose husband</b>.
      The trail [—/what/who] we took was very steep. | El sendero que cogimos era muy empinado. | Aquí el relativo se puede quitar, porque detrás ya hay un sujeto (<b class="en">we</b>). También valdrían <b class="en">that</b> o <b class="en">which</b>, pero nunca <b class="en">what</b>, que significa «lo que».
      My brother, [who/that/which] lives in Denver, is a nurse. | Mi hermano, que vive en Denver, es enfermero. | Entre comas (un dato extra que se podría quitar) no vale <b class="en">that</b>: para personas tiene que ser <b class="en">who</b>.
      The hot spring, [which/that/what] is open all year, is near the station. | La fuente termal, que abre todo el año, está cerca de la estación. | Entre comas y hablando de una cosa, solo <b class="en">which</b>. Ni <b class="en">that</b> ni <b class="en">what</b>.
      The woman [who/—/which] sold us the tickets was very kind. | La mujer que nos vendió las entradas fue muy amable. | Aquí <b class="en">who</b> es el sujeto de <b class="en">sold</b> (detrás va directamente el verbo), así que no se puede quitar.`,
    order: `
      That's the village where I grew up. | which who
      The people I met there were very kind. | which what
      The cave we visited was amazing. | who what
      Is this the train which goes to Denver? | who where`,
    notes: [
      { t: 'Who, which, that, where, whose', p: `<p>En español casi todo se arregla con «que». El inglés elige según de qué hables:</p>
        <div class="chips col">{the woman who works here|la mujer que trabaja aquí}{the train which goes to Denver|el tren que va a Denver}{the village where I grew up|el pueblo donde crecí}{a man whose son is a guide|un hombre cuyo hijo es guía}</div>
        <p><b class="en">Who</b> para personas, <b class="en">which</b> para cosas, <b class="en">where</b> para lugares y <b class="en">whose</b> para «cuyo». <b class="en">That</b> puede sustituir a <b class="en">who</b> y a <b class="en">which</b>, sobre todo al hablar:</p>
        <div class="chips col">{the path that goes to the waterfall|el sendero que va a la cascada}{the guide that helped us|el guía que nos ayudó}</div>
        <p>Errores típicos: <b class="en">the man which…</b> y usar <b class="en">what</b> como relativo.</p>` },
      { t: 'Cuándo se puede quitar', p: `<p>Si detrás del relativo viene <b>otro sujeto</b> (<b class="en">I, we, you, the guide…</b>), el relativo se puede omitir, y al hablar se omite casi siempre:</p>
        <div class="chips col">{the cave that we visited|la cueva que visitamos}{the cave we visited|la cueva que visitamos}{the people I met|la gente que conocí}</div>
        <p>Si detrás viene directamente el <b>verbo</b>, el relativo es el sujeto y no se puede quitar:</p>
        <div class="chips col">{the guide who helped us|el guía que nos ayudó}{the path that goes to the peak|el sendero que va a la cumbre}</div>
        <p><b class="en">Where</b> y <b class="en">whose</b> no se quitan nunca.</p>` },
      { t: 'Con comas: información extra', p: `<p>Hay relativas que dicen <b>de cuál</b> hablas (sin comas) y otras que solo añaden un <b>dato extra</b> (entre comas), igual que en español. En las de comas hay dos reglas: no se usa <b class="en">that</b> y el relativo no se puede quitar.</p>
        <div class="chips col">{My sister, who lives here, loves hiking.|Mi hermana, que vive aquí, adora el senderismo.}{The pool, which opened in 1888, is huge.|La piscina, que abrió en 1888, es enorme.}</div>
        <p>Compara: sin comas, tengo varias hermanas y digo cuál; con comas, solo tengo una y cuento algo de ella.</p>
        <div class="chips col">{My sister who lives here is a guide.|Mi hermana la que vive aquí es guía.}</div>` },
    ],
    dialog: `
      # En la piscina de aguas termales
      @ Mike, Karen
      A: This is the pool that I told you about. It was opened in 1888! | Esta es la piscina de la que te hablé. ¡La abrieron en 1888!
      B: It's huge. And the water, which comes from a hot spring, is so warm. | Es enorme. Y el agua, que viene de una fuente termal, está muy calentita.
      A: Do you see the man who's reading over there? | ¿Ves al hombre que está leyendo allí?
      B: The one whose hat just fell in the water? | ¿Ese al que se le acaba de caer el sombrero al agua?
      A: Yes. He's the guide who took us to the cave yesterday. | Sí. Es el guía que nos llevó ayer a la cueva.
      B: Oh! The cave where you got lost for an hour? | ¡Ah! ¿La cueva donde te perdiste durante una hora?
      A: I wasn't lost. I was looking for a path that wasn't on the map. | No me perdí. Estaba buscando un sendero que no salía en el mapa.
      B: Of course. That's the story you should tell your friends. | Claro. Esa es la historia que deberías contarles a tus amigos.
      ? ¿De dónde viene el agua de la piscina? | De una fuente termal | Del río | De una cascada
      ? ¿Quién es el hombre del sombrero? | El guía que los llevó a la cueva | El dueño del hotel | Un amigo de Karen
      ? Según Karen, ¿qué le pasó a Mike en la cueva? | Que se perdió durante una hora | Que se cayó al agua | Que perdió el mapa`,
  },

  // ---------------------------------------------------------------- 10 · Salt Lake City: phrasal verbs (I), separables e inseparables
  {
    id: 'saltlake',
    st: {
      name: 'Salt Lake City', es: 'Salt Lake City', title: 'Phrasal verbs: turn it off', mi: 2613, disc: 'turn off',
      fact: 'Salt Lake City la fundaron en 1847 los pioneros mormones que llegaron con Brigham Young. Debe su nombre al Gran Lago Salado, que no tiene salida al mar: su agua es mucho más salada que la del océano y en ella se flota sin esfuerzo. Fue sede de los Juegos Olímpicos de Invierno de 2002.',
    },
    words: `
      get on | subir (al tren, al autobús) | 🚌 | got · got
      get off | bajar (del tren, del autobús) | 🚏 | got · got
      carry on | seguir, continuar | ⏩
      look after | cuidar | 🧑‍🍼
      look up | buscar (un dato, una palabra) | 📖
      give up | dejar (un hábito), rendirse | 🏳️ | gave · given
      find out | enterarse de, averiguar | 🕵️ | found · found
      turn on | encender | 🔛
      turn off | apagar | 📴
      turn down | bajar (el volumen) | 🔉
      pick up | recoger | 🤲
      put on | ponerse (ropa) | 🧥 | put · put
      take off | quitarse (ropa); despegar | 🛫 | took · taken
      run out of | quedarse sin | ⛽ | ran · run
      throw away | tirar (a la basura) | 🗑️ | threw · thrown
      fill in | rellenar | 📝
      set off | ponerse en camino | 🧳 | set · set
      break down | averiarse | 🔧 | broke · broken`,
    say: `
      Turn off the light, please. | Apaga la luz, por favor.
      Turn it off, please. | Apágala, por favor.
      I'm looking for my keys. | Estoy buscando las llaves.
      We got on the train in Denver. | Subimos al tren en Denver.
      Don't forget to take off your shoes. | No te olvides de quitarte los zapatos.
      Can you pick me up at the station? | ¿Puedes recogerme en la estación?
      We've run out of milk. | Nos hemos quedado sin leche.
      She gave up smoking two years ago. | Dejó de fumar hace dos años.
      I found out that the train had been cancelled. | Me enteré de que habían cancelado el tren.
      Who looks after the children when you're at work? | ¿Quién cuida a los niños cuando estás trabajando?
      Our car broke down in the middle of the desert. | Se nos averió el coche en medio del desierto.
      If you don't know the word, look it up. | Si no sabes la palabra, búscala.`,
    fill: `
      The music is too loud. Please turn [it down/down it/down]. | La música está muy alta. Bájala, por favor. | Con un phrasal verb separable, el pronombre (<b class="en">it, them, me</b>…) va siempre <b>en medio</b>: <b class="en">turn it down</b>. Nunca detrás de la partícula.
      I can't find my passport. Can you help me look [for it/it for/it]? | No encuentro el pasaporte. ¿Me ayudas a buscarlo? | <b class="en">Look for</b> es inseparable: el complemento, aunque sea un pronombre, va detrás de <b class="en">for</b>. Y sin <b class="en">for</b>, <b class="en">look</b> es solo «mirar».
      My father gave up [smoking/to smoke/smoke] last year. | Mi padre dejó de fumar el año pasado. | Detrás de <b class="en">give up</b> (dejar de), como detrás de cualquier partícula o preposición, el verbo va en <b>-ing</b>: ni <b class="en">to smoke</b> ni <b class="en">smoke</b>.
      We need to [get off/get out/go down] the train at the next stop. | Tenemos que bajar del tren en la próxima parada. | De un tren, un autobús o un avión se baja con <b class="en">get off</b> (y se sube con <b class="en">get on</b>). <b class="en">Go down</b> es bajar unas escaleras, y <b class="en">get out</b> pediría <b class="en">of</b> y se usa con los coches.
      Who is going to look [after/for/up] the dog while we're away? | ¿Quién va a cuidar al perro mientras estamos fuera? | La partícula lo cambia todo: <b class="en">look after</b> es «cuidar», <b class="en">look for</b> «buscar» y <b class="en">look up</b> «buscar un dato».
      I don't know her address, but I'll find [out/up/off]. | No sé su dirección, pero la averiguaré. | «Averiguar, enterarse» es <b class="en">find out</b>. <b class="en">Find</b> a secas es encontrar algo que buscabas o habías perdido.
      We've run [out of/out/off of] petrol. | Nos hemos quedado sin gasolina. | <b class="en">Run out of</b> + lo que se acaba: tiene tres piezas y no se puede quitar ninguna si dices qué se ha acabado.
      Here's the form. Please fill [it in/in it/it on]. | Aquí tiene el impreso. Rellénelo, por favor. | <b class="en">Fill in</b> (rellenar) es separable: con un nombre valen <b class="en">fill in the form</b> y <b class="en">fill the form in</b>, pero con pronombre solo <b class="en">fill it in</b>.`,
    order: `
      Turn it off, please. | of at | Please turn it off.
      Can you pick me up at the station? | I off
      We've run out of milk. | off from
      I'm looking for my keys. | to of`,
    notes: [
      { t: 'Verbo + partícula = otro verbo', p: `<p>Un <b>phrasal verb</b> es un verbo corriente más una palabrita (<b class="en">on, off, up, out, for, after</b>…), y juntos significan otra cosa. No se pueden traducir pieza a pieza: hay que aprenderlos como una sola palabra. Mira lo que pasa con <b class="en">look</b> (mirar):</p>
        <div class="chips col">{I'm looking for my keys.|Estoy buscando las llaves.}{She looks after her grandmother.|Cuida a su abuela.}{Look it up on your phone.|Búscalo en el móvil.}</div>
        <p>Son el inglés de todos los días: al hablar se prefiere <b class="en">find out</b> a <b class="en">discover</b>, o <b class="en">give up</b> a <b class="en">abandon</b>.</p>` },
      { t: 'Separables: turn it off', p: `<p>En muchos phrasal verbs, el complemento puede ir <b>detrás</b> o <b>en medio</b>:</p>
        <div class="chips col">{Turn off the light.|Apaga la luz.}{Turn the light off.|Apaga la luz.}</div>
        <p>Pero si el complemento es un <b>pronombre</b> (<b class="en">it, them, me, her</b>…), va obligatoriamente en medio. <b class="en">Turn off it</b> es el error típico.</p>
        <div class="chips col">{Turn it off.|Apágala.}{Put them on.|Póntelos.}{Take it off.|Quítatelo.}{Pick me up at six.|Recógeme a las seis.}{Don't throw it away!|¡No lo tires!}{Fill it in, please.|Rellénelo, por favor.}</div>` },
      { t: 'Inseparables', p: `<p>Otros no se separan nunca: el complemento, sea nombre o pronombre, va detrás de la partícula. De los de esta lección: <b class="en">look for, look after, get on, get off</b> y <b class="en">run out of</b>.</p>
        <div class="chips col">{I'm looking for it.|Lo estoy buscando.}{She looks after them.|Los cuida.}{We got off the train.|Bajamos del tren.}{We've run out of it.|Se nos ha acabado.}</div>
        <p>Y hay algunos que no llevan complemento:</p>
        <div class="chips col">{We set off at seven.|Nos pusimos en camino a las siete.}{The car broke down.|El coche se averió.}{Don't give up!|¡No te rindas!}</div>` },
    ],
    dialog: `
      # Casi perdemos el tren
      @ Scott, Emily
      A: Come on, Emily! The train sets off in ten minutes. | ¡Venga, Emily! El tren sale dentro de diez minutos.
      B: I'm looking for my ticket. I had it when we got off the bus. | Estoy buscando el billete. Lo tenía cuando bajamos del autobús.
      A: It's on your phone too. Just turn it on. | También lo tienes en el móvil. Enciéndelo y ya está.
      B: I can't turn it on. It ran out of battery last night. | No puedo encenderlo. Anoche se quedó sin batería.
      A: Did you throw the ticket away with the coffee cups? | ¿No habrás tirado el billete con los vasos del café?
      B: Of course not! Wait, I put my coat on in the coffee shop. Here it is, in the pocket! | ¡Claro que no! Espera, me puse el abrigo en la cafetería. ¡Aquí está, en el bolsillo!
      A: Great. Now pick up your bag and let's get on the train. | Genial. Ahora coge la mochila y vamos a subir al tren.
      B: Next time, you look after the tickets! | ¡La próxima vez, de los billetes te encargas tú!
      ? ¿Por qué no puede Emily enseñar el billete en el móvil? | Porque se quedó sin batería | Porque lo ha perdido | Porque no tiene internet
      ? ¿Dónde estaba el billete? | En el bolsillo del abrigo | En la basura, con los vasos | En la mochila de Scott
      ? ¿Qué propone Emily para la próxima vez? | Que Scott se encargue de los billetes | Llegar antes a la estación | No parar a tomar café`,
  },

  // ---------------------------------------------------------------- 11 · Reno: gerundio o infinitivo (II) · so y such
  {
    id: 'reno',
    st: {
      name: 'Reno', es: 'Reno', title: 'Stop smoking o stop to smoke', mi: 3195, disc: 'to / -ing',
      fact: 'Un arco luminoso recibe al viajero con el lema de Reno: «la pequeña ciudad más grande del mundo». Nevada legalizó el juego en 1931 y Reno se llenó de casinos antes que Las Vegas. Y una sorpresa de mapa: Reno queda más al oeste que Los Ángeles.',
    },
    words: `
      gamble | jugar (apostando dinero) | 🎰
      bet | apostar | 💰 | bet · bet
      risk | riesgo | ⚠️
      chance | oportunidad, posibilidad | 🍀
      prize | premio (de un concurso) | 🎁
      jackpot | bote, premio gordo | 💎
      cheat | hacer trampas | 🃏
      dice | dado, dados | 🎲
      entertainment | entretenimiento, espectáculos | 🎪
      leisure | ocio | 🛋️
      keen on | aficionado a | ❤️‍🔥
      fond of | encariñado con, aficionado a | 🥰
      fed up with | harto de | 🙄
      manage | conseguir, lograr | 💪
      avoid | evitar | ↪️
      guess | adivinar | 🔮
      by chance | por casualidad | 🤷
      odds | probabilidades | 📊`,
    say: `
      I stopped smoking last year. | Dejé de fumar el año pasado.
      We stopped to have a coffee. | Paramos a tomar un café.
      Remember to lock the door. | Acuérdate de cerrar la puerta con llave.
      I remember meeting her in Reno. | Recuerdo haberla conocido en Reno.
      I'll never forget seeing the desert for the first time. | Nunca olvidaré la primera vez que vi el desierto.
      Try turning it off and on again. | Prueba a apagarlo y encenderlo otra vez.
      I tried to open the window, but I couldn't. | Intenté abrir la ventana, pero no pude.
      I'm tired of losing money. | Estoy harto de perder dinero.
      She left without saying goodbye. | Se fue sin despedirse.
      It's easy to lose everything in one night. | Es fácil perderlo todo en una noche.
      It was such a good show that we saw it twice. | Era un espectáculo tan bueno que lo vimos dos veces.
      He was so lucky that he won the jackpot. | Tuvo tanta suerte que ganó el bote.`,
    fill: `
      My uncle stopped [gambling/to gamble/gamble] after he lost his car. | Mi tío dejó de jugar después de perder el coche. | <b class="en">Stop + -ing</b> es «dejar de hacer algo». Con <b class="en">to gamble</b> diría lo contrario: que paró lo que estaba haciendo para ponerse a jugar.
      We stopped [to buy/buying/buy] some water on the way. | Paramos a comprar agua por el camino. | <b class="en">Stop + to</b> + infinitivo es «parar para hacer otra cosa». <b class="en">Stopped buying</b> sería «dejamos de comprar».
      Remember [to take/taking/take] your passport tomorrow. | Acuérdate de llevar el pasaporte mañana. | <b class="en">Remember + to</b>: acordarse de algo que <b>hay que hacer</b>. Primero te acuerdas y luego lo haces.
      I remember [winning/to win/win] a prize when I was six. | Recuerdo que gané un premio cuando tenía seis años. | <b class="en">Remember + -ing</b>: recordar algo que <b>ya pasó</b>. Primero ocurrió y ahora lo recuerdas.
      I'm thinking of [going/to go/go] to Reno next month. | Estoy pensando en ir a Reno el mes que viene. | Detrás de una preposición (<b class="en">of, in, at, about, without</b>…), el verbo va siempre en <b>-ing</b>. El español pone ahí un infinitivo: «pensando en ir».
      He left the restaurant without [paying/to pay/pay] the bill. | Se fue del restaurante sin pagar la cuenta. | «Sin pagar» es <b class="en">without paying</b>: preposición + <b>-ing</b>, nunca infinitivo.
      It's impossible [to win/winning/win] every time. | Es imposible ganar siempre. | Detrás de un adjetivo (<b class="en">easy, difficult, impossible, nice, happy</b>…), <b class="en">to</b> + infinitivo.
      It was [such a/so/a so] boring game that I fell asleep. | Era un juego tan aburrido que me dormí. | Si hay un nombre (<b class="en">game</b>), «tan» es <b class="en">such</b>, y con un nombre contable en singular, <b class="en">such a</b>. <b class="en">So</b> va cuando solo hay adjetivo: <b class="en">The game was so boring that…</b>`,
    order: `
      I stopped smoking last year. | to of | Last year I stopped smoking.
      Remember to lock the door. | locking of
      She left without saying goodbye. | to say
      I'm tired of losing money. | to lose`,
    notes: [
      { t: 'Cuatro verbos que cambian de significado', p: `<p>Con <b class="en">stop, remember, forget</b> y <b class="en">try</b> valen las dos formas, pero no dicen lo mismo.</p>
        <p><b class="en">Stop</b>: «dejar de» (-ing) o «parar para» (to).</p>
        <div class="chips col">{I stopped smoking.|Dejé de fumar.}{I stopped to smoke.|Paré para fumar.}</div>
        <p><b class="en">Remember</b> y <b class="en">forget</b>: con <b class="en">to</b>, algo que hay que hacer; con <b>-ing</b>, un recuerdo de algo que ya pasó.</p>
        <div class="chips col">{Remember to call her.|Acuérdate de llamarla.}{I remember calling her.|Recuerdo que la llamé.}{Don't forget to lock the door.|No te olvides de cerrar con llave.}{I'll never forget meeting you.|Nunca olvidaré cuando te conocí.}</div>
        <p><b class="en">Try</b>: «intentar» algo difícil (to) o «probar a ver si funciona» (-ing).</p>
        <div class="chips col">{I tried to open the window.|Intenté abrir la ventana.}{Try opening the window.|Prueba a abrir la ventana.}</div>` },
      { t: 'Preposición + -ing · adjetivo + to', p: `<p>Detrás de <b>cualquier preposición</b>, el verbo va en <b>-ing</b>. En español ponemos un infinitivo («sin pagar», «antes de salir»), y de ahí el error.</p>
        <div class="chips col">{She left without saying goodbye.|Se fue sin despedirse.}{I'm tired of losing money.|Estoy harto de perder dinero.}{He's keen on playing cards.|Es aficionado a jugar a las cartas.}{Thanks for coming.|Gracias por venir.}</div>
        <p>Detrás de un <b>adjetivo</b>, en cambio, <b class="en">to</b> + infinitivo:</p>
        <div class="chips col">{It's easy to lose everything.|Es fácil perderlo todo.}{I'm happy to help.|Te ayudo encantado.}{Nice to meet you.|Encantado de conocerte.}</div>` },
      { t: 'So y such… that: «tan… que»', p: `<p>«Tan» se dice de dos maneras. <b class="en">So</b> + adjetivo o adverbio, solos. <b class="en">Such</b> cuando detrás hay un <b>nombre</b> (con <b class="en">a / an</b> si es contable y singular).</p>
        <div class="chips col">{The show was so good.|El espectáculo era tan bueno…}{It was such a good show.|Era un espectáculo tan bueno…}{They're such nice people.|Son una gente tan agradable…}</div>
        <p>Y la consecuencia se añade con <b class="en">that</b>:</p>
        <div class="chips col">{He was so lucky that he won.|Tuvo tanta suerte que ganó.}{It was such a long trip that I slept.|Fue un viaje tan largo que me dormí.}</div>
        <p>«Tanto» y «tantos» son <b class="en">so much</b> y <b class="en">so many</b>: <b class="en">so much money, so many people</b>.</p>` },
    ],
    dialog: `
      # Solo una vez más
      @ Tony, Lisa
      A: Just one more time, Lisa. I can't stop thinking about that jackpot. | Solo una vez más, Lisa. No puedo dejar de pensar en ese bote.
      B: You promised to stop gambling after losing twenty dollars. Remember? | Prometiste dejar de jugar después de perder veinte dólares. ¿Te acuerdas?
      A: I remember saying it. But I'm so close to winning that I can't leave now! | Recuerdo haberlo dicho. ¡Pero estoy tan cerca de ganar que no puedo irme ahora!
      B: Tony, the odds are terrible. It's almost impossible to win. | Tony, las probabilidades son malísimas. Es casi imposible ganar.
      A: OK, you're right. I'm fed up with losing money anyway. Let's stop to have dinner. | Vale, tienes razón. De todas formas estoy harto de perder dinero. Paremos a cenar.
      B: Wait. I found a dollar by chance. I'll try playing once, just for fun. | Espera. He encontrado un dólar por casualidad. Voy a probar a jugar una vez, por diversión.
      A: You? You always tell me to avoid taking risks! What's that noise? | ¿Tú? ¡Si siempre me dices que evite correr riesgos! ¿Qué es ese ruido?
      B: Two hundred dollars! It was such a good idea that I'm paying for dinner. | ¡Doscientos dólares! Ha sido tan buena idea que la cena la pago yo.
      ? ¿Qué había prometido Tony? | Dejar de jugar después de perder veinte dólares | No entrar en el casino | Invitar a Lisa a cenar
      ? ¿Por qué acepta Tony irse a cenar? | Porque está harto de perder dinero | Porque se ha quedado sin dinero | Porque tiene mucha hambre
      ? ¿Quién gana doscientos dólares? | Lisa | Tony | Ninguno de los dos`,
  },

  // ---------------------------------------------------------------- 12 · Sacramento: preguntar con educación · falsos amigos · británico y estadounidense
  {
    id: 'sacramento',
    st: {
      name: 'Sacramento', es: 'Sacramento', title: 'Preguntar con educación', mi: 3358, disc: 'isn\'t it?',
      fact: 'Sacramento es la capital de California desde 1854. Creció de golpe con la fiebre del oro: en 1848 apareció oro muy cerca de aquí y llegaron buscadores de medio mundo. Desde esta ciudad empezaron a tenderse hacia el este, en 1863, las vías que acabarían uniendo las dos costas.',
    },
    words: `
      actually | en realidad | 🤓
      currently | actualmente | 📆
      eventually | al final, con el tiempo | 🏁
      sensible | sensato | 🧠
      sensitive | sensible | 🥹
      embarrassed | avergonzado | 😳
      pregnant | embarazada | 🤰
      carpet | moqueta, alfombra | 🟫
      folder | carpeta | 📁
      success | éxito | 🏅
      realise | darse cuenta de | 💡 | EE. UU.: realize
      argument | discusión | 🗯️
      fabric | tela | 🧵
      sympathetic | comprensivo | 🫂
      lecture | clase (universitaria), conferencia | 🧑‍🏫
      bookshop | librería | 📚 | EE. UU.: bookstore
      polite | educado | 🎩
      exit | salida | 🚪`,
    say: `
      It's a lovely day, isn't it? | Hace un día precioso, ¿verdad?
      You're from Spain, aren't you? | Eres de España, ¿no?
      You don't live here, do you? | No vives aquí, ¿verdad?
      She can drive, can't she? | Sabe conducir, ¿no?
      Could you tell me where the station is? | ¿Podría decirme dónde está la estación?
      Do you know what time the museum opens? | ¿Sabe a qué hora abre el museo?
      Would you mind opening the window? | ¿Le importaría abrir la ventana?
      Do you mind if I sit here? | ¿Le importa que me siente aquí?
      I was wondering if you could help me. | Quería saber si podría ayudarme.
      Actually, I'm not a tourist. I live here. | En realidad no soy turista. Vivo aquí.
      I was so embarrassed that I couldn't speak. | Me dio tanta vergüenza que no podía hablar.
      I borrowed this book from the library. | Saqué este libro de la biblioteca.`,
    fill: `
      You're a teacher, [aren't you/isn't it/no]? | Eres profesor, ¿no? | El «¿no?» español es en inglés una <b>question tag</b>: repite el auxiliar de la frase, en negativo, con su pronombre. Ni <b class="en">no?</b> ni un <b class="en">isn't it?</b> que valga para todo.
      She doesn't eat meat, [does she/doesn't she/is she]? | No come carne, ¿verdad? | Si la frase es negativa, la coletilla va en afirmativo. Y repite el auxiliar que haya: aquí, <b class="en">does</b>.
      He never wastes money. He's very [sensible/sensitive/sympathetic]. | Nunca malgasta el dinero. Es muy sensato. | Falso amigo: <b class="en">sensible</b> es «sensato». Nuestro «sensible» es <b class="en">sensitive</b>, y <b class="en">sympathetic</b> no es «simpático», sino «comprensivo».
      Could you tell me where [the toilets are/are the toilets/the toilets is]? | ¿Podría decirme dónde están los aseos? | Detrás de <b class="en">Could you tell me</b> ya no hay pregunta directa: orden normal, sujeto + verbo. <b class="en">Where are the toilets?</b> pasa a <b class="en">where the toilets are</b>.
      Do you know what time [the train leaves/does the train leave/leaves the train]? | ¿Sabe a qué hora sale el tren? | En la pregunta indirecta desaparecen <b class="en">do</b> y <b class="en">does</b>, y el verbo recupera su <b>-s</b>: <b class="en">the train leaves</b>.
      Would you mind [closing/to close/close] the door? | ¿Le importaría cerrar la puerta? | Detrás de <b class="en">mind</b>, el verbo va en <b>-ing</b>. Es una de las maneras más educadas de pedir algo.
      I bought this novel in a [bookshop/library/folder]. | Compré esta novela en una librería. | Falso amigo: <b class="en">library</b> es «biblioteca» (allí los libros se toman prestados). La «librería» es <b class="en">bookshop</b>.
      She isn't Spanish. [Actually/Currently/Eventually], she's from Mexico. | No es española. En realidad, es de México. | <b class="en">Actually</b> es «en realidad», no «actualmente» (eso es <b class="en">currently</b>). Y <b class="en">eventually</b> es «al final», no «eventualmente».`,
    order: `
      It's a lovely day, isn't it? | aren't does
      Could you tell me where the station is? | are does
      Would you mind opening the window? | to open
      You don't live here, do you? | does aren't | You do live here, don't you?`,
    notes: [
      { t: 'Question tags: «¿verdad?», «¿no?»', p: `<p>Para buscar la confirmación del otro, el español añade «¿no?» o «¿verdad?». El inglés fabrica una coletilla para cada frase: el <b>auxiliar</b> + el <b>pronombre</b>, y al revés que la frase. Frase afirmativa, coletilla negativa; frase negativa, coletilla afirmativa.</p>
        <div class="chips col">{It's a lovely day, isn't it?|Hace un día precioso, ¿verdad?}{You're from Spain, aren't you?|Eres de España, ¿no?}{She can drive, can't she?|Sabe conducir, ¿no?}{You don't live here, do you?|No vives aquí, ¿verdad?}</div>
        <p>Si la frase no tiene auxiliar, se usa <b class="en">do, does</b> o <b class="en">did</b>:</p>
        <div class="chips col">{You like coffee, don't you?|Te gusta el café, ¿no?}{He works here, doesn't he?|Trabaja aquí, ¿verdad?}{They went by train, didn't they?|Fueron en tren, ¿no?}</div>` },
      { t: 'Preguntas indirectas y peticiones', p: `<p>Preguntar a un desconocido «Where is the station?» suena brusco. Se suaviza con una entradilla, y lo que sigue lleva <b>orden de frase normal</b>, sin <b class="en">do</b> ni <b class="en">does</b> (como en el estilo indirecto de Denver):</p>
        <div class="chips col">{Could you tell me where the station is?|¿Podría decirme dónde está la estación?}{Do you know what time it opens?|¿Sabe a qué hora abre?}{I was wondering if you could help me.|Quería saber si podría ayudarme.}</div>
        <p>Para pedir algo con mucha educación, <b class="en">Would you mind</b> + <b>-ing</b>; para pedir permiso, <b class="en">Do you mind if I…?</b> Ojo con la respuesta: como preguntan si «te importa», decir que sí es negarse. Lo amable es <b class="en">Not at all</b>.</p>
        <div class="chips col">{Would you mind opening the window?|¿Le importaría abrir la ventana?}{Do you mind if I sit here?|¿Le importa que me siente aquí?}{Not at all.|En absoluto.}</div>` },
      { t: 'Falsos amigos y dos ingleses', p: `<p>Estas palabras se parecen a una española y significan otra cosa. Son las que más disgustos dan:</p>
        <div class="forms">{actually|en realidad}{currently|actualmente}{sensible|sensato}{sensitive|sensible}{embarrassed|avergonzado}{pregnant|embarazada}{carpet|moqueta, alfombra}{folder|carpeta}{success|éxito}{exit|salida}{the library|la biblioteca}{bookshop|librería}{argument|discusión}{sympathetic|comprensivo}</div>
        <p>Y un apunte de viaje: en este curso aprendes inglés británico, y en Estados Unidos algunas cosas se llaman de otra manera. Primero la palabra británica, después la estadounidense:</p>
        <div class="forms">{flat — apartment|piso}{lift — elevator|ascensor}{holiday — vacation|vacaciones}{autumn — fall|otoño}{queue — line|cola}{trousers — pants|pantalones}{petrol — gas|gasolina}{underground — subway|metro}{chips — fries|patatas fritas}{bookshop — bookstore|librería}</div>` },
    ],
    dialog: `
      # Una turista muy educada
      @ Robert, Elena
      B: Excuse me, could you tell me where the library is? I'd like to buy a map. | Perdone, ¿podría decirme dónde está la biblioteca? Quería comprar un mapa.
      A: You can't buy a map at the library. You mean a bookstore, don't you? | En la biblioteca no se puede comprar un mapa. Quiere decir una librería, ¿no?
      B: Oh, yes! I always make that mistake. I'm so embarrassed. | ¡Ay, sí! Siempre cometo ese error. Qué vergüenza.
      A: Don't worry. There's one near the station. You're from Spain, aren't you? | No se preocupe. Hay una cerca de la estación. Es usted de España, ¿verdad?
      B: Yes, I am. Actually, I've crossed the country by train from New York. | Sí. En realidad, he cruzado el país en tren desde Nueva York.
      A: That's a long trip, isn't it? Would you mind telling me how long it took? | Es un viaje largo, ¿no? ¿Le importaría decirme cuánto ha tardado?
      B: Not at all. It took twelve lessons… I mean, twelve stops! | En absoluto. He tardado doce lecciones… ¡Quiero decir, doce paradas!
      A: Well, it was a success. Your English is excellent! | Pues ha sido un éxito. ¡Habla usted un inglés excelente!
      ? ¿Qué quiere comprar Elena? | Un mapa | Una novela | Un billete de tren
      ? ¿Qué palabra ha confundido Elena? | «Library» con «librería» | «Station» con «estación» | «Map» con «mapa»
      ? ¿Desde dónde ha cruzado el país en tren? | Desde Nueva York | Desde España | Desde San Francisco`,
  },
];
