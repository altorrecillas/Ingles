// Quinto viaje: inglés de nivel B2 (el del examen B2 First de Cambridge). Canadá de costa a costa en tren, de
// Halifax a Vancouver. Formato de cada lección: ver course.js.
// El alumno ya ha hecho A1, A2 y B1: aquí se afina. Los tiempos del relato, la tercera condicional, los modales de
// pasado, la pasiva avanzada, los verbos para contar lo que otro dijo, los conectores, los phrasal verbs de tres
// partes, las colocaciones, el énfasis, los futuros avanzados, los modismos y la formación de palabras.
// Las explicaciones y los huecos insisten en lo que a un hispanohablante se le sigue escapando en este nivel:
// «if I would have known», «he suggested me to», «despite of», «depend of», «I cut my hair» (cuando te lo cortan),
// «married with», «I am used to work», los falsos amigos (eventually, pretend, assist, realise)…
// Ortografía británica en todo el fichero; en los diálogos (que suenan con voces norteamericanas), vocabulario común
// a las dos orillas. Cada diálogo usa solo lo aprendido hasta esa lección.
export const B2 = [
  // ---------------------------------------------------------------- 1 · Halifax: los tiempos del relato
  {
    id: 'halifax',
    st: {
      name: 'Halifax', es: 'Halifax', title: 'Los tiempos del relato', mi: 0, disc: 'Had been',
      fact: 'Halifax tiene uno de los puertos naturales más profundos del mundo. De aquí salieron en 1912 los barcos que recogieron a las víctimas del Titanic, y 150 descansan en sus cementerios. En 1917, el choque de dos barcos en el puerto causó una de las mayores explosiones no nucleares de la historia.',
    },
    words: `
      drift | ir a la deriva | 🍃
      lifeboat | bote salvavidas | 🚣
      shore | orilla, costa | 🏖️
      tide | marea | 🌊
      gale | vendaval | 🌬️
      downpour | chaparrón | 🌧️
      thunder | trueno | 🌩️
      lightning | relámpago, rayo | ⚡
      rough | agitado (el mar) | 🎢 | a rough sea
      deck | cubierta | 🛳️
      crew | tripulación | 👩‍✈️
      seasick | mareado (en un barco) | 🤢
      soaked | empapado | 💦
      set sail | zarpar | ⛵
      shipwreck | naufragio, pecio | 🆘
      setback | contratiempo | 🚧
      stranded | tirado, sin poder salir | 🧳
      shelter | refugio | ⛺`,
    say: `
      We were having dinner on deck when the storm broke. | Estábamos cenando en cubierta cuando estalló la tormenta.
      By the time we reached the harbour, the boat had already left. | Cuando llegamos al puerto, el barco ya había salido.
      I had been waiting for two hours when they cancelled the train. | Llevaba dos horas esperando cuando cancelaron el tren.
      We were soaked because we had been walking in a downpour. | Estábamos empapados porque habíamos estado andando bajo un chaparrón.
      The sea was so rough that half the crew felt seasick. | El mar estaba tan agitado que media tripulación se mareó.
      It was getting dark and a gale was blowing. | Estaba oscureciendo y soplaba un vendaval.
      We had never seen lightning like that before. | Nunca habíamos visto relámpagos así.
      What were you doing when the lights went out? | ¿Qué estabas haciendo cuando se fue la luz?
      The shipwreck had been lying there for over a hundred years. | El pecio llevaba allí más de cien años.
      As soon as the tide had gone out, we walked to the lighthouse. | En cuanto bajó la marea, fuimos andando hasta el faro.
      We were stranded at the station, so we looked for shelter. | Nos quedamos tirados en la estación, así que buscamos refugio.
      Had you booked a hotel before you arrived? | ¿Habías reservado hotel antes de llegar?`,
    fill: `
      When I got to the platform, the train [had/has/was] already left. | Cuando llegué al andén, el tren ya se había ido. | Lo que pasó <b>antes</b> de otro momento del pasado va en pasado perfecto: <b class="en">had</b> + participio. <b class="en">Has left</b> mira desde hoy, no desde aquel momento.
      It [was raining/has been raining/is raining] hard when we set sail. | Llovía con fuerza cuando zarpamos. | El decorado de una historia (lo que estaba pasando alrededor) va en pasado continuo: <b class="en">was / were</b> + <b class="en">-ing</b>. Es nuestro «llovía».
      We [had been drifting/have been drifting/were been drifting] for hours when the lifeboat came. | Llevábamos horas a la deriva cuando llegó el bote salvavidas. | «Llevábamos horas…» hasta un momento del pasado es <b class="en">had been</b> + <b class="en">-ing</b>. <b class="en">Have been drifting</b> llegaría hasta ahora.
      I had been waiting [for/since/during] two hours when the crew arrived. | Llevaba dos horas esperando cuando llegó la tripulación. | Con una cantidad de tiempo, <b class="en">for</b>. <b class="en">Since</b> marca cuándo empezó (since six o'clock) y <b class="en">during</b> va con un nombre (during the storm).
      [While/During/In] we were sleeping, the ship left the harbour. | Mientras dormíamos, el barco salió del puerto. | «Mientras» + frase con verbo es <b class="en">while</b>. <b class="en">During</b> solo va delante de un nombre: <b class="en">during the night</b>.
      I [had known/had been knowing/was knowing] the captain for years. | Conocía al capitán desde hacía años. | Los verbos de estado (<b class="en">know</b>, <b class="en">be</b>, <b class="en">have</b>, <b class="en">like</b>) no se ponen en forma continua, aunque hablemos de duración: ni <b class="en">was knowing</b> ni <b class="en">had been knowing</b>.
      I recognised him at once: we had met two years [before/ago/since]. | Lo reconocí enseguida: nos habíamos conocido dos años antes. | <b class="en">Ago</b> cuenta hacia atrás desde hoy. Dentro de un relato en pasado, «antes» de aquel momento es <b class="en">before</b> o <b class="en">earlier</b>. Y <b class="en">since</b> pide detrás el momento en que algo empezó.
      By the time help arrived, the boat [had sunk/has sunk/had sank]. | Para cuando llegó la ayuda, el barco ya se había hundido. | Con <b class="en">by the time</b> + pasado, lo anterior va en pasado perfecto. Y ojo al participio: <b class="en">sink · sank · sunk</b>. Lo que se oye a veces, <b class="en">had sank</b>, mezcla el pasado con el participio.`,
    order: `
      We had never seen lightning like that before. | have see
      What were you doing when the lights went out? | did was
      Had you booked a hotel before you arrived? | have did
      It was getting dark and a gale was blowing. | were did`,
    notes: [
      { t: 'Cuatro tiempos para contar una historia', p: `<p>Al contar algo que pasó, el inglés reparte el trabajo entre cuatro tiempos. El <b>pasado simple</b> hace avanzar la historia (lo que pasó, una cosa detrás de otra). El <b>pasado continuo</b> pone el decorado (lo que estaba pasando). El <b>pasado perfecto</b> salta hacia atrás (lo que ya había pasado). Y el <b>pasado perfecto continuo</b> dice lo que venía durando hasta entonces.</p>
        <div class="chips col">{The storm broke at midnight.|La tormenta estalló a medianoche.}{We heard thunder in the distance.|Oímos truenos a lo lejos.}{We were sleeping on deck.|Estábamos durmiendo en cubierta.}{The crew had closed all the doors.|La tripulación había cerrado todas las puertas.}{It had been raining all day.|Llevaba todo el día lloviendo.}</div>
        <p>Si cuentas las cosas en el orden en que pasaron, basta el pasado simple. El pasado perfecto hace falta cuando <b>vuelves atrás</b>.</p>` },
      { t: 'Had been waiting: «llevaba esperando»', p: `<p>Es el <b class="en">have been waiting</b> que ya conoces, pero un escalón más atrás: <b class="en">had been</b> + <b class="en">-ing</b>. Sirve para dos cosas: decir cuánto <b>llevaba durando</b> algo cuando pasó otra cosa, y explicar el <b>resultado</b> que se veía en aquel momento.</p>
        <div class="chips col">{I had been waiting for two hours.|Llevaba dos horas esperando.}{How long had you been travelling?|¿Cuánto tiempo llevabas viajando?}{She was soaked: she had been running.|Estaba empapada: había estado corriendo.}</div>
        <p>Nosotros decimos «llevaba dos horas» o «estaba esperando desde las seis»; en inglés no vale <b class="en">I was waiting since six</b>. Y con los verbos de estado no hay forma continua:</p>
        <div class="chips col">{We had known each other for years.|Nos conocíamos desde hacía años.}</div>` },
      { t: 'When, while, by the time', p: `<p>Con <b class="en">when</b>, el tiempo que elijas cambia la historia. Compara:</p>
        <div class="chips col">{When we arrived, the train left.|Cuando llegamos, el tren salió.}{When we arrived, the train was leaving.|Cuando llegamos, el tren estaba saliendo.}{When we arrived, the train had left.|Cuando llegamos, el tren ya había salido.}</div>
        <p><b class="en">While</b> lleva una frase con verbo; <b class="en">during</b>, solo un nombre. <b class="en">By the time</b> («para cuando») pide casi siempre pasado perfecto en la otra mitad. Y dentro de un relato, «antes» no es <b class="en">ago</b>, sino <b class="en">before</b>.</p>
        <div class="chips">{while it was raining|mientras llovía}{during the storm|durante la tormenta}{two years before|dos años antes}</div>` },
    ],
    dialog: `
      # Un viaje accidentado hasta Halifax
      @ Daniel, Grace
      A: You look exhausted! I thought your boat had arrived this morning. | ¡Qué cara de cansada! Creía que tu barco había llegado esta mañana.
      B: So did I! We'd been sailing for an hour when a gale blew up. | ¡Y yo! Llevábamos una hora navegando cuando se levantó un vendaval.
      A: Oh no. Were you on deck when it started? | Vaya. ¿Estabas en cubierta cuando empezó?
      B: Yes, I was taking photos of the lighthouse. I got completely soaked. | Sí, estaba haciendo fotos al faro. Acabé empapada.
      A: And then? Had the crew told you about the weather? | ¿Y luego? ¿La tripulación os había avisado del tiempo?
      B: They had, but nobody was listening. Half of us were seasick by then. | Sí, pero nadie escuchaba. Para entonces, la mitad estábamos mareados.
      A: Well, you made it. The train doesn't leave until tomorrow, by the way. | Bueno, has llegado. Por cierto, el tren no sale hasta mañana.
      B: Good. I've had enough setbacks for one day! | Menos mal. ¡Ya he tenido bastantes contratiempos por hoy!
      ? ¿Qué estaba haciendo Grace cuando empezó el vendaval? | Fotos al faro | Cenar en cubierta | Dormir
      ? ¿Había avisado la tripulación del mal tiempo? | Sí, pero nadie hacía caso | No, no dijo nada | Sí, y todos bajaron enseguida
      ? ¿Cuándo sale el tren? | Al día siguiente | Esa misma tarde | Ya ha salido`,
  },

  // ---------------------------------------------------------------- 2 · Quebec City: tercera condicional, mixtas, wish + pasado perfecto
  {
    id: 'quebec',
    st: {
      name: 'Quebec City', es: 'Quebec', title: 'Tercera condicional y arrepentirse', mi: 640, disc: 'If only',
      fact: 'Quebec, fundada en 1608, es una de las ciudades más antiguas de Norteamérica y la única al norte de México que conserva sus murallas. Su nombre viene de una palabra algonquina que significa «donde el río se estrecha»: aquí el San Lorenzo mide apenas un kilómetro de ancho.',
    },
    words: `
      regret | arrepentirse de, lamentar | 😔
      consequence | consecuencia | 🎯
      outcome | resultado, desenlace | 🏁
      turning point | punto de inflexión | ↩️
      settler | colono | 🏕️
      settle | establecerse, asentarse | 🏡
      found | fundar | 🏛️ | no es «encontrar»
      siege | asedio, sitio | 🏰
      defeat | derrotar | ⚔️
      surrender | rendirse | 🏳️
      conquer | conquistar | 🗡️
      treaty | tratado | 📜
      fortress | fortaleza | 🏯
      heritage | patrimonio | 🏺
      in hindsight | a toro pasado | 🔙
      otherwise | si no, de lo contrario | 🔀
      hesitate | dudar, vacilar | 🤷`,
    say: `
      If I had known it was so cold, I would have brought a coat. | Si hubiera sabido que hacía tanto frío, habría traído un abrigo.
      If the city hadn't surrendered, history would have been different. | Si la ciudad no se hubiera rendido, la historia habría sido otra.
      We wouldn't have got lost if we had taken a map. | No nos habríamos perdido si hubiéramos cogido un mapa.
      I wish I had studied history at school. | Ojalá hubiera estudiado historia en el colegio.
      If only we had booked the tour earlier! | ¡Ojalá hubiéramos reservado la visita antes!
      If I hadn't missed the train, I wouldn't be here now. | Si no hubiera perdido el tren, ahora no estaría aquí.
      If she spoke better English, she would have got the job. | Si hablara mejor inglés, habría conseguido el trabajo.
      What would you have done in my place? | ¿Qué habrías hecho tú en mi lugar?
      He regrets not visiting the fortress. | Se arrepiente de no haber visitado la fortaleza.
      In hindsight, it was a turning point in my life. | A toro pasado, fue un punto de inflexión en mi vida.
      If they hadn't signed the treaty, the war would have gone on. | Si no hubieran firmado el tratado, la guerra habría continuado.
      I didn't hesitate; otherwise I would have missed my chance. | No dudé; si no, habría perdido la oportunidad.`,
    fill: `
      If I [had known/would have known/have known] you were here, I would have called. | Si hubiera sabido que estabas aquí, te habría llamado. | En la mitad de <b class="en">if</b> nunca va <b class="en">would</b>: es <b class="en">if</b> + <b class="en">had</b> + participio. El <b class="en">would have</b> va solo en la otra mitad.
      If the army had been defeated, the city [would have fallen/had fallen/would had fallen]. | Si el ejército hubiera sido derrotado, la ciudad habría caído. | La consecuencia imaginaria en el pasado («habría caído») es <b class="en">would have</b> + participio.
      I wish I [had brought/would have brought/brought] my camera yesterday. | Ojalá hubiera traído la cámara ayer. | Para lamentar algo del pasado, <b class="en">wish</b> + pasado perfecto. <b class="en">I wish I brought</b> hablaría de ahora, no de ayer.
      If only we [hadn't sold/wouldn't have sold/haven't sold] the house! | ¡Ojalá no hubiéramos vendido la casa! | <b class="en">If only</b> funciona igual que <b class="en">I wish</b>, con más fuerza: para el pasado, <b class="en">had</b> + participio.
      If they had settled further south, this city [wouldn't exist/didn't exist/hadn't existed]. | Si se hubieran asentado más al sur, esta ciudad no existiría. | Condicional mixta: la condición es del pasado, pero la consecuencia es de ahora («no existiría»): <b class="en">would</b> + infinitivo.
      If I had taken that job, I [would be/had been/would been] rich now. | Si hubiera aceptado aquel trabajo, ahora sería rico. | Fíjate en <b class="en">now</b>: la consecuencia es presente, así que es <b class="en">would be</b>, no <b class="en">would have been</b>.
      She regrets [not learning/not to learn/don't learn] the language. | Se arrepiente de no haber aprendido el idioma. | Arrepentirse de algo que se hizo (o no se hizo) es <b class="en">regret</b> + <b class="en">-ing</b>. La negación va delante: <b class="en">not learning</b>.
      We wouldn't have found it if you [hadn't helped/wouldn't have helped/haven't helped] us. | No lo habríamos encontrado si no nos hubieras ayudado. | Da igual el orden de las dos mitades: con <b class="en">if</b>, pasado perfecto; en la otra, <b class="en">would have</b>.`,
    order: `
      What would you have done in my place? | had did
      I wish I had studied history at school. | would have
      If only we had booked the tour earlier! | would have
      He regrets not visiting the fortress. | to visit`,
    notes: [
      { t: 'La tercera condicional: lo que no pasó', p: `<p>Sirve para imaginar un pasado distinto del que fue. Es nuestro «si hubiera…, habría…»: <b class="en">if</b> + pasado perfecto, y en la otra mitad <b class="en">would have</b> + participio.</p>
        <div class="chips col">{If I had known, I would have come.|Si lo hubiera sabido, habría venido.}{We wouldn't have got lost.|No nos habríamos perdido.}{What would you have done?|¿Qué habrías hecho tú?}</div>
        <p>El error de siempre es poner <b class="en">would</b> en las dos mitades («si habría sabido»). Al hablar, todo se contrae, y <b class="en">'d</b> vale por <b class="en">had</b> y por <b class="en">would</b>: detrás de <b class="en">if</b> es <b class="en">had</b>.</p>
        <div class="chips col">{If I'd known, I'd have come.|Si lo hubiera sabido, habría venido.}</div>` },
      { t: 'Condicionales mixtas: pasado y presente cruzados', p: `<p>Las dos mitades no tienen por qué ser del mismo tiempo. Si algo del <b>pasado</b> tiene consecuencias <b>ahora</b>, la segunda mitad lleva <b class="en">would</b> + infinitivo:</p>
        <div class="chips col">{If I had slept, I wouldn't be tired now.|Si hubiera dormido, ahora no estaría cansado.}</div>
        <p>Y al revés: si algo que es verdad <b>siempre</b> (o ahora) explica lo que pasó, la mitad de <b class="en">if</b> va en pasado simple:</p>
        <div class="chips col">{If I were rich, I would have bought it.|Si fuera rico, lo habría comprado.}{If he spoke Spanish, he'd have got the job.|Si hablara español, habría conseguido el puesto.}</div>
        <p>El truco: pregúntate de <b>cuándo</b> es cada mitad, igual que en español («si hubiera…, sería…»).</p>` },
      { t: 'I wish, if only y regret: arrepentirse', p: `<p>Ya conoces <b class="en">I wish</b> + pasado para lo que te gustaría que fuera distinto <b>ahora</b>. Para lamentar lo que <b>pasó</b>, el verbo da un paso más atrás: <b class="en">wish</b> + pasado perfecto. <b class="en">If only</b> es lo mismo, con más sentimiento.</p>
        <div class="chips col">{I wish I had more time.|Ojalá tuviera más tiempo.}{I wish I had had more time.|Ojalá hubiera tenido más tiempo.}{If only I had listened to you!|¡Ojalá te hubiera hecho caso!}</div>
        <p>También puedes decirlo con <b class="en">regret</b> + <b class="en">-ing</b>:</p>
        <div class="chips col">{I regret selling the house.|Me arrepiento de haber vendido la casa.}{I regret not going.|Me arrepiento de no haber ido.}</div>` },
    ],
    dialog: `
      # En las murallas de Quebec
      @ Oliver, Hannah
      A: If we'd arrived an hour earlier, we wouldn't have missed the guided tour. | Si hubiéramos llegado una hora antes, no nos habríamos perdido la visita guiada.
      B: And if you hadn't spent an hour choosing a hat, we would have arrived on time. | Y si no te hubieras pasado una hora eligiendo gorro, habríamos llegado a tiempo.
      A: Fair enough. I wish I'd read something about the siege before our visit. | Vale, tienes razón. Ojalá hubiera leído algo sobre el asedio antes de la visita.
      B: If the outcome had been different, this would be another country. | Si el resultado hubiera sido otro, este sería otro país.
      A: How do you know all that? | ¿Y tú cómo sabes todo eso?
      B: I read the guidebook on the train while you were asleep. | Leí la guía en el tren mientras dormías.
      A: If only I'd stayed awake! Do you regret travelling with me? | ¡Ojalá no me hubiera dormido! ¿Te arrepientes de viajar conmigo?
      B: Not at all. But if I'd known about the hat, I'd have come alone! | Para nada. Pero si llego a saber lo del gorro, ¡vengo sola!
      ? ¿Por qué se han perdido la visita guiada? | Porque Oliver tardó en elegir un gorro | Porque el tren llegó tarde | Porque la visita estaba completa
      ? ¿Cómo sabe Hannah tanto de historia? | Leyó la guía en el tren | Lo estudió en el colegio | Se lo contó un guía
      ? ¿Qué lamenta Oliver? | Haberse dormido en el tren | Haber venido a Quebec | No haber comprado el gorro`,
  },

  // ---------------------------------------------------------------- 3 · Montreal: modales de pasado (should have, must have, can't have…)
  {
    id: 'montreal',
    st: {
      name: 'Montreal', es: 'Montreal', title: 'Modales de pasado', mi: 800, disc: 'Must have',
      fact: 'Montreal ocupa una isla del río San Lorenzo y debe su nombre al monte Royal, la colina que la domina. Bajo el centro hay una «ciudad subterránea» con más de 30 kilómetros de galerías para pasar el invierno sin pisar la calle, y cada verano acoge uno de los mayores festivales de jazz del mundo.',
    },
    words: `
      venue | local, recinto (de un evento) | 🏟️
      performance | actuación, función | 🎭
      cast | reparto | 🎬
      plot | argumento, trama | 🧵
      gig | concierto, bolo | 🎸
      sold out | agotado (entradas) | 🚫
      standing ovation | ovación en pie | 🙌
      street performer | artista callejero | 🤹
      fireworks | fuegos artificiales | 🎆
      line-up | cartel (de un festival) | 📋
      rehearsal | ensayo | 🎼
      masterpiece | obra maestra | 🖼️
      review | crítica, reseña | 📰
      lively | animado | 🎉
      stunning | impresionante | 🤩
      overrated | sobrevalorado | 🎈
      nightlife | vida nocturna | 🌃
      box office | taquilla | 🎟️`,
    say: `
      You should have booked the tickets earlier. | Deberías haber reservado las entradas antes.
      We shouldn't have stayed out so late. | No deberíamos habernos quedado hasta tan tarde.
      The cast got a standing ovation: it must have been amazing. | Ovacionaron al reparto en pie: debió de ser increíble.
      She can't have seen us; the venue was too crowded. | No puede habernos visto; el local estaba demasiado lleno.
      They might have gone to the fireworks. | Puede que hayan ido a los fuegos artificiales.
      We could have gone to the festival, but we decided to stay in. | Podríamos haber ido al festival, pero decidimos quedarnos en casa.
      You needn't have bought a ticket: the performance was free. | No hacía falta que compraras entrada: la actuación era gratis.
      He must have forgotten about the rehearsal. | Se habrá olvidado del ensayo.
      You could have told me the box office was closed! | ¡Podrías haberme dicho que la taquilla estaba cerrada!
      Who could have written such a bad review? | ¿Quién habrá escrito una crítica tan mala?
      I didn't need to queue because I had booked online. | No tuve que hacer cola porque había reservado por internet.
      The audience may not have understood the plot. | Puede que el público no entendiera el argumento.`,
    fill: `
      You [should have told/should had told/should told] me the gig was sold out! | ¡Deberías haberme dicho que no quedaban entradas para el concierto! | Para criticar algo que ya pasó: <b class="en">should have</b> + participio. Detrás de un modal, <b class="en">have</b> no cambia nunca: ni <b class="en">had</b> ni <b class="en">has</b>.
      The stage is empty: the band [must have finished/must finished/must to have finished]. | El escenario está vacío: el grupo debe de haber terminado. | Cuando estás casi seguro de lo que pasó: <b class="en">must have</b> + participio. Los modales nunca llevan <b class="en">to</b> detrás.
      He [can't have/must have/needn't have] taken the car: the keys are still here. | No puede haberse llevado el coche: las llaves siguen aquí. | Si la prueba dice que es imposible, <b class="en">can't have</b> + participio: es lo contrario de <b class="en">must have</b>.
      I'm not sure, but she [might have/must have/can't have] left it at the venue. | No estoy segura, pero puede que se lo dejara en el local. | <b class="en">I'm not sure</b> lo dice todo: es solo una posibilidad, así que <b class="en">might have</b> (o <b class="en">may have</b>, <b class="en">could have</b>).
      It was free! You [needn't have/mustn't have/didn't have] paid for the tickets. | ¡Era gratis! No hacía falta que pagaras las entradas. | <b class="en">Needn't have</b> + participio: lo hiciste, pero no hacía falta. <b class="en">Mustn't</b> es prohibir, y no vale para el pasado.
      We [could have/can have/could had] got better seats for the same price. | Podríamos haber conseguido mejores asientos por el mismo precio. | Una oportunidad que tuvimos y no aprovechamos: <b class="en">could have</b> + participio. <b class="en">Can</b> no se usa con <b class="en">have</b> en afirmativa.
      We [shouldn't have/didn't should have/shouldn't had] left before the end. | No deberíamos habernos ido antes del final. | Los modales se niegan solos, sin <b class="en">did</b>: <b class="en">shouldn't have</b> + participio. Sirve para arrepentirse de lo que uno hizo.
      I [didn't need to/needn't have/hadn't to] queue: I already had a ticket. | No tuve que hacer cola: ya tenía entrada. | <b class="en">Didn't need to</b> + infinitivo: no hacía falta (y no lo hice). <b class="en">Needn't have</b> pediría un participio: <b class="en">needn't have queued</b>.`,
    order: `
      You should have booked the tickets earlier. | had must
      They might have gone to the fireworks. | had went
      He must have forgotten about the rehearsal. | had has
      We shouldn't have stayed out so late. | had stay`,
    notes: [
      { t: 'Modal + have + participio', p: `<p>Los modales no tienen pasado propio. Para hablar de algo que ya pasó se les añade <b class="en">have</b> + participio, y <b class="en">have</b> se queda siempre igual, con cualquier persona.</p>
        <div class="forms">{should have gone|debería haber ido}{could have gone|podría haber ido}{might have gone|puede que haya ido}{must have gone|debe de haber ido}{can't have gone|no puede haber ido}{needn't have gone|no hacía falta que fuera}</div>
        <p>Al hablar, <b class="en">have</b> casi desaparece: <b class="en">should've</b>, <b class="en">must've</b>. Suena tan parecido a «of» que muchos nativos escriben mal «should of». Tú no.</p>
        <div class="chips">{I should've known.|Debería haberlo sabido.}{You must've been tired.|Debías de estar cansado.}</div>` },
      { t: 'Deducir sobre el pasado', p: `<p>En el B1 deducías sobre el presente (<b class="en">She must be tired</b>). Para el pasado, lo mismo con <b class="en">have</b> + participio, de más seguro a imposible:</p>
        <div class="chips col">{She must have missed the train.|Habrá perdido el tren (estoy casi seguro).}{She might have missed the train.|Puede que haya perdido el tren.}{She can't have missed the train.|No puede haber perdido el tren.}</div>
        <p>En español solemos decirlo con el futuro: «se habrá perdido», «habrá sido una obra maestra». En inglés el futuro no sirve para eso: se usa <b class="en">must have</b>. Y lo contrario de <b class="en">must have</b> es <b class="en">can't have</b> (o <b class="en">couldn't have</b>).</p>
        <div class="chips col">{It must have been a masterpiece.|Debió de ser una obra maestra.}{The line-up must have been stunning.|El cartel debió de ser impresionante.}</div>` },
      { t: 'Criticar y lamentar', p: `<p><b class="en">Should have</b> es para lo que estuvo mal hecho (o sin hacer); <b class="en">could have</b>, para lo que era posible y no se hizo, a veces como reproche.</p>
        <div class="chips col">{You should have called me.|Deberías haberme llamado.}{I shouldn't have said that.|No debería haber dicho eso.}{You could have helped!|¡Podrías haber ayudado!}</div>
        <p>Y dos que se confunden. <b class="en">Needn't have</b> + participio: lo hiciste y resultó innecesario. <b class="en">Didn't need to</b> + infinitivo: no hacía falta, y normalmente no lo hiciste.</p>
        <div class="chips col">{You needn't have come.|No hacía falta que vinieras (pero viniste).}{I didn't need to come.|No me hizo falta ir.}</div>` },
    ],
    dialog: `
      # La mañana después del festival
      @ Ethan, Chloe
      A: Where's my wallet? I must have left it at the venue last night. | ¿Dónde está mi cartera? Debí de dejármela anoche en el local.
      B: You can't have. You paid for the taxi on the way back, remember? | No puede ser. Pagaste el taxi a la vuelta, ¿te acuerdas?
      A: True. Then it might have fallen out of my pocket in the taxi. | Es verdad. Entonces puede que se me cayera del bolsillo en el taxi.
      B: You should have put it in your bag, as I told you. | Deberías haberla metido en la mochila, como te dije.
      A: I know. And we shouldn't have stayed until four. That last gig was overrated. | Ya. Y no deberíamos habernos quedado hasta las cuatro. El último concierto estaba sobrevalorado.
      B: Overrated? The crowd loved it! Wait… what's that in your shoe? | ¿Sobrevalorado? ¡Al público le encantó! Espera… ¿qué es eso que llevas en el zapato?
      A: My wallet! I must have hidden it there before the fireworks. | ¡Mi cartera! Debí de esconderla ahí antes de los fuegos artificiales.
      B: Great. So you needn't have woken me up at eight! | Genial. ¡Así que no hacía falta que me despertaras a las ocho!
      ? ¿Dónde estaba la cartera? | En su zapato | En el taxi | En el local del concierto
      ? ¿Por qué no pudo dejársela en el local? | Porque pagó el taxi después | Porque no la llevó | Porque la tenía Chloe
      ? ¿De qué se queja Chloe al final? | De que la despertó sin necesidad | De haber pagado el taxi | De haberse perdido el concierto`,
  },

  // ---------------------------------------------------------------- 4 · Ottawa: pasiva avanzada (is said to…, I was given…) y have / get something done
  {
    id: 'ottawa',
    st: {
      name: 'Ottawa', es: 'Ottawa', title: 'Pasiva avanzada y have something done', mi: 916, disc: 'Is said',
      fact: 'La reina Victoria eligió Ottawa como capital en 1857, en parte porque quedaba entre las dos grandes rivales, Toronto y Montreal. En los inviernos fríos, el canal Rideau se hiela y se convierte en una pista de patinaje de casi ocho kilómetros: hay quien va a trabajar patinando.',
    },
    words: `
      parliament | parlamento | 🏛️
      civil servant | funcionario | 🧑‍💼
      embassy | embajada | 🏳️
      council | ayuntamiento, consejo | 🏤
      grant | subvención, beca | 🎁
      policy | política (medida, norma) | 📑 | no es «policía»
      application | solicitud | 📝 | apply for: solicitar
      renew | renovar | 🔄
      fee | tasa, tarifa | 💳
      fine | multa | 🚓
      licence | permiso, carné | 🪪 | driving licence
      install | instalar | 🛠️
      deliver | entregar, repartir | 📦
      plumber | fontanero | 🚰
      locksmith | cerrajero | 🔐
      claim | afirmar, sostener | 📣
      issue | expedir, emitir | 🛂`,
    say: `
      It is said that the canal freezes every winter. | Se dice que el canal se hiela todos los inviernos.
      The mayor is said to be very popular. | Se dice que el alcalde es muy popular.
      The council is expected to approve the grant. | Se espera que el ayuntamiento apruebe la subvención.
      I was given a form and told to wait. | Me dieron un impreso y me dijeron que esperara.
      We were offered a tour of the parliament building. | Nos ofrecieron una visita al edificio del parlamento.
      I had my passport renewed last month. | Me renovaron el pasaporte el mes pasado.
      Where can I get my phone repaired? | ¿Dónde me pueden arreglar el móvil?
      She's having a new lock installed tomorrow. | Mañana le instalan una cerradura nueva.
      You should have your eyes tested. | Deberías ir a que te miren la vista.
      The application must be sent before the deadline. | La solicitud tiene que enviarse antes de que acabe el plazo.
      She was made to pay a fine. | La obligaron a pagar una multa.
      I'm going to have my hair cut this afternoon. | Voy a cortarme el pelo esta tarde.`,
    fill: `
      I don't do it myself: I [have my hair cut/cut my hair/have cut my hair] in town. | No lo hago yo: me corto el pelo en el centro. | Si te lo hace otro, es <b class="en">have</b> + cosa + participio. <b class="en">I cut my hair</b> significa que coges tú las tijeras, y <b class="en">I have cut my hair</b> es «me lo he cortado yo».
      It [is said/is told/is saying] that this is the best museum in the country. | Se dice que este es el mejor museo del país. | «Se dice que…» es <b class="en">It is said that…</b>, en pasiva. <b class="en">Tell</b> necesita a quién se le dice, y aquí no hay nadie.
      The mayor is said [to be/that he is/being] ill. | Se dice que el alcalde está enfermo. | Cuando la persona va delante, la frase sigue con <b class="en">to</b> + infinitivo: <b class="en">He is said to be…</b> Con <b class="en">that</b> hay que empezar por <b class="en">It is said that he is…</b>
      He is believed [to have left/to leave/that he left] Canada last week. | Se cree que salió de Canadá la semana pasada. | Si lo que se cuenta es anterior (salió la semana pasada), el infinitivo es de pasado: <b class="en">to have</b> + participio.
      I [was given/gave me/was gave] the wrong form at the embassy. | En la embajada me dieron el impreso equivocado. | Nuestro «me dieron» se dice con la persona como sujeto de la pasiva: <b class="en">I was given</b>. Y en pasiva va el participio, <b class="en">given</b>.
      We need to get the car [repaired/repair/to repair] before Friday. | Tenemos que llevar el coche a arreglar antes del viernes. | <b class="en">Get</b> + cosa + participio es lo mismo que <b class="en">have</b> + cosa + participio, en más coloquial: que otro lo haga por ti.
      She was made [to pay/pay/paying] a fine. | La obligaron a pagar una multa. | En activa, <b class="en">make</b> va sin <b class="en">to</b>: <b class="en">They made her pay</b>. En pasiva, el <b class="en">to</b> vuelve: <b class="en">She was made to pay</b>.
      My passport [is being renewed/is renewing/is been renewed], so I can't travel yet. | Me están renovando el pasaporte, así que aún no puedo viajar. | Pasiva en continuo: <b class="en">is being</b> + participio. El pasaporte no renueva nada: se lo renuevan.`,
    order: `
      I had my passport renewed last month. | was renew
      Where can I get my phone repaired? | repair to
      The mayor is said to be very popular. | that says
      I was given a form and told to wait. | gave me`,
    notes: [
      { t: 'Se dice que…: It is said that / He is said to', p: `<p>Para contar lo que se dice, se cree o se espera sin decir quién, el inglés usa la pasiva, y de dos maneras. La primera empieza por <b class="en">it</b>; la segunda, más elegante, por la persona o la cosa, y sigue con <b class="en">to</b> + infinitivo.</p>
        <div class="chips col">{It is said that he is very rich.|Se dice que es muy rico.}{He is said to be very rich.|Se dice que es muy rico.}{She is expected to win.|Se espera que gane.}{He is believed to have left.|Se cree que se ha ido.}</div>
        <p>Funciona con <b class="en">say</b>, <b class="en">believe</b>, <b class="en">think</b>, <b class="en">know</b>, <b class="en">expect</b>, <b class="en">report</b> y <b class="en">claim</b>. Es el estilo de las noticias. Lo que no existe es el «se» español: nada de «it says that».</p>
        <div class="chips col">{It is claimed that taxes will fall.|Se afirma que los impuestos bajarán.}{The policy is expected to change.|Se espera que la norma cambie.}</div>` },
      { t: 'Me dieron, me dijeron: la persona como sujeto', p: `<p>Con los verbos que llevan dos complementos (<b class="en">give</b>, <b class="en">offer</b>, <b class="en">tell</b>, <b class="en">send</b>, <b class="en">show</b>, <b class="en">pay</b>, <b class="en">promise</b>, <b class="en">teach</b>), el inglés prefiere hacer sujeto a la <b>persona</b>. Donde nosotros decimos «me dieron», ellos dicen «yo fui dado»:</p>
        <div class="chips col">{They gave me a form.|Me dieron un impreso.}{I was given a form.|Me dieron un impreso.}{We were told to wait.|Nos dijeron que esperáramos.}{She was offered the job.|Le ofrecieron el trabajo.}</div>
        <p>Y un detalle de examen: <b class="en">make</b> y <b class="en">see</b> recuperan el <b class="en">to</b> en pasiva.</p>
        <div class="chips col">{He was made to pay the fee.|Lo obligaron a pagar la tasa.}{We were sent to headquarters.|Nos mandaron a la sede central.}{I was issued a new licence.|Me expidieron un carné nuevo.}</div>` },
      { t: 'Have something done: que te lo hagan', p: `<p>En español decimos «me corté el pelo» o «arreglé el coche» aunque lo hiciera otro. El inglés lo distingue siempre: si lo hace un profesional, es <b class="en">have</b> + cosa + participio. <b class="en">Get</b> vale igual y es más coloquial.</p>
        <div class="chips col">{I cut my hair.|Me corté el pelo (yo mismo).}{I had my hair cut.|Me corté el pelo (en la peluquería).}{I'm having the car repaired.|Me están arreglando el coche.}{I can't repair it myself.|No sé arreglarlo yo.}{Where did you get that done?|¿Dónde te lo hicieron?}</div>
        <p><b class="en">Have</b> se conjuga en el tiempo que haga falta, y pregunta y niega con <b class="en">do</b>:</p>
        <div class="chips col">{We had the lock changed by a locksmith.|Un cerrajero nos cambió la cerradura.}{We had the shower fixed by a plumber.|Un fontanero nos arregló la ducha.}{Did you have the heating fixed?|¿Os arreglaron la calefacción?}</div>` },
    ],
    dialog: `
      # Un pasaporte con prisas
      @ Nathan, Sophie
      A: Good morning. I need to have my passport renewed. I was told to come here. | Buenos días. Necesito renovar el pasaporte. Me dijeron que viniera aquí.
      B: Have you had your photos taken? They must be less than six months old. | ¿Se ha hecho ya las fotos? Tienen que tener menos de seis meses.
      A: Yes, I had them done yesterday. And I was given this form at the entrance. | Sí, me las hice ayer. Y en la entrada me dieron este impreso.
      B: Thank you. The fee is paid over there, and the passport is delivered to your home. | Gracias. La tasa se paga allí, y el pasaporte se lo envían a casa.
      A: How long will it take? It's said to be quicker now. | ¿Cuánto tardará? Dicen que ahora va más rápido.
      B: It's supposed to take ten days. But don't book any flights yet! | En teoría son diez días. ¡Pero no reserve vuelos todavía!
      A: I was afraid you'd say that. I'm getting married abroad in two weeks. | Me temía que dijera eso. Me caso en el extranjero dentro de dos semanas.
      B: Then I'd have the wedding moved, just in case. | Pues yo que usted cambiaría la fecha de la boda, por si acaso.
      ? ¿A qué ha ido Nathan? | A renovar el pasaporte | A pagar una multa | A pedir trabajo
      ? ¿Cómo recibirá el pasaporte? | Se lo envían a casa | Tiene que volver a recogerlo | Se lo dan en el momento
      ? ¿Por qué tiene prisa? | Se casa en el extranjero en dos semanas | Se va de vacaciones mañana | Ha perdido el pasaporte`,
  },

  // ---------------------------------------------------------------- 5 · Toronto: verbos para contar lo que otro dijo (suggest + -ing, refuse to, warn somebody to…)
  {
    id: 'toronto',
    st: {
      name: 'Toronto', es: 'Toronto', title: 'Contar lo que otro dijo', mi: 1193, disc: 'Suggest',
      fact: 'Toronto es la ciudad más grande de Canadá, aunque la capital sea Ottawa. Casi la mitad de sus habitantes ha nacido en otro país y en sus calles se hablan más de 150 idiomas. Su torre CN, de 553 metros, fue durante más de treinta años la torre más alta del mundo.',
    },
    words: `
      urge | instar, pedir con insistencia | 📣 | urge somebody to
      congratulate | felicitar | 🎉 | congratulate sb on
      object | oponerse | 🙅‍♂️ | object to + -ing | VERB
      threaten | amenazar | 😠
      persuade | convencer | 🧲
      accuse | acusar | 👉 | accuse somebody of
      blame | culpar | 🫵 | blame somebody for
      refuse | negarse | ✋ | | VERB
      insist | insistir | 📢 | insist on
      shareholder | accionista | 📊
      profit | beneficio, ganancia | 💹
      loss | pérdida | 📉
      merger | fusión (de empresas) | 🤝
      revenue | ingresos (de una empresa) | 💰
      press release | nota de prensa | 🗞️
      spokesperson | portavoz | 🎙️
      statement | declaración, comunicado | 📃
      go bankrupt | quebrar, ir a la quiebra | 💥`,
    say: `
      He admitted making a mistake with the figures. | Admitió haber cometido un error con las cifras.
      He suggested selling the company. | Propuso vender la empresa.
      The bank urged us to wait until Monday. | El banco nos instó a esperar hasta el lunes.
      They refused to sign the statement. | Se negaron a firmar el comunicado.
      The spokesperson promised to send a press release. | La portavoz prometió enviar una nota de prensa.
      They threatened to close the factory. | Amenazaron con cerrar la fábrica.
      Everyone congratulated her on the revenue figures. | Todos la felicitaron por las cifras de ingresos.
      She persuaded the shareholders to accept the merger. | Convenció a los accionistas de que aceptaran la fusión.
      They accused him of hiding the losses. | Lo acusaron de ocultar las pérdidas.
      Remind me to call the bank tomorrow. | Recuérdame que llame al banco mañana.
      They blamed the manager for the losses. | Culparon al director de las pérdidas.
      The company went bankrupt after two years of losses. | La empresa quebró tras dos años de pérdidas.`,
    fill: `
      He suggested [going/me to go/to go] by taxi. | Propuso ir en taxi. | <b class="en">Suggest</b> va con <b class="en">-ing</b> o con <b class="en">that</b> + frase. Nunca con persona + <b class="en">to</b>: «he suggested me to go» es el error más repetido del nivel.
      Nobody objected [to selling/to sell/selling] the old offices. | Nadie se opuso a vender las oficinas antiguas. | «Oponerse a» es <b class="en">object to</b>, y ese <b class="en">to</b> es una preposición: detrás va <b class="en">-ing</b>, no un infinitivo.
      She warned us [not to invest/don't invest/not invest] all our money. | Nos advirtió que no invirtiéramos todo el dinero. | <b class="en">Warn</b> + persona + <b class="en">to</b> + infinitivo; para negar, <b class="en">not</b> delante de <b class="en">to</b>. Nuestro «que no invirtiéramos» se queda en un infinitivo.
      They accused her [of lying/to lie/for lying] to the shareholders. | La acusaron de mentir a los accionistas. | <b class="en">Accuse</b> + persona + <b class="en">of</b> + <b class="en">-ing</b>. Detrás de una preposición, el verbo va siempre en <b class="en">-ing</b>.
      He apologised [for losing/to lose/of losing] the documents. | Se disculpó por haber perdido los documentos. | Uno se disculpa <b class="en">for</b> algo: <b class="en">apologise for</b> + <b class="en">-ing</b>.
      The manager threatened [to leave/leaving/with leaving] the company. | El director amenazó con dejar la empresa. | Decimos «amenazar con», pero en inglés es <b class="en">threaten to</b> + infinitivo, sin <b class="en">with</b>. Igual que <b class="en">promise</b>, <b class="en">offer</b> y <b class="en">refuse</b>.
      She insisted [on seeing/to see/in seeing] the figures. | Insistió en ver las cifras. | «Insistir en» es <b class="en">insist on</b> + <b class="en">-ing</b>: la preposición cambia, y con ella la forma del verbo.
      He explained [to us/us/at us] why profits had fallen. | Nos explicó por qué habían bajado los beneficios. | <b class="en">Explain</b> y <b class="en">say</b> necesitan <b class="en">to</b> delante de la persona: <b class="en">explain to us</b>. «Explain me» no existe.`,
    order: `
      He suggested selling the company. | to sell
      They threatened to close the factory. | closing with
      Remind me to call the bank tomorrow. | remember that
      They accused him of hiding the losses. | to hide`,
    notes: [
      { t: 'Verbo + -ing: admit, deny, suggest', p: `<p>Con <b class="en">say</b> y <b class="en">tell</b> repites las palabras del otro. Con verbos más precisos resumes <b>lo que hizo al hablar</b>: reconocer, negar, proponer… Cada uno tiene su estructura, y hay que aprendérsela con él. Estos tres van con <b class="en">-ing</b>:</p>
        <div class="chips col">{He admitted lying.|Admitió haber mentido.}{She denied taking the money.|Negó haber cogido el dinero.}{I suggested going by train.|Propuse ir en tren.}</div>
        <p><b class="en">Suggest</b> admite también <b class="en">that</b> + frase, pero jamás persona + <b class="en">to</b>. Nuestro «me sugirió que fuera» empuja al error.</p>
        <div class="chips col">{He suggested that I go by train.|Me sugirió que fuera en tren.}</div>` },
      { t: 'Verbo + to, y verbo + persona + to', p: `<p>Un grupo va seguido de <b class="en">to</b> + infinitivo: <b class="en">offer</b>, <b class="en">refuse</b>, <b class="en">promise</b>, <b class="en">threaten</b>, <b class="en">agree</b>.</p>
        <div class="chips">{She offered to help.|Se ofreció a ayudar.}{He refused to pay.|Se negó a pagar.}{They promised not to lie.|Prometieron no mentir.}</div>
        <p>Otro grupo necesita en medio a la persona: <b class="en">advise</b>, <b class="en">warn</b>, <b class="en">remind</b>, <b class="en">persuade</b>, <b class="en">urge</b>, <b class="en">encourage</b>. Donde el español pone «que» + subjuntivo, el inglés pone un infinitivo; y para negar, <b class="en">not to</b>.</p>
        <div class="chips">{He advised me to wait.|Me aconsejó que esperara.}{She warned us not to lose it.|Nos advirtió que no lo perdiéramos.}{Remind me to pay.|Recuérdame que pague.}</div>
        <p><b class="en">Remind</b> es hacer que <b>otro</b> se acuerde; <b class="en">remember</b>, acordarse uno mismo.</p>` },
      { t: 'Verbo + preposición + -ing', p: `<p>El tercer grupo lleva una preposición fija, y detrás de ella el verbo va en <b class="en">-ing</b>. Las preposiciones no coinciden con las nuestras: se acusa <b class="en">of</b>, se disculpa uno <b class="en">for</b>, se insiste y se felicita <b class="en">on</b>, y uno se opone <b class="en">to</b>.</p>
        <div class="forms">{accuse somebody of lying|acusar a alguien de mentir}{apologise for being late|disculparse por llegar tarde}{insist on paying|insistir en pagar}{blame somebody for the delay|culpar a alguien del retraso}{congratulate somebody on winning|felicitar a alguien por ganar}{object to paying|oponerse a pagar}</div>
        <div class="chips col">{She apologised for losing the keys.|Se disculpó por haber perdido las llaves.}{Don't blame me for your mistakes.|No me eches la culpa de tus errores.}</div>` },
    ],
    dialog: `
      # Rumores en la oficina
      @ Victor, Rachel
      A: Have you seen the headline? They're accusing our boss of trying to hide the losses. | ¿Has visto el titular? Acusan a nuestro jefe de intentar ocultar las pérdidas.
      B: I know. He denied knowing anything at this morning's meeting. | Ya. En la reunión de esta mañana negó saber nada.
      A: And the shareholders? | ¿Y los accionistas?
      B: They threatened to sell unless he explains the figures by Friday. | Han amenazado con vender si no explica las cifras antes del viernes.
      A: I warned him not to sign that merger. He refused to listen. | Le advertí que no firmara esa fusión. No quiso escucharme.
      B: Well, the spokesperson has promised to make a statement at five. | Bueno, la portavoz ha prometido hacer una declaración a las cinco.
      A: I suggest watching it from the café. It could be our last day here! | Propongo que la veamos desde la cafetería. ¡Puede ser nuestro último día aquí!
      B: Only if you insist on paying. | Solo si insistes en pagar tú.
      ? ¿De qué acusan al jefe? | De intentar ocultar las pérdidas | De robar dinero | De mentir a la prensa
      ? ¿Qué han amenazado con hacer los accionistas? | Vender | Cerrar la empresa | Despedir a la portavoz
      ? ¿Qué propone Victor? | Ver la declaración desde la cafetería | Irse a casa | Hablar con el jefe`,
  },

  // ---------------------------------------------------------------- 6 · Niagara Falls: conectores de contraste, causa, consecuencia y finalidad
  {
    id: 'niagara',
    st: {
      name: 'Niagara Falls', es: 'Cataratas del Niágara', title: 'Conectores: contraste, causa y fin', mi: 1275, disc: 'Although',
      fact: 'Las cataratas del Niágara son tres saltos entre Canadá y Estados Unidos; el mayor, el de la Herradura, cae casi entero del lado canadiense. En 1901, una maestra de 63 años, Annie Edson Taylor, fue la primera persona que se lanzó por ellas dentro de un barril… y vivió para contarlo.',
    },
    words: `
      despite | a pesar de | 🤷‍♀️
      in spite of | a pesar de | 💪
      even though | aunque, a pesar de que | 🌦️
      whereas | mientras que | ⚖️
      therefore | por lo tanto | ➡️
      due to | debido a | 🧩
      as a result | como consecuencia | 🎯
      in order to | para, con el fin de | 🏹
      so that | para que | 🔦
      gorge | desfiladero, garganta | 🏞️
      viewpoint | mirador | 🔭
      mist | neblina, bruma | 🌫️
      current | corriente | 🌀
      dam | presa | 🧱
      power station | central eléctrica | 🏭
      breathtaking | que quita el aliento | 😮
      sightseeing | turismo, visitas | 📸
      tourist trap | trampa para turistas | 🪤`,
    say: `
      Although it was cold, we went sightseeing. | Aunque hacía frío, fuimos a hacer turismo.
      Despite the mist, we could see the falls. | A pesar de la neblina, pudimos ver las cataratas.
      In spite of being tired, she walked up to the viewpoint. | A pesar de estar cansada, subió andando hasta el mirador.
      Even though it's a tourist trap, the view is breathtaking. | Aunque es una trampa para turistas, la vista quita el aliento.
      The tickets were expensive. However, it was worth it. | Las entradas eran caras. Sin embargo, mereció la pena.
      The Canadian side is busy, whereas the other side is quieter. | El lado canadiense está lleno de gente, mientras que el otro es más tranquilo.
      The tour was cancelled due to the strong current. | Cancelaron la excursión debido a la fuerte corriente.
      It rained all night. As a result, the path was closed. | Llovió toda la noche. Como consecuencia, cerraron el sendero.
      The mist was very thick. Therefore, all boats were cancelled. | La neblina era muy densa. Por lo tanto, se cancelaron todos los barcos.
      We got up early in order to avoid the crowds. | Madrugamos para evitar las aglomeraciones.
      Wear a raincoat so that you don't get soaked. | Ponte un chubasquero para no empaparte.
      I came here to see the gorge, not to go shopping. | He venido a ver el desfiladero, no a ir de compras.`,
    fill: `
      [Although/Despite/In spite] the hotel was full, they found us a room. | Aunque el hotel estaba lleno, nos encontraron una habitación. | Detrás viene una frase entera, con sujeto y verbo (<b class="en">the hotel was full</b>): eso pide <b class="en">although</b>. <b class="en">Despite</b> solo admite un nombre o un <b class="en">-ing</b>.
      [Despite/Although/However] the crowds, we had a great day. | A pesar de las aglomeraciones, pasamos un día estupendo. | Detrás solo hay un nombre (<b class="en">the crowds</b>), sin verbo: es <b class="en">despite</b>. <b class="en">However</b> va en una frase aparte, seguido de coma.
      In spite [of/—/to] the noise, I slept well. | A pesar del ruido, dormí bien. | <b class="en">In spite</b> lleva siempre <b class="en">of</b>; <b class="en">despite</b>, nunca. Mezclarlos («despite of») es el error clásico.
      Despite [being/to be/was] seasick, he enjoyed the boat trip. | A pesar de marearse, disfrutó del paseo en barco. | Si detrás de <b class="en">despite</b> o <b class="en">in spite of</b> quieres un verbo, va en <b class="en">-ing</b>, como detrás de cualquier preposición.
      We left early [so that/for/in order to] the children could rest. | Nos fuimos pronto para que los niños pudieran descansar. | «Para que» + otro sujeto es <b class="en">so that</b> + sujeto + <b class="en">can / could</b>. <b class="en">In order to</b> solo vale si quien actúa es el mismo.
      I went to the power station [to see/for see/for to see] how it works. | Fui a la central eléctrica para ver cómo funciona. | «Para» + verbo es <b class="en">to</b> + infinitivo, a secas. <b class="en">For</b> no va nunca delante de un infinitivo.
      The road was closed [because of/because/due] the snow. | La carretera estaba cerrada por la nieve. | Delante de un nombre, <b class="en">because of</b> o <b class="en">due to</b>, con sus dos palabras. <b class="en">Because</b> a secas necesita una frase: <b class="en">because it was snowing</b>.
      I love the mountains, [whereas/despite/therefore] my wife prefers the sea. | A mí me encanta la montaña, mientras que mi mujer prefiere el mar. | Para comparar dos cosas distintas, <b class="en">whereas</b> («mientras que»). <b class="en">Therefore</b> saca una consecuencia, y aquí no la hay.`,
    order: `
      Although it was cold, we went sightseeing. | despite of | We went sightseeing although it was cold.
      Despite the mist, we could see the falls. | although of | We could see the falls despite the mist.
      Wear a raincoat so that you don't get soaked. | for to
      The tour was cancelled due to the strong current. | for by`,
    notes: [
      { t: 'Although y despite: la misma idea, otra estructura', p: `<p>Los dos significan «aunque» o «a pesar de», pero no se construyen igual. <b class="en">Although</b>, <b class="en">even though</b> (más fuerte) y <b class="en">though</b> llevan una <b>frase</b> con sujeto y verbo. <b class="en">Despite</b> e <b class="en">in spite of</b> llevan un <b>nombre</b> o un verbo en <b class="en">-ing</b>.</p>
        <div class="chips col">{Although it was raining, we went out.|Aunque llovía, salimos.}{Despite the rain, we went out.|A pesar de la lluvia, salimos.}{In spite of being ill, he came.|A pesar de estar enfermo, vino.}{despite the fact that it was late|a pesar de que era tarde}</div>
        <p><b class="en">However</b> («sin embargo») une dos frases separadas por un punto. <b class="en">Whereas</b> y <b class="en">while</b> comparan dos cosas.</p>
        <div class="chips col">{It was late. However, we stayed.|Era tarde. Sin embargo, nos quedamos.}{I like tea, whereas he prefers coffee.|A mí me gusta el té, mientras que él prefiere el café.}</div>` },
      { t: 'Causa y consecuencia', p: `<p>La misma diferencia de antes: <b class="en">because</b> lleva una frase; <b class="en">because of</b> y <b class="en">due to</b> (más formal), un nombre.</p>
        <div class="chips">{because it was snowing|porque nevaba}{because of the snow|por la nieve}{due to the bad weather|debido al mal tiempo}</div>
        <p>Para la consecuencia, al hablar basta <b class="en">so</b>. Por escrito quedan mejor <b class="en">therefore</b> y <b class="en">as a result</b>, que empiezan frase nueva y llevan coma.</p>
        <div class="chips col">{Therefore, the road was closed.|Por lo tanto, cerraron la carretera.}{As a result, we arrived late.|Como consecuencia, llegamos tarde.}</div>` },
      { t: 'Finalidad: to, in order to, so that', p: `<p>«Para» + infinitivo es simplemente <b class="en">to</b>. Nada de «for to» ni de «for see». <b class="en">In order to</b> dice lo mismo en más formal, y es la forma normal de negar: <b class="en">in order not to</b>.</p>
        <div class="chips col">{I called to book a table.|Llamé para reservar mesa.}{The dam was built to produce energy.|La presa se construyó para producir energía.}{in order not to be late|para no llegar tarde}</div>
        <p>«Para que» + otra persona es <b class="en">so that</b> + sujeto + <b class="en">can</b>, <b class="en">will</b>, <b class="en">could</b> o <b class="en">would</b>:</p>
        <div class="chips col">{so that everyone can see|para que todos puedan ver}{I spoke slowly so that he would understand.|Hablé despacio para que me entendiera.}</div>
        <p><b class="en">For</b> sí va con un nombre (<b class="en">for a meeting</b>) o para decir para qué sirve una cosa (<b class="en">It's for cutting bread</b>).</p>` },
    ],
    dialog: `
      # Empapados en las cataratas
      @ Andrew, Megan
      A: Despite the raincoat, I'm completely soaked! | A pesar del chubasquero, ¡estoy empapado!
      B: Me too. However, it was worth it. The view from the boat was breathtaking. | Yo también. Pero ha merecido la pena. La vista desde el barco quitaba el aliento.
      A: True, although I could hardly see anything because of the mist. | Es verdad, aunque yo casi no veía nada por la neblina.
      B: You should have stood at the front, as I did, in order to get good photos. | Deberías haberte puesto delante, como yo, para sacar buenas fotos.
      A: I stayed at the back so that my camera wouldn't get wet. | Me quedé atrás para que no se me mojara la cámara.
      B: And did it work? | ¿Y funcionó?
      A: No. It got wet anyway. As a result, I have no photos at all. | No. Se mojó igualmente. Como consecuencia, no tengo ni una foto.
      B: Never mind. Even though you didn't see much, at least you got a free shower! | No pasa nada. Aunque no vieras gran cosa, ¡al menos te has duchado gratis!
      ? ¿Por qué Andrew casi no veía nada? | Por la neblina | Porque era de noche | Porque había mucha gente
      ? ¿Para qué se quedó atrás? | Para que no se le mojara la cámara | Para sacar mejores fotos | Porque estaba mareado
      ? ¿Cuántas fotos tiene Andrew? | Ninguna | Muchas y muy buenas | Solo las del barco`,
  },

  // ---------------------------------------------------------------- 7 · Sudbury: phrasal verbs (II), los de tres partes y los de nivel B2
  {
    id: 'sudbury',
    st: {
      name: 'Sudbury', es: 'Sudbury', title: 'Phrasal verbs (II): los de tres partes', mi: 1620, disc: 'Come up',
      fact: 'Sudbury se asienta en el cráter que abrió un meteorito hace unos 1800 millones de años, uno de los mayores de la Tierra: de ahí viene su riqueza en níquel. En 1971 y 1972, astronautas del programa Apolo vinieron aquí a estudiar las rocas que deja un impacto así antes de viajar a la Luna.',
    },
    words: `
      come up with | ocurrírsele, idear | 💡 | came · come
      look forward to | tener muchas ganas de | 🤩 | + -ing
      put up with | aguantar, soportar | 😤
      get on with | llevarse bien con | 🤝
      get away with | librarse, salirse con la suya | 😏
      catch up with | alcanzar, ponerse al día con | 🏃‍♀️ | caught · caught
      cut down on | reducir (el consumo de) | ✂️
      look up to | admirar, respetar | 🌟
      make up for | compensar | ⚖️
      turn out | resultar (ser) | 🎲
      carry out | llevar a cabo | 🧪
      set up | montar, fundar (una empresa) | 🏗️
      bring up | sacar (un tema) | 🗣️ | también: criar
      put off | aplazar | 📆
      call off | cancelar, suspender | ❌
      lay off | despedir (por recortes) | 📦 | laid · laid
      shift | turno (de trabajo) | 🕘
      strike | huelga | 🪧`,
    say: `
      She came up with a brilliant idea to save the mine. | Se le ocurrió una idea brillante para salvar la mina.
      I'm looking forward to starting my new job. | Tengo muchas ganas de empezar en mi nuevo trabajo.
      I can't put up with the night shift any longer. | Ya no aguanto más el turno de noche.
      Do you get on with your colleagues? | ¿Te llevas bien con tus compañeros?
      He won't get away with it this time. | Esta vez no se va a librar.
      You go ahead; I'll catch up with you later. | Ve tirando tú; luego te alcanzo.
      Nothing can make up for the time we lost. | Nada puede compensar el tiempo que perdimos.
      The strike was called off at the last minute. | La huelga se desconvocó en el último momento.
      Engineers are carrying out tests in the old mine. | Los ingenieros están haciendo pruebas en la antigua mina.
      It turned out that the machine had broken down. | Resultó que la máquina se había averiado.
      The mine is going to lay off two hundred workers. | La mina va a despedir a doscientos trabajadores.
      Don't bring up the subject of money at lunch. | No saques el tema del dinero en la comida.`,
    fill: `
      I'm looking forward to [meeting/meet/to meet] the new team. | Tengo ganas de conocer al nuevo equipo. | Aquí <b class="en">to</b> es una preposición, no la marca del infinitivo; por eso el verbo va en <b class="en">-ing</b>: <b class="en">looking forward to meeting</b>.
      I can't put up [with/—/to] this noise any more. | No aguanto más este ruido. | <b class="en">Put up with</b> tiene tres partes y hacen falta las tres: sin <b class="en">with</b> ya no significa «aguantar».
      They came up [with/to/for] a plan to reopen the factory. | Se les ocurrió un plan para reabrir la fábrica. | «Ocurrírsele a uno algo» es <b class="en">come up with</b> algo. El orden es el contrario del español: la persona es el sujeto.
      The meeting? They've put [it off/off it/it away] until Monday. | ¿La reunión? La han aplazado hasta el lunes. | <b class="en">Put off</b> (aplazar) es separable, y con un pronombre el orden es obligatorio: el pronombre va en medio. <b class="en">Put away</b> es guardar.
      You should cut down [on/of/in] coffee: six cups is too much. | Deberías tomar menos café: seis tazas son demasiadas. | Reducir lo que uno come, bebe o gasta: <b class="en">cut down on</b> + la cosa.
      She lied to her boss and got [away with/out with/up with] it. | Mintió a su jefe y se salió con la suya. | <b class="en">Get away with</b> algo: hacer algo mal y librarse del castigo.
      The job turned [out/up/off] to be harder than I expected. | El trabajo resultó ser más duro de lo que esperaba. | <b class="en">Turn out</b> + <b class="en">to be</b> es «resultar ser». <b class="en">Turn up</b> es aparecer o subir el volumen, y <b class="en">turn off</b>, apagar.
      I worked all weekend to make up [for/—/to] the days I missed. | Trabajé todo el fin de semana para compensar los días que falté. | Compensar algo es <b class="en">make up for</b> algo. Sin <b class="en">for</b>, <b class="en">make up</b> es inventarse algo o hacer las paces.`,
    order: `
      Do you get on with your colleagues? | at to
      He won't get away with it this time. | of off
      Nothing can make up for the time we lost. | by to
      I'm looking forward to starting my new job. | start for`,
    notes: [
      { t: 'Tres partes que no se separan', p: `<p>Muchos phrasal verbs de este nivel tienen <b>tres</b> piezas: verbo + partícula + preposición. La buena noticia es que no se separan nunca: el complemento va siempre al final, aunque sea un pronombre.</p>
        <div class="forms">{come up with|ocurrírsele, idear}{put up with|aguantar, soportar}{get on with|llevarse bien con}{get away with|librarse, salirse con la suya}{catch up with|alcanzar, ponerse al día con}{cut down on|reducir (el consumo de)}{look up to|admirar, respetar}{make up for|compensar}</div>
        <div class="chips col">{I can't put up with it.|No lo aguanto.}{She came up with a solution.|Se le ocurrió una solución.}{I've always looked up to her.|Siempre la he admirado.}</div>
        <p>No intentes traducirlos pieza a pieza: apréndelos enteros, como una sola palabra.</p>` },
      { t: 'Look forward to + -ing', p: `<p>Es el phrasal verb más útil para cerrar un correo, y el que más falla. El <b class="en">to</b> del final es una <b>preposición</b>, y detrás de una preposición va un nombre o un verbo en <b class="en">-ing</b>.</p>
        <div class="chips col">{I'm looking forward to seeing you.|Tengo muchas ganas de verte.}{We're looking forward to the holidays.|Tenemos ganas de que lleguen las vacaciones.}{I look forward to hearing from you.|Quedo a la espera de sus noticias.}</div>
        <p>En continuo (<b class="en">I'm looking forward</b>) es más cercano; en presente simple (<b class="en">I look forward</b>), más formal: es la despedida típica de una carta.</p>` },
      { t: 'Los que se separan: put it off, call it off', p: `<p>Los de dos partes con complemento (<b class="en">put off</b>, <b class="en">call off</b>, <b class="en">set up</b>, <b class="en">bring up</b>, <b class="en">carry out</b>) dejan el nombre delante o detrás de la partícula. Pero si es un <b>pronombre</b>, va obligatoriamente en medio.</p>
        <div class="chips col">{They called off the strike.|Desconvocaron la huelga.}{They called the strike off.|Desconvocaron la huelga.}{They called it off.|La desconvocaron.}</div>
        <p>Otros no llevan complemento:</p>
        <div class="chips col">{The bus has broken down.|El autobús se ha averiado.}{It turned out to be true.|Resultó ser verdad.}</div>
        <p>Casi todos tienen un gemelo formal de origen latino, que a ti te resultará más fácil: <b class="en">put off</b> es <b class="en">postpone</b> y <b class="en">call off</b> es <b class="en">cancel</b>. Al hablar, el phrasal verb suena mucho más natural.</p>` },
    ],
    dialog: `
      # Cambio de turno en la mina
      @ Frank, Diane
      A: The machine has broken down again. That's the third time this week! | La máquina se ha vuelto a averiar. ¡Ya van tres veces esta semana!
      B: I know. They keep putting off the repairs. I can't put up with it any longer. | Ya. No paran de aplazar la reparación. Yo ya no lo aguanto más.
      A: Did you bring it up at the meeting? | ¿Sacaste el tema en la reunión?
      B: I tried, but the meeting was called off. It turns out the boss is away. | Lo intenté, pero cancelaron la reunión. Resulta que el jefe está fuera.
      A: Typical. We'll have to come up with something ourselves. | Lo de siempre. Tendremos que idear algo nosotros.
      B: I already have. I've set up a meeting with the engineers for tomorrow. | Ya lo he hecho. He montado una reunión con los ingenieros para mañana.
      A: I've always looked up to you, Diane. I'm looking forward to seeing their faces! | Siempre te he admirado, Diane. ¡Qué ganas tengo de verles la cara!
      B: Don't thank me yet. You're the one who has to do the talking. | No me des las gracias todavía. El que tiene que hablar eres tú.
      ? ¿Qué problema hay? | La máquina se ha averiado otra vez | Hay huelga | Han cerrado la mina
      ? ¿Por qué no se habló del tema en la reunión? | Porque la cancelaron | Porque Diane no fue | Porque nadie se atrevió
      ? ¿Qué ha hecho Diane? | Montar una reunión con los ingenieros | Arreglar la máquina ella misma | Dejar el trabajo`,
  },

  // ---------------------------------------------------------------- 8 · Winnipeg: colocaciones (make / do / take / have) y preposiciones que no se traducen
  {
    id: 'winnipeg',
    st: {
      name: 'Winnipeg', es: 'Winnipeg', title: 'Colocaciones y preposiciones', mi: 2575, disc: 'Depend on',
      fact: 'Winnipeg queda casi en el centro de Norteamérica, lejísimos de cualquier mar, y es una de las grandes ciudades más frías del mundo: en enero la media ronda los 16 grados bajo cero. Una osa llamada Winnipeg en su honor acabó en el zoo de Londres y dio nombre al osito Winnie the Pooh.',
    },
    words: `
      make a decision | tomar una decisión | ✅
      make an effort | hacer un esfuerzo | 💪
      make progress | avanzar, progresar | 📈
      make up your mind | decidirse | 🧠
      do research | investigar | 🔬
      do your best | hacer todo lo posible | 🥇
      do a favour | hacer un favor | 🙏
      take a risk | correr un riesgo | 🎲
      take advantage of | aprovechar | 🎯
      take into account | tener en cuenta | 🧮
      take part in | participar en | 🙋
      have a look | echar un vistazo | 👀
      depend on | depender de | 🔗
      consist of | constar de, consistir en | 🧩
      succeed in | conseguir, lograr | 🏆 | + -ing
      aware of | consciente de | 👁️
      responsible for | responsable de | 🧑‍💼
      married to | casado con | 💍`,
    say: `
      We need to make a decision before Friday. | Tenemos que tomar una decisión antes del viernes.
      Could you do me a favour? | ¿Me haces un favor?
      She's doing research on polar bears. | Está investigando sobre los osos polares.
      It depends on the weather. | Depende del tiempo.
      You have to take the salary into account. | Tienes que tener en cuenta el sueldo.
      He's married to a doctor from Winnipeg. | Está casado con una médica de Winnipeg.
      Are you aware of the risks? | ¿Eres consciente de los riesgos?
      Who is responsible for this department? | ¿Quién es el responsable de este departamento?
      What are you thinking about? | ¿En qué estás pensando?
      What do you think of the new manager? | ¿Qué te parece el nuevo director?
      She succeeded in finding a job in a week. | Consiguió encontrar trabajo en una semana.
      I did my best, but I made a few mistakes. | Hice todo lo que pude, pero cometí algunos errores.`,
    fill: `
      I have to [make/do/have] a decision today. | Tengo que tomar una decisión hoy. | Las decisiones, en inglés, se «hacen»: <b class="en">make a decision</b>. Con <b class="en">make</b> van las cosas que produces: un plan, un error, un esfuerzo.
      It depends [on/of/from] the price. | Depende del precio. | «Depender de» es <b class="en">depend on</b>. El «depend of» nos sale solo porque traducimos la preposición, y es uno de los errores que más delatan.
      He's [doing/making/having] research into clean energy. | Está investigando sobre energías limpias. | <b class="en">Research</b> va con <b class="en">do</b>, como casi todo lo que es trabajo o actividad. Y es incontable: no se dice «a research».
      She's married [to/with/—] a Canadian. | Está casada con un canadiense. | «Casado con» es <b class="en">married to</b>. Y «casarse con alguien» no lleva nada: <b class="en">She married a Canadian</b>.
      The exam consists [of/in/on] four parts. | El examen consta de cuatro partes. | Para decir de qué partes está hecho algo, <b class="en">consist of</b>.
      They succeeded [in opening/to open/on opening] a second shop. | Consiguieron abrir una segunda tienda. | <b class="en">Succeed</b> no lleva infinitivo: es <b class="en">succeed in</b> + <b class="en">-ing</b>. Si quieres un infinitivo, usa <b class="en">manage to open</b>.
      I'm thinking [of/in/on] changing jobs. | Estoy pensando en cambiar de trabajo. | «Pensar en» nunca es «think in»: es <b class="en">think of</b> o <b class="en">think about</b>, y detrás el verbo va en <b class="en">-ing</b>.
      Who is responsible [for/of/about] the mistake? | ¿Quién es el responsable del error? | «Responsable de» es <b class="en">responsible for</b>. Los adjetivos, como los verbos, eligen su preposición, y no suele ser la nuestra.`,
    order: `
      It depends on the weather. | of from
      What are you thinking about? | in on
      He's married to a doctor from Winnipeg. | with of
      Could you do me a favour? | make to`,
    notes: [
      { t: 'Make, do, take, have: parejas fijas', p: `<p>El inglés tiene muchas parejas de verbo + nombre que no admiten cambios: son las <b>colocaciones</b>. Para «hacer» hay dos verbos. <b class="en">Make</b> es crear o producir un resultado; <b class="en">do</b> es realizar una actividad o un trabajo. La regla ayuda, pero al final hay que aprenderse las parejas.</p>
        <div class="forms">{make a mistake|cometer un error}{make an effort|hacer un esfuerzo}{make progress|avanzar, progresar}{make money|ganar dinero}{do research|investigar}{do business|hacer negocios}{do your best|hacer todo lo posible}{do a favour|hacer un favor}</div>
        <p>Y donde nosotros decimos «hacer», «dar» o «tomar», a menudo son <b class="en">take</b> o <b class="en">have</b>:</p>
        <div class="forms">{take a risk|correr un riesgo}{take a photo|hacer una foto}{take place|tener lugar, celebrarse}{take part in|participar en}{take into account|tener en cuenta}{have a look|echar un vistazo}{have a party|hacer una fiesta}</div>` },
      { t: 'Verbo + preposición: no traduzcas', p: `<p>Cada verbo trae su preposición, y casi nunca es la que diríamos en español: se depende <b class="en">on</b>, se consta <b class="en">of</b>, se sueña <b class="en">about</b>, se ríe uno <b class="en">at</b>.</p>
        <div class="forms">{depend on|depender de}{consist of|constar de, consistir en}{insist on|insistir en}{succeed in|conseguir, lograr}{rely on|contar con, fiarse de}{dream about|soñar con}{laugh at|reírse de}{belong to|pertenecer a}</div>
        <p>En las preguntas, la preposición se queda al final. Y <b class="en">think</b> cambia con ella: <b class="en">think about</b> es tener algo en la cabeza; <b class="en">think of</b>, opinar.</p>
        <div class="chips col">{What does it depend on?|¿De qué depende?}{I'm thinking about you.|Estoy pensando en ti.}{What do you think of it?|¿Qué te parece?}</div>` },
      { t: 'Adjetivo + preposición', p: `<p>Lo mismo pasa con los adjetivos. Y como detrás hay una preposición, el verbo que siga irá en <b class="en">-ing</b>: <b class="en">good at cooking</b>, <b class="en">afraid of flying</b>.</p>
        <div class="forms">{good at|bueno en}{keen on|aficionado a}{interested in|interesado en}{afraid of|con miedo a}{proud of|orgulloso de}{married to|casado con}{responsible for|responsable de}{aware of|consciente de}{fed up with|harto de}{different from|distinto de}{famous for|famoso por}</div>
        <div class="chips col">{She's very good at making decisions.|Se le da muy bien tomar decisiones.}{I'm fed up with waiting.|Estoy harto de esperar.}{You should take advantage of the offer.|Deberías aprovechar la oferta.}</div>` },
    ],
    dialog: `
      # Decisiones bajo cero
      @ Connor, Amy
      A: Have you made a decision about the job in Winnipeg? | ¿Has tomado ya una decisión sobre el trabajo de Winnipeg?
      B: Not yet. It depends on the salary. And I'm not very keen on the cold. | Todavía no. Depende del sueldo. Y el frío no me entusiasma mucho.
      A: You'd be responsible for the whole research team. Take advantage of it! | Serías la responsable de todo el equipo de investigación. ¡Aprovéchalo!
      B: I know, and I'm good at managing people. But it's minus thirty in January! | Lo sé, y se me da bien dirigir equipos. ¡Pero en enero están a treinta bajo cero!
      A: People there are proud of their winters. They even take part in ice festivals. | La gente de allí está orgullosa de sus inviernos. Hasta participan en festivales de hielo.
      B: Do me a favour: stop trying to persuade me. I'll make up my mind tonight. | Hazme un favor: deja de intentar convencerme. Esta noche me decido.
      A: Fine. But take a risk for once! What are you afraid of? | Vale. ¡Pero arriésgate por una vez! ¿De qué tienes miedo?
      B: Of making a mistake… and of frozen eyelashes. | De equivocarme… y de que se me congelen las pestañas.
      ? ¿De qué depende la decisión de Amy? | Del sueldo | De su marido | Del horario
      ? ¿Qué puesto le ofrecen? | Responsable del equipo de investigación | Profesora en un colegio | Directora de un festival
      ? ¿Cuándo va a decidirse? | Esta noche | En enero | Ya ha dicho que no`,
  },

  // ---------------------------------------------------------------- 9 · Saskatoon: énfasis (inversión tras expresiones negativas y oraciones hendidas)
  {
    id: 'saskatoon',
    st: {
      name: 'Saskatoon', es: 'Saskatoon', title: 'Énfasis: inversión y What I need is…', mi: 3060, disc: 'Not only',
      fact: 'Saskatoon debe su nombre a una baya dulce y morada de la pradera, que los cree recogían mucho antes de que existiera la ciudad. La llaman «la ciudad de los puentes» por los que cruzan el río South Saskatchewan, y su provincia cultiva buena parte del trigo y la mayor parte de la mostaza de Canadá.',
    },
    words: `
      harvest | cosecha | 🌾
      crop | cultivo | 🌱
      wheat | trigo | 🥖
      drought | sequía | 🏜️
      flood | inundación | 🌊
      soil | suelo, tierra | 🟤
      prairie | pradera | 🌄
      barn | granero | 🛖
      seed | semilla | 🌰
      climate change | cambio climático | 🌡️
      emissions | emisiones | 💨
      renewable | renovable | ♻️
      sustainable | sostenible | 🌿
      livestock | ganado | 🐄
      endangered | en peligro de extinción | 🐼
      frost | helada | ❄️
      heatwave | ola de calor | 🥵
      hardly | apenas | 🤏`,
    say: `
      Never have I seen such a huge sky. | Jamás he visto un cielo tan inmenso.
      Not only is it cold, but it's also windy. | No solo hace frío, sino que además hace viento.
      Rarely does it rain here in summer. | Rara vez llueve aquí en verano.
      Hardly had we arrived when the storm began. | Apenas habíamos llegado cuando empezó la tormenta.
      No sooner had the harvest ended than it started to snow. | Nada más terminar la cosecha, empezó a nevar.
      Under no circumstances should you leave the path. | Bajo ningún concepto debes salirte del sendero.
      Little did we know that the drought would last three years. | Poco imaginábamos que la sequía iba a durar tres años.
      What I love about the prairie is the silence. | Lo que me encanta de la pradera es el silencio.
      What we need is rain, not more sunshine. | Lo que necesitamos es lluvia, no más sol.
      It was the frost that destroyed the crops. | Fue la helada la que destruyó los cultivos.
      It's the farmers who suffer most from climate change. | Son los agricultores quienes más sufren el cambio climático.
      Only then did I understand how big this country is. | Solo entonces entendí lo grande que es este país.`,
    fill: `
      Never [have I/I have/I've] seen so much wheat. | Jamás he visto tanto trigo. | Si la frase empieza por una palabra negativa (<b class="en">never</b>, <b class="en">rarely</b>, <b class="en">hardly</b>), el orden es el de una pregunta: auxiliar y luego sujeto.
      Not only [did they lose/they lost/lost they] the harvest, but also the barn. | No solo perdieron la cosecha, sino también el granero. | Tras <b class="en">Not only</b> al principio hay inversión; y si el verbo no tiene auxiliar, se le pone <b class="en">do</b>, <b class="en">does</b> o <b class="en">did</b>, como en las preguntas.
      Rarely [does it snow/it snows/snows it] in September. | Rara vez nieva en septiembre. | En presente simple el auxiliar es <b class="en">does</b>, y el verbo se queda en infinitivo: <b class="en">Rarely does it snow</b>.
      Hardly had we sat down [when/than/that] the lights went out. | Apenas nos habíamos sentado cuando se fue la luz. | Cada una tiene su pareja: <b class="en">Hardly… when</b> y <b class="en">No sooner… than</b>. Las dos van con pasado perfecto e inversión.
      No sooner had I closed the door [than/when/that] the phone rang. | Nada más cerrar la puerta, sonó el teléfono. | <b class="en">Sooner</b> es un comparativo, y los comparativos van con <b class="en">than</b>: <b class="en">No sooner… than</b>.
      It was the flood [that/what/who] ruined the harvest. | Fue la inundación lo que arruinó la cosecha. | En <b class="en">It was… that…</b> la segunda mitad empieza por <b class="en">that</b> (o <b class="en">who</b> si es una persona). Nuestro «lo que» empuja a decir <b class="en">what</b>, y no vale.
      Under no circumstances [should you/you should/you must] feed the livestock. | Bajo ningún concepto debes dar de comer al ganado. | Las expresiones con <b class="en">no</b> al principio (<b class="en">under no circumstances</b>, <b class="en">at no time</b>) también invierten: modal y luego sujeto.
      [What/That/It] worries me is the lack of rain. | Lo que me preocupa es la falta de lluvia. | «Lo que» al empezar una frase es <b class="en">what</b>: <b class="en">What worries me is…</b> Aquí sí.`,
    order: `
      Never have I seen such a huge sky. | has am
      Rarely does it rain here in summer. | rains do
      What we need is rain, not more sunshine. | are that
      It was the frost that destroyed the crops. | what who`,
    notes: [
      { t: 'Inversión: orden de pregunta para dar fuerza', p: `<p>Para dar énfasis, sobre todo por escrito o en un discurso, se puede empezar la frase con una expresión <b>negativa o restrictiva</b>. Entonces el orden cambia como en una pregunta: primero el auxiliar, luego el sujeto.</p>
        <div class="chips col">{I have never seen such a storm.|Nunca he visto una tormenta así.}{Never have I seen such a storm.|Jamás he visto una tormenta así.}</div>
        <p>Pasa con <b class="en">never</b>, <b class="en">rarely</b>, <b class="en">seldom</b>, <b class="en">little</b>, <b class="en">not only</b>, <b class="en">only then</b>, <b class="en">under no circumstances</b>. Si no hay auxiliar, entra <b class="en">do / does / did</b>.</p>
        <div class="chips col">{Rarely do we see endangered animals here.|Rara vez vemos aquí animales en peligro.}{Not only did he call, but he also came.|No solo llamó, sino que además vino.}{Never have I seen such a landscape.|Jamás he visto un paisaje así.}</div>
        <p>Es un recurso formal: en una charla con amigos suena a discurso. En la redacción del examen, una sola inversión bien puesta luce mucho.</p>` },
      { t: 'Hardly… when, No sooner… than', p: `<p>Dos fórmulas para decir «nada más pasar una cosa, pasó otra». Las dos llevan pasado perfecto con inversión, y cada una su pareja: <b class="en">hardly</b> con <b class="en">when</b>, <b class="en">no sooner</b> con <b class="en">than</b>.</p>
        <div class="chips col">{Hardly had I arrived when it started.|Apenas había llegado cuando empezó.}{No sooner had I arrived than it started.|Nada más llegar yo, empezó.}</div>
        <p>Al hablar se dice lo mismo, sin tanta solemnidad, con <b class="en">as soon as</b>:</p>
        <div class="chips col">{As soon as I arrived, it started.|En cuanto llegué, empezó.}</div>
        <p>En mitad de la frase, <b class="en">hardly</b> es «apenas» y no invierte nada: <b class="en">I could hardly see</b>.</p>` },
      { t: 'What I need is… / It was… that…', p: `<p>Otra manera de subrayar es partir la frase en dos. Con <b class="en">What… is…</b> («lo que… es…») se destaca lo que viene al final; el verbo suele ir en singular.</p>
        <div class="chips col">{I need a holiday.|Necesito unas vacaciones.}{What I need is a holiday.|Lo que necesito son unas vacaciones.}{What farmers need is better seeds.|Lo que necesitan los agricultores son mejores semillas.}</div>
        <p>Con <b class="en">It is / was… that…</b> se destaca una persona, una cosa, un lugar o un momento. Detrás va <b class="en">that</b> (o <b class="en">who</b> para personas), nunca <b class="en">what</b>.</p>
        <div class="chips col">{It was Anna who called.|Fue Anna quien llamó.}{It was in May that we met.|Fue en mayo cuando nos conocimos.}{It is emissions that worry me.|Son las emisiones lo que me preocupa.}</div>` },
    ],
    dialog: `
      # Un verano sin lluvia
      @ George, Helen
      A: Never have I seen the soil so dry. Not only is there no rain, but it's also windy. | Jamás he visto la tierra tan seca. No solo no llueve, sino que encima hace viento.
      B: Dad, you sound like a politician. Just say it's dry! | Papá, pareces un político. ¡Di que está seca y ya!
      A: What I'm trying to say is that we could lose the whole harvest. | Lo que intento decir es que podríamos perder toda la cosecha.
      B: I know. It was the heatwave in June that did the damage. | Ya lo sé. Fue la ola de calor de junio la que hizo el daño.
      A: Rarely do we get a summer like this. What we need is a week of rain. | Rara vez tenemos un verano así. Lo que necesitamos es una semana de lluvia.
      B: Well, look at those clouds. Hardly had you said "rain" when they appeared! | Pues mira esas nubes. ¡Apenas habías dicho «lluvia» cuando han aparecido!
      A: Under no circumstances should we celebrate yet. | Bajo ningún concepto debemos celebrarlo todavía.
      B: There you go again… I'll get the umbrellas. | Ya estás otra vez… Voy a por los paraguas.
      ? ¿Qué teme George? | Perder toda la cosecha | Que se inunde el granero | Que nieve en junio
      ? ¿Qué causó el daño, según Helen? | La ola de calor de junio | El viento | Una inundación
      ? ¿Por qué dice Helen que su padre parece un político? | Porque habla de forma muy solemne | Porque promete lluvia | Porque no para de quejarse`,
  },

  // ---------------------------------------------------------------- 10 · Edmonton: futuro continuo y perfecto; be / get used to; would rather, had better, it's time
  {
    id: 'edmonton',
    st: {
      name: 'Edmonton', es: 'Edmonton', title: 'Futuros avanzados y be used to', mi: 3385, disc: 'Will have',
      fact: 'Edmonton es la capital de Alberta y la gran ciudad más septentrional de Norteamérica: en junio disfruta de 17 horas de luz al día. Es la puerta de los yacimientos de petróleo del norte, y su centro comercial, con parque acuático y pista de hielo dentro, fue durante años el mayor del mundo.',
    },
    words: `
      fossil fuel | combustible fósil | ⛽
      pipeline | oleoducto, gasoducto | 🛢️
      wind farm | parque eólico | 🌬️
      solar panel | panel solar | 🔆
      blackout | apagón | 🕯️
      supply | suministro, oferta | 🚚
      demand | demanda | 🛒
      growth | crecimiento | 📈
      recession | recesión | 📉
      unemployment | paro, desempleo | 🧍
      wage | sueldo, salario | 💵
      outdated | anticuado, obsoleto | 🕰️
      breakthrough | gran avance | 🚀
      cutting-edge | puntero, de vanguardia | ✨
      upgrade | actualizar, mejorar | ⬆️ | | VERB
      replace | sustituir, cambiar | 🔁
      run on | funcionar con | 🔋 | ran · run
      shortage | escasez | 🫙`,
    say: `
      This time next week I'll be crossing the Rockies. | La semana que viene a estas horas estaré cruzando las Rocosas.
      By 2050 most cars will be running on electricity. | En 2050 la mayoría de los coches funcionará con electricidad.
      By the time we arrive, the shops will have closed. | Para cuando lleguemos, las tiendas ya habrán cerrado.
      Will you be using the car this evening? | ¿Vas a usar el coche esta tarde?
      They will have finished the pipeline by next spring. | Para la primavera que viene habrán terminado el oleoducto.
      I'm used to working night shifts. | Estoy acostumbrado a trabajar en turnos de noche.
      You'll soon get used to the cold. | Pronto te acostumbrarás al frío.
      I used to hate winter, but I'm used to it now. | Antes odiaba el invierno, pero ya me he acostumbrado.
      I'd rather take the train than fly. | Prefiero ir en tren que en avión.
      I'd rather you didn't smoke in here. | Preferiría que no fumaras aquí dentro.
      You'd better upgrade your phone before it stops working. | Más te vale actualizar el móvil antes de que deje de funcionar.
      It's high time you replaced that outdated computer. | Ya va siendo hora de que cambies ese ordenador anticuado.`,
    fill: `
      This time tomorrow we [will be flying/will be fly/will flying] over the Rockies. | Mañana a estas horas estaremos sobrevolando las Rocosas. | Algo que estará en marcha en un momento del futuro: <b class="en">will be</b> + <b class="en">-ing</b>. Es nuestro «estaremos volando».
      By 2040 we [will have replaced/will be replaced/have replaced] fossil fuels. | En 2040 habremos sustituido los combustibles fósiles. | Algo que estará terminado antes de un momento del futuro: <b class="en">will have</b> + participio. La pista es <b class="en">by</b> + fecha («para entonces»).
      By the time we [get/will get/would get] there, the film will have started. | Para cuando lleguemos, la película ya habrá empezado. | Detrás de <b class="en">by the time</b>, <b class="en">when</b> o <b class="en">as soon as</b> no va <b class="en">will</b>: el futuro se dice en presente. Es nuestro subjuntivo «lleguemos».
      I'm used to [getting/get/got] up at five. | Estoy acostumbrado a levantarme a las cinco. | En <b class="en">be used to</b>, <b class="en">to</b> es una preposición: detrás va <b class="en">-ing</b> o un nombre. «I'm used to get up» es el error típico.
      When I was a child, I [used to/was used to/am used to] play in the snow. | De pequeño jugaba en la nieve. | Un hábito del pasado es <b class="en">used to</b> + infinitivo, sin <b class="en">be</b>. Con <b class="en">be</b> significa «estar acostumbrado» y pediría <b class="en">playing</b>.
      I'd rather [stay/to stay/staying] at home tonight. | Prefiero quedarme en casa esta noche. | <b class="en">Would rather</b> va con el infinitivo sin <b class="en">to</b>. En cambio, <b class="en">prefer</b> sí lo lleva: <b class="en">I'd prefer to stay</b>.
      You'd better [not be/don't be/not to be] late for the interview. | Más te vale no llegar tarde a la entrevista. | <b class="en">Had better</b> + infinitivo sin <b class="en">to</b>; para negar, <b class="en">not</b> detrás de <b class="en">better</b>. Es un consejo con aviso: si no, habrá consecuencias.
      It's time you [went/go/will go] to bed. | Ya es hora de que te vayas a la cama. | <b class="en">It's time</b> + sujeto + <b>pasado</b>, aunque se hable de ahora: da a entender que ya vas tarde. Nuestro subjuntivo «te vayas» es aquí un pasado.`,
    order: `
      I'm used to working night shifts. | work use
      You'll soon get used to the cold. | use at
      I'd rather take the train than fly. | to that
      Will you be using the car this evening? | use are`,
    notes: [
      { t: 'El futuro en marcha y el futuro terminado', p: `<p>Dos futuros para afinar. <b class="en">Will be</b> + <b class="en">-ing</b>: lo que estará pasando en un momento concreto del futuro. <b class="en">Will have</b> + participio: lo que ya estará hecho antes de ese momento.</p>
        <div class="chips col">{This time tomorrow I'll be working.|Mañana a estas horas estaré trabajando.}{I'll have finished by six.|A las seis ya habré terminado.}{By then, unemployment will have fallen.|Para entonces, el paro habrá bajado.}{Demand will have doubled by 2040.|En 2040 la demanda se habrá duplicado.}{We'll be using cutting-edge devices.|Estaremos usando dispositivos punteros.}</div>
        <p>La pista del futuro perfecto es <b class="en">by</b> («para», «antes de»): <b class="en">by Friday</b>, <b class="en">by 2050</b>, <b class="en">by the time you arrive</b>. Y recuerda: detrás de <b class="en">by the time</b> va presente, no <b class="en">will</b>.</p>
        <p>El futuro continuo sirve además para preguntar por los planes de alguien sin presionar:</p>
        <div class="chips col">{Will you be staying for dinner?|¿Te vas a quedar a cenar?}</div>` },
      { t: 'Used to, be used to, get used to', p: `<p>Se parecen y no tienen nada que ver. <b class="en">Used to</b> + infinitivo es lo que hacías antes y ya no. <b class="en">Be used to</b> es «estar acostumbrado a», y <b class="en">get used to</b>, «acostumbrarse a»: en estos dos, <b class="en">to</b> es una preposición, así que detrás va un nombre o un <b class="en">-ing</b>.</p>
        <div class="chips col">{I used to live here.|Antes vivía aquí.}{I'm used to living here.|Estoy acostumbrado a vivir aquí.}{I'm getting used to living here.|Me estoy acostumbrando a vivir aquí.}{I can't get used to it.|No consigo acostumbrarme.}{Did you use to live here?|¿Antes vivías aquí?}</div>
        <p><b class="en">Be</b> y <b class="en">get</b> se conjugan en cualquier tiempo: <b class="en">I wasn't used to it</b>, <b class="en">You'll get used to it</b>.</p>` },
      { t: "Would rather, had better, it's time", p: `<p>Tres expresiones muy de hablar, y de examen. <b class="en">I'd rather</b> (= <b class="en">would</b>) + infinitivo sin <b class="en">to</b> es «prefiero». Si prefieres que <b>otro</b> haga algo, el verbo va en pasado.</p>
        <div class="chips">{I'd rather walk.|Prefiero ir andando.}{I'd rather not go.|Prefiero no ir.}{I'd rather you stayed.|Preferiría que te quedaras.}</div>
        <p><b class="en">You'd better</b> (= <b class="en">had</b>) + infinitivo sin <b class="en">to</b> es «más te vale»: un consejo serio para ahora mismo. Aunque lleve <b class="en">had</b>, no habla del pasado.</p>
        <div class="chips">{You'd better hurry.|Más vale que te des prisa.}{We'd better not wait.|Mejor no esperamos.}{We'd better prepare for a blackout.|Más vale que nos preparemos para un apagón.}</div>
        <p><b class="en">It's time</b> + sujeto + pasado: «ya es hora de que…». Con <b class="en">high</b>, la queja sube de tono.</p>
        <div class="chips">{It's time we left.|Ya es hora de irnos.}{It's high time you got a job.|Ya va siendo hora de que busques trabajo.}{It's time we installed solar panels.|Ya es hora de que pongamos paneles solares.}</div>` },
    ],
    dialog: `
      # Una nueva vida en Edmonton
      @ Greg, Monica
      A: So, are you getting used to living in Edmonton? | Bueno, ¿te vas acostumbrando a vivir en Edmonton?
      B: Slowly. I'm still not used to driving on ice. I'd rather take the bus. | Poco a poco. Aún no me acostumbro a conducir con hielo. Prefiero coger el autobús.
      A: You'd better buy some proper boots, then. By December the river will have frozen. | Pues más te vale comprarte unas buenas botas. En diciembre el río ya se habrá helado.
      B: And what will you be doing in December? | ¿Y tú qué estarás haciendo en diciembre?
      A: I'll be working at the new wind farm. No more pipelines for me! | Estaré trabajando en el nuevo parque eólico. ¡Se acabaron los oleoductos para mí!
      B: Really? You used to say wind power was a waste of money. | ¿En serio? Antes decías que la energía eólica era tirar el dinero.
      A: Well, it's high time I changed my mind. And the wages are better! | Bueno, ya iba siendo hora de que cambiara de opinión. ¡Y los sueldos son mejores!
      B: I knew there was a reason. | Ya sabía yo que había un motivo.
      ? ¿A qué no se ha acostumbrado Monica todavía? | A conducir con hielo | Al autobús | A su trabajo
      ? ¿Dónde trabajará Greg en diciembre? | En un parque eólico | En un oleoducto | En una tienda de botas
      ? ¿Por qué ha cambiado Greg de opinión, según Monica? | Porque pagan mejor | Porque odia el frío | Porque se lo pidió ella`,
  },

  // ---------------------------------------------------------------- 11 · Jasper: modismos y registro (formal frente a informal)
  {
    id: 'jasper',
    st: {
      name: 'Jasper', es: 'Jasper', title: 'Modismos y registro formal', mi: 3620, disc: 'Idioms',
      fact: 'Jasper está dentro del mayor parque nacional de las Rocosas canadienses, donde ciervos y osos se pasean junto a la carretera. De noche su cielo es tan oscuro que el parque es una de las mayores reservas de cielo oscuro del mundo, y cada octubre celebra un festival para mirar las estrellas.',
    },
    words: `
      a piece of cake | pan comido | 🍰
      once in a blue moon | de higos a brevas | 🌕
      break the ice | romper el hielo | 🧊
      cost an arm and a leg | costar un ojo de la cara | 💸
      under the weather | pachucho, indispuesto | 🤒
      hit the nail on the head | dar en el clavo | 🔨
      on the tip of my tongue | en la punta de la lengua | 👅
      call it a day | dejarlo por hoy | 🌇
      the last straw | la gota que colma el vaso | 🐫
      out of the blue | de buenas a primeras | ⚡
      get cold feet | echarse atrás (por miedo) | 🥶
      see eye to eye | estar de acuerdo | 👀
      keep an eye on | echar un ojo a, vigilar | 👁️
      pull someone's leg | tomarle el pelo a alguien | 🦵
      miss the boat | perder el tren (la ocasión) | ⛵
      sleep on it | consultarlo con la almohada | 🛏️
      kill two birds with one stone | matar dos pájaros de un tiro | 🐦
      over the moon | loco de contento | 🌙`,
    say: `
      Don't worry, the exam will be a piece of cake. | No te preocupes, el examen va a ser pan comido.
      We only see each other once in a blue moon. | Solo nos vemos de higos a brevas.
      He told a joke to break the ice. | Contó un chiste para romper el hielo.
      The hotel in Jasper cost an arm and a leg. | El hotel de Jasper costó un ojo de la cara.
      I'm feeling a bit under the weather today. | Hoy estoy un poco pachucho.
      You've hit the nail on the head. | Has dado en el clavo.
      Her name is on the tip of my tongue. | Tengo su nombre en la punta de la lengua.
      I'm exhausted. Let's call it a day. | Estoy agotado. Vamos a dejarlo por hoy.
      The job offer came completely out of the blue. | La oferta de trabajo llegó de buenas a primeras.
      Could you keep an eye on my bag for a minute? | ¿Me vigilas la mochila un momento?
      I would be grateful if you could send me the details. | Le agradecería que me enviara los detalles.
      I am writing to enquire about your guided tours. | Le escribo para informarme sobre sus visitas guiadas.`,
    fill: `
      The test was a piece of [cake/bread/cheese]. | El examen fue pan comido. | Lo que para nosotros es «pan comido», en inglés es un trozo de tarta: <b class="en">a piece of cake</b>. Los modismos no se traducen palabra por palabra.
      That bike cost an arm and [a leg/an eye/a hand]. | Esa bici costó un ojo de la cara. | Nosotros pagamos con un ojo; ellos, con un brazo y una pierna: <b class="en">cost an arm and a leg</b>.
      I had it on the tip of my [tongue/language/mouth]. | Lo tenía en la punta de la lengua. | La lengua que tienes en la boca es <b class="en">tongue</b>. <b class="en">Language</b> es solo el idioma.
      She got cold [feet/foot/hands] and cancelled the wedding. | Le entró miedo y canceló la boda. | <b class="en">Get cold feet</b> («que se te enfríen los pies») es echarse atrás a última hora. Siempre en plural.
      We don't always see eye [to/with/by] eye on money. | No siempre estamos de acuerdo en cuestiones de dinero. | <b class="en">See eye to eye</b> (with somebody): estar de acuerdo. Se usa sobre todo en negativo.
      He was late again. That was the last [straw/drop/glass]. | Volvió a llegar tarde. Fue la gota que colmó el vaso. | Aquí no hay gota (<b class="en">drop</b>) ni vaso: es <b class="en">the last straw</b>, la última paja, la que le rompe la espalda al camello.
      I look forward to [hearing/hear/heard] from you. | Quedo a la espera de sus noticias. | La despedida formal de una carta. Como viste en Sudbury, ese <b class="en">to</b> es preposición y pide <b class="en">-ing</b>.
      Please do not [hesitate/doubt/wait] to contact us. | No dude en ponerse en contacto con nosotros. | «No dude en…» es <b class="en">do not hesitate to</b>. <b class="en">Doubt</b> es dudar de que algo sea verdad. Y en lo formal, sin contraer: <b class="en">do not</b>.`,
    order: `
      You've hit the nail on the head. | in key
      I'm exhausted. Let's call it a day. | say one
      He told a joke to break the ice. | for cut
      Her name is on the tip of my tongue. | language in`,
    notes: [
      { t: 'Modismos: cada lengua con sus imágenes', p: `<p>Un modismo es una frase hecha cuyo sentido no sale de sus palabras. Casi todos tienen un equivalente en español, pero con otra imagen: nuestro pan es su tarta, nuestro ojo es su brazo y su pierna.</p>
        <div class="forms">{a piece of cake|pan comido}{cost an arm and a leg|costar un ojo de la cara}{once in a blue moon|de higos a brevas}{the last straw|la gota que colma el vaso}{hit the nail on the head|dar en el clavo}{kill two birds with one stone|matar dos pájaros de un tiro}</div>
        <div class="chips col">{Let me sleep on it.|Déjame consultarlo con la almohada.}{Are you pulling my leg?|¿Me estás tomando el pelo?}{She was over the moon.|Estaba loca de contenta.}{Hurry up or you'll miss the boat.|Date prisa o perderás el tren.}</div>
        <p>Son cosa de la conversación: dan color, pero con medida. Dos en una charla quedan muy bien; cinco seguidos, a chiste. Y no admiten cambios: ni otro artículo ni otro número.</p>` },
      { t: 'Formal e informal: dos maneras de pedir', p: `<p>En inglés no hay «usted»: la distancia se marca con la <b>forma de la frase</b>. Cuanto más larga e indirecta, más cortés. En lo formal no se contrae (<b class="en">I am</b>, <b class="en">do not</b>) y se evitan los modismos.</p>
        <div class="chips col">{Can you send me the bill?|¿Me mandas la factura?}{Could you send me the bill, please?|¿Podría enviarme la factura, por favor?}{Would you mind waiting a moment?|¿Le importaría esperar un momento?}{I would be grateful if you could reply.|Le agradecería que me contestara.}</div>
        <p>Un correo formal tiene sus fórmulas, de principio a fin:</p>
        <div class="chips col">{Dear Ms Brown,|Estimada señora Brown:}{I am writing to ask for information.|Le escribo para pedir información.}{I look forward to hearing from you.|Quedo a la espera de sus noticias.}{Yours sincerely,|Atentamente,}{Great to hear from you!|¡Qué alegría saber de ti!}</div>` },
      { t: 'Palabra latina o phrasal verb', p: `<p>El inglés tiene dos vocabularios en uno: el germánico, corto y de diario (con sus phrasal verbs), y el que vino del latín y del francés, que es el <b>formal</b>. Para ti la palabra latina es la fácil, pero en una conversación suena a documento oficial.</p>
        <div class="forms">{put off a meeting|aplazar una reunión}{postpone a meeting|posponer una reunión}{ask for help|pedir ayuda}{request assistance|solicitar asistencia}{find out the truth|averiguar la verdad}{discover the truth|descubrir la verdad}{buy a ticket|comprar un billete}{purchase a ticket|adquirir un billete}</div>
        <p>La regla práctica: con amigos, el phrasal verb; en una carta, un informe o una reclamación, la palabra latina.</p>
        <div class="chips col">{Sorry we're late.|Perdón por el retraso.}{We apologise for the delay.|Les pedimos disculpas por el retraso.}</div>` },
    ],
    dialog: `
      # Una excursión que sale cara
      @ Scott, Jenny
      A: You look a bit under the weather. Is everything all right? | Te veo un poco pachucha. ¿Va todo bien?
      B: I'm fine, just tired. That walk up the mountain yesterday was no piece of cake. | Estoy bien, solo cansada. La subida de ayer a la montaña no fue precisamente pan comido.
      A: And the helicopter tour today? I've already paid, and it cost an arm and a leg. | ¿Y la excursión en helicóptero de hoy? Ya la he pagado, y me ha costado un ojo de la cara.
      B: I know, but I'm getting cold feet. I only fly once in a blue moon. | Lo sé, pero me está entrando miedo. Yo solo vuelo de higos a brevas.
      A: Are you pulling my leg? You suggested it! | ¿Me estás tomando el pelo? ¡Si lo propusiste tú!
      B: All right, all right. Let me sleep on it… for ten minutes. | Vale, vale. Déjame consultarlo con la almohada… diez minutos.
      A: Take twenty. And keep an eye on the weather: it's starting to snow. | Que sean veinte. Y échale un ojo al tiempo: está empezando a nevar.
      B: Then let's call it a day and get some hot chocolate instead! | ¡Pues lo dejamos por hoy y nos tomamos un chocolate caliente!
      ? ¿Por qué está cansada Jenny? | Por la subida a la montaña del día anterior | Porque no ha dormido | Porque está enferma
      ? ¿Qué le pasa con el helicóptero? | Le está entrando miedo | Le parece caro | Ya ha volado muchas veces
      ? ¿Quién propuso la excursión? | Jenny | Scott | El hotel`,
  },

  // ---------------------------------------------------------------- 12 · Kamloops: formación de palabras (prefijos y sufijos) y falsos amigos de nivel alto
  {
    id: 'kamloops',
    st: {
      name: 'Kamloops', es: 'Kamloops', title: 'Formar palabras y falsos amigos', mi: 3895, disc: 'Disagree',
      fact: 'El nombre de Kamloops viene de una palabra del pueblo secwépemc que significa «donde se juntan las aguas»: aquí se unen los dos brazos del río Thompson. Es una de las ciudades más secas y soleadas de Canadá, rodeada de colinas casi desérticas donde crecen la artemisa y hasta algún cactus.',
    },
    words: `
      comprehensive | completo, exhaustivo | 📚 | no es «comprensivo»
      assist | ayudar | 🆘 | no es «asistir a»
      topic | tema | 🗂️ | no es «tópico»
      pretend | fingir | 🎭 | no es «pretender»
      intend | tener intención de | 🎯
      deception | engaño | 🃏 | no es «decepción»
      resume | reanudar | ▶️ | no es «resumir» | VERB
      candid | sincero, franco | 💬 | no es «cándido»
      compromise | acuerdo, solución intermedia | ⚖️ | no es «compromiso»
      consistent | coherente, constante | 📐 | no es «consistente»
      casual | informal | 👕 | no es «casual»
      misleading | engañoso | 🪤
      disgust | asco | 🤮 | no es «disgusto»
      unreliable | poco fiable | 🎰
      misunderstand | entender mal | 🤷 | -stood · -stood
      underestimate | subestimar | 🔻 | | VERB
      careless | descuidado | 🙈
      strengthen | reforzar, fortalecer | 🏋️`,
    say: `
      The topic of today's lecture is climate change. | El tema de la conferencia de hoy es el cambio climático.
      I didn't realise how late it was. | No me di cuenta de lo tarde que era.
      He pretended to be asleep. | Fingió estar dormido.
      What do you intend to do after the trip? | ¿Qué piensas hacer después del viaje?
      To be candid, I didn't enjoy the lecture. | Para serte sincero, no disfruté de la conferencia.
      They had an argument about money. | Tuvieron una discusión por dinero.
      In the end, we reached a compromise. | Al final llegamos a un acuerdo.
      The guide gave us a comprehensive list of hotels. | El guía nos dio una lista completa de hoteles.
      The talks will resume after lunch. | Las conversaciones se reanudarán después de comer.
      It was a careless mistake, but an understandable one. | Fue un error por descuido, pero comprensible.
      Never underestimate the importance of a good map. | Nunca subestimes la importancia de un buen mapa.
      The information on the website was misleading. | La información de la web era engañosa.`,
    fill: `
      The fake tickets were a clever [deception/disappointment/disgust]. | Las entradas falsas eran un engaño muy hábil. | <b class="en">Deception</b> es engaño (de <b class="en">deceive</b>, engañar). Nuestra «decepción» es <b class="en">disappointment</b>, y <b class="en">disgust</b> es asco.
      Travelling will [strengthen/strong/strength] your English. | Viajar reforzará tu inglés. | Detrás de <b class="en">will</b> hace falta un verbo: nombre + <b class="en">-en</b>. <b class="en">Strong</b> es el adjetivo y <b class="en">strength</b>, el nombre («fuerza»).
      Don't count on him: he's completely [unreliable/disreliable/reliably]. | No cuentes con él: es muy poco fiable. | De <b class="en">rely</b> sale <b class="en">reliable</b> (la y pasa a i), y su negativo lleva <b class="en">un-</b>. <b class="en">Disreliable</b> no existe, y <b class="en">reliably</b> es el adverbio.
      I think you [misunderstood/disunderstood/ununderstood] what I said. | Creo que entendiste mal lo que dije. | Hacer algo «mal» o «equivocadamente» es <b class="en">mis-</b>: misunderstand, misspell. Ni <b class="en">disunderstood</b> ni <b class="en">ununderstood</b> existen.
      Her marks are very [consistent/consist/consisting]: always between 8 and 9. | Sus notas son muy constantes: siempre entre 8 y 9. | Detrás de <b class="en">very</b> va un adjetivo: verbo + <b class="en">-ent</b>. Y ojo: <b class="en">consistent</b> es constante o coherente, no «consistente».
      She [pretended/intended/attended] not to see us and walked past. | Hizo como que no nos veía y pasó de largo. | <b class="en">Pretend</b> es fingir. «Pretender» (tener intención) es <b class="en">intend</b>, y <b class="en">attend</b> es asistir.
      Did you [attend/assist/assist to] the meeting yesterday? | ¿Asististe a la reunión de ayer? | «Asistir a» un acto es <b class="en">attend</b>, sin preposición. <b class="en">Assist</b> es ayudar a alguien.
      Sorry, I didn't [realise/resume/assist] you were waiting. | Perdona, no me había dado cuenta de que estabas esperando. | «Darse cuenta» es <b class="en">realise</b>. <b class="en">Resume</b> es reanudar algo que se había interrumpido, no resumir.`,
    order: `
      I didn't realise how late it was. | me of
      He pretended to be asleep. | was did
      They had an argument about money. | made for
      In the end, we reached a compromise. | arrived to | We reached a compromise in the end.`,
    notes: [
      { t: 'Prefijos: darle la vuelta a la palabra', p: `<p>En el examen B2 First hay un ejercicio entero de formar palabras a partir de otra. Los prefijos cambian el <b>sentido</b>. Para negar: <b class="en">un-</b>, <b class="en">in-</b> (que es <b class="en">im-</b> ante p, b y m; <b class="en">il-</b> ante l; <b class="en">ir-</b> ante r) y <b class="en">dis-</b>. Cuál lleva cada palabra hay que saberlo.</p>
        <div class="forms">{unable|incapaz}{unusual|poco corriente}{impossible|imposible}{illegal|ilegal}{irregular|irregular}{disagree|no estar de acuerdo}{dishonest|deshonesto}{unreliable|poco fiable}</div>
        <p>Otros añaden una idea: <b class="en">mis-</b> es «mal», <b class="en">over-</b> «demasiado», <b class="en">under-</b> «demasiado poco» y <b class="en">re-</b> «otra vez».</p>
        <div class="forms">{misspell|escribir mal}{oversleep|quedarse dormido}{overpriced|demasiado caro}{underpaid|mal pagado}{rewrite|volver a escribir}{rebuild|reconstruir}</div>
        <p>Y recuerda que <b class="en">agree</b> y <b class="en">disagree</b> son verbos: se dice <b class="en">I disagree</b>, nunca «I am disagree».</p>` },
      { t: 'Sufijos: cambiar de clase de palabra', p: `<p>Los sufijos cambian la <b>clase</b>. Para hacer nombres: <b class="en">-ness</b>, <b class="en">-ment</b>, <b class="en">-tion</b>, <b class="en">-ity</b>. Para adjetivos: <b class="en">-able</b>, <b class="en">-ful</b> («con») y <b class="en">-less</b> («sin»). Para adverbios, <b class="en">-ly</b>; para verbos, <b class="en">-ise</b> y <b class="en">-en</b>.</p>
        <div class="forms">{kind|amable}{kindness|amabilidad}{improve|mejorar}{improvement|mejora}{useful|útil}{useless|inútil}{careful|cuidadoso}{careless|descuidado}{modern|moderno}{modernise|modernizar}{strong|fuerte}{strengthen|reforzar, fortalecer}</div>
        <p>El método para el examen: primero decide qué clase de palabra pide el hueco (¿nombre, adjetivo, adverbio, verbo?); después, si tiene que ser negativa o plural. A menudo hacen falta prefijo y sufijo a la vez:</p>
        <div class="chips">{unhappiness|infelicidad}{unbelievable|increíble}{disagreement|desacuerdo}{carelessly|descuidadamente}</div>` },
      { t: 'Falsos amigos de nivel alto', p: `<p>Se parecen a una palabra española y significan otra cosa. Estos son los que más engañan en este nivel:</p>
        <div class="chips col">{He eventually arrived.|Al final llegó.}{I attended the class.|Asistí a la clase.}{Can I assist you?|¿Puedo ayudarle?}{She pretended to listen.|Fingió que escuchaba.}{I intend to stay.|Tengo intención de quedarme.}{a sympathetic friend|un amigo comprensivo}{casual clothes|ropa informal}{a comprehensive guide|una guía completa}{a candid answer|una respuesta sincera}</div>
        <p>Y al revés, lo que tú querías decir: «eventualmente» es <b class="en">occasionally</b>; «realizar», <b class="en">carry out</b>; «resumir», <b class="en">summarise</b>; «argumento» (de una película), <b class="en">plot</b>; «compromiso», <b class="en">commitment</b>; «comprensivo», <b class="en">sympathetic</b>; «tópico», <b class="en">cliché</b>; «decepción», <b class="en">disappointment</b>; «cándido», <b class="en">naive</b>; «disgusto», <b class="en">upset</b>; y la «carrera» que se estudia, <b class="en">degree</b>.</p>
        <div class="chips col">{I felt nothing but disgust.|No sentí más que asco.}{She has a degree in law.|Tiene la carrera de Derecho.}{He's a really nice, friendly man.|Es un hombre muy simpático.}</div>` },
    ],
    dialog: `
      # Última parada antes de Vancouver
      @ Adam, Natalie
      A: I can't believe we'll be in Vancouver tomorrow. Eventually, every trip has to end. | No me creo que mañana estemos en Vancouver. Al final, todos los viajes se acaban.
      B: Actually, I intend to stay in Canada. I've been offered a job here. | La verdad es que tengo intención de quedarme en Canadá. Me han ofrecido un trabajo aquí.
      A: Are you serious? I didn't realise you were looking for one! | ¿En serio? ¡No me había dado cuenta de que estabas buscando!
      B: I attended an interview in Toronto while you were sightseeing. | Fui a una entrevista en Toronto mientras tú hacías turismo.
      A: And you pretended to be shopping! That's so dishonest… and so impressive. | ¡Y fingiste que estabas de compras! Qué poca vergüenza… y qué admirable.
      B: It's a great career move. And my new boss seems kind and sympathetic. | Es un gran paso en mi carrera. Y mi nueva jefa parece amable y comprensiva.
      A: Then let's not have an argument about it. But I'll miss you on the way home. | Pues no vamos a discutir por eso. Pero te voy a echar de menos en el viaje de vuelta.
      B: Let's reach a compromise: you visit me every winter. Bring warm clothes! | Lleguemos a un acuerdo: vienes a verme cada invierno. ¡Tráete ropa de abrigo!
      ? ¿Qué piensa hacer Natalie? | Quedarse en Canadá | Volver a casa con Adam | Seguir viajando
      ? ¿Qué hizo Natalie en Toronto? | Fue a una entrevista de trabajo | Estuvo de compras | Hizo turismo con Adam
      ? ¿Qué acuerdo propone ella? | Que Adam la visite cada invierno | Que Adam se quede también | Que se escriban cada semana`,
  },
];
