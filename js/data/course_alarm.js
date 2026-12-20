// Apartado especial: inglés para operadores de centrales receptoras de alarmas (CRA) que atienden a clientes de habla inglesa.
// units: lecciones con el mismo formato que course.js (sin parada: no llevan st), más { title, sub, emoji }
// book:  guion de llamada por secciones: { t: título, who: 'op' (lo dice el operador) | 'cl' (lo dice el cliente), note, items: `inglés | español` }
// calls: llamadas completas, en el formato de diálogo de course.js (# título, @ nombres, A:, B:, ? preguntas)
// En los diálogos y las llamadas, A es voz de hombre y B voz de mujer; una de las dos personas se llama Operator.
// Inglés británico de teléfono (Could you…?, May I…?, I'm afraid…) y vocabulario del sector: alarm receiving centre,
// set / unset, keyholder, engineer, fire brigade… El lado español trata al cliente de usted, como en una llamada real.
// La misma frase lleva siempre la misma traducción en lecciones, guion y llamadas: así es una sola frase para repasar.

const units = [
  // ---------------------------------------------------------------- 1 · La llamada
  {
    id: 'al_llamada', title: 'La llamada', sub: 'Saludar, decir quién eres y pedir que hablen despacio', emoji: '📞',
    words: `
      good afternoon | buenas tardes (hasta las seis) | 🌇
      good evening | buenas tardes, buenas noches (al saludar) | 🌆
      security company | empresa de seguridad | 🛡️
      alarm receiving centre | central receptora de alarmas | 🖥️ | sigla: ARC
      operator | operador, operadora | 🎧
      owner | propietario, dueño | 🧑‍💼
      sir | señor (sin apellido) | 🤵
      madam | señora (sin apellido) | 👩‍💼
      call | llamar, llamada | 📞
      speak | hablar | 🗣️ | spoke · spoken
      hear | oír | 👂 | heard · heard
      repeat | repetir | 🔁
      understand | entender | 💡 | understood · understood
      slowly | despacio | 🐢
      speak up | hablar más alto | 🔊
      hold on | esperar (al teléfono) | ⏳
      hang up | colgar | 📴 | hung up · hung up`,
    say: `
      Good morning. This is the alarm receiving centre. | Buenos días. Le llamamos de la central de alarmas.
      I'm calling from your security company. | Le llamo de su empresa de seguridad.
      My name is Pablo. I'm one of the operators. | Me llamo Pablo. Soy uno de los operadores.
      Who am I speaking to, please? | ¿Con quién hablo, por favor?
      Are you the owner of the house? | ¿Es usted el propietario de la casa?
      Do you speak Spanish? | ¿Habla usted español?
      Sorry, my English isn't very good. | Perdone, mi inglés no es muy bueno.
      Could you speak more slowly, please? | ¿Podría hablar más despacio, por favor?
      Could you repeat that, please? | ¿Podría repetirlo, por favor?
      Hold on a moment, please. | Espere un momento, por favor.
      Please don't hang up. | No cuelgue, por favor.
      I can't hear you very well. | No le oigo muy bien.`,
    fill: `
      I'm calling [from/of/since] your security company. | Le llamo de su empresa de seguridad. | «Llamo de…» (de parte de quién) es <b class="en">from</b>. <b class="en">Of</b> es el «de» de pertenencia y <b class="en">since</b> es «desde» en el tiempo.
      Good morning. [This is/I am/Here is] the alarm receiving centre. | Buenos días. Le llamamos de la central de alarmas. | Al teléfono uno se presenta con <b class="en">This is…</b> («le habla…»). Calcar «soy» con <b class="en">I am</b> suena raro, y <b class="en">Here is</b> significa «aquí tiene».
      Who am I speaking [to/at/of], please? | ¿Con quién hablo, por favor? | Se habla <b class="en">to</b> alguien, y en la pregunta la preposición se queda al final: <b class="en">Who am I speaking to?</b>
      Do you [speak/speaks/speaking] Spanish? | ¿Habla usted español? | Detrás de <b class="en">do</b> el verbo va en su forma base, sin -s y sin -ing: <b class="en">Do you speak…?</b>
      Could you speak more [slowly/slow/slowlier], please? | ¿Podría hablar más despacio, por favor? | Para decir cómo se hace algo hace falta el adverbio en <b>-ly</b>: <b class="en">slow</b> es «lento» y <b class="en">slowly</b>, «despacio». Y se compara con <b class="en">more</b> delante.
      Could you [repeat/to repeat/repeating] that, please? | ¿Podría repetirlo, por favor? | Detrás de <b class="en">could</b>, <b class="en">can</b> y <b class="en">may</b> el verbo va solo, sin <b class="en">to</b>: <b class="en">Could you repeat…?</b>
      Please [don't/not/no] hang up. | No cuelgue, por favor. | Para pedir que alguien NO haga algo se pone <b class="en">don't</b> delante del verbo. «No cuelgue» no es <b class="en">no hang up</b>.
      I can't [hear/listen/to hear] you very well. | No le oigo muy bien. | <b class="en">Hear</b> es oír (lo que te llega); <b class="en">listen to</b> es escuchar (prestar atención). Y detrás de <b class="en">can't</b>, el verbo sin <b class="en">to</b>.`,
    order: `
      Who am I speaking to, please? | are of
      Could you speak more slowly, please? | very to | Please could you speak more slowly?
      I'm calling from your security company. | of you
      Please don't hang up. | not no | Don't hang up, please.`,
    notes: [
      { t: 'Cómo contestan y cómo te presentas', p: `<p>Un británico suele descolgar con un simple <b class="en">Hello?</b> Te toca a ti presentarte enseguida: primero quién llama y después por qué. Al teléfono, «soy…» no es <b class="en">I am…</b>, sino <b class="en">This is…</b></p>
        <div class="chips col">{This is Pablo from the security company.|Le habla Pablo, de la empresa de seguridad.}{Am I speaking to Mrs Taylor?|¿Hablo con la señora Taylor?}{May I speak to Mr Brown, please?|¿Puedo hablar con el señor Brown, por favor?}</div>
        <p>Y esto es lo que vas a oír al otro lado. <b class="en">Speaking</b> quiere decir «soy yo, al aparato».</p>
        <div class="chips">{Hello?|¿Diga?}{Speaking.|Soy yo.}{Who's calling, please?|¿De parte de quién?}{Just a moment.|Un momento.}</div>
        <p>Se saluda según la hora: <b class="en">Good morning</b> hasta las doce, <b class="en">Good afternoon</b> hasta las seis y <b class="en">Good evening</b> después. <b class="en">Alarm receiving centre</b> es el nombre oficial de una CRA; si el cliente no lo entiende, di <b class="en">monitoring centre</b>.</p>
        <div class="chips">{good afternoon|buenas tardes (hasta las seis)}{good evening|buenas tardes, buenas noches (al saludar)}{the monitoring centre|la central de alarmas}</div>` },
      { t: 'No hay «usted»: Could, Can y May', p: `<p>En inglés todo es <b class="en">you</b>: la cortesía está en la manera de pedir. Un imperativo a secas (<b class="en">Repeat!</b>) suena a orden. Un buen operador pregunta con <b class="en">Could you…?</b> y remata con <b class="en">please</b>.</p>
        <div class="chips col">{Could you repeat that, please?|¿Podría repetirlo, por favor?}{Could you speak up, please?|¿Podría hablar más alto, por favor?}{Can you hear me?|¿Me oye?}</div>
        <p>Para pedir algo para ti (un dato, un permiso) se usa <b class="en">May I…?</b> o <b class="en">Can I…?</b> Detrás de los tres, el verbo va sin <b class="en">to</b>.</p>
        <div class="chips col">{May I have your name, please?|¿Me dice su nombre, por favor?}{May I ask who's calling?|¿Puedo preguntar quién llama?}</div>
        <p>El respeto se marca con <b class="en">Mr</b>, <b class="en">Mrs</b> o <b class="en">Ms</b> y el apellido (nunca con el nombre de pila). Si no sabes el apellido, <b class="en">sir</b> o <b class="en">madam</b>.</p>
        <div class="chips">{Mr Brown|el señor Brown}{Mrs Taylor|la señora Taylor}{Yes, sir.|Sí, señor.}{Yes, madam.|Sí, señora.}</div>` },
      { t: 'Si no os entendéis', p: `<p>Decir que tu inglés no es perfecto no es ningún problema: el cliente hablará más claro y más despacio. Cuando no entiendas algo, no digas <b class="en">What?</b>, que suena brusco: di <b class="en">Sorry?</b> o <b class="en">Pardon?</b></p>
        <div class="chips col">{Sorry, I didn't catch that.|Perdone, no lo he entendido.}{Could you say that again, please?|¿Podría decirlo otra vez, por favor?}{Sorry, I don't understand.|Perdone, no entiendo.}{The line is very bad.|La línea está muy mal.}</div>
        <p>Y si no hay manera, prueba con el español:</p>
        <div class="chips">{Do you speak Spanish?|¿Habla usted español?}{A little.|Un poco.}{Not really.|La verdad es que no.}</div>` },
    ],
    dialog: `
      # La central llama a una clienta
      @ Operator, Mrs Taylor
      B: Hello? | ¿Diga?
      A: Good morning. This is Pablo from your security company. | Buenos días. Le habla Pablo, de su empresa de seguridad.
      B: Sorry, who's calling? | Perdone, ¿quién llama?
      A: The security company, madam. Am I speaking to Mrs Taylor? | La empresa de seguridad, señora. ¿Hablo con la señora Taylor?
      B: Yes, speaking. Could you speak more slowly, please? | Sí, soy yo. ¿Podría hablar más despacio, por favor?
      A: Of course. Sorry, my English isn't very good. | Por supuesto. Perdone, mi inglés no es muy bueno.
      B: Don't worry, your English is fine. | No se preocupe, su inglés está muy bien.
      A: Thank you. Please don't hang up. | Gracias. No cuelgue, por favor.
      ? ¿Quién llama? | La empresa de seguridad | Una vecina | La policía
      ? ¿Qué pide la clienta? | Que hable más despacio | Que llame más tarde | Que hable en español`,
  },

  // ---------------------------------------------------------------- 2 · La palabra clave
  {
    id: 'al_clave', title: 'La palabra clave', sub: 'Comprobar quién es: contraseña, apellido, dirección y cifras', emoji: '🔑',
    words: `
      password | contraseña | 🔐
      code word | palabra clave | 🔑
      code | código | 🔢
      first name | nombre (de pila) | 🪪
      surname | apellido | 📛 | también: last name
      address | dirección | 📍
      postcode | código postal | 📮 | EE. UU.: zip code
      phone number | número de teléfono | ☎️
      account holder | titular del contrato | 🧾
      date of birth | fecha de nacimiento | 🎂
      spell | deletrear | 🔤 | spelt · spelt
      digit | cifra | #️⃣
      double | doble | ✌️ | double 7 = 77
      oh | cero (al decir números) | 0️⃣
      correct | correcto | ✔️
      confirm | confirmar | ✅
      remember | recordar, acordarse de | 🧠
      forget | olvidar | 🤷 | forgot · forgotten`,
    say: `
      Could you tell me your password, please? | ¿Podría decirme su contraseña, por favor?
      What's your code word? | ¿Cuál es su palabra clave?
      Thank you. That's correct. | Gracias. Es correcta.
      I'm afraid that's not the correct password. | Lo siento, esa no es la contraseña correcta.
      May I have your surname, please? | ¿Me dice su apellido, por favor?
      Could you spell that for me, please? | ¿Podría deletreármelo, por favor?
      Can you confirm your address? | ¿Puede confirmarme su dirección?
      What's your phone number? | ¿Cuál es su número de teléfono?
      One digit at a time, please. | Las cifras de una en una, por favor.
      Is that B for Bravo or V for Victor? | ¿Es B de Bravo o V de Victor?
      I can't remember the password. | No recuerdo la contraseña.
      I've forgotten my code. | He olvidado mi código.`,
    fill: `
      Could you [tell/say/speak] me your password, please? | ¿Podría decirme su contraseña, por favor? | «Decir algo a alguien» es <b class="en">tell</b> + persona: <b class="en">tell me</b>. <b class="en">Say me</b> es el error de siempre: <b class="en">say</b> no lleva la persona pegada.
      Can you confirm your [address/direction/street]? | ¿Puede confirmarme su dirección? | Falso amigo: las señas de una casa son <b class="en">address</b>. <b class="en">Direction</b> es el sentido en que vas («en dirección norte»).
      I live [at/in/on] 12 Park Road. | Vivo en el número 12 de Park Road. | Con el número de la casa se dice <b class="en">at</b>; <b class="en">in</b> es para la ciudad o el país (<b class="en">in London</b>). Y el orden es el contrario del español: primero el número y después la calle.
      Is that B [for/of/from] Bravo? | ¿Es B de Bravo? | Al deletrear, «B de Bravo» es <b class="en">B for Bravo</b>. Ni <b class="en">of</b> ni <b class="en">from</b>.
      I'm [afraid/fear/scared] that's not the correct password. | Lo siento, esa no es la contraseña correcta. | <b class="en">I'm afraid…</b> es la fórmula para dar una mala noticia con educación: «me temo que…», «lo siento, pero…». <b class="en">Fear</b> es el miedo y <b class="en">scared</b>, asustado.
      I can't [remember/remind/memory] the password. | No recuerdo la contraseña. | Acordarse de algo es <b class="en">remember</b>. <b class="en">Remind</b> es recordarle algo a otra persona: <b class="en">Remind me tomorrow</b>. Y <b class="en">memory</b> es la memoria.
      I've [forgotten/forgot/forget] my code. | He olvidado mi código. | Con <b class="en">I've</b> (I have) va el participio, y el de <b class="en">forget</b> es irregular: forget, forgot, <b class="en">forgotten</b>.
      My number is six, [double/twice/two times] four, one. | Mi número es el seis, cuatro, cuatro, uno. | Dos cifras iguales seguidas se dicen con <b class="en">double</b>: 44 es <b class="en">double four</b>. Lo mismo con las letras: <b class="en">double L</b>. <b class="en">Twice</b> es «dos veces».`,
    order: `
      May I have your surname, please? | having me
      Could you spell that for me, please? | of spelling | Please could you spell that for me?
      Can you confirm your address? | street to
      I've forgotten my code. | forgot me`,
    notes: [
      { t: 'Deletrear: el abecedario al teléfono', p: `<p>Vas a pedir que te deletreen apellidos y calles, y te tocará deletrear a ti. La trampa está en las vocales: la <b class="en">A</b> se llama «ei», la <b class="en">E</b> se llama «i» y la <b class="en">I</b> se llama «ai». Si oyes «i», escribe una E.</p>
        <div class="chips">{A, E, I, O, U|suenan «ei, i, ai, ou, yu»}{G, J|suenan «dchi, dchei»}{H, K, Q|suenan «eich, kei, kiu»}{R, W, Y|suenan «a» larga, «dábliu», «uai»}{C, S, Z|suenan «si, es, sed»}</div>
        <p>Dos letras iguales se dicen con <b class="en">double</b>. Y como B, D, P y V se confunden por teléfono, se aclaran con una palabra: <b class="en">B for Bravo</b>.</p>
        <div class="chips col">{M, I, double L, E, R|Miller: M, I, doble L, E, R}{B for Bravo, V for Victor|B de Bravo, V de Victor}{Could you spell your surname, please?|¿Podría deletrear su apellido, por favor?}{Is that one L or two?|¿Es con una L o con dos?}</div>
        <p>Los británicos tienen un solo apellido: <b class="en">surname</b> (también <b class="en">last name</b> o <b class="en">family name</b>). El nombre de pila es <b class="en">first name</b>.</p>` },
      { t: 'Números, direcciones y fechas', p: `<p>Teléfonos y códigos se dicen cifra a cifra. El cero suele ser <b class="en">oh</b> (como la letra O) y dos cifras iguales seguidas, <b class="en">double</b>.</p>
        <div class="chips col">{six, one, two, oh, five, double seven|6 1 2 0 5 7 7}{One digit at a time, please.|Las cifras de una en una, por favor.}</div>
        <p>Cuidado con el oído: <b class="en">thirteen</b> (13) y <b class="en">thirty</b> (30) se parecen mucho, igual que 14 y 40, 15 y 50… Si dudas, pregunta cifra a cifra.</p>
        <div class="chips col">{Is that thirteen or thirty?|¿Es trece o treinta?}{One, three or three, oh?|¿Uno, tres o tres, cero?}</div>
        <p>En las direcciones el número va delante de la calle. Las fechas se dicen con ordinales y los años, de dos en dos cifras.</p>
        <div class="chips">{12 Park Road|Park Road, número 12}{flat 3B|piso 3.º B}{What's your postcode?|¿Cuál es su código postal?}{the third of May|el 3 de mayo}{nineteen seventy-five|1975}</div>` },
      { t: 'Si no recuerda la contraseña', p: `<p>Lo que aquí llamamos «palabra clave» es en inglés, casi siempre, <b class="en">password</b>; <b class="en">code word</b> es lo mismo. Estas son las respuestas que oirás cuando el cliente no se la sabe:</p>
        <div class="chips col">{I've forgotten it.|Se me ha olvidado.}{I can't remember.|No me acuerdo.}{Let me check.|Déjeme que lo mire.}{My wife knows it.|La sabe mi mujer.}</div>
        <p>Una mala noticia se suaviza con <b class="en">I'm afraid…</b> («me temo que…»). Y siempre puedes comprobar otro dato.</p>
        <div class="chips col">{I'm afraid that's not correct.|Lo siento, no es correcto.}{Could you try again, please?|¿Podría intentarlo otra vez, por favor?}{What's your date of birth?|¿Cuál es su fecha de nacimiento?}{Are you the account holder?|¿Es usted el titular del contrato?}</div>` },
    ],
    dialog: `
      # Comprobar la contraseña
      @ Mr Brown, Operator
      B: Could you tell me your password, please? | ¿Podría decirme su contraseña, por favor?
      A: Just a moment… It's Malaga. | Un momento… Es Málaga.
      B: Thank you. That's correct. May I have your surname, please? | Gracias. Es correcta. ¿Me dice su apellido, por favor?
      A: It's Brown. B for Bravo, R, O, W, N. | Brown. B de Bravo, R, O, W, N.
      B: Thank you. And what's your phone number? | Gracias. ¿Y cuál es su número de teléfono?
      A: Six, one, two, oh, five, double seven, three, nine. | Seis, uno, dos, cero, cinco, siete, siete, tres, nueve.
      B: Thank you, Mr Brown. | Gracias, señor Brown.
      ? ¿Cuál es la contraseña? | Málaga | Brown | Bravo
      ? ¿Qué pide la operadora al final? | El número de teléfono | La dirección | El código postal
      ? ¿Cómo dice el cliente «77»? | Double seven | Seventy-seven | Two sevens`,
  },

  // ---------------------------------------------------------------- 3 · Ha saltado la alarma
  {
    id: 'al_salto', title: 'Ha saltado la alarma', sub: 'Decir qué sensor ha saltado y preguntar si todo va bien', emoji: '🚨',
    words: `
      alarm | alarma | 🚨
      false alarm | falsa alarma | ❎
      go off | saltar, dispararse | 🔔 | went off · gone off
      trigger | activar, hacer saltar | ⚡
      sensor | sensor | 📡
      motion detector | detector de movimiento | 🏃
      door contact | sensor de apertura de puerta | 🧲
      zone | zona | 🗺️
      front door | puerta de entrada | 🚪
      back door | puerta de atrás | 🔙
      garage | garaje | 🚙
      bedroom | dormitorio | 🛏️
      living room | salón | 🛋️
      upstairs | arriba, en el piso de arriba | ⬆️
      at home | en casa | 🏠
      cleaner | limpiador, limpiadora | 🧹
      builder | obrero, albañil | 👷
      guest | invitado, huésped | 🧳`,
    say: `
      Your alarm has gone off. | Ha saltado su alarma.
      The motion detector has been triggered. | Ha saltado el detector de movimiento.
      It's the sensor in the garage. | Es el sensor del garaje.
      The front door is open. | La puerta de entrada está abierta.
      We've received an alarm signal from your house. | Hemos recibido una señal de alarma de su casa.
      Are you at home? | ¿Está usted en casa?
      Is there anyone in the house? | ¿Hay alguien en la casa?
      Is everything all right? | ¿Va todo bien?
      Is it a false alarm? | ¿Es una falsa alarma?
      Yes, it's me. I'm at home. | Sí, soy yo. Estoy en casa.
      Everything is fine. | Todo va bien.
      There's nobody in the house. | No hay nadie en la casa.`,
    fill: `
      Your alarm [has gone/has went/is gone] off. | Ha saltado su alarma. | Una noticia de ahora mismo se da con <b class="en">has</b> + participio, como nuestro «ha saltado». El de <b class="en">go</b> es irregular: go, went, <b class="en">gone</b>.
      The motion detector has [been/be/being] triggered. | Ha saltado el detector de movimiento. | Al detector «lo han activado»: es una pasiva, <b class="en">has been</b> + participio. <b class="en">Has been triggered</b> es «ha sido activado».
      [Is there/Has/There is] anyone in the house? | ¿Hay alguien en la casa? | «Hay» es <b class="en">there is</b>, nunca <b class="en">has</b>. Y para preguntar se le da la vuelta: <b class="en">Is there…?</b>
      Are you [at/in/on] home? | ¿Está usted en casa? | «En casa» es <b class="en">at home</b>, una expresión fija y sin artículo. <b class="en">In home</b> no se dice.
      Yes, [it's/is/I'm] me. I'm at home. | Sí, soy yo. Estoy en casa. | «Soy yo» es <b class="en">It's me</b>. El sujeto <b class="en">it</b> no se puede quitar: <b class="en">Is me</b> es calcar el español.
      There [isn't anybody/isn't nobody/aren't nobody] in the house. | No hay nadie en la casa. | En inglés solo cabe una negación por frase: <b class="en">There isn't anybody</b> o <b class="en">There's nobody</b>. Calcar «no hay nadie» da una doble negación.
      Is [everything/all/every] all right? | ¿Va todo bien? | «Todo», cuando va solo, es <b class="en">everything</b>. <b class="en">All</b> y <b class="en">every</b> necesitan algo detrás: <b class="en">all the doors</b>, <b class="en">every door</b>.
      It's the sensor [in/of/from] the garage. | Es el sensor del garaje. | El sensor «del garaje» es el que está <b>en</b> el garaje: <b class="en">in the garage</b>. No traduzcas ese «de» por <b class="en">of</b>.`,
    order: `
      Your alarm has gone off. | went is
      Is there anyone in the house? | has are
      Is everything all right? | it are
      There's nobody in the house. | no have`,
    notes: [
      { t: 'Dar la noticia: has gone off', p: `<p>Para contar algo que acaba de pasar, el inglés hace lo mismo que nosotros: <b class="en">have</b> o <b class="en">has</b> + participio. «Ha saltado» es <b class="en">has gone off</b>. Al hablar se acorta: <b class="en">we've</b>, <b class="en">it's</b>.</p>
        <div class="chips col">{Your alarm has gone off.|Ha saltado su alarma.}{The alarm has been triggered.|Se ha activado la alarma.}{We've received an alarm signal.|Hemos recibido una señal de alarma.}{The dog has set off the alarm.|El perro ha hecho saltar la alarma.}</div>
        <p>La alarma «salta» sola: <b class="en">go off</b>. Alguien o algo la «hace saltar»: <b class="en">set off</b> o <b class="en">trigger</b>. No calques «saltar» con <b class="en">jump</b>.</p>` },
      { t: 'Qué sensor y dónde', p: `<p>En la pantalla tienes el sensor y la zona. Cuéntalo con dos piezas: qué sensor y dónde está. El lugar va con <b class="en">in</b>, no con <b class="en">of</b>. <b class="en">Sensor</b> y <b class="en">detector</b> se usan casi igual.</p>
        <div class="forms">{motion detector|detector de movimiento}{door contact|sensor de apertura de puerta}{window sensor|sensor de ventana}{smoke detector|detector de humo}{in the garage|en el garaje}{in the kitchen|en la cocina}{in the living room|en el salón}{in the bedroom|en el dormitorio}{upstairs|arriba, en el piso de arriba}{downstairs|abajo, en la planta baja}{at the back door|en la puerta de atrás}</div>
        <div class="chips col">{Zone three is the kitchen.|La zona tres es la cocina.}</div>` },
      { t: 'Quién puede ser', p: `<p>Casi todos los saltos son falsas alarmas, y las explicaciones son siempre las mismas. Todas empiezan por <b class="en">It's…</b>, también cuando son varios: <b class="en">It's the children</b>.</p>
        <div class="chips">{It's me.|Soy yo.}{It's my husband.|Es mi marido.}{It's my wife.|Es mi mujer.}{It's the children.|Son los niños.}{It's the cleaner.|Es la limpiadora.}{It's the builders.|Son los obreros.}{It's only the dog.|Es solo el perro.}{We've got guests.|Tenemos invitados.}</div>
        <p>Aunque te digan que todo va bien, pide siempre la contraseña.</p>` },
    ],
    dialog: `
      # Ha saltado un sensor
      @ Operator, Mrs Wilson
      A: Your alarm has gone off. Are you at home? | Ha saltado su alarma. ¿Está usted en casa?
      B: No, I'm not. I'm at work. | No. Estoy en el trabajo.
      A: The motion detector in the living room has been triggered. | Ha saltado el detector de movimiento del salón.
      B: Oh, it's the cleaner. She's in the house this morning. | Ah, es la limpiadora. Esta mañana está en la casa.
      A: So is it a false alarm? | Entonces, ¿es una falsa alarma?
      B: Yes, everything is fine. | Sí, todo va bien.
      A: Could you tell me your password, please? | ¿Podría decirme su contraseña, por favor?
      B: Of course. It's Sunshine. | Claro. Es Sunshine.
      ? ¿Dónde está la clienta? | En el trabajo | En casa | En el garaje
      ? ¿Quién está en la casa? | La limpiadora | Su marido | Nadie
      ? ¿Qué pide el operador al final? | La contraseña | La dirección | El número de teléfono`,
  },

  // ---------------------------------------------------------------- 4 · Emergencias
  {
    id: 'al_urgencia', title: 'Emergencias', sub: 'Robo, fuego, gas o un problema médico: avisar y dar instrucciones', emoji: '🆘',
    words: `
      break-in | robo con fuerza | 🔨
      burglar | ladrón (de casas) | 🥷
      fire | incendio, fuego | 🔥
      smoke | humo | 💨
      gas leak | fuga de gas | ⚠️
      police | policía | 👮 | plural: the police are
      fire brigade | bomberos | 🚒
      ambulance | ambulancia | 🚑
      security guard | vigilante de seguridad | 💂
      patrol | patrulla | 🚓
      panic button | botón de pánico | 🆘
      emergency | emergencia | ‼️ | pl. emergencies
      dangerous | peligroso | ☠️
      safe | a salvo, seguro | 🛟
      hurt | herido | 🤕
      outside | fuera | 🌳
      on the way | de camino | 🛣️
      keyholder | contacto con llaves | 🗝️`,
    say: `
      What's happened? | ¿Qué ha pasado?
      Do you need help? | ¿Necesita ayuda?
      Is everyone safe? | ¿Están todos a salvo?
      Is anyone hurt? | ¿Hay algún herido?
      We're calling the police. | Llamamos a la policía.
      We're calling the fire brigade. | Llamamos a los bomberos.
      We're calling an ambulance. | Llamamos a una ambulancia.
      The police are on the way. | La policía ya va de camino.
      We'll send a security guard to your house. | Enviaremos un vigilante a su casa.
      Please don't go inside. | No entre, por favor.
      Please leave the house now. | Salga de la casa ahora mismo, por favor.
      Please stay on the line. | Manténgase a la escucha, por favor.`,
    fill: `
      The police [are/is/be] on the way. | La policía ya va de camino. | <b class="en">The police</b> es siempre plural en inglés: <b class="en">the police are</b>, <b class="en">the police have</b>. Decir <b class="en">the police is</b> es un error muy nuestro.
      We're [calling/call/calls] the police. | Llamamos a la policía. | Lo que estás haciendo en este momento se dice con <b class="en">be</b> + <b>-ing</b>: <b class="en">We're calling</b>. Y «a la policía» va sin preposición: <b class="en">call the police</b>.
      We'll [send/to send/sending] a security guard to your house. | Enviaremos un vigilante a su casa. | Con <b class="en">will</b> (<b class="en">we'll</b>) te comprometes a hacer algo. Detrás va el verbo en su forma base, sin <b class="en">to</b>.
      Please stay [on/in/at] the line. | Manténgase a la escucha, por favor. | Al teléfono se está <b class="en">on the line</b> y <b class="en">on the phone</b>: siempre <b class="en">on</b>.
      Is anyone [hurt/hurted/harm]? | ¿Hay algún herido? | <b class="en">Hurt</b> no cambia nunca: hurt, hurt, hurt. <b class="en">Hurted</b> no existe, y <b class="en">harm</b> es el daño.
      Please get out [of/from/off] the house. | Salga de la casa, por favor. | «Salir de» un sitio es <b class="en">get out of</b>. La pareja es <b class="en">out of</b>, no <b class="en">out from</b>.
      What [has/have/did] happened? | ¿Qué ha pasado? | <b class="en">What</b> es aquí el sujeto y va en singular: <b class="en">What has happened?</b>, que al hablar se queda en <b class="en">What's happened?</b>
      Wait [for/to/—] the police outside. | Espere a la policía fuera. | «Esperar a alguien» es <b class="en">wait for</b>. Sin <b class="en">for</b> la frase se queda coja, y <b class="en">to</b> no vale.`,
    order: `
      The police are on the way. | is at
      We'll send a security guard to your house. | sending at
      Please stay on the line. | at of | Stay on the line, please.
      Wait for the police outside. | to at | Wait outside for the police.`,
    notes: [
      { t: 'A quién avisamos: we\'re calling, we\'ll send', p: `<p>Lo que haces en este momento se dice con <b class="en">we're</b> + <b>-ing</b>; lo que prometes hacer, con <b class="en">we'll</b>. Dilo pronto y con calma: es lo que el cliente necesita oír.</p>
        <div class="chips col">{We're calling the police.|Llamamos a la policía.}{We're calling the fire brigade.|Llamamos a los bomberos.}{We're calling an ambulance.|Llamamos a una ambulancia.}{We'll send a patrol.|Enviaremos una patrulla.}{We'll call your keyholder.|Llamaremos a su contacto con llaves.}</div>
        <p><b class="en">The police</b> va siempre en plural: <b class="en">The police are on the way</b>. Un británico nervioso puede pedirte que llames al <b class="en">999</b> (nine, nine, nine), el número de emergencias de su país; en España es el <b class="en">112</b> (one, one, two).</p>
        <div class="chips">{the emergency services|los servicios de emergencia}{Help is on the way.|La ayuda ya va de camino.}</div>` },
      { t: 'Instrucciones cortas y claras', p: `<p>Una instrucción en inglés es el verbo solo, sin sujeto: <b class="en">Wait</b>. Para prohibir, <b class="en">Don't</b> delante. Con <b class="en">please</b> deja de sonar a orden. En una emergencia, una sola instrucción por frase.</p>
        <div class="forms">{Leave the house.|Salga de la casa.}{Don't go inside.|No entre.}{Close the door.|Cierre la puerta.}{Don't open the door.|No abra la puerta.}{Wait outside.|Espere fuera.}{Stay on the line.|Manténgase a la escucha.}{Don't touch anything.|No toque nada.}{Don't worry.|No se preocupe.}</div>` },
      { t: 'Lo que dice un cliente asustado', p: `<p>Con nervios se habla corto y deprisa, y las contracciones (<b class="en">there's</b>, <b class="en">I've</b>, <b class="en">they've</b>) casi no se oyen. Aprende a reconocer estas frases al vuelo; si dudas, pide que te lo repitan.</p>
        <div class="chips">{Help me!|¡Ayúdeme!}{There's someone in the house.|Hay alguien en la casa.}{There's a burglar in the garden!|¡Hay un ladrón en el jardín!}{There's been a break-in.|Han entrado a robar.}{They've broken a window.|Han roto una ventana.}{There's a fire!|¡Hay un incendio!}{I can smell gas.|Huele a gas.}{There's a gas leak.|Hay una fuga de gas.}{I've fallen over.|Me he caído.}{I don't feel well.|Me encuentro mal.}{I'm scared.|Tengo miedo.}</div>` },
    ],
    dialog: `
      # Un robo con el cliente fuera
      @ Mr Hughes, Operator
      B: Your alarm has gone off. Are you at home? | Ha saltado su alarma. ¿Está usted en casa?
      A: No, I'm at work. There's nobody in the house. | No, estoy en el trabajo. No hay nadie en la casa.
      B: The motion detector has been triggered. We're calling the police. | Ha saltado el detector de movimiento. Llamamos a la policía.
      A: I'm coming home right now! | ¡Voy a casa ahora mismo!
      B: Please don't go inside. Wait for the police outside. | No entre, por favor. Espere a la policía fuera.
      A: All right, I understand. | De acuerdo, entendido.
      B: We'll send a security guard to your house. Please stay on the line. | Enviaremos un vigilante a su casa. Manténgase a la escucha, por favor.
      ? ¿A quién llama la operadora? | A la policía | A los bomberos | A una ambulancia
      ? ¿Qué no debe hacer el cliente? | Entrar en la casa | Esperar fuera | Seguir al teléfono`,
  },

  // ---------------------------------------------------------------- 5 · Avisos técnicos
  {
    id: 'al_averia', title: 'Avisos técnicos', sub: 'Batería, luz, conexión, armar y desarmar, cita con el técnico', emoji: '🔧',
    words: `
      battery | batería, pila | 🔋 | pl. batteries
      power cut | corte de luz | 🔌
      connection | conexión | 📶
      system | sistema | ⚙️
      control panel | panel de control | 🎛️
      keypad | teclado (de la alarma) | ⌨️
      key fob | mando (llavero) | 🔘
      siren | sirena | 📢
      cover | tapa | 🧰
      fault | avería, fallo | 🛠️
      engineer | técnico | 🧑‍🔧
      set | conectar (la alarma) | 🔒 | set · set
      unset | desconectar (la alarma) | 🔓 | unset · unset
      replace | cambiar, sustituir | ♻️
      check | comprobar | 🔍
      test | prueba | 🧪
      appointment | cita | 📅
      tomorrow | mañana (el día siguiente) | ⏭️`,
    say: `
      Your sensor has a low battery. | Su sensor tiene la batería baja.
      We need to replace the battery. | Hay que cambiar la batería.
      Have you had a power cut? | ¿Ha tenido un corte de luz?
      We've lost the connection with your system. | Hemos perdido la conexión con su sistema.
      The camera isn't working. | La cámara no funciona.
      The sensor cover is open. | La tapa del sensor está abierta.
      Please set the alarm. | Conecte la alarma, por favor.
      Please unset the alarm. | Desconecte la alarma, por favor.
      Enter your code on the keypad. | Introduzca su código en el teclado.
      We'll send an engineer. | Enviaremos a un técnico.
      The engineer will come tomorrow morning. | El técnico irá mañana por la mañana.
      When is a good time for you? | ¿Cuándo le viene bien?`,
    fill: `
      Your sensor has a [low battery/battery low/down battery]. | Su sensor tiene la batería baja. | El adjetivo va delante del nombre: <b class="en">a low battery</b>. Y «baja», de nivel, es <b class="en">low</b>; <b class="en">down</b> es «abajo»: <b class="en">down battery</b> no se dice.
      We need [to replace/replace/replacing] the battery. | Hay que cambiar la batería. | «Hay que…» se dice muy bien con <b class="en">we need to</b> + verbo. Entre <b class="en">need</b> y el verbo va siempre <b class="en">to</b>.
      The camera isn't [working/work/works]. | La cámara no funciona. | «Funcionar» es <b class="en">work</b>. Lo que falla ahora mismo se dice con <b class="en">isn't</b> + <b>-ing</b>: <b class="en">isn't working</b>.
      Have you [had/have/has] a power cut? | ¿Ha tenido un corte de luz? | «Ha tenido» es <b class="en">have had</b>: el auxiliar <b class="en">have</b> y el participio de <b class="en">have</b>, que es <b class="en">had</b>.
      The alarm is [set/setted/sat]. | La alarma está conectada. | <b class="en">Set</b> no cambia nunca: set, set, set. <b class="en">Sat</b> es el pasado de sit (sentarse). En inglés británico la alarma se «conecta» con <b class="en">set</b> y se «desconecta» con <b class="en">unset</b>.
      We'll send [an/a/—] engineer. | Enviaremos a un técnico. | <b class="en">Engineer</b> empieza por sonido de vocal: <b class="en">an engineer</b>. El artículo no se puede quitar, y la «a» de «a un técnico» no se traduce.
      The engineer will come [on/in/at] Thursday afternoon. | El técnico irá el jueves por la tarde. | Con los días, <b class="en">on</b>: <b class="en">on Thursday</b>, <b class="en">on Thursday afternoon</b>. <b class="en">In</b> es para la parte del día a secas: <b class="en">in the afternoon</b>.
      The engineer will arrive [at/on/in] ten o'clock. | El técnico llegará a las diez. | Con las horas, <b class="en">at</b>: <b class="en">at ten o'clock</b>, <b class="en">at half past four</b>.`,
    order: `
      We need to replace the battery. | for replacing
      The engineer will come tomorrow morning. | on at | Tomorrow morning the engineer will come.
      When is a good time for you? | to are
      Have you had a power cut? | has did`,
    notes: [
      { t: 'Conectar y desconectar: set y unset', p: `<p>En inglés británico «conectar la alarma» no es <b class="en">connect</b>, sino <b class="en">set</b>, y «desconectarla» es <b class="en">unset</b>. Los manuales y los americanos dicen <b class="en">arm</b> y <b class="en">disarm</b> (armar y desarmar), y muchos clientes, simplemente, <b class="en">turn on</b> y <b class="en">turn off</b>.</p>
        <div class="forms">{set the alarm|conectar la alarma}{unset the alarm|desconectar la alarma}{arm the system|armar el sistema}{disarm the system|desarmar el sistema}{The alarm is set.|La alarma está conectada.}{The alarm is unset.|La alarma está desconectada.}{Turn the alarm off.|Apague la alarma.}{part set|conexión parcial (modo noche)}</div>
        <p>El código se teclea en el <b class="en">keypad</b>; la caja que lo gobierna todo es el <b class="en">control panel</b>.</p>` },
      { t: 'Qué falla', p: `<p>Un aviso técnico no es una emergencia: dilo lo primero y propón una solución. «No funciona» es <b class="en">isn't working</b>; «no hay», <b class="en">There's no…</b>; y la «luz» de casa es <b class="en">power</b> o <b class="en">electricity</b>, no <b class="en">light</b>.</p>
        <div class="forms">{It's not an emergency.|No es una emergencia.}{The battery is low.|La batería está baja.}{There's no power.|No hay luz.}{There's no connection.|No hay conexión.}{The siren isn't working.|La sirena no funciona.}{The key fob isn't working.|El mando no funciona.}{There's a fault in the system.|Hay una avería en el sistema.}{Please check the router.|Compruebe el router, por favor.}{Let's do a test.|Vamos a hacer una prueba.}</div>` },
      { t: 'La cita con el técnico: on, in, at', p: `<p>El técnico que va a casa es <b class="en">the engineer</b>, aunque no sea ingeniero. Para quedar, tres preposiciones: <b class="en">on</b> con los días, <b class="en">in</b> con las partes del día y <b class="en">at</b> con las horas. Con <b class="en">today</b> y <b class="en">tomorrow</b>, ninguna.</p>
        <div class="forms">{today|hoy}{tomorrow|mañana (el día siguiente)}{tomorrow morning|mañana por la mañana}{on Monday|el lunes}{on Thursday afternoon|el jueves por la tarde}{in the morning|por la mañana}{in the afternoon|por la tarde}{in the evening|a última hora de la tarde}{at ten o'clock|a las diez}{at half past four|a las cuatro y media}</div>
        <div class="chips col">{When is a good time for you?|¿Cuándo le viene bien?}{Is tomorrow morning all right?|¿Le viene bien mañana por la mañana?}{Let's make an appointment.|Vamos a concertar una cita.}</div>` },
    ],
    dialog: `
      # Un sensor con la batería baja
      @ Operator, Mrs Cooper
      A: Good afternoon. Don't worry, it's not an emergency. | Buenas tardes. No se preocupe, no es una emergencia.
      A: The sensor in your garage has a low battery. | El sensor de su garaje tiene la batería baja.
      B: Oh, I see. Is it dangerous? | Ah, ya veo. ¿Es peligroso?
      A: No, but we need to replace the battery. We'll send an engineer. | No, pero hay que cambiar la batería. Enviaremos a un técnico.
      A: When is a good time for you? | ¿Cuándo le viene bien?
      B: I'm at home tomorrow morning. | Mañana por la mañana estoy en casa.
      A: Perfect. The engineer will come tomorrow morning. | Perfecto. El técnico irá mañana por la mañana.
      B: Thank you. Goodbye. | Gracias. Adiós.
      ? ¿Qué le pasa al sensor? | Tiene la batería baja | Está roto | Tiene la tapa abierta
      ? ¿Cuándo irá el técnico? | Mañana por la mañana | Hoy por la tarde | El lunes`,
  },

  // ---------------------------------------------------------------- 6 · Cerrar la llamada
  {
    id: 'al_cierre', title: 'Cerrar la llamada', sub: 'Confirmar los datos, dejar un número y despedirse bien', emoji: '👋',
    words: `
      call back | volver a llamar | ↩️
      cancel | anular, cancelar | 🚫 | cancelled · cancelled
      details | datos | 📋
      mobile | móvil | 📱 | EE. UU.: cell phone
      email | correo electrónico | ✉️
      write down | apuntar | 📝 | wrote · written
      wait | esperar | ⌛
      bother | molestar | 🙇
      later | más tarde | 🕓
      soon | pronto | 🔜
      right away | enseguida | ⏩
      available | disponible | 🕛
      anything else | algo más | ➕
      reference number | número de referencia | 🔖
      you're welcome | de nada | 🤗
      take care | cuídese | 🍀`,
    say: `
      Let me confirm your details. | Voy a confirmar sus datos.
      Is this your mobile number? | ¿Es este su número de móvil?
      We'll call you back. | Le volveremos a llamar.
      Please call us on this number. | Llámenos a este número, por favor.
      We're available twenty-four hours a day. | Estamos disponibles las veinticuatro horas.
      Thank you for waiting. | Gracias por esperar.
      Is there anything else I can help you with? | ¿Puedo ayudarle en algo más?
      I've cancelled the alarm. | He anulado el aviso.
      Sorry to bother you. | Disculpe la molestia.
      Thank you for calling. | Gracias por su llamada.
      You're welcome. Goodbye! | De nada. ¡Adiós!
      Have a nice day! | ¡Que tenga un buen día!`,
    fill: `
      Thank you for [waiting/wait/to wait]. | Gracias por esperar. | Detrás de una preposición (<b class="en">for</b>) el verbo va en <b>-ing</b>: <b class="en">Thank you for waiting</b>, <b class="en">Thank you for calling</b>.
      Please call us [on/to/in] this number. | Llámenos a este número, por favor. | En inglés británico se llama <b class="en">on</b> un número. Y «llamar a» no lleva <b class="en">to</b>: ni <b class="en">call to us</b> ni <b class="en">to this number</b>.
      We'll call [you back/back you/to you back]. | Le volveremos a llamar. | «Volver a llamar» es <b class="en">call back</b>, y el pronombre va en medio: <b class="en">call you back</b>.
      Is there anything [else/other/plus] I can help you with? | ¿Puedo ayudarle en algo más? | «Algo más» es <b class="en">anything else</b>. Detrás de <b class="en">anything</b>, <b class="en">something</b> o <b class="en">nothing</b>, «más» es siempre <b class="en">else</b>; <b class="en">other</b> es «otro» y <b class="en">plus</b>, el «más» de sumar.
      Sorry [to bother/for bother/to bothering] you. | Disculpe la molestia. | Hay dos moldes: <b class="en">sorry to</b> + verbo (<b class="en">Sorry to bother you</b>) o <b class="en">sorry for</b> + <b>-ing</b> (<b class="en">Sorry for bothering you</b>). No se mezclan.
      We're available twenty-four hours [a/the/by] day. | Estamos disponibles las veinticuatro horas. | «Al día» y «a la semana» se dicen con <b class="en">a</b>: <b class="en">twenty-four hours a day</b>, <b class="en">seven days a week</b>. <b class="en">By day</b> es «de día».
      I'll send [you an email/an email you/to you an email]. | Le enviaré un correo. | Con <b class="en">send</b>, <b class="en">give</b> o <b class="en">tell</b>, primero la persona y después la cosa, sin <b class="en">to</b>: <b class="en">send you an email</b>.
      Thank you for your help. [You're welcome/Of nothing/You're welcomed]. | Gracias por su ayuda. De nada. | «De nada» es <b class="en">You're welcome</b>. También valen <b class="en">No problem</b> y <b class="en">Not at all</b>; <b class="en">Of nothing</b> no existe.`,
    order: `
      We'll call you back. | to calling
      Please call us on this number. | to in | Call us on this number, please.
      Thank you for waiting. | wait to
      Is there anything else I can help you with? | more helping`,
    notes: [
      { t: 'Antes de colgar, confirma', p: `<p>Repite los datos importantes y espera el «sí». Con <b class="en">Is that correct?</b> o <b class="en">Is that right?</b> al final, cualquier dato se convierte en pregunta.</p>
        <div class="chips col">{So that's 12 Park Road. Is that correct?|Entonces es Park Road, número 12. ¿Es correcto?}{Yes, that's right.|Sí, eso es.}{No, that's not right.|No, no es así.}{Please write down this number.|Apunte este número, por favor.}{Your reference number is four, oh, nine.|Su número de referencia es el cuatro, cero, nueve.}</div>
        <p>Un correo electrónico se dicta con <b class="en">at</b> (la arroba) y <b class="en">dot</b> (el punto).</p>
        <div class="chips col">{info at example dot com|info@example.com}</div>` },
      { t: 'Gracias y perdón', p: `<p><b class="en">Thank you for</b> y <b class="en">sorry for</b> llevan detrás un nombre o un verbo en <b>-ing</b>. Si el cliente te da las gracias, contesta siempre algo: el silencio suena seco.</p>
        <div class="forms">{Thank you for waiting.|Gracias por esperar.}{Thank you for calling.|Gracias por su llamada.}{Thank you for your help.|Gracias por su ayuda.}{Sorry to bother you.|Disculpe la molestia.}{Sorry about that.|Perdone las molestias.}{you're welcome|de nada}{No problem at all.|No pasa nada.}{Not at all.|No hay de qué.}</div>` },
      { t: 'Decir qué va a pasar y despedirse', p: `<p>Antes de colgar, di qué va a pasar ahora. Las promesas se hacen con <b class="en">will</b>: <b class="en">We'll…</b>, <b class="en">I'll…</b></p>
        <div class="chips col">{We'll call you back later.|Le volveremos a llamar más tarde.}{The engineer will call you soon.|El técnico le llamará pronto.}{I'll send you an email right away.|Le envío un correo enseguida.}</div>
        <p><b class="en">Goodbye</b> vale siempre, y queda mejor con un deseo: <b class="en">Have a…</b> Ojo: <b class="en">Good night</b> solo sirve para despedirse de noche; para saludar se dice <b class="en">Good evening</b>.</p>
        <div class="chips">{Have a nice day!|¡Que tenga un buen día!}{Have a good evening!|¡Que tenga buena tarde!}{Good night.|Buenas noches.}{take care|cuídese}{Thanks, you too.|Gracias, igualmente.}{Cheers, bye!|¡Gracias, adiós!}</div>
        <p>Muchos británicos se despiden con <b class="en">Cheers</b>, un «gracias» de andar por casa. Entiéndelo, pero no lo uses tú con un cliente.</p>` },
    ],
    dialog: `
      # Cerrar bien la llamada
      @ Mr Brown, Operator
      B: Thank you for waiting. I've cancelled the alarm. | Gracias por esperar. He anulado el aviso.
      A: Thank you. Sorry about that. | Gracias. Perdone las molestias.
      B: No problem at all. Is this your mobile number? | No pasa nada. ¿Es este su número de móvil?
      A: Yes, that's my number. | Sí, es mi número.
      B: Is there anything else I can help you with? | ¿Puedo ayudarle en algo más?
      A: No, thank you. Goodbye! | No, gracias. ¡Adiós!
      B: Goodbye, Mr Brown. Have a nice day! | Adiós, señor Brown. ¡Que tenga un buen día!
      ? ¿Qué ha hecho la operadora con el aviso? | Lo ha anulado | Ha llamado a la policía | Ha enviado a un técnico
      ? ¿El número de móvil es del cliente? | Sí | No | No lo sabe`,
  },
];

// ---------------------------------------------------------------- Guion de llamada: frases sueltas para tener a mano
const book = [
  { t: 'Saludo e identificación', who: 'op', note: 'Di quién eres y de dónde llamas antes de preguntar nada: una llamada que empieza con preguntas despierta desconfianza.', items: `
    Good morning. This is the alarm receiving centre. | Buenos días. Le llamamos de la central de alarmas.
    Good evening. I'm calling from your security company. | Buenas tardes. Le llamo de su empresa de seguridad.
    My name is Pablo. I'm one of the operators. | Me llamo Pablo. Soy uno de los operadores.
    Who am I speaking to, please? | ¿Con quién hablo, por favor?
    Am I speaking to Mr Brown? | ¿Hablo con el señor Brown?
    Are you the owner of the house? | ¿Es usted el propietario de la casa?
    May I speak to the owner, please? | ¿Puedo hablar con el propietario, por favor?
    Is this a good time to talk? | ¿Le viene bien hablar ahora?
    This call is being recorded. | Esta llamada se está grabando.` },
  { t: 'Verificar la identidad', who: 'op', note: 'Sin la contraseña correcta, el aviso se trata como real.', items: `
    Could you tell me your password, please? | ¿Podría decirme su contraseña, por favor?
    What's your code word? | ¿Cuál es su palabra clave?
    Thank you. That's correct. | Gracias. Es correcta.
    I'm afraid that's not the correct password. | Lo siento, esa no es la contraseña correcta.
    Could you try again, please? | ¿Podría intentarlo otra vez, por favor?
    May I have your surname, please? | ¿Me dice su apellido, por favor?
    What's your first name? | ¿Cuál es su nombre de pila?
    Can you confirm your address? | ¿Puede confirmarme su dirección?
    What's your phone number? | ¿Cuál es su número de teléfono?
    Are you the account holder? | ¿Es usted el titular del contrato?` },
  { t: 'Qué ha pasado: preguntas', who: 'op', note: 'Preguntas cortas, de sí o no: son más fáciles de contestar con nervios.', items: `
    Your alarm has gone off. | Ha saltado su alarma.
    We've received an alarm signal from your house. | Hemos recibido una señal de alarma de su casa.
    The motion detector has been triggered. | Ha saltado el detector de movimiento.
    Are you at home? | ¿Está usted en casa?
    Is there anyone in the house? | ¿Hay alguien en la casa?
    Who is in the house at the moment? | ¿Quién está en la casa ahora mismo?
    Is everything all right? | ¿Va todo bien?
    Is it a false alarm? | ¿Es una falsa alarma?
    What's happened? | ¿Qué ha pasado?
    Have you pressed the panic button? | ¿Ha pulsado usted el botón de pánico?` },
  { t: 'El cliente contesta: todo va bien', who: 'cl', note: 'Aunque diga que todo va bien, pide siempre la contraseña.', items: `
    Everything is fine. | Todo va bien.
    It's me. I'm at home. | Soy yo. Estoy en casa.
    Yes, it's a false alarm. | Sí, es una falsa alarma.
    It was a mistake. | Ha sido un error.
    I set it off by mistake. | La he hecho saltar sin querer.
    I forgot to turn the alarm off. | Se me olvidó desconectar la alarma.
    I put in the wrong code. | He metido mal el código.
    It's only the cleaner. | Es solo la limpiadora.
    It must be the dog. | Debe de ser el perro.
    I'm not at home, but my husband is. | No estoy en casa, pero mi marido sí.` },
  { t: 'El cliente pide ayuda', who: 'cl', note: 'Si oyes una de estas frases, pasa enseguida al aviso de emergencia.', items: `
    Help me, please! | ¡Ayúdeme, por favor!
    There's someone in the house. | Hay alguien en la casa.
    There's nobody in the house. | No hay nadie en la casa.
    Someone has broken a window. | Han roto una ventana.
    We've been burgled. | Nos han entrado a robar.
    There's a fire in the kitchen! | ¡Hay un incendio en la cocina!
    I can smell gas. | Huele a gas.
    I don't feel well. | Me encuentro mal.
    My husband has fallen over. | Mi marido se ha caído.
    Please call an ambulance! | ¡Llame a una ambulancia, por favor!
    I've forgotten my code. | He olvidado mi código.` },
  { t: 'Avisos de emergencia e instrucciones', who: 'op', note: 'Una instrucción por frase, despacio y con calma.', items: `
    We're calling the police. | Llamamos a la policía.
    We're calling the fire brigade. | Llamamos a los bomberos.
    We're calling an ambulance. | Llamamos a una ambulancia.
    The police are on the way. | La policía ya va de camino.
    We'll send a security guard to your house. | Enviaremos un vigilante a su casa.
    A patrol is on its way to your house. | Una patrulla va de camino a su casa.
    Is everyone safe? | ¿Están todos a salvo?
    Is anyone hurt? | ¿Hay algún herido?
    Please don't go inside. | No entre, por favor.
    Please leave the house now. | Salga de la casa ahora mismo, por favor.
    Wait for the police outside. | Espere a la policía fuera.
    Please stay on the line. | Manténgase a la escucha, por favor.
    Don't worry. Help is on the way. | No se preocupe. La ayuda ya va de camino.` },
  { t: 'Incidencias técnicas', who: 'op', note: 'Empieza diciendo que no es una emergencia.', items: `
    Don't worry, it's not an emergency. | No se preocupe, no es una emergencia.
    Your sensor has a low battery. | Su sensor tiene la batería baja.
    We need to replace the battery. | Hay que cambiar la batería.
    Have you had a power cut? | ¿Ha tenido un corte de luz?
    We've lost the connection with your system. | Hemos perdido la conexión con su sistema.
    Could you check the router, please? | ¿Podría comprobar el router, por favor?
    The camera isn't working. | La cámara no funciona.
    Please set the alarm. | Conecte la alarma, por favor.
    Please unset the alarm. | Desconecte la alarma, por favor.
    We'll send an engineer. When is a good time for you? | Enviaremos a un técnico. ¿Cuándo le viene bien?` },
  { t: 'No entiendo: repetir y deletrear', who: 'op', note: 'Pedir que repitan no es mala educación: tu trabajo es entenderlo bien.', items: `
    Sorry, I don't understand. | Perdone, no entiendo.
    Could you repeat that, please? | ¿Podría repetirlo, por favor?
    Could you speak more slowly, please? | ¿Podría hablar más despacio, por favor?
    Could you speak up, please? | ¿Podría hablar más alto, por favor?
    I can't hear you very well. | No le oigo muy bien.
    Could you spell that for me, please? | ¿Podría deletreármelo, por favor?
    One digit at a time, please. | Las cifras de una en una, por favor.
    Yes or no? | ¿Sí o no?
    Do you speak Spanish? | ¿Habla usted español?
    Sorry, my English isn't very good. | Perdone, mi inglés no es muy bueno.` },
  { t: 'Cerrar la llamada', who: 'op', note: 'Confirma los datos, di qué va a pasar ahora y despídete.', items: `
    Let me confirm your details. | Voy a confirmar sus datos.
    Is this your mobile number? | ¿Es este su número de móvil?
    I've cancelled the alarm. | He anulado el aviso.
    We'll call you back. | Le volveremos a llamar.
    Please call us on this number. | Llámenos a este número, por favor.
    Thank you for waiting. | Gracias por esperar.
    Is there anything else I can help you with? | ¿Puedo ayudarle en algo más?
    Sorry to bother you. | Disculpe la molestia.
    Thank you for calling. Goodbye! | Gracias por su llamada. ¡Adiós!
    Have a nice day! | ¡Que tenga un buen día!` },
];

// ---------------------------------------------------------------- Llamadas completas
const calls = [
  // 1 · falsa alarma, contraseña correcta, la clienta está en casa
  `
    # Falsa alarma: la clienta está en casa
    @ Operator, Mrs Taylor
    B: Hello? | ¿Diga?
    A: Good morning. This is Pablo from your security company. | Buenos días. Le habla Pablo, de su empresa de seguridad.
    A: Your alarm has gone off. Are you at home? | Ha saltado su alarma. ¿Está usted en casa?
    B: Yes, it's me. I've just opened the kitchen window. | Sí, soy yo. Acabo de abrir la ventana de la cocina.
    A: Could you tell me your password, please? | ¿Podría decirme su contraseña, por favor?
    B: Yes, of course. It's Liverpool. | Sí, claro. Es Liverpool.
    A: Thank you. That's correct. I've cancelled the alarm. | Gracias. Es correcta. He anulado el aviso.
    B: Thank you. Sorry about that. | Gracias. Perdone las molestias.
    A: No problem at all. Have a nice day! | No pasa nada. ¡Que tenga un buen día!
    ? ¿Por qué ha saltado la alarma? | La clienta ha abierto una ventana | Ha entrado un ladrón | Se ha ido la luz
    ? ¿Qué hace el operador al final? | Anula el aviso | Llama a la policía | Envía a un técnico`,
  // 2 · contraseña incorrecta: se avisa a la policía
  `
    # Contraseña incorrecta
    @ Man, Operator
    B: Good evening. This is the alarm receiving centre. | Buenas tardes. Le llamamos de la central de alarmas.
    B: Your alarm has gone off. Are you the owner of the house? | Ha saltado su alarma. ¿Es usted el propietario de la casa?
    A: Yes… yes, everything is fine. | Sí… sí, todo va bien.
    B: Could you tell me your password, please? | ¿Podría decirme su contraseña, por favor?
    A: The password? Er… I can't remember. Is it London? | ¿La contraseña? Eh… No me acuerdo. ¿Es Londres?
    B: I'm afraid that's not the correct password. May I have your surname, please? | Lo siento, esa no es la contraseña correcta. ¿Me dice su apellido, por favor?
    A: That's not important. Everything is fine. Goodbye. | Eso no importa. Todo va bien. Adiós.
    B: I'm sorry, sir. In that case, we have to call the police. | Lo siento, señor. En ese caso tenemos que avisar a la policía.
    ? ¿Sabe el hombre la contraseña? | No | Sí | La acierta a la segunda
    ? ¿Qué hace la operadora? | Avisa a la policía | Anula el aviso | Envía a un técnico`,
  // 3 · robo real con el cliente fuera
  `
    # Un robo con el cliente de viaje
    @ Mr Clark, Operator
    A: Hello, David Clark speaking. | Dígame, soy David Clark.
    B: Good evening. I'm calling from your security company. | Buenas tardes. Le llamo de su empresa de seguridad.
    B: The motion detector in your living room has been triggered. Are you at home? | Ha saltado el detector de movimiento de su salón. ¿Está usted en casa?
    A: No, I'm in London. There's nobody in the house! | No, estoy en Londres. ¡No hay nadie en la casa!
    B: Could you tell me your password, please? | ¿Podría decirme su contraseña, por favor?
    A: It's Oxford. What's happened? | Es Oxford. ¿Qué ha pasado?
    B: The camera shows a person inside. We're calling the police. | La cámara muestra a una persona dentro. Llamamos a la policía.
    A: My neighbour has a key. He can go and have a look. | Mi vecino tiene llave. Puede ir a echar un vistazo.
    B: All right, but please tell him not to go inside. | De acuerdo, pero dígale que no entre, por favor.
    B: We'll send a security guard and we'll call you back. | Enviaremos un vigilante y le volveremos a llamar.
    ? ¿Dónde está el cliente? | En Londres | En casa | En casa del vecino
    ? ¿Qué puede hacer el vecino? | Ir, pero sin entrar en la casa | Entrar con su llave | Llamar a la policía`,
  // 4 · salta el detector de humo: incendio en la cocina
  `
    # Salta el detector de humo
    @ Operator, Mrs Evans
    B: Yes, hello? | ¿Sí, diga?
    A: Good morning. This is the alarm receiving centre. | Buenos días. Le llamamos de la central de alarmas.
    A: Your smoke detector has gone off. Is everything all right? | Ha saltado su detector de humo. ¿Va todo bien?
    B: No! There's smoke in the kitchen. The cooker is on fire! | ¡No! Hay humo en la cocina. ¡Están ardiendo los fogones!
    A: Please leave the house now. We're calling the fire brigade. | Salga de la casa ahora mismo, por favor. Llamamos a los bomberos.
    B: All right. My son is in the house too. | De acuerdo. Mi hijo también está en la casa.
    A: Take your son and go outside. Don't worry. | Coja a su hijo y salga a la calle. No se preocupe.
    B: We're outside now. | Ya estamos fuera.
    A: Good. Wait for the fire brigade and stay on the line. | Bien. Espere a los bomberos y manténgase a la escucha.
    ? ¿Dónde hay humo? | En la cocina | En el garaje | En el dormitorio
    ? ¿A quién llama el operador? | A los bomberos | A la policía | A un técnico
    ? ¿Quién más está en la casa? | El hijo de la clienta | Su marido | Nadie más`,
  // 5 · batería baja y cita con el técnico
  `
    # Batería baja: cita con el técnico
    @ Mr Hall, Operator
    B: Good morning. I'm calling from your security company. | Buenos días. Le llamo de su empresa de seguridad.
    A: Good morning. What's happened? | Buenos días. ¿Qué ha pasado?
    B: Don't worry, it's not an emergency. | No se preocupe, no es una emergencia.
    B: The sensor in your bedroom has a low battery. | El sensor de su dormitorio tiene la batería baja.
    A: I see. What do I need to do? | Entiendo. ¿Qué tengo que hacer?
    B: We need to replace the battery. We'll send an engineer. | Hay que cambiar la batería. Enviaremos a un técnico.
    B: When is a good time for you? | ¿Cuándo le viene bien?
    A: On Thursday afternoon. I work in the morning. | El jueves por la tarde. Por la mañana trabajo.
    B: Perfect. The engineer will come on Thursday afternoon. | Perfecto. El técnico irá el jueves por la tarde.
    A: Thank you. Goodbye. | Gracias. Adiós.
    ? ¿Es una emergencia? | No, es un aviso técnico | Sí, hay un robo | Sí, hay un incendio
    ? ¿Cuándo irá el técnico? | El jueves por la tarde | El jueves por la mañana | Mañana por la mañana`,
  // 6 · corte de luz: no hay comunicación con el sistema
  `
    # Sin conexión con el sistema
    @ Operator, Mrs Green
    A: Good afternoon. This is the alarm receiving centre. | Buenas tardes. Le llamamos de la central de alarmas.
    A: We've lost the connection with your system. Have you had a power cut? | Hemos perdido la conexión con su sistema. ¿Ha tenido un corte de luz?
    B: Yes, the power has been off for an hour. | Sí, llevamos una hora sin luz.
    A: I see. And is your internet working? | Entiendo. ¿Y le funciona internet?
    B: No, the router isn't working either. | No, el router tampoco funciona.
    A: All right. When the power comes back on, the system will reconnect by itself. | De acuerdo. Cuando vuelva la luz, el sistema se conectará solo.
    B: And if it doesn't? | ¿Y si no?
    A: Please call us on this number. We'll send an engineer. | Llámenos a este número, por favor. Enviaremos a un técnico.
    B: OK, thank you. | Vale, gracias.
    ? ¿Por qué no hay conexión? | Porque se ha ido la luz | Porque han cortado un cable | Porque la batería está baja
    ? ¿Qué debe hacer la clienta si el sistema no vuelve? | Llamar a la central | Llamar a la policía | Cambiar la batería`,
  // 7 · botón de pánico: un señor mayor se ha caído
  `
    # Botón de pánico: un señor mayor se ha caído
    @ Mr Harris, Operator
    B: Good morning, Mr Harris. This is the alarm receiving centre. | Buenos días, señor Harris. Le llamamos de la central de alarmas.
    B: Have you pressed the panic button? | ¿Ha pulsado usted el botón de pánico?
    A: Yes… Help me, please! I've fallen over. | Sí… ¡Ayúdeme, por favor! Me he caído.
    B: Are you alone in the house, Mr Harris? | ¿Está usted solo en casa, señor Harris?
    A: Yes, I'm alone. I don't feel well. My leg hurts. | Sí, estoy solo. Me encuentro mal. Me duele la pierna.
    B: Don't worry. We're calling an ambulance. Is the door open? | No se preocupe. Llamamos a una ambulancia. ¿Está abierta la puerta?
    A: No, it's locked. My neighbour has a key. | No, está cerrada con llave. Mi vecina tiene llave.
    B: All right, we'll call her. Please stay on the line. | De acuerdo, la llamaremos. Manténgase a la escucha, por favor.
    A: Thank you… I'll wait. | Gracias… Espero.
    ? ¿Qué le ha pasado al señor? | Se ha caído | Ha visto a un ladrón | Se ha quedado sin luz
    ? ¿Quién tiene una llave? | La vecina | Su hijo | La policía`,
  // 8 · la clienta llama a la central: ha hecho saltar la alarma y no recuerda el código
  `
    # La clienta llama: ha olvidado el código
    @ Operator, Emma
    A: Security company, good evening. How can I help you? | Empresa de seguridad, buenas tardes. ¿En qué puedo ayudarle?
    B: Hello! My alarm has gone off. It's me, I'm at home! | ¡Hola! Me ha saltado la alarma. ¡Soy yo, estoy en casa!
    B: I've forgotten my code. The siren is very loud! | He olvidado mi código. ¡La sirena suena muy fuerte!
    A: Don't worry. May I have your surname, please? | No se preocupe. ¿Me dice su apellido, por favor?
    B: It's Morris. Emma Morris. M, O, double R, I, S. | Morris. Emma Morris. M, O, doble R, I, S.
    A: Thank you. Could you tell me your password, please? | Gracias. ¿Podría decirme su contraseña, por favor?
    B: Yes, it's Shakespeare. | Sí, es Shakespeare.
    A: Thank you. That's correct. I've cancelled the alarm. | Gracias. Es correcta. He anulado el aviso.
    B: Thank you so much! And my code? | ¡Muchísimas gracias! ¿Y mi código?
    A: We'll call you back and help you with that. | Le volveremos a llamar y le ayudaremos con eso.
    ? ¿Por qué llama la clienta? | Ha hecho saltar la alarma y no recuerda el código | Hay un ladrón en casa | Quiere una cita con el técnico
    ? ¿Recuerda la contraseña? | Sí | No | Solo la mitad
    ? ¿Cómo se escribe su apellido? | Morris, con dos erres | Moris, con una sola erre | Moriss, con dos eses`,
];

export const ALARM = { units, book, calls };
