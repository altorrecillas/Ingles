// Tercer viaje: inglés de nivel A2. Una vuelta a Irlanda, de Dublín a Belfast pasando por el sur y el oeste.
// Formato de cada lección: ver course.js. El alumno ya sabe lo del A1 (to be, presente simple y continuo, there is,
// can, el pasado de to be y de los regulares). Aquí aprende a contar lo que pasó, a hacer planes, a comparar, a
// hablar de cantidades, de obligaciones y de experiencias. Las explicaciones y los huecos insisten en los errores
// típicos de quien habla español: «didn't bought», «more big», «too much expensive», «must to», «I live here since»,
// «if it will rain», «the mine», «Who did come?»…
// Cada diálogo usa solo lo aprendido hasta esa lección.
export const A2 = [
  // ---------------------------------------------------------------- 1 · Dublin: el pasado simple a fondo
  {
    id: 'dublin',
    st: {
      name: 'Dublin', es: 'Dublín', title: 'El pasado a fondo: irregulares y did', mi: 0, disc: 'Did you?',
      fact: 'Dublín nació como poblado vikingo en el siglo IX, junto al río Liffey. Su nombre viene del irlandés Dubh Linn, «laguna negra». En la biblioteca del Trinity College se guarda el Libro de Kells, un evangeliario decorado a mano hacia el año 800.',
    },
    words: `
      cost | costar | 🪙 | cost · cost
      put | poner | 📥 | put · put
      make | hacer, fabricar | 🔨 | made · made
      give | dar | 🎁 | gave · given
      find | encontrar | 🔍 | found · found
      lose | perder | 😩 | lost · lost
      meet | conocer, quedar | 🤝 | met · met
      tell | contar, decir | 🗣️ | told · told
      say | decir | 💬 | said · said
      know | saber, conocer | 🧠 | knew · known
      think | pensar | 🤔 | thought · thought
      leave | irse, dejar | 🚪 | left · left
      bring | traer | 🛍️ | brought · brought
      pay | pagar | 💳 | paid · paid
      spend | gastar, pasar (tiempo) | 💸 | spent · spent
      forget | olvidar | 🤦 | forgot · forgotten
      sell | vender | 🏷️ | sold · sold
      send | enviar | 📨 | sent · sent`,
    say: `
      I bought a ticket to Dublin yesterday. | Ayer compré un billete a Dublín.
      We took the ferry and then a bus. | Cogimos el ferry y luego un autobús.
      Did you find your passport? | ¿Encontraste tu pasaporte?
      Yes, I did. It was in my bag. | Sí. Estaba en mi bolso.
      I didn't know the city very well. | No conocía muy bien la ciudad.
      Where did you meet your friends? | ¿Dónde quedaste con tus amigos?
      What did she say? | ¿Qué dijo?
      My friend told me about a good pub. | Mi amigo me habló de un buen pub.
      How much did you pay for the room? | ¿Cuánto pagaste por la habitación?
      I spent fifty euros and lost my umbrella. | Gasté cincuenta euros y perdí el paraguas.
      They left early because they were tired. | Se fueron pronto porque estaban cansados.
      I thought it was Friday! | ¡Creía que era viernes!`,
    fill: `
      I [bought/buyed/buy] this hat in Dublin last week. | Compré este sombrero en Dublín la semana pasada. | <b class="en">Buy</b> es irregular: su pasado no lleva -ed, es <b class="en">bought</b>. Y vale para todas las personas.
      We didn't [take/took/taken] the bus. | No cogimos el autobús. | Detrás de <b class="en">didn't</b> el verbo vuelve al infinitivo. El pasado ya lo marca <b class="en">did</b>: ponerlo dos veces («didn't took») es el error más típico.
      [Did/Do/Were] you find your keys yesterday? | ¿Encontraste ayer tus llaves? | Las preguntas en pasado se hacen con <b class="en">did</b>. <b class="en">Do</b> es para el presente, y <b class="en">were</b> solo para el verbo to be.
      Where did you [meet/met/meeted] Anna? | ¿Dónde conociste a Anna? | Con <b class="en">did</b>, infinitivo: <b class="en">did you meet</b>. El pasado <b class="en">met</b> solo aparece en las frases afirmativas.
      She [told/said/say] me her name. | Me dijo su nombre. | Si se dice <b>a quién</b>, el verbo es <b class="en">tell</b>: <b class="en">She told me</b>. Con <b class="en">say</b> no va la persona: <b class="en">She said her name</b>.
      I [didn't know/didn't knew/not knew] his name. | No sabía su nombre. | Para negar en pasado: <b class="en">didn't</b> + infinitivo. En inglés no basta con poner «not» delante del verbo.
      What [did you say/you said/said you]? | ¿Qué has dicho? | El orden de la pregunta es fijo: palabra interrogativa + <b class="en">did</b> + sujeto + infinitivo.
      She [sent/sended/send] me a photo yesterday. | Ayer me envió una foto. | <b class="en">Send</b> es irregular: <b class="en">sent</b>. Fíjate en que en pasado no hay -s de tercera persona: <b class="en">she sent</b>.`,
    order: `
      Did you find your passport? | found
      I didn't know the city very well. | knew
      Where did you meet your friends? | met
      What did she say? | said`,
    notes: [
      { t: 'Verbos irregulares: aquí no hay -ed', p: `<p>El pasado normal se hace con <b>-ed</b> (<b class="en">worked</b>, <b class="en">played</b>), pero muchos de los verbos más usados tienen un pasado propio que hay que aprenderse. La buena noticia: es <b>la misma forma para todas las personas</b>.</p>
        <div class="forms">{I bought|compré}{I took|cogí}{I made|hice}{I gave|di}{I found|encontré}{I lost|perdí}{I met|quedé · conocí}{I said|dije}{I told|conté}{I knew|sabía · supe}{I thought|pensé · creía}{I left|me fui}{I paid|pagué}{I spent|gasté}{I sent|envié}</div>
        <p>Un solo pasado inglés vale por dos españoles: <b class="en">I knew</b> es «sabía» y también «supe». Y ojo con «decir»: <b class="en">say</b> es decir algo (<b class="en">She said hello</b>) y <b class="en">tell</b> es decírselo a alguien (<b class="en">She told me</b>).</p>` },
      { t: 'Negar y preguntar: did + infinitivo', p: `<p>El pasado lo marca <b class="en">did</b>, y el verbo vuelve al infinitivo. Por eso se dice <b class="en">I didn't buy</b> y nunca «I didn't bought»: el pasado se pone una sola vez.</p>
        <div class="chips">{I bought it.|Lo compré.}{I didn't buy it.|No lo compré.}{Did you buy it?|¿Lo compraste?}</div>
        <p>Se contesta con la respuesta corta, que repite <b class="en">did</b>:</p>
        <div class="chips">{Yes, I did.|Sí.}{No, I didn't.|No.}</div>
        <p>Solo <b class="en">was</b> y <b class="en">were</b> van por libre, sin did: <b class="en">Were you at home?</b></p>` },
      { t: 'Preguntas con Wh-', p: `<p>La palabra que pregunta va delante, y después el orden de siempre: <b>did + sujeto + infinitivo</b>. En español basta con «¿Dónde fuiste?»; en inglés no pueden faltar ni <b class="en">did</b> ni el sujeto.</p>
        <div class="chips col">{Where did you go?|¿Adónde fuiste?}{What did you buy?|¿Qué compraste?}{When did they leave?|¿Cuándo se fueron?}{Why did she leave?|¿Por qué se fue?}{Where did you put the keys?|¿Dónde pusiste las llaves?}{How much did you pay?|¿Cuánto pagaste?}{How much did it cost?|¿Cuánto costó?}</div>` },
    ],
    dialog: `
      # Un sombrero muy irlandés
      @ Pablo, Kate
      A: Hi, Kate! Sorry I'm late. I lost my phone this morning. | ¡Hola, Kate! Siento llegar tarde. Esta mañana perdí el móvil.
      B: Oh no! Did you find it? | ¡Vaya! ¿Lo encontraste?
      A: Yes, I did. I left it in a taxi, and the driver brought it to the hotel. | Sí. Me lo dejé en un taxi y el taxista lo trajo al hotel.
      B: What a nice man! And what did you do yesterday? | ¡Qué hombre más majo! ¿Y qué hiciste ayer?
      A: I went to Trinity College and saw the Book of Kells. Then I bought this hat. | Fui al Trinity College y vi el Libro de Kells. Luego compré este sombrero.
      B: It's very… green. How much did you pay for it? | Es muy… verde. ¿Cuánto pagaste por él?
      A: Twenty euros. The man in the shop said it was a real Irish hat. | Veinte euros. El de la tienda dijo que era un auténtico sombrero irlandés.
      B: Pablo, I think he told you a nice story. | Pablo, me parece que te contó un cuento muy bonito.
      ? ¿Dónde se dejó Pablo el móvil? | En un taxi | En el hotel | En una tienda
      ? ¿Qué compró Pablo? | Un sombrero verde | Un libro | Un paraguas
      ? ¿Cuánto pagó? | Veinte euros | Doce euros | Cincuenta euros`,
  },

  // ---------------------------------------------------------------- 2 · Kilkenny: planes, be going to
  {
    id: 'kilkenny',
    st: {
      name: 'Kilkenny', es: 'Kilkenny', title: 'Planes e intenciones: going to', mi: 80, disc: 'Going to',
      fact: 'Kilkenny es una de las ciudades medievales mejor conservadas de Irlanda. Su castillo, a orillas del río Nore, fue de la familia Butler desde 1391 hasta 1967, cuando lo cedieron al pueblo de Kilkenny por un precio simbólico de 50 libras.',
    },
    words: `
      tomorrow | mañana | 📆
      tonight | esta noche | 🌙
      next week | la semana que viene | ⏭️
      soon | pronto | 🔜
      later | luego, más tarde | 🕒
      plan | plan | 📝
      trip | viaje, excursión | 🧭
      next year | el año que viene | 🗓️
      the day after tomorrow | pasado mañana | ⏩
      book | reservar | 📲
      castle | castillo | 🏰
      invite | invitar | 💌
      party | fiesta | 🎉
      rent | alquilar | 🔑
      suitcase | maleta | 🧳
      pack | hacer la maleta | 🎒
      flight | vuelo | 🛫
      free | libre | 🕊️`,
    say: `
      I'm going to visit Kilkenny Castle tomorrow. | Mañana voy a visitar el castillo de Kilkenny.
      What are you going to do tonight? | ¿Qué vas a hacer esta noche?
      We're going to stay in a small hotel. | Vamos a alojarnos en un hotel pequeño.
      She isn't going to come to the party. | No va a venir a la fiesta.
      Are you going to book a table? | ¿Vas a reservar mesa?
      It's going to rain. Look at those clouds! | Va a llover. ¡Mira esas nubes!
      I'm meeting Sarah at six o'clock. | He quedado con Sarah a las seis.
      They're going to buy a house next year. | Van a comprar una casa el año que viene.
      I'm going to pack my suitcase tonight. | Esta noche voy a hacer la maleta.
      I'm not working tomorrow, so I'm free. | Mañana no trabajo, así que estoy libre.
      We're going to rent a car next week. | Vamos a alquilar un coche la semana que viene.
      See you soon! | ¡Hasta pronto!`,
    fill: `
      I'm going [to visit/visit/visiting] my aunt tomorrow. | Mañana voy a visitar a mi tía. | Detrás de <b class="en">going</b> va siempre <b class="en">to</b> + infinitivo: <b class="en">I'm going to visit</b>. Como «voy a visitar», con su «a».
      [Are/Do/Is] you going to book a room? | ¿Vas a reservar habitación? | <b class="en">Going to</b> se construye con <b class="en">to be</b>, así que se pregunta con <b class="en">are</b>, no con <b class="en">do</b>: <b class="en">Are you going to…?</b>
      We [are/—/do] going to rent a car. | Vamos a alquilar un coche. | No te comas el verbo to be: «vamos a» es <b class="en">we are going to</b>. «We going to» no existe.
      She [isn't going/don't go/not going] to take the bus. | No va a coger el autobús. | Se niega con <b class="en">not</b> detrás de to be: <b class="en">she isn't going to</b>. Aquí no pintan nada <b class="en">do</b> ni <b class="en">does</b>.
      Look at the sky! It's [going to/go to/going] rain. | ¡Mira el cielo! Va a llover. | Cuando ves venir algo (esas nubes…) también se usa <b class="en">going to</b>: <b class="en">It's going to rain</b>.
      See you [next week/the next week/week next]! | ¡Hasta la semana que viene! | «La semana que viene» es <b class="en">next week</b>, sin <b class="en">the</b>. Igual que <b class="en">next month</b> y <b class="en">next year</b>.
      They're arriving [on/in/at] Friday morning. | Llegan el viernes por la mañana. | Con los días va <b class="en">on</b>, aunque después se diga la parte del día: <b class="en">on Friday morning</b>.
      I'm [meeting/meet/meets] Tom at six o'clock tonight. | He quedado con Tom esta tarde a las seis. | Una cita ya acordada se dice con el presente continuo: <b class="en">I'm meeting Tom</b>. Detrás de <b class="en">I'm</b> hace falta la forma en <b class="en">-ing</b>.`,
    order: `
      What are you going to do tonight? | is
      She isn't going to come to the party. | don't
      I'm meeting Sarah at six o'clock. | meet
      We're going to stay in a small hotel. | stays`,
    notes: [
      { t: 'Be going to: «voy a…»', p: `<p>Para contar lo que piensas hacer, el inglés usa lo mismo que el español: «ir a» + infinitivo. Se forma con <b>to be + going to + infinitivo</b>, y lo único que cambia es el verbo to be.</p>
        <div class="forms">{I'm going to visit|voy a visitar}{you're going to visit|vas a visitar}{she's going to visit|va a visitar}{we're going to visit|vamos a visitar}{they're going to visit|van a visitar}</div>
        <p>Dos despistes típicos: comerse el to be («I going to») o comerse el <b class="en">to</b> («I'm going visit»). También sirve cuando ves que algo está a punto de pasar: <b class="en">It's going to rain</b>.</p>` },
      { t: 'Negar y preguntar', p: `<p>Como manda to be: para negar, <b class="en">not</b>; para preguntar, el verbo to be salta delante del sujeto. Ni rastro de <b class="en">do</b>.</p>
        <div class="chips col">{I'm not going to pay.|No voy a pagar.}{Are you going to pay?|¿Vas a pagar?}{What are you going to do?|¿Qué vas a hacer?}</div>
        <p>Las expresiones de futuro van al principio o al final de la frase, y <b class="en">next</b> no lleva <b class="en">the</b>:</p>
        <div class="chips">{tomorrow|mañana}{tonight|esta noche}{next week|la semana que viene}{the day after tomorrow|pasado mañana}{next year|el año que viene}{soon|pronto}</div>` },
      { t: 'Ya está acordado: presente continuo', p: `<p>Si el plan ya está cerrado (has quedado con alguien, tienes el billete, está en la agenda), se usa el <b>presente continuo</b> con una expresión de futuro. En español decimos «Mañana ceno con Ana»; en inglés ese presente simple no vale: hace falta <b class="en">-ing</b>.</p>
        <div class="chips col">{I'm having dinner with Ana tomorrow.|Mañana ceno con Ana.}{We're leaving on Friday.|Nos vamos el viernes.}{What are you doing tonight?|¿Qué haces esta noche?}</div>
        <p><b class="en">Going to</b> es la intención; el presente continuo, la cita ya fijada. Muchas veces valen los dos.</p>` },
    ],
    dialog: `
      # Planes para el fin de semana
      @ Mark, Emma
      A: What are you going to do this weekend, Emma? | ¿Qué vas a hacer este fin de semana, Emma?
      B: I'm going to visit Kilkenny Castle. I'm leaving tomorrow morning. | Voy a visitar el castillo de Kilkenny. Salgo mañana por la mañana.
      A: Nice! Are you going to stay in a hotel? | ¡Qué bien! ¿Vas a alojarte en un hotel?
      B: No, I'm staying with my friend Lucy. She knows the city very well. | No, me quedo en casa de mi amiga Lucy. Conoce muy bien la ciudad.
      A: And what are you doing on Sunday evening? | ¿Y qué haces el domingo por la tarde?
      B: I'm free on Sunday. Why? | El domingo estoy libre. ¿Por qué?
      A: Because I'm going to cook dinner, and you're going to love it. | Porque voy a hacer la cena, y te va a encantar.
      B: Are you going to cook? Then I'm going to bring a pizza! | ¿Que vas a cocinar tú? ¡Pues yo voy a llevar una pizza!
      ? ¿Dónde va a dormir Emma en Kilkenny? | En casa de una amiga | En un hotel | En el castillo
      ? ¿Qué va a hacer Mark el domingo? | Preparar la cena | Visitar un castillo | Reservar una mesa
      ? ¿Por qué va a llevar Emma una pizza? | Porque no se fía de cómo cocina Mark | Porque Mark se la pide | Porque es su cumpleaños`,
  },

  // ---------------------------------------------------------------- 3 · Waterford: comparativos y superlativos
  {
    id: 'waterford',
    st: {
      name: 'Waterford', es: 'Waterford', title: 'Comparar: más que, el más…', mi: 112, disc: 'Better',
      fact: 'Waterford presume de ser la ciudad más antigua de Irlanda: la fundaron los vikingos en el año 914. Su Torre de Reginald todavía lleva un nombre vikingo, y desde 1783 la ciudad es famosa en todo el mundo por su cristal tallado.',
    },
    words: `
      safe | seguro | 🦺 | safer · safest
      far | lejos | 🛣️ | further · furthest
      heavy | pesado | 🏋️ | heavier · heaviest
      high | alto (una montaña, un precio) | 📈 | higher · highest
      fast | rápido | 🐆 | faster · fastest
      slow | lento | 🐢 | slower · slowest
      dangerous | peligroso | ⚠️ | more dangerous
      interesting | interesante | 🧐 | more interesting
      boring | aburrido | 🥱 | more boring
      comfortable | cómodo | 🛋️ | more comfortable
      noisy | ruidoso | 📢 | noisier · noisiest
      quiet | tranquilo, silencioso | 🤫 | quieter · quietest
      friendly | simpático, amable | 😊 | friendlier · friendliest
      better | mejor | 👍 | de good
      worse | peor | 👎 | de bad
      best | el mejor | 🥇 | the best
      worst | el peor | 🥴 | the worst
      than | que (al comparar) | ⚖️`,
    say: `
      What's the highest mountain in Ireland? | ¿Cuál es la montaña más alta de Irlanda?
      The train is faster than the bus. | El tren es más rápido que el autobús.
      This hotel is more expensive than that one. | Este hotel es más caro que ese.
      It's the oldest city in Ireland. | Es la ciudad más antigua de Irlanda.
      What's the best restaurant in town? | ¿Cuál es el mejor restaurante de la ciudad?
      The weather is worse today. | Hoy hace peor tiempo.
      Cork isn't as big as Dublin. | Cork no es tan grande como Dublín.
      This is the most interesting museum in the city. | Este es el museo más interesante de la ciudad.
      The station is further than I thought. | La estación está más lejos de lo que creía.
      She's the tallest girl in the class. | Es la chica más alta de la clase.
      Which is safer, the train or the car? | ¿Qué es más seguro, el tren o el coche?
      That was the worst coffee of my life! | ¡Fue el peor café de mi vida!`,
    fill: `
      The train is [faster/more fast/fastest] than the bus. | El tren es más rápido que el autobús. | Los adjetivos cortos hacen el comparativo con <b>-er</b>: <b class="en">fast → faster</b>. <b class="en">More</b> se guarda para los largos.
      This hotel is [more expensive/expensiver/more expensiver] than that one. | Este hotel es más caro que ese. | Los adjetivos largos (de tres sílabas o más) no admiten -er: llevan <b class="en">more</b> delante.
      Dublin is bigger [than/that/as] Waterford. | Dublín es más grande que Waterford. | El «que» de las comparaciones es <b class="en">than</b>. <b class="en">That</b> es «que» en otros casos («el libro que…»), y aquí no vale.
      It's the oldest city [in/of/from] Ireland. | Es la ciudad más antigua de Irlanda. | Con el superlativo, el lugar o el grupo se introduce con <b class="en">in</b>: <b class="en">in Ireland</b>, <b class="en">in the world</b>, <b class="en">in the class</b>. El «de» español engaña.
      This is [the best/the better/the most good] pub in town. | Este es el mejor pub de la ciudad. | <b class="en">Good</b> es irregular: <b class="en">good → better → the best</b>. «El mejor» es <b class="en">the best</b>.
      Today the weather is [worse/more bad/worst] than yesterday. | Hoy hace peor tiempo que ayer. | <b class="en">Bad</b> también es irregular: <b class="en">bad → worse → the worst</b>. Con <b class="en">than</b> va el comparativo, <b class="en">worse</b>.
      Cork isn't as big [as/than/that] Dublin. | Cork no es tan grande como Dublín. | «Tan… como» es <b class="en">as … as</b>, con <b class="en">as</b> las dos veces. <b class="en">Than</b> solo va con el comparativo (bigger than).
      My street is [noisier/noisyer/more noisier] than your street. | Mi calle es más ruidosa que la tuya. | Los adjetivos de dos sílabas acabados en -y cambian la y por i y añaden -er: <b class="en">noisy → noisier</b>, <b class="en">easy → easier</b>, <b class="en">happy → happier</b>.`,
    order: `
      It's the oldest city in Ireland. | than
      What's the best restaurant in town? | better
      She's the tallest girl in the class. | most
      This hotel is more expensive than that one. | most | That hotel is more expensive than this one.`,
    notes: [
      { t: 'Más… que: -er o more', p: `<p>Para comparar hay dos caminos, según lo largo que sea el adjetivo. A los cortos (una sílaba, o dos acabadas en -y) se les pega <b>-er</b>; a los largos se les pone delante <b class="en">more</b>. Nunca las dos cosas a la vez: «more bigger» no existe.</p>
        <div class="forms">{older|más viejo}{cheaper|más barato}{bigger|más grande}{noisier|más ruidoso}{more expensive|más caro}{more interesting|más interesante}</div>
        <p>Al escribir: <b class="en">big → bigger</b> (se dobla la consonante) y <b class="en">noisy → noisier</b> (la y pasa a i). Y «que» es <b class="en">than</b>, no <b class="en">that</b>:</p>
        <div class="chips col">{The train is faster than the bus.|El tren es más rápido que el autobús.}</div>` },
      { t: 'El más…: the -est o the most', p: `<p>Para decir «el más…» pasa lo mismo: los cortos acaban en <b>-est</b> y los largos llevan <b class="en">the most</b>. Siempre con <b class="en">the</b>.</p>
        <div class="forms">{the oldest|el más viejo}{the cheapest|el más barato}{the biggest|el más grande}{the noisiest|el más ruidoso}{the most expensive|el más caro}{the most interesting|el más interesante}</div>
        <p>Ojo con la preposición: «la más alta <b>de</b> la clase» es <b class="en">in the class</b>, y «el mejor <b>del</b> mundo», <b class="en">in the world</b>. Con lugares y grupos, <b class="en">in</b> y no <b class="en">of</b>.</p>
        <div class="chips col">{It's the oldest city in Ireland.|Es la ciudad más antigua de Irlanda.}</div>` },
      { t: 'Los irregulares y as … as', p: `<p>Tres adjetivos van por libre, y son de los que más se usan:</p>
        <div class="chips col">{good, better, the best|bueno, mejor, el mejor}{bad, worse, the worst|malo, peor, el peor}{far, further, the furthest|lejos, más lejos, lo más lejos}</div>
        <p>Para decir que dos cosas son iguales se usa <b class="en">as … as</b> («tan… como»), y para decir que una es menos, <b class="en">not as … as</b>:</p>
        <div class="chips col">{Cork is as nice as Dublin.|Cork es tan bonita como Dublín.}{Cork isn't as big as Dublin.|Cork no es tan grande como Dublín.}</div>` },
    ],
    dialog: `
      # ¿Tren o autobús?
      @ Ben, Lucy
      A: Excuse me, what's the best way to get to Cork? | Perdone, ¿cuál es la mejor manera de llegar a Cork?
      B: Well, the train is faster than the bus, but it's more expensive. | Bueno, el tren es más rápido que el autobús, pero es más caro.
      A: And which is more comfortable? | ¿Y cuál es más cómodo?
      B: The train. The bus is cheaper, but it's slower and noisier. | El tren. El autobús es más barato, pero es más lento y más ruidoso.
      A: I see. And is Cork as nice as Waterford? | Ya veo. ¿Y Cork es tan bonita como Waterford?
      B: It's bigger, but Waterford is the oldest city in Ireland. And the friendliest! | Es más grande, pero Waterford es la ciudad más antigua de Irlanda. ¡Y la más simpática!
      A: Are you from Waterford? | ¿Es usted de Waterford?
      B: Of course! That's why I work in the tourist office. | ¡Claro! Por eso trabajo en la oficina de turismo.
      ? ¿Qué es más rápido para ir a Cork? | El tren | El autobús | El coche
      ? ¿Cómo es el autobús? | Más barato, pero más lento | Más caro y más cómodo | Más rápido que el tren
      ? ¿De dónde es Lucy? | De Waterford | De Cork | De Dublín`,
  },

  // ---------------------------------------------------------------- 4 · Cork: cantidades, contables e incontables
  {
    id: 'cork',
    st: {
      name: 'Cork', es: 'Cork', title: 'Cantidades: much, many, a lot of', mi: 190, disc: 'How much?',
      fact: 'Cork es la segunda ciudad de la República de Irlanda. Su centro ocupa una isla entre dos brazos del río Lee, y en su mercado cubierto, el English Market, se vende comida desde 1788: pescado, quesos, pan y especialidades de la zona.',
    },
    words: `
      much | mucho (lo que no se cuenta) | ⏳
      many | muchos (lo que se cuenta) | 🔢
      a lot of | mucho, muchos | 📚
      a few | unos pocos | 🖐️
      a little | un poco (de) | 🤏
      enough | suficiente, bastante | 👌
      too | demasiado | 🥵
      bottle | botella | 🍾 | a bottle of water
      slice | rebanada, loncha | 🍕 | a slice of cake
      piece | trozo | 🧩 | a piece of cheese
      packet | paquete | 📦 | a packet of rice
      tin | lata | 🥫 | a tin of tomatoes
      jar | tarro | 🍯 | a jar of jam
      loaf | barra (de pan) | 🥖 | pl. loaves
      market | mercado | 🧺
      stall | puesto (de mercado) | ⛱️
      flour | harina | 🌾
      honey | miel | 🐝`,
    say: `
      How much cheese do you want? | ¿Cuánto queso quieres?
      How many eggs have we got? | ¿Cuántos huevos tenemos?
      There are a lot of stalls in the market. | Hay muchos puestos en el mercado.
      I haven't got much money. | No tengo mucho dinero.
      Can I have a few tomatoes, please? | ¿Me pone unos tomates, por favor?
      Just a little milk, please. | Solo un poco de leche, por favor.
      I'd like a loaf of bread and a jar of honey. | Quería una barra de pan y un tarro de miel.
      Two tins of tomatoes and a packet of rice, please. | Dos latas de tomate y un paquete de arroz, por favor.
      This soup is too hot. | Esta sopa está demasiado caliente.
      There's too much sugar in my coffee. | Hay demasiado azúcar en mi café.
      There are too many cars in the city centre. | Hay demasiados coches en el centro.
      Have we got enough flour for the cake? | ¿Tenemos suficiente harina para la tarta?`,
    fill: `
      How [much/many/a lot] milk do you want? | ¿Cuánta leche quieres? | La leche no se cuenta (no se dice «dos leches»): con lo incontable se pregunta con <b class="en">How much</b>.
      How [many/much/a lot of] apples have we got? | ¿Cuántas manzanas tenemos? | Las manzanas se cuentan y van en plural: <b class="en">How many</b>. En español «cuánto» y «cuántos» se parecen; en inglés son dos palabras distintas.
      There are [a lot of/much/a lot] people in the market. | Hay mucha gente en el mercado. | En las frases afirmativas, «mucho» es <b class="en">a lot of</b>, y delante de un nombre no puede faltar el <b class="en">of</b>. Además <b class="en">people</b> es plural, así que <b class="en">much</b> no vale.
      Can I have [a few/a little/much] potatoes, please? | ¿Me pone unas pocas patatas, por favor? | Con lo que se cuenta, «unos pocos» es <b class="en">a few</b>. <b class="en">A little</b> es para lo que no se cuenta: <b class="en">a little milk</b>.
      Just [a little/a few/many] sugar, please. | Solo un poco de azúcar, por favor. | El azúcar no se cuenta: <b class="en">a little sugar</b>. Fíjate en que no lleva <b class="en">of</b>: «un poco <b>de</b> azúcar» es <b class="en">a little sugar</b>.
      This bag is [too/too much/very much] heavy. | Esta bolsa pesa demasiado. | Delante de un adjetivo va <b class="en">too</b> a secas: <b class="en">too heavy</b>, <b class="en">too expensive</b>. «Too much heavy» es un error muy nuestro.
      There are too [many/much/—] tourists in summer. | En verano hay demasiados turistas. | Delante de un nombre hace falta <b class="en">too much</b> (incontable) o <b class="en">too many</b> (plural). <b class="en">Tourists</b> es plural: <b class="en">too many</b>.
      We haven't got [enough money/money enough/enough of money]. | No tenemos suficiente dinero. | <b class="en">Enough</b> va delante del nombre y sin <b class="en">of</b>: <b class="en">enough money</b>. Con un adjetivo va detrás: <b class="en">big enough</b>.`,
    order: `
      How many eggs have we got? | much
      There's too much sugar in my coffee. | many
      Have we got enough flour for the cake? | too
      Just a little milk, please. | few`,
    notes: [
      { t: 'Lo que se cuenta y lo que no', p: `<p>En inglés hay nombres que se cuentan (<b class="en">an apple</b>, <b class="en">two apples</b>) y nombres que no: <b class="en">water</b>, <b class="en">bread</b>, <b class="en">rice</b>, <b class="en">money</b>, <b class="en">time</b>. Los que no se cuentan no tienen plural ni llevan <b class="en">a</b> ni <b class="en">an</b>. Nosotros decimos «un pan» o «dos cafés»; en inglés hay que contar el envase o el trozo:</p>
        <div class="forms">{a loaf of bread|una barra de pan}{a slice of cake|un trozo de tarta}{a piece of cheese|un trozo de queso}{a bottle of water|una botella de agua}{a jar of honey|un tarro de miel}{a tin of tomatoes|una lata de tomate}{a packet of rice|un paquete de arroz}{a cup of coffee|una taza de café}</div>
        <p>Si no importa cuánto, basta con <b class="en">some</b>: <b class="en">some bread</b>, <b class="en">some money</b>.</p>` },
      { t: 'Much, many, a lot of', p: `<p>«Mucho» depende de lo que venga detrás. Para preguntar la cantidad: <b class="en">How much</b> con lo que no se cuenta y <b class="en">How many</b> con el plural.</p>
        <div class="chips">{How much milk?|¿Cuánta leche?}{How many eggs?|¿Cuántos huevos?}</div>
        <p>En las frases afirmativas lo normal es <b class="en">a lot of</b>, que vale para todo. <b class="en">Much</b> y <b class="en">many</b> se usan sobre todo al negar y al preguntar. Y para «un poco»: <b class="en">a little</b> (no se cuenta) o <b class="en">a few</b> (se cuenta).</p>
        <div class="forms">{a lot of people|mucha gente}{a lot of money|mucho dinero}{not much time|no mucho tiempo}{not many shops|no muchas tiendas}{a little sugar|un poco de azúcar}{a few apples|unas pocas manzanas}</div>` },
      { t: 'Too y enough: de más y lo justo', p: `<p><b class="en">Too</b> es «demasiado»: más de la cuenta. No lo confundas con <b class="en">very</b>, que solo es «muy». Delante de un adjetivo va solo; delante de un nombre necesita <b class="en">much</b> o <b class="en">many</b>.</p>
        <div class="forms">{too expensive|demasiado caro}{too much noise|demasiado ruido}{too many people|demasiada gente}</div>
        <p><b class="en">Enough</b> es «suficiente». Va <b>delante</b> del nombre y <b>detrás</b> del adjetivo:</p>
        <div class="forms">{enough money|suficiente dinero}{enough eggs|suficientes huevos}{big enough|lo bastante grande}</div>` },
    ],
    dialog: `
      # En el English Market
      @ David, Maria
      A: Good morning! What would you like? | ¡Buenos días! ¿Qué desea?
      B: A loaf of bread and a piece of that cheese, please. | Una barra de pan y un trozo de ese queso, por favor.
      A: How much cheese? Is this enough? | ¿Cuánto queso? ¿Así es suficiente?
      B: That's too much! Just a little, please. It's only for me. | ¡Eso es demasiado! Solo un poco, por favor. Es solo para mí.
      A: No problem. Would you like a few eggs? They're from my farm. | Sin problema. ¿Quiere unos huevos? Son de mi granja.
      B: OK, six eggs. And a jar of honey. How much is that? | Vale, seis huevos. Y un tarro de miel. ¿Cuánto es?
      A: Twelve euros. Oh, there are a lot of people today… | Doce euros. Uy, hoy hay mucha gente…
      B: Yes, too many! Thank you. Goodbye! | Sí, ¡demasiada! Gracias. ¡Adiós!
      ? ¿Cuánto queso quiere Maria? | Solo un poco | Mucho | Nada
      ? ¿Cuántos huevos compra? | Seis | Doce | Ninguno
      ? ¿Qué más se lleva? | Pan y un tarro de miel | Una botella de leche | Harina y azúcar`,
  },

  // ---------------------------------------------------------------- 5 · Killarney: el futuro con will
  {
    id: 'killarney',
    st: {
      name: 'Killarney', es: 'Killarney', title: 'El futuro con will: predecir y prometer', mi: 245, disc: 'Will',
      fact: 'Killarney está a las puertas del primer parque nacional de Irlanda, creado en 1932. Allí están los tres lagos de Killarney y la única manada autóctona de ciervos rojos de la isla. Muy cerca se levanta el Carrauntoohil, la montaña más alta de Irlanda, con 1.038 metros.',
    },
    words: `
      lake | lago | 🏞️
      forest | bosque | 🌲
      hill | colina | 🌄
      waterfall | cascada | 💦
      path | sendero, camino | 👣
      storm | tormenta | ⛈️
      fog | niebla | 🌫️
      forecast | pronóstico (del tiempo) | 📡
      cool | fresco | 🍃
      dry | seco | 🌵
      rainbow | arcoíris | 🌈
      sunset | puesta de sol | 🌇
      call | llamar | 📞
      promise | prometer | 🤞
      carry | llevar (cargar con algo) | 🎒
      hope | esperar (desear) | 🌠
      probably | probablemente | 📊
      maybe | quizá, a lo mejor | 🤷`,
    say: `
      It will rain in the north tomorrow. | Mañana lloverá en el norte.
      I think it'll be cool and sunny later. | Creo que luego hará fresco y sol.
      We won't be late, I promise. | No llegaremos tarde, te lo prometo.
      I'll carry your bag. | Yo te llevo la mochila.
      Will it be cold at the lake? | ¿Hará frío en el lago?
      No, it won't. It'll be warm and dry. | No. Hará bueno y no lloverá.
      I'll call you tonight. | Te llamo esta noche.
      I don't think it will snow. | No creo que nieve.
      Maybe we'll see a rainbow. | A lo mejor vemos un arcoíris.
      We'll probably arrive before sunset. | Seguramente llegaremos antes de la puesta de sol.
      The forecast says there'll be fog in the morning. | El pronóstico dice que habrá niebla por la mañana.
      I hope you'll like the waterfall. | Espero que te guste la cascada.`,
    fill: `
      I think it [will rain/will rains/rains] tomorrow. | Creo que mañana lloverá. | El futuro se hace con <b class="en">will</b> + infinitivo, sin -s ni nada más: <b class="en">it will rain</b>. Para predecir no vale el presente.
      I promise I [won't/willn't/don't will] forget. | Te prometo que no se me olvidará. | La negación de <b class="en">will</b> es <b class="en">will not</b>, que se contrae en <b class="en">won't</b>. No lleva <b class="en">do</b>: «don't will» no existe.
      She [will be/will is/wills be] here at six. | Estará aquí a las seis. | <b class="en">Will</b> es igual para todas las personas (nunca «wills») y detrás va el infinitivo: <b class="en">will be</b>.
      [Will you/Do you will/Will you to] help me, please? | ¿Me ayudas, por favor? | Para preguntar, <b class="en">will</b> salta delante del sujeto, sin <b class="en">do</b>. <b class="en">Will you…?</b> sirve también para pedir un favor.
      That bag looks heavy. [I'll/I/I'm] carry it. | Esa mochila parece pesada. Ya la llevo yo. | Lo que decides en el momento, o lo que te ofreces a hacer, se dice con <b class="en">will</b>: <b class="en">I'll carry it</b>. El presente español («ya la llevo yo») aquí engaña.
      I'll [send/to send/sending] you the photos tonight. | Te mando las fotos esta noche. | Detrás de <b class="en">will</b> va el infinitivo sin <b class="en">to</b>: <b class="en">I'll send</b>.
      Will it be cold? No, it [won't/isn't/not will]. | ¿Hará frío? No. | La respuesta corta repite el verbo auxiliar de la pregunta: <b class="en">Yes, it will</b> o <b class="en">No, it won't</b>.
      There [will be/will is/will have] a storm tonight. | Esta noche habrá tormenta. | «Habrá» es el futuro de <b class="en">there is</b>: <b class="en">there will be</b>. Con <b class="en">have</b> no se dice «haber» en este sentido.`,
    order: `
      I'll carry your bag. | to
      I don't think it will snow. | is
      Will it be cold at the lake? | do
      We'll probably arrive before sunset. | to | Probably we'll arrive before sunset.`,
    notes: [
      { t: 'Will: el futuro más sencillo', p: `<p>El futuro inglés no cambia la terminación del verbo, como «iré, irás, irá»: pone <b class="en">will</b> delante del infinitivo, igual para todas las personas. Al hablar se acorta en <b class="en">'ll</b>, y la negación es <b class="en">won't</b>.</p>
        <div class="forms">{I'll go|iré}{you'll go|irás}{she'll go|irá}{we'll go|iremos}{they'll go|irán}{I won't go|no iré}</div>
        <p>Para preguntar, <b class="en">will</b> pasa delante del sujeto:</p>
        <div class="chips">{Will it rain?|¿Lloverá?}{Yes, it will.|Sí.}{No, it won't.|No.}</div>` },
      { t: 'Para qué sirve will', p: `<p>Con <b class="en">will</b> se dice lo que uno cree que pasará (muchas veces con <b class="en">I think</b>, <b class="en">probably</b> o <b class="en">maybe</b>), lo que se decide en ese mismo momento, lo que se ofrece y lo que se promete. En español ahí usamos el presente («te llevo la maleta», «te llamo luego»); en inglés hace falta <b class="en">will</b>.</p>
        <div class="chips col">{I think it'll rain.|Creo que lloverá.}{I'll have the soup, please.|Yo tomaré la sopa, por favor.}{I'll help you.|Yo te ayudo.}{I won't be late, I promise.|No llegaré tarde, te lo prometo.}</div>
        <p>Y un detalle: «creo que no lloverá» se dice negando <b class="en">think</b>: <b class="en">I don't think it will rain</b>.</p>` },
      { t: '¿Will o going to?', p: `<p>Los dos hablan del futuro, pero no son lo mismo. <b class="en">Going to</b> es para lo que ya tenías pensado o lo que se ve venir. <b class="en">Will</b> es para lo que decides sobre la marcha y para lo que simplemente crees que pasará.</p>
        <div class="chips col">{I'm going to visit my aunt on Sunday.|El domingo voy a visitar a mi tía.}{OK, I'll come with you.|Vale, voy contigo.}{Look! It's going to rain.|¡Mira! Va a llover.}{I think it'll rain tomorrow.|Creo que mañana lloverá.}</div>` },
    ],
    dialog: `
      # Una excursión por el parque
      @ Jack, Sarah
      A: Look at those clouds, Sarah. I think it'll rain. | Mira esas nubes, Sarah. Creo que va a llover.
      B: No, it won't. The forecast says it'll be warm and dry. | Qué va. El pronóstico dice que hará bueno y no lloverá.
      A: OK. Is the waterfall far? Will we arrive before lunch? | Vale. ¿Está lejos la cascada? ¿Llegaremos antes de comer?
      B: Probably. It's only an hour on this path. | Seguramente. Es solo una hora por este sendero.
      A: An hour! This bag is too heavy. | ¡Una hora! Esta mochila pesa demasiado.
      B: Give it to me. I'll carry it. | Dámela. Ya la llevo yo.
      A: Thanks! I promise I'll make dinner tonight. | ¡Gracias! Te prometo que esta noche hago yo la cena.
      B: Great. Oh no… Is that rain? | Genial. Ay, no… ¿Eso es lluvia?
      ? ¿Qué dice el pronóstico? | Que hará bueno | Que lloverá | Que habrá niebla
      ? ¿Quién lleva la mochila al final? | Sarah | Jack | Nadie
      ? ¿Qué promete Jack? | Hacer la cena | Llevar el mapa | Llamar por la noche`,
  },

  // ---------------------------------------------------------------- 6 · Limerick: obligación y consejo
  {
    id: 'limerick',
    st: {
      name: 'Limerick', es: 'Limerick', title: 'Obligación y consejo: must, should', mi: 315, disc: 'Should',
      fact: 'Limerick está a orillas del Shannon, el río más largo de Irlanda, con unos 360 kilómetros. El castillo del Rey Juan vigila el río desde hace más de ochocientos años, y la ciudad da nombre al «limerick», un poema humorístico de cinco versos.',
    },
    words: `
      headache | dolor de cabeza | 🤕
      cough | tos | 😷
      have a cold | estar resfriado | 🤧
      temperature | fiebre, temperatura | 🌡️
      sore throat | dolor de garganta | 😣
      stomach ache | dolor de estómago | 🤢
      ill | enfermo | 🤒
      medicine | medicamento, medicina | 💊
      dentist | dentista | 🦷
      prescription | receta (del médico) | 📃
      appointment | cita (con el médico…) | 🗓️
      hurt | doler, hacer daño | 🩹 | hurt · hurt
      rest | descansar | 🛌
      rule | norma, regla | 📏
      seat belt | cinturón de seguridad | 💺
      helmet | casco | ⛑️
      queue | cola; hacer cola | 🧍
      advice | consejo, consejos | 💡 | incontable`,
    say: `
      You have to wear a seat belt. | Tienes que ponerte el cinturón.
      I have to make an appointment with the doctor. | Tengo que pedir cita con el médico.
      Do I have to pay now? | ¿Tengo que pagar ahora?
      You don't have to book. It's never full. | No hace falta reservar. Nunca está lleno.
      She has to take this medicine every day. | Tiene que tomar este medicamento todos los días.
      You must be quiet in the hospital. | En el hospital hay que estar en silencio.
      You mustn't smoke in here. | Aquí dentro no se puede fumar.
      You should see a doctor. | Deberías ir al médico.
      You shouldn't go to work when you're ill. | No deberías ir a trabajar si estás enfermo.
      What should I do? | ¿Qué debería hacer?
      I've got a headache and a sore throat. | Me duele la cabeza y la garganta.
      We had to queue for an hour. | Tuvimos que hacer cola una hora.`,
    fill: `
      She [has to/have to/must to] work on Saturdays. | Tiene que trabajar los sábados. | Con he, she, it es <b class="en">has to</b>. Y <b class="en">must</b> nunca lleva <b class="en">to</b> detrás: «must to» es un error muy típico.
      You must [wear/to wear/wearing] a helmet. | Tienes que llevar casco. | Detrás de <b class="en">must</b> va el infinitivo sin <b class="en">to</b>: <b class="en">must wear</b>. Lo mismo que con <b class="en">can</b>.
      Does he [have to/has to/must] pay now? | ¿Tiene que pagar ahora? | <b class="en">Have to</b> pregunta y niega con <b class="en">do</b> y <b class="en">does</b>, como cualquier verbo. Detrás de <b class="en">does</b>, el infinitivo: <b class="en">have to</b>.
      It's Sunday: you [don't have to/mustn't/haven't to] get up early. | Es domingo: no tienes que madrugar. | <b class="en">Don't have to</b> es «no hace falta»: puedes, pero no es obligatorio. <b class="en">Mustn't</b> sería «está prohibido», que es otra cosa.
      You [mustn't/don't have to/haven't to] smoke here: it's dangerous. | Aquí no se puede fumar: es peligroso. | Lo prohibido se dice con <b class="en">mustn't</b>. <b class="en">Don't have to</b> solo quiere decir que no es necesario.
      You [should/should to/must to] see a doctor. | Deberías ir al médico. | Un consejo se da con <b class="en">should</b> + infinitivo sin <b class="en">to</b>: <b class="en">You should see…</b>
      Yesterday I [had to/must/musted] go to the dentist. | Ayer tuve que ir al dentista. | <b class="en">Must</b> no tiene pasado. Para decir «tuve que» se usa el pasado de have to: <b class="en">had to</b>.
      I've got [a/—/the] headache. | Me duele la cabeza. | Los dolores acabados en -ache y otros males se «tienen» y llevan <b class="en">a</b>: <b class="en">a headache</b>, <b class="en">a cough</b>, <b class="en">a cold</b>, <b class="en">a temperature</b>.`,
    order: `
      Do I have to pay now? | has
      You mustn't smoke in here. | to
      You should see a doctor. | to
      She has to take this medicine every day. | have`,
    notes: [
      { t: 'Have to: «tener que»', p: `<p><b class="en">Have to</b> es «tener que»: una obligación que viene de fuera (el trabajo, el horario, las normas). Se porta como un verbo normal: <b class="en">has to</b> con he, she, it, y pregunta y niega con <b class="en">do</b> y <b class="en">does</b>. En pasado, <b class="en">had to</b>.</p>
        <div class="forms">{I have to go|tengo que irme}{she has to go|tiene que irse}{Do I have to go?|¿Tengo que ir?}{I had to go|tuve que irme}</div>
        <p>La negativa no prohíbe nada: <b class="en">don't have to</b> es «no hace falta».</p>
        <div class="chips col">{You don't have to pay.|No hace falta que pagues.}</div>` },
      { t: 'Must y mustn\'t', p: `<p><b class="en">Must</b> también es obligación: lo dicen las normas (<b class="en">the rules</b>) y los carteles, o lo dices tú porque te parece necesario. Es un verbo como <b class="en">can</b>: no lleva -s, ni <b class="en">to</b> detrás, ni <b class="en">do</b> para preguntar o negar.</p>
        <div class="chips col">{You must wear a helmet.|Hay que llevar casco.}{You mustn't park here.|Aquí no se puede aparcar.}</div>
        <p>La trampa está en las negativas, que no significan lo mismo: <b class="en">mustn't</b> es <b>prohibido</b>; <b class="en">don't have to</b> es <b>no es necesario</b>.</p>
        <div class="chips col">{You mustn't come.|No debes venir (te lo prohíbo).}{You don't have to come.|No hace falta que vengas.}</div>` },
      { t: 'Should: dar consejos', p: `<p>Para aconsejar se usa <b class="en">should</b> («deberías») y <b class="en">shouldn't</b> («no deberías»), con el infinitivo sin <b class="en">to</b>. Suena mucho más suave que <b class="en">must</b>.</p>
        <div class="chips col">{You should rest.|Deberías descansar.}{You shouldn't work today.|Hoy no deberías trabajar.}{What should I do?|¿Qué debería hacer?}</div>
        <p>Y para decirle al médico qué te pasa: en inglés los males se «tienen», y lo que duele es el sujeto de <b class="en">hurt</b>.</p>
        <div class="chips col">{I've got a headache.|Me duele la cabeza.}{I've got a cold.|Estoy resfriado.}{I've got a stomach ache.|Me duele el estómago.}{My foot hurts.|Me duele el pie.}</div>` },
    ],
    dialog: `
      # En la consulta del médico
      @ Dr Kelly, Anna
      A: Good morning. What's the problem? | Buenos días. ¿Qué le pasa?
      B: I've got a sore throat and a cough, and my head hurts. | Me duele la garganta, tengo tos y me duele la cabeza.
      A: Let me see… You've got a temperature too. You should stay in bed. | A ver… También tiene fiebre. Debería quedarse en la cama.
      B: Do I have to take any medicine? | ¿Tengo que tomar algún medicamento?
      A: Yes. Take this prescription to the chemist's. And you mustn't go to work. | Sí. Lleve esta receta a la farmacia. Y no debe ir a trabajar.
      B: Oh, I don't have to work this week. I'm on holiday! | Ah, esta semana no tengo que trabajar. ¡Estoy de vacaciones!
      A: On holiday in Ireland with a cold? Then my advice is: drink a lot of hot tea. | ¿De vacaciones en Irlanda y resfriada? Pues mi consejo es: beba mucho té caliente.
      B: Hot tea, in bed, in the rain. What a holiday! | Té caliente, en la cama y lloviendo. ¡Menudas vacaciones!
      ? ¿Qué le pasa a Anna? | Le duele la garganta y tiene tos | Le duele el estómago | Se ha hecho daño en un pie
      ? ¿Qué no debe hacer? | Ir a trabajar | Beber té | Quedarse en la cama
      ? ¿Por qué no tiene que trabajar esta semana? | Porque está de vacaciones | Porque no tiene trabajo | Porque es domingo`,
  },

  // ---------------------------------------------------------------- 7 · Galway: el present perfect, experiencias
  {
    id: 'galway',
    st: {
      name: 'Galway', es: 'Galway', title: 'Experiencias: have you ever…?', mi: 380, disc: 'Ever?',
      fact: 'A Galway, en la costa oeste, la llaman «la ciudad de las tribus» por las catorce familias de comerciantes que la gobernaron en la Edad Media. De su antiguo barrio de pescadores, el Claddagh, viene el famoso anillo con dos manos, un corazón y una corona.',
    },
    words: `
      fly | volar | ✈️ | flew · flown
      ride | montar | 🐎 | rode · ridden
      write | escribir | ✍️ | wrote · written
      catch | coger, atrapar | 🥅 | caught · caught
      sleep | dormir | 😴 | slept · slept
      win | ganar | 🏆 | won · won
      hear | oír | 👂 | heard · heard
      try | probar, intentar | 😋 | tried · tried
      climb | escalar | 🧗 | también: subir
      travel | viajar | 🌍 | travelled · travelled
      abroad | en el extranjero | 🛂
      country | país | 🗺️ | pl. countries
      foreign | extranjero | 🌐
      ever | alguna vez | ❓
      once | una vez | ☝️
      twice | dos veces | ✌️
      been to | estado en (y ha vuelto) | 🔁
      gone to | ido a (y sigue allí) | ➡️`,
    say: `
      Have you ever been to Ireland? | ¿Has estado alguna vez en Irlanda?
      Yes, I have. I've been there twice. | Sí. He estado dos veces.
      I've never ridden a horse. | Nunca he montado a caballo.
      She has travelled to a lot of foreign countries. | Ha viajado a muchos países extranjeros.
      Have you ever tried Irish food? | ¿Has probado alguna vez la comida irlandesa?
      He's never flown in a small plane. | Nunca ha volado en avioneta.
      Tom has gone to Galway. He's coming back on Monday. | Tom se ha ido a Galway. Vuelve el lunes.
      My brother has caught a very big fish. | Mi hermano ha pescado un pez muy grande.
      Has she ever driven on the left? | ¿Ha conducido alguna vez por la izquierda?
      He has won the lottery twice! | ¡Le ha tocado la lotería dos veces!
      They've climbed a lot of mountains abroad. | Han subido muchas montañas en el extranjero.
      It's the best fish I've ever eaten. | Es el mejor pescado que he comido en mi vida.`,
    fill: `
      I've [never been/never was/never be] to Scotland. | Nunca he estado en Escocia. | Detrás de <b class="en">have</b> va el participio: el de <b class="en">be</b> es <b class="en">been</b>. <b class="en">Was</b> es el pasado y aquí no vale.
      Have you ever [ridden/rode/ride] a horse? | ¿Has montado alguna vez a caballo? | En los verbos irregulares el participio (tercera columna) puede ser distinto del pasado: <b class="en">ride → rode → ridden</b>.
      She [has/have/is] travelled to ten countries. | Ha viajado a diez países. | Con he, she, it el auxiliar es <b class="en">has</b>. Y siempre es <b class="en">have</b>, nunca <b class="en">be</b>, aunque el verbo sea de movimiento.
      Have you [ever been/been ever/ever went] to Galway? | ¿Has estado alguna vez en Galway? | <b class="en">Ever</b> («alguna vez») va entre el sujeto y el participio: <b class="en">Have you ever been…?</b>
      Tom isn't here. He's [gone/been/went] to the bank. | Tom no está. Se ha ido al banco. | Si se ha ido y todavía no ha vuelto, <b class="en">has gone</b>. <b class="en">Has been</b> querría decir que fue y ya volvió.
      I've [been/gone/went] to Paris twice. I loved it! | He estado dos veces en París. ¡Me encantó! | Para contar que has visitado un sitio (fuiste y volviste) se usa <b class="en">been to</b>. Con <b class="en">gone</b> seguirías allí.
      Have you ever written a book? No, I [haven't/didn't/don't]. | ¿Has escrito alguna vez un libro? No. | La respuesta corta repite el auxiliar de la pregunta: <b class="en">Yes, I have</b> o <b class="en">No, I haven't</b>.
      I've never [slept/sleeped/sleep] in a castle. | Nunca he dormido en un castillo. | <b class="en">Sleep</b> es irregular: <b class="en">sleep → slept → slept</b>. Con <b class="en">never</b> el verbo va en afirmativo: «I haven't never» sería negar dos veces.`,
    order: `
      Have you ever been to Ireland? | did
      I've never ridden a horse. | rode
      She has travelled to a lot of foreign countries. | have
      Has she ever driven on the left? | drove`,
    notes: [
      { t: 'Present perfect: «he hecho»', p: `<p>Se forma igual que en español: <b>have + participio</b> («he + visitado»). Con he, she, it es <b class="en">has</b>. Al hablar se acorta en <b class="en">'ve</b> y <b class="en">'s</b>. El participio de los verbos regulares es igual que el pasado, con <b>-ed</b>.</p>
        <div class="forms">{I've visited|he visitado}{you've visited|has visitado}{she's visited|ha visitado}{we've visited|hemos visitado}{they've visited|han visitado}</div>
        <p>Sirve para hablar de las experiencias de la vida, sin decir cuándo pasaron. Para preguntar, <b class="en">have</b> salta delante; para negar, <b class="en">haven't</b> o <b class="en">hasn't</b>.</p>
        <div class="chips">{Have you seen it?|¿Lo has visto?}{Yes, I have.|Sí.}{No, I haven't.|No.}{I haven't seen it.|No lo he visto.}</div>` },
      { t: 'Participios irregulares', p: `<p>Los verbos irregulares tienen tres formas: infinitivo, pasado y participio. A veces el pasado y el participio coinciden (<b class="en">bought · bought</b>), pero muchas veces no. Apréndetelos de tres en tres, como una canción:</p>
        <div class="forms">{be, was, been|ser, estar}{go, went, gone|ir}{see, saw, seen|ver}{do, did, done|hacer}{eat, ate, eaten|comer}{fly, flew, flown|volar}{ride, rode, ridden|montar}{write, wrote, written|escribir}{drive, drove, driven|conducir}{swim, swam, swum|nadar}{win, won, won|ganar}</div>
        <p>Detrás de <b class="en">have</b> va siempre la tercera: <b class="en">I've seen</b>, nunca «I've saw».</p>` },
      { t: 'Ever, never, been y gone', p: `<p><b class="en">Ever</b> es «alguna vez» y se usa en las preguntas. <b class="en">Never</b> es «nunca», y lleva el verbo en afirmativo. Los dos van justo delante del participio.</p>
        <div class="chips col">{Have you ever been to London?|¿Has estado alguna vez en Londres?}{I've never been to London.|Nunca he estado en Londres.}{I've been there once.|He estado una vez.}</div>
        <p>«Ha ido» se dice de dos maneras. <b class="en">Been to</b>: fue y ya ha vuelto. <b class="en">Gone to</b>: se ha ido y sigue allí.</p>
        <div class="chips col">{She's been to the bank.|Ha ido al banco (y ha vuelto).}{She's gone to the bank.|Se ha ido al banco (sigue allí).}</div>` },
    ],
    dialog: `
      # En un pub de Galway
      @ Liam, Laura
      A: Welcome to Galway, Laura! Have you ever been to Ireland before? | ¡Bienvenida a Galway, Laura! ¿Habías estado antes en Irlanda?
      B: No, never. But I've travelled a lot. I've been to twenty countries. | No, nunca. Pero he viajado mucho. He estado en veinte países.
      A: Twenty! And have you ever heard real Irish music? | ¡Veinte! ¿Y has oído alguna vez música irlandesa de verdad?
      B: No, I haven't. And I've never tried Irish food. | No. Y tampoco he probado nunca la comida irlandesa.
      A: Then this is the best pub for you. Where's your friend Marta? | Pues este es el mejor pub para ti. ¿Dónde está tu amiga Marta?
      B: She's gone to the hotel. She's very tired. | Se ha ido al hotel. Está muy cansada.
      A: Oh, poor Marta! Have you ever danced to Irish music? | ¡Pobre Marta! ¿Has bailado alguna vez música irlandesa?
      B: No, I haven't… and I'm not going to start tonight! | No… ¡y no voy a empezar esta noche!
      ? ¿Ha estado Laura antes en Irlanda? | No, nunca | Sí, dos veces | Sí, una vez
      ? ¿En cuántos países ha estado? | En veinte | En doce | En dos
      ? ¿Dónde está Marta? | Se ha ido al hotel | Está bailando | Ha vuelto a Madrid`,
  },

  // ---------------------------------------------------------------- 8 · Westport: present perfect o past simple; just, already, yet; for y since
  {
    id: 'westport',
    st: {
      name: 'Westport', es: 'Westport', title: '¿He hecho o hice? Just, yet, for, since', mi: 430, disc: 'Since',
      fact: 'Westport está al pie del Croagh Patrick, la montaña sagrada de Irlanda, de 764 metros. Según la tradición, san Patricio ayunó en su cima durante cuarenta días en el año 441, y cada último domingo de julio miles de peregrinos suben hasta arriba.',
    },
    words: `
      just | ahora mismo (acabar de) | ⏱️
      already | ya | ☑️
      yet | ya (al preguntar), todavía (al negar) | ⌛
      for | durante, desde hace | 📏
      since | desde | 📌
      how long | cuánto tiempo | ⏳
      a long time | mucho tiempo | 🕰️
      recently | hace poco, últimamente | 🆕
      still | todavía, aún | 🧘
      be born | nacer | 👶 | I was born
      grow up | criarse, crecer | 🌱 | grew up · grown up
      get married | casarse | 💒 | got married
      move | mudarse, mover | 🚚
      become | hacerse, llegar a ser | 🦋 | became · become
      begin | empezar | 🎬 | began · begun
      neighbour | vecino | 🏘️
      married | casado | 💍
      top | cima, parte de arriba | 🔝`,
    say: `
      I've lived here for two years. | Vivo aquí desde hace dos años.
      She's worked in this hotel since 2019. | Trabaja en este hotel desde 2019.
      How long have you known Kate? | ¿Cuánto tiempo hace que conoces a Kate?
      We've been married for ten years. | Llevamos diez años casados.
      I've just arrived in Westport. | Acabo de llegar a Westport.
      Have you had breakfast yet? | ¿Ya has desayunado?
      I've already seen that film. | Ya he visto esa película.
      I haven't seen my neighbour recently. | Últimamente no he visto a mi vecino.
      They got married in 2015 and moved to Westport. | Se casaron en 2015 y se mudaron a Westport.
      When did you move to Ireland? | ¿Cuándo te mudaste a Irlanda?
      I was born in Seville, but I grew up in Madrid. | Nací en Sevilla, pero me crie en Madrid.
      He became a teacher in 2010 and he still loves his job. | Se hizo profesor en 2010 y todavía le encanta su trabajo.`,
    fill: `
      I [have lived/live/am living] here for two years. | Vivo aquí desde hace dos años. | Lo que empezó en el pasado y sigue ahora se dice con present perfect, no con presente. «Vivo aquí desde hace…» es <b class="en">I have lived here for…</b>, y no valen ni <b class="en">live</b> ni <b class="en">am living</b>.
      She's worked here [since/for/from] 2019. | Trabaja aquí desde 2019. | <b class="en">Since</b> marca el momento en que empezó: <b class="en">since 2019</b>, <b class="en">since Monday</b>. <b class="en">For</b> es para decir cuánto tiempo dura.
      We've been friends [for/since/during] ten years. | Somos amigos desde hace diez años. | Con una cantidad de tiempo (diez años, dos horas) va <b class="en">for</b>. <b class="en">Since</b> pide un momento concreto, y <b class="en">during</b> no sirve para decir cuánto dura algo.
      The concert [began/has begun/begins] at eight o'clock last night. | El concierto empezó anoche a las ocho. | Si se dice cuándo pasó (<b class="en">last night</b>, <b class="en">yesterday</b>, <b class="en">in 2019</b>), en inglés va el pasado simple. Con esas expresiones el present perfect no se puede usar.
      I've [just/yet/since] finished this book. | Acabo de terminar este libro. | «Acabar de» hacer algo es <b class="en">have just</b> + participio: <b class="en">I've just finished</b>. <b class="en">Just</b> va delante del participio.
      I haven't finished [yet/already/still]. | Todavía no he terminado. | En las negativas, «todavía» es <b class="en">yet</b> y va al final de la frase. <b class="en">Already</b> es «ya» en las afirmativas.
      How long [have you known/do you know/are you knowing] her? | ¿Cuánto tiempo hace que la conoces? | Con <b class="en">How long…?</b> se pregunta por algo que sigue ahora, y por eso va en present perfect: <b class="en">have you known</b>.
      I [was born/born/have born] in 1995. | Nací en 1995. | «Nacer» es <b class="en">be born</b>, y como ya pasó, <b class="en">was born</b>. Decir «I born» es un error muy típico.`,
    order: `
      I've lived here for two years. | since
      Have you had breakfast yet? | has
      How long have you known Kate? | know
      I've already seen that film. | yet | I've seen that film already.`,
    notes: [
      { t: 'He ido ≠ I have gone: dos pasados', p: `<p>Aquí el español de España engaña. Nosotros decimos «esta mañana <b>he ido</b> al banco» o «ayer <b>he visto</b>…». En inglés la regla es más estricta: si dices <b>cuándo</b> pasó (o preguntas cuándo), va el <b>pasado simple</b>. El present perfect es para cuando no se dice cuándo.</p>
        <div class="chips col">{I've been to Galway.|He estado en Galway.}{I went to Galway last week.|Fui a Galway la semana pasada.}{When did you go?|¿Cuándo fuiste?}</div>
        <p>Con <b class="en">yesterday</b>, <b class="en">last week</b>, <b class="en">in 2019</b> o <b class="en">When…?</b> no se usa nunca el present perfect.</p>` },
      { t: 'Just, already, yet', p: `<p>Tres palabritas que van casi siempre con el present perfect. <b class="en">Just</b> es «acabar de». <b class="en">Already</b> es «ya» en las frases afirmativas. Las dos van delante del participio. <b class="en">Yet</b> va al final: es «ya» en las preguntas y «todavía» en las negativas.</p>
        <div class="chips col">{I've just arrived.|Acabo de llegar.}{I've already paid.|Ya he pagado.}{Have you paid yet?|¿Ya has pagado?}{I haven't paid yet.|Todavía no he pagado.}</div>` },
      { t: 'For y since: «desde hace»', p: `<p>Para algo que empezó en el pasado y sigue ahora, el español usa el presente: «vivo aquí desde hace dos años». El inglés no: usa el present perfect. «I live here since two years» son dos errores en una frase.</p>
        <div class="chips col">{I've lived here for two years.|Vivo aquí desde hace dos años.}{How long have you lived here?|¿Cuánto tiempo llevas viviendo aquí?}</div>
        <p><b class="en">For</b> dice cuánto tiempo; <b class="en">since</b>, desde cuándo:</p>
        <div class="forms">{for two years|desde hace dos años}{for a long time|desde hace mucho}{since 2019|desde 2019}{since Monday|desde el lunes}</div>` },
    ],
    dialog: `
      # Recién llegados a Westport
      @ Carlos, Nora
      A: Hello! We've just arrived from Galway. We booked a room for two nights. | ¡Hola! Acabamos de llegar de Galway. Reservamos una habitación para dos noches.
      B: Welcome! Have you had lunch yet? | ¡Bienvenidos! ¿Ya han comido?
      A: No, not yet. Have you lived in Westport for a long time? | No, todavía no. ¿Lleva mucho tiempo viviendo en Westport?
      B: I was born here, and I still live here! I've had this house since 1998. | ¡Nací aquí y aquí sigo! Tengo esta casa desde 1998.
      A: Wow. Have you ever climbed Croagh Patrick? | Vaya. ¿Ha subido alguna vez al Croagh Patrick?
      B: I've climbed it thirty times. I went up last Sunday with my neighbour. | He subido treinta veces. Subí el domingo pasado con mi vecina.
      A: Thirty times! And I haven't climbed your stairs yet. | ¡Treinta veces! Y yo todavía no he subido ni sus escaleras.
      B: Then start now: your room is at the top. | Pues empiece ya: su habitación está arriba del todo.
      ? ¿De dónde acaban de llegar? | De Galway | De Dublín | De Cork
      ? ¿Desde cuándo tiene Nora la casa? | Desde 1998 | Desde hace dos años | Desde el domingo
      ? ¿Cuándo subió Nora por última vez a la montaña? | El domingo pasado | Hace treinta años | Nunca ha subido`,
  },

  // ---------------------------------------------------------------- 9 · Sligo: el pasado continuo y los adverbios de modo
  {
    id: 'sligo',
    st: {
      name: 'Sligo', es: 'Sligo', title: 'Contar historias: was doing… when', mi: 495, disc: 'While',
      fact: 'Sligo es la tierra del poeta W. B. Yeats, premio Nobel de Literatura en 1923, que pasó aquí muchos veranos de su infancia. Está enterrado en el cementerio de Drumcliff, a los pies del Benbulben, una montaña de cima plana que parece una mesa.',
    },
    words: `
      while | mientras | 🔄
      suddenly | de repente | ⚡
      happen | pasar, ocurrir | ❗
      accident | accidente | 🚑
      fall | caer | 🍂 | fell · fallen
      break | romper | 💔 | broke · broken
      cut | cortar | ✂️ | cut · cut
      drop | dejar caer, caérsele | ⬇️ | dropped · dropped
      slip | resbalar | 🍌 | slipped · slipped
      crash | chocar | 💥
      shout | gritar | 📣
      laugh | reírse | 😂
      quickly | deprisa, rápidamente | 💨
      slowly | despacio | 🐌
      carefully | con cuidado | 🚧
      quietly | sin hacer ruido | 🤐
      hard | mucho, con fuerza | ⚒️
      luckily | por suerte | 🍀`,
    say: `
      What were you doing at eight o'clock? | ¿Qué estabas haciendo a las ocho?
      I was having dinner with my family. | Estaba cenando con mi familia.
      It was raining when we arrived in Sligo. | Llovía cuando llegamos a Sligo.
      I was walking home when I saw an accident. | Iba andando a casa cuando vi un accidente.
      While I was cooking, I cut my finger. | Mientras cocinaba, me corté el dedo.
      She slipped on the ice and broke her arm. | Resbaló en el hielo y se rompió el brazo.
      He was driving too fast and crashed into a tree. | Iba conduciendo demasiado rápido y chocó contra un árbol.
      They weren't listening to the teacher. | No estaban escuchando al profesor.
      Suddenly, a man shouted my name. | De repente, un hombre gritó mi nombre.
      I dropped my phone while I was running for the bus. | Se me cayó el móvil mientras corría para coger el autobús.
      Please drive carefully. | Conduce con cuidado, por favor.
      She speaks English very well. | Habla inglés muy bien.`,
    fill: `
      I [was walking/were walking/was walk] home when it started to rain. | Iba andando a casa cuando empezó a llover. | El pasado continuo es <b class="en">was</b> o <b class="en">were</b> + <b class="en">-ing</b>. Con <b class="en">I</b>, <b class="en">he</b>, <b class="en">she</b>, <b class="en">it</b> va <b class="en">was</b>.
      They [were/was/did] watching TV when I arrived. | Estaban viendo la tele cuando llegué. | Con <b class="en">you</b>, <b class="en">we</b>, <b class="en">they</b> va <b class="en">were</b>. Y <b class="en">did</b> no se junta nunca con una forma en -ing.
      What [were you doing/did you doing/you were doing] at ten o'clock? | ¿Qué estabas haciendo a las diez? | Para preguntar, <b class="en">was</b> o <b class="en">were</b> salta delante del sujeto: <b class="en">What were you doing?</b>
      While she [was cooking/cooking/is cooking], she cut her finger. | Mientras cocinaba, se cortó el dedo. | Detrás de <b class="en">while</b> va la acción larga, en pasado continuo. Nuestro «cocinaba» es aquí <b class="en">was cooking</b>.
      We were having dinner when Tom [arrived/was arriving/has arrived]. | Estábamos cenando cuando llegó Tom. | Lo que interrumpe es una acción corta y va en pasado simple: <b class="en">when Tom arrived</b>.
      Please drive [carefully/careful/carefuly]. | Conduce con cuidado, por favor. | Para decir cómo se hace algo hace falta un adverbio: adjetivo + <b class="en">-ly</b>. <b class="en">Careful</b> («cuidadoso») es el adjetivo, y al añadir -ly quedan dos eles: «carefuly» está mal escrito.
      He runs very [fast/fastly/quick]. | Corre muy rápido. | <b class="en">Fast</b> es adjetivo y adverbio a la vez: no cambia. «Fastly» no existe, y <b class="en">quick</b> es solo adjetivo (el adverbio es <b class="en">quickly</b>).
      She speaks [English very well/very well English/English very good]. | Habla muy bien inglés. | El adverbio de <b class="en">good</b> es <b class="en">well</b>, y va detrás del complemento: primero <b class="en">English</b> y luego <b class="en">very well</b>. En español es al revés.`,
    order: `
      What were you doing at eight o'clock? | did
      It was raining when we arrived in Sligo. | were | When we arrived in Sligo it was raining.
      While I was cooking, I cut my finger. | were | I cut my finger while I was cooking.
      She speaks English very well. | speak`,
    notes: [
      { t: 'El pasado continuo: «estaba haciendo»', p: `<p>Se forma con el pasado de to be (<b class="en">was</b>, <b class="en">were</b>) y el verbo en <b class="en">-ing</b>. Cuenta lo que estaba pasando en un momento del pasado: el decorado de la historia.</p>
        <div class="forms">{I was working|estaba trabajando}{you were working|estabas trabajando}{she was working|estaba trabajando}{we were working|estábamos trabajando}{they were working|estaban trabajando}</div>
        <p>Muchas veces traduce nuestro imperfecto: «llovía» es <b class="en">it was raining</b>, e «iba andando», <b class="en">I was walking</b>.</p>
        <div class="chips">{I wasn't listening.|No estaba escuchando.}{Were you sleeping?|¿Estabas durmiendo?}{What were you doing?|¿Qué estabas haciendo?}</div>` },
      { t: 'When y while: lo que pasó en medio', p: `<p>Las historias mezclan dos pasados. La acción larga, la que ya estaba en marcha, va en <b>pasado continuo</b>. La acción corta que la interrumpe va en <b>pasado simple</b>. Con <b class="en">when</b> suele ir la corta, y con <b class="en">while</b> («mientras»), la larga.</p>
        <div class="chips col">{I was reading when you arrived.|Estaba leyendo cuando llegaste.}{While I was cooking, I cut my finger.|Mientras cocinaba, me corté el dedo.}</div>
        <p>Dos pasados simples seguidos son dos cosas que pasaron una detrás de otra:</p>
        <div class="chips col">{When he arrived, we had dinner.|Cuando llegó, cenamos.}</div>` },
      { t: 'Adverbios de modo: -ly', p: `<p>Nuestro «-mente» es <b class="en">-ly</b>: <b class="en">quick → quickly</b>, <b class="en">slow → slowly</b>, <b class="en">careful → carefully</b>. Si el adjetivo acaba en -y, cambia a <b class="en">-ily</b>: <b class="en">easy → easily</b>. Tres van por libre: <b class="en">good → well</b>, y <b class="en">fast</b> y <b class="en">hard</b>, que no cambian. Cuidado, que <b class="en">hardly</b> existe pero significa «apenas».</p>
        <div class="forms">{drive carefully|conducir con cuidado}{speak slowly|hablar despacio}{eat quickly|comer deprisa}{come in quietly|entrar sin hacer ruido}{sing well|cantar bien}{run fast|correr rápido}{work hard|trabajar mucho}</div>
        <p>El adverbio va detrás del verbo y de su complemento, nunca en medio:</p>
        <div class="chips col">{She speaks English very well.|Habla muy bien inglés.}</div>` },
    ],
    dialog: `
      # Un pequeño accidente en la playa
      @ Ben, Kate
      A: Kate! What happened to your foot? | ¡Kate! ¿Qué te ha pasado en el pie?
      B: I had a little accident yesterday. I was walking on the beach… | Ayer tuve un pequeño accidente. Iba andando por la playa…
      A: Were you running? | ¿Ibas corriendo?
      B: No, I was walking slowly and taking photos. Suddenly, a big dog ran up to me. | No, iba despacio, haciendo fotos. De repente, un perro grande vino corriendo hacia mí.
      A: Oh no! Did you fall? | ¡Vaya! ¿Te caíste?
      B: Yes. I slipped on a wet rock and dropped my camera in the water. | Sí. Resbalé en una roca mojada y se me cayó la cámara al agua.
      A: And what did the dog do? | ¿Y qué hizo el perro?
      B: He was laughing, I think. But luckily I didn't break anything. | Se estaba riendo, creo. Pero por suerte no me rompí nada.
      ? ¿Qué estaba haciendo Kate en la playa? | Paseando y haciendo fotos | Corriendo | Nadando
      ? ¿Por qué se cayó? | Resbaló en una roca mojada | La empujó el perro | Iba mirando el móvil
      ? ¿Qué se le cayó al agua? | La cámara | El móvil | Las llaves`,
  },

  // ---------------------------------------------------------------- 10 · Donegal: verbos con -ing o con to; aficiones
  {
    id: 'donegal',
    st: {
      name: 'Donegal', es: 'Donegal', title: 'Gustos y aficiones: -ing o to', mi: 535, disc: 'Enjoy',
      fact: 'El condado de Donegal, en el noroeste de Irlanda, es famoso por su tweed, un tejido de lana que todavía se hace en telares manuales. En su costa, los acantilados de Slieve League caen unos 600 metros hasta el Atlántico: casi el triple que los de Moher.',
    },
    words: `
      enjoy | disfrutar | 😄 | + -ing
      practise | practicar | 🎻 | + -ing
      mind | importar (molestar) | 🤨 | I don't mind + -ing
      decide | decidir | 🎯 | + to
      need | necesitar | 🔋 | + to
      prefer | preferir | 🥰
      be good at | dársele bien | 🏅 | + -ing
      be interested in | estar interesado en | 🧲 | + -ing
      join | apuntarse a, unirse a | 🙌
      hobby | afición | 🪁 | pl. hobbies
      free time | tiempo libre | 🕹️
      hiking | senderismo | 🥾
      fishing | pesca | 🎣
      cycling | ciclismo | 🚴
      painting | pintura | 🖌️
      knitting | hacer punto | 🧶
      chess | ajedrez | ♟️
      surfing | surf | 🏄`,
    say: `
      I enjoy walking in the mountains. | Me gusta mucho andar por la montaña.
      She hates getting up early. | Odia madrugar.
      I don't mind cooking tonight. | No me importa cocinar esta noche.
      We want to learn to surf. | Queremos aprender a hacer surf.
      He decided to join a chess club. | Decidió apuntarse a un club de ajedrez.
      I'd like to try knitting. | Me gustaría probar a hacer punto.
      She's very good at painting. | Se le da muy bien pintar.
      Are you interested in learning Irish? | ¿Te interesa aprender irlandés?
      I need to buy new boots for hiking. | Necesito comprar unas botas nuevas de senderismo.
      What do you do in your free time? | ¿Qué haces en tu tiempo libre?
      Thank you for helping me. | Gracias por ayudarme.
      Don't forget to bring your camera. | No te olvides de traer la cámara.`,
    fill: `
      I enjoy [cooking/to cook/cook] for my friends. | Me gusta cocinar para mis amigos. | Detrás de <b class="en">enjoy</b> el verbo va en <b class="en">-ing</b>. En español es un infinitivo («disfruto cocinando», «me gusta cocinar»), y de ahí el error.
      We want [to learn/learning/learn] Irish. | Queremos aprender irlandés. | Detrás de <b class="en">want</b> va <b class="en">to</b> + infinitivo: <b class="en">want to learn</b>. Sin el <b class="en">to</b>, la frase está coja.
      She decided [to stay/staying/stay] in Donegal. | Decidió quedarse en Donegal. | <b class="en">Decide</b> es de los verbos que piden <b class="en">to</b> + infinitivo, como <b class="en">want</b>, <b class="en">need</b>, <b class="en">hope</b> y <b class="en">promise</b>.
      Would you like [to come/coming/come] with us? | ¿Te gustaría venir con nosotros? | <b class="en">Like</b> suele ir con -ing, pero <b class="en">would like</b> («me gustaría») va siempre con <b class="en">to</b> + infinitivo.
      I don't mind [getting/to get/get] up early. | No me importa madrugar. | Detrás de <b class="en">I don't mind</b> («no me importa»), el verbo va en <b class="en">-ing</b>.
      He's good [at/in/on] painting. | Se le da bien pintar. | «Ser bueno en algo» es <b class="en">good at</b>, no <b class="en">good in</b>. Y como <b class="en">at</b> es una preposición, detrás va -ing.
      Thank you for [coming/come/to come]. | Gracias por venir. | Detrás de una preposición (<b class="en">for</b>, <b class="en">at</b>, <b class="en">in</b>, <b class="en">about</b>…) el verbo va siempre en <b class="en">-ing</b>, aunque en español sea un infinitivo.
      She hopes [to visit/visiting/visit] Donegal next year. | Espera visitar Donegal el año que viene. | Detrás de <b class="en">hope</b> va <b class="en">to</b> + infinitivo: <b class="en">hope to visit</b>.`,
    order: `
      I enjoy walking in the mountains. | walk
      He decided to join a chess club. | joining
      She's very good at painting. | in
      Thank you for helping me. | help`,
    notes: [
      { t: 'Verbos que piden -ing', p: `<p>Cuando hay dos verbos seguidos, el segundo no va como en español. Detrás de algunos verbos va en <b class="en">-ing</b>: son sobre todo los de gustos, <b class="en">like</b>, <b class="en">love</b>, <b class="en">enjoy</b>, <b class="en">hate</b>, <b class="en">don't mind</b>, y también <b class="en">finish</b> y <b class="en">practise</b>. Nosotros decimos «me gusta cocinar»; ellos, «me gusta cocinando».</p>
        <div class="chips col">{I enjoy cooking.|Me gusta cocinar.}{She hates waiting.|Odia esperar.}{I don't mind walking.|No me importa ir andando.}{I need to practise speaking.|Necesito practicar la conversación.}{I prefer cycling to running.|Prefiero la bici a correr.}</div>
        <p>Al escribir: <b class="en">swim → swimming</b> (se dobla la consonante) y <b class="en">dance → dancing</b> (se pierde la e).</p>` },
      { t: 'Verbos que piden to', p: `<p>Otros verbos piden <b class="en">to</b> + infinitivo. Son los que miran hacia delante, hacia algo que todavía no ha pasado: <b class="en">want</b>, <b class="en">would like</b>, <b class="en">need</b>, <b class="en">decide</b>, <b class="en">hope</b>, <b class="en">promise</b>, <b class="en">learn</b>, <b class="en">forget</b>, <b class="en">try</b>.</p>
        <div class="chips col">{I want to go.|Quiero ir.}{She decided to stay.|Decidió quedarse.}{We hope to see you soon.|Esperamos verte pronto.}{I need to rest.|Necesito descansar.}</div>
        <p>No confundas <b class="en">like</b> (lo que te gusta en general) con <b class="en">would like</b> (lo que te apetece ahora):</p>
        <div class="chips">{I like dancing.|Me gusta bailar.}{I'd like to dance.|Me gustaría bailar.}</div>` },
      { t: 'Detrás de preposición, -ing', p: `<p>Regla sin excepciones: si detrás de una preposición viene un verbo, va en <b class="en">-ing</b>. En español ponemos un infinitivo («gracias por venir»), y por eso se nos escapa.</p>
        <div class="chips col">{Thank you for coming.|Gracias por venir.}{She's good at painting.|Se le da bien pintar.}{I'm interested in learning Irish.|Me interesa aprender irlandés.}</div>
        <p>Y muchas aficiones se dicen con <b class="en">go</b> + <b class="en">-ing</b>:</p>
        <div class="forms">{go fishing|ir de pesca}{go cycling|salir en bici}{go hiking|hacer senderismo}{go swimming|ir a nadar}{go surfing|hacer surf}</div>` },
    ],
    dialog: `
      # Surf en Donegal
      @ Conor, Lucy
      A: So, Lucy, what are your hobbies? | A ver, Lucy, ¿qué aficiones tienes?
      B: I love hiking and I enjoy taking photos. What about you? | Me encanta el senderismo y me gusta hacer fotos. ¿Y tú?
      A: I'm learning to surf. Would you like to try it tomorrow? | Estoy aprendiendo a hacer surf. ¿Te gustaría probar mañana?
      B: Surfing? In Donegal? I hate being cold! | ¿Surf? ¿En Donegal? ¡Odio pasar frío!
      A: Come on! I promise to help you. I'm good at surfing… more or less. | ¡Venga! Prometo ayudarte. Se me da bien el surf… más o menos.
      B: More or less? OK, I don't mind trying. But first I want to finish knitting my jumper. | ¿Más o menos? Vale, no me importa probar. Pero antes quiero terminar de tejer mi jersey.
      A: Why? | ¿Por qué?
      B: Because I'm going to need it after the surfing! | ¡Porque lo voy a necesitar después del surf!
      ? ¿Qué le gusta hacer a Lucy? | Senderismo y fotos | Surf y pesca | Jugar al ajedrez
      ? ¿Qué odia Lucy? | Pasar frío | Madrugar | Hacer punto
      ? ¿Qué quiere terminar antes? | De tejer su jersey | De leer un libro | De pintar un cuadro`,
  },

  // ---------------------------------------------------------------- 11 · Letterkenny: la primera condicional; me, him… y mine, yours…
  {
    id: 'letterkenny',
    st: {
      name: 'Letterkenny', es: 'Letterkenny', title: 'Si llueve…: if + presente, will', mi: 565, disc: 'If…',
      fact: 'Letterkenny es la localidad más grande del condado de Donegal. Su nombre viene del irlandés Leitir Ceanainn, «la ladera de los O\'Cannon», y de su calle principal, Main Street, se dice que es una de las más largas de Irlanda.',
    },
    words: `
      if | si | 🔀
      unless | a no ser que, si no | ⛔
      me | me, a mí | 🙋
      him | lo, le, a él | 🧔
      her | la, le, a ella | 👩
      us | nos, a nosotros | 👥
      them | los, las, les, a ellos | 👫
      mine | mío | 🤚
      yours | tuyo, vuestro | 🫵
      hers | suyo (de ella) | 👜
      ours | nuestro | 🏠
      theirs | suyo (de ellos) | 🏘️
      whose | de quién | ❔
      miss | perder (el tren, el autobús) | 🏃
      hurry | darse prisa | ⏩
      on time | a tiempo, puntual | ⏰
      lend | prestar | 💶 | lent · lent
      borrow | pedir prestado | 🙏`,
    say: `
      If it rains, we'll stay at home. | Si llueve, nos quedaremos en casa.
      If you hurry, you won't miss the bus. | Si te das prisa, no perderás el autobús.
      I'll call you when I arrive. | Te llamo cuando llegue.
      We won't go unless the weather is good. | No iremos a no ser que haga buen tiempo.
      If I drink coffee at night, I don't sleep. | Si tomo café por la noche, no duermo.
      What will you do if you miss the train? | ¿Qué harás si pierdes el tren?
      I saw him yesterday, but he didn't see me. | Yo lo vi ayer, pero él a mí no me vio.
      Give them the keys, please. | Dales las llaves, por favor.
      Wait for us! | ¡Espéranos!
      Is this umbrella yours? | ¿Este paraguas es tuyo?
      No, it isn't mine. I think it's hers. | No, no es mío. Creo que es de ella.
      Can you lend me ten euros? | ¿Me prestas diez euros?`,
    fill: `
      If it [rains/will rain/rain] tomorrow, we'll stay at home. | Si llueve mañana, nos quedaremos en casa. | Detrás de <b class="en">if</b> va el presente, aunque se hable del futuro. <b class="en">Will</b> va en la otra mitad de la frase, nunca en la de <b class="en">if</b>.
      If we take a taxi, we [will arrive/arrived/arriving] on time. | Si cogemos un taxi, llegaremos a tiempo. | La consecuencia va con <b class="en">will</b> + infinitivo: <b class="en">if</b> + presente, <b class="en">will</b>.
      I'll call you when I [arrive/will arrive/arrived]. | Te llamo cuando llegue. | Con <b class="en">when</b> pasa lo mismo que con <b class="en">if</b>: presente, no <b class="en">will</b>. Nuestro «cuando llegue» es <b class="en">when I arrive</b>.
      We won't go [unless/if not/without] it stops raining. | No iremos a no ser que deje de llover. | <b class="en">Unless</b> es «a no ser que», «si no». <b class="en">Without</b> es «sin», y detrás no puede llevar una frase entera.
      I saw [him/he/his] at the station. | Lo vi en la estación. | Detrás del verbo va el pronombre de objeto: <b class="en">him</b>. <b class="en">He</b> solo hace de sujeto, y <b class="en">his</b> es «su».
      This bag isn't [mine/my/the mine]. | Esta bolsa no es mía. | <b class="en">My</b> necesita un nombre detrás (<b class="en">my bag</b>). Cuando va solo es <b class="en">mine</b>, y sin artículo: «the mine» no existe.
      I gave [her/she/to her] the book. | Le di el libro. | Detrás del verbo, <b class="en">her</b>. Y si la persona va antes que la cosa, no lleva <b class="en">to</b>: <b class="en">I gave her the book</b>.
      Can I [borrow/lend/leave] your pen? | ¿Me dejas tu boli? | El que pide, <b class="en">borrow</b> (tomar prestado); el que da, <b class="en">lend</b> (prestar). Nuestro «¿me dejas…?» no se dice con <b class="en">leave</b>.`,
    order: `
      If it rains, we'll stay at home. | will | We'll stay at home if it rains.
      I'll call you when I arrive. | will | When I arrive I'll call you.
      Is this umbrella yours? | you
      Can you lend me ten euros? | to`,
    notes: [
      { t: 'Si llueve, nos quedaremos', p: `<p>Para hablar de algo que puede pasar y de su consecuencia: <b>if + presente</b> en una mitad y <b class="en">will</b> en la otra. Con <b class="en">if</b> es fácil, porque en español también decimos «si llueve». La trampa está en <b class="en">when</b> y <b class="en">unless</b>: nuestro «cuando llegue» o «a no ser que vengas» es en inglés un simple presente.</p>
        <div class="chips col">{If it rains, we'll stay at home.|Si llueve, nos quedaremos en casa.}{We'll stay at home if it rains.|Nos quedaremos en casa si llueve.}{I'll call you when I arrive.|Te llamo cuando llegue.}{I won't go unless you come.|No iré a no ser que vengas.}</div>
        <p>Las dos mitades se pueden cambiar de orden. Si empieza <b class="en">if</b>, se pone una coma.</p>` },
      { t: 'Lo que pasa siempre: presente y presente', p: `<p>Si hablas de algo que es verdad siempre (una costumbre, una ley de la naturaleza), las dos mitades van en presente. Aquí <b class="en">if</b> y <b class="en">when</b> significan casi lo mismo.</p>
        <div class="chips col">{If I drink coffee, I don't sleep.|Si tomo café, no duermo.}{When it rains, I take the bus.|Cuando llueve, cojo el autobús.}{If you mix red and white, you get pink.|Si mezclas rojo y blanco, sale rosa.}</div>` },
      { t: 'Me, him, them… y mine, yours…', p: `<p>Detrás de un verbo o de una preposición no va <b class="en">I</b>, <b class="en">he</b> o <b class="en">they</b>, sino el pronombre de objeto. Y va detrás, no delante como en español: «lo conozco» es <b class="en">I know him</b>.</p>
        <div class="forms">{Help me!|¡Ayúdame!}{I know him.|Lo conozco.}{I know her.|La conozco.}{Wait for us!|¡Espéranos!}{I saw them.|Los vi.}{with you|contigo}</div>
        <p>Los posesivos tienen dos formas: una va con un nombre (<b class="en">my bag</b>) y la otra va sola (<b class="en">mine</b>). La que va sola nunca lleva <b class="en">the</b> ni apóstrofo.</p>
        <div class="forms">{It's mine.|Es mío.}{It's yours.|Es tuyo.}{It's his.|Es suyo (de él).}{It's hers.|Es suyo (de ella).}{It's ours.|Es nuestro.}{It's theirs.|Es suyo (de ellos).}</div>
        <div class="chips">{Whose is this?|¿De quién es esto?}{a friend of mine|un amigo mío}</div>` },
    ],
    dialog: `
      # El último autobús
      @ Pablo, Emma
      A: Emma, hurry up! If we miss this bus, we'll have to wait two hours. | ¡Emma, date prisa! Si perdemos este autobús, tendremos que esperar dos horas.
      B: I'm coming! Is this bag yours or mine? | ¡Ya voy! ¿Esta mochila es tuya o mía?
      A: It's yours. Mine is the red one. Where are the tickets? | Es tuya. La mía es la roja. ¿Dónde están los billetes?
      B: I gave them to you this morning! | ¡Te los di esta mañana!
      A: To me? Oh… If they aren't in my jacket, we'll have a problem. | ¿A mí? Ay… Si no están en mi chaqueta, tendremos un problema.
      B: Pablo! We won't get to Belfast unless you find them! | ¡Pablo! ¡No llegaremos a Belfast a no ser que los encuentres!
      A: Here they are! They were in your bag, not in mine. | ¡Aquí están! Estaban en tu mochila, no en la mía.
      B: Oh. Well… if you don't tell your friends, I'll buy you a coffee. | Ah. Bueno… si no se lo cuentas a tus amigos, te invito a un café.
      ? ¿Qué pasará si pierden el autobús? | Tendrán que esperar dos horas | Tendrán que ir andando | Perderán el avión
      ? ¿De quién es la mochila roja? | De Pablo | De Emma | Del conductor
      ? ¿Dónde estaban los billetes? | En la mochila de Emma | En la chaqueta de Pablo | En el autobús`,
  },

  // ---------------------------------------------------------------- 12 · Giant's Causeway: preguntar bien; may y might; something, anything…
  {
    id: 'causeway',
    st: {
      name: 'Giant\'s Causeway', es: 'Calzada del Gigante', title: 'Preguntar bien; may y might', mi: 640, disc: 'Might',
      fact: 'La Calzada del Gigante son unas 40.000 columnas de basalto, casi todas hexagonales, que la lava formó al enfriarse hace unos 60 millones de años. La leyenda dice que las puso el gigante Finn McCool para cruzar a Escocia. Es Patrimonio de la Humanidad desde 1986.',
    },
    words: `
      coast | costa | 🏖️
      cliff | acantilado | 🏔️
      rock | roca | 🪨
      stone | piedra | 🗿
      wave | ola | 🌊
      sand | arena | 🏜️
      view | vista | 🔭
      lighthouse | faro | 🗼
      harbour | puerto | ⚓
      landscape | paisaje | 🏞️
      giant | gigante | 👹
      legend | leyenda | 📜
      look for | buscar | 🔎
      might | puede que, quizá | 🎲
      something | algo | 🎁
      anything | algo, nada (al preguntar y negar) | ❔
      nothing | nada | 🕳️
      everyone | todo el mundo, todos | 👨‍👩‍👧‍👦`,
    say: `
      Who lives in that lighthouse? | ¿Quién vive en ese faro?
      Who did you see at the harbour? | ¿A quién viste en el puerto?
      Who made the Giant's Causeway? | ¿Quién hizo la Calzada del Gigante?
      What are you looking for? | ¿Qué estás buscando?
      Who are you waiting for? | ¿A quién esperas?
      Who did you go with? | ¿Con quién fuiste?
      It might rain this afternoon. | Puede que llueva esta tarde.
      We may see dolphins from the cliffs. | Puede que veamos delfines desde los acantilados.
      The waves might be too big for the boat. | Puede que las olas sean demasiado grandes para la barca.
      There's something in the sand. | Hay algo en la arena.
      I can't see anything. | No veo nada.
      Everyone loves the view of the coast. | A todo el mundo le encanta la vista de la costa.`,
    fill: `
      Who [lives/does live/do live] in that house? | ¿Quién vive en esa casa? | Si <b class="en">who</b> es el sujeto (el que vive), la pregunta no lleva auxiliar y el verbo va como en una frase normal: no se dice «Who does live» ni «Who do live».
      Who [made/did make/did made] this cake? | ¿Quién ha hecho esta tarta? | Se pregunta por el sujeto (quien la hizo), así que no hay <b class="en">did</b>: el verbo va directamente en pasado, <b class="en">Who made…?</b>
      Who did you [see/saw/seen] at the party? | ¿A quién viste en la fiesta? | Aquí el sujeto es <b class="en">you</b> y se pregunta por el objeto: hace falta <b class="en">did</b>, y detrás el infinitivo.
      What are you looking [for/—/to]? | ¿Qué estás buscando? | «Buscar» es <b class="en">look for</b>, y en las preguntas la preposición se queda al final. Sin <b class="en">for</b>, la frase no significa nada.
      [What are you talking about/About what are you talking/What about are you talking]? | ¿De qué estás hablando? | En español la preposición va delante («¿<b>de</b> qué…?»). En inglés se queda al final, pegada a su verbo: <b class="en">What … about?</b>
      It [might rain/might to rain/mights rain] later. | Puede que luego llueva. | <b class="en">Might</b> funciona como <b class="en">can</b> o <b class="en">will</b>: no lleva -s, y detrás va el infinitivo sin <b class="en">to</b>.
      I can't see [anything/nothing/something]. | No veo nada. | Con el verbo en negativo va <b class="en">anything</b>. En inglés no se niega dos veces: «I can't see nothing» está mal, aunque en español digamos «no veo nada».
      Everyone [loves/love/are loving] this landscape. | A todo el mundo le encanta este paisaje. | <b class="en">Everyone</b> va con el verbo en singular, con su -s de tercera persona: <b class="en">everyone loves</b>, <b class="en">everyone is</b>.`,
    order: `
      Who lives in that lighthouse? | do
      What are you looking for? | to
      Who did you go with? | went
      I can't see anything. | nothing`,
    notes: [
      { t: '¿Quién vive aquí? Sujeto y objeto', p: `<p>Hasta ahora todas las preguntas llevaban <b class="en">do</b>, <b class="en">does</b> o <b class="en">did</b>. Hay una excepción: cuando <b class="en">who</b> o <b class="en">what</b> son el <b>sujeto</b>, es decir, cuando preguntas por quien hace la acción. Entonces no hay auxiliar y el verbo va como en una frase afirmativa.</p>
        <div class="chips col">{Who lives here?|¿Quién vive aquí?}{What happened?|¿Qué pasó?}{Who called Anna?|¿Quién llamó a Anna?}</div>
        <p>Si preguntas por el <b>objeto</b> (ya hay otro sujeto en la frase), vuelve el auxiliar:</p>
        <div class="chips col">{Who did Anna call?|¿A quién llamó Anna?}{What did you see?|¿Qué viste?}</div>` },
      { t: 'La preposición, al final', p: `<p>En español la preposición abre la pregunta: «¿<b>De</b> dónde eres?», «¿<b>Con</b> quién vas?». En inglés se queda al final, donde estaría en la respuesta. Empezar por «From where…» o «With who…» suena rarísimo.</p>
        <div class="chips col">{Where are you from?|¿De dónde eres?}{Who are you going with?|¿Con quién vas?}{What are you looking for?|¿Qué buscas?}{What are you thinking about?|¿En qué piensas?}{Who is this letter for?|¿Para quién es esta carta?}</div>` },
      { t: 'May, might y something, anything, nothing', p: `<p>Para decir que algo es posible pero no seguro se usa <b class="en">may</b> o <b class="en">might</b> + infinitivo sin <b class="en">to</b>: nuestro «puede que» o «a lo mejor». La negativa es <b class="en">may not</b> o <b class="en">might not</b>.</p>
        <div class="chips col">{It might rain.|Puede que llueva.}{We may be late.|Puede que lleguemos tarde.}{She might not come.|Puede que no venga.}</div>
        <p>Y cuatro familias de palabras: <b class="en">some-</b> en las frases afirmativas, <b class="en">any-</b> en las preguntas y con el verbo en negativo, <b class="en">no-</b> con el verbo en afirmativo y <b class="en">every-</b> para «todo». Acaban en <b class="en">-thing</b> (cosas), <b class="en">-one</b> (personas) o <b class="en">-where</b> (lugares), y llevan el verbo en singular.</p>
        <div class="forms">{something|algo}{anything|algo, nada (al preguntar y negar)}{nothing|nada}{everything|todo}{someone|alguien}{no one|nadie}{everyone|todo el mundo, todos}{somewhere|en algún sitio}</div>` },
    ],
    dialog: `
      # En la Calzada del Gigante
      @ David, Sarah
      A: Wow! Look at all these stones. Who made them? | ¡Hala! Mira todas estas piedras. ¿Quién las hizo?
      B: The legend says a giant made them. His name was Finn McCool. | La leyenda dice que las hizo un gigante. Se llamaba Finn McCool.
      A: And what did he make them for? | ¿Y para qué las hizo?
      B: He wanted to walk to Scotland. Everyone here knows the story. | Quería ir andando a Escocia. Aquí todo el mundo conoce la historia.
      A: What are you looking at? Is there something in the water? | ¿Qué miras? ¿Hay algo en el agua?
      B: I don't know. It might be a dolphin… or it may be a rock. | No lo sé. Puede que sea un delfín… o puede que sea una roca.
      A: I can't see anything. Wait… it's moving! | Yo no veo nada. Espera… ¡se mueve!
      B: Then it isn't a rock. Unless the giant is coming back! | Entonces no es una roca. ¡A no ser que vuelva el gigante!
      ? Según la leyenda, ¿quién hizo la calzada? | Un gigante | Los vikingos | El mar
      ? ¿Para qué la hizo? | Para ir andando a Escocia | Para pescar | Para ver delfines
      ? ¿Qué ve Sarah en el agua? | No lo sabe: un delfín o una roca | Un barco | Nada`,
  },
];
