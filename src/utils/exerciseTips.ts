// Fichas de técnica y consejos de "entrenador al lado" para cada ejercicio.
// Se buscan por nombre (sin tildes ni mayúsculas), así funcionan para cualquier usuario
// y para rutinas generadas o editadas a mano.

export interface ExerciseTip {
    /** Cómo hacerlo bien: 3-4 claves cortas */
    technique: string[];
    /** Lo que te diría el entrenador: carga, ritmo, sensación */
    coach: string;
    /** El error más común */
    mistake: string;
}

type Entry = { match: string[]; tip: ExerciseTip };

// El orden importa: los más específicos primero (ej. "curl femoral" antes que "curl").
const TIPS: Entry[] = [
    // ---------- Pecho ----------
    {
        match: ['press inclinado'],
        tip: {
            technique: [
                'Banco a 30°: más inclinado ya es hombro.',
                'Escápulas juntas y hacia abajo, pecho arriba, pies firmes.',
                'Bajá hasta la altura del pecho alto, codos a ~45° del cuerpo.',
                'Empujá hacia arriba y un poco hacia adentro, sin chocar las mancuernas.',
            ],
            coach: 'Peso medio, controlado. Bajada de 2-3 segundos y estirá bien el pecho abajo: acá el rango completo vale más que el peso.',
            mistake: 'Subir el banco demasiado y que trabaje solo el hombro.',
        },
    },
    {
        match: ['press banca'],
        tip: {
            technique: [
                'Ojos debajo de la barra. Agarre un poco más ancho que los hombros.',
                'Juntá las escápulas y bajalas, arco natural en la espalda, glúteos apoyados.',
                'Bajá la barra a la línea de los pezones con los codos a ~45°, no abiertos en cruz.',
                'Pies firmes en el piso y empujá "alejándote" de la barra.',
            ],
            coach: 'Es el principal del día: andá pesado, descansá 2-3 min y dejá 1-2 reps en el tanque. Si no tenés quien te asista, no vayas al fallo.',
            mistake: 'Abrir los codos en cruz y rebotar la barra en el pecho.',
        },
    },
    {
        match: ['press mancuernas plano', 'press plano mancuernas', 'press con mancuernas'],
        tip: {
            technique: [
                'Banco plano. Subí las mancuernas con las rodillas, de a una.',
                'Escápulas juntas y hacia abajo, pecho arriba, pies firmes.',
                'Bajá hasta la altura del pecho con los codos a ~45°, sintiendo el estiramiento.',
                'Empujá hacia arriba y un poco hacia adentro, sin chocar las mancuernas.',
            ],
            coach: 'Pesado pero sin pasarte: con mancuernas el rango es más grande y el hombro queda más expuesto. Dejá 2 reps en reserva y bajá controlado.',
            mistake: 'Bajar demasiado o abrir los codos en cruz.',
        },
    },
    {
        match: ['aperturas', 'cruce de poleas', 'peck deck'],
        tip: {
            technique: [
                'Un paso adelante, pecho arriba, codos apenas flexionados y fijos.',
                'Abrí hasta sentir el estiramiento en el pecho, sin pasarte atrás del cuerpo.',
                'Cerrá como si abrazaras un árbol, las manos se juntan adelante.',
                'Apretá 1 segundo cuando se juntan las manos.',
            ],
            coach: 'Liviano y muchas reps. No es para mover peso: es para sentir el pecho. Si sentís el hombro, bajá el peso.',
            mistake: 'Flexionar los codos y convertirlo en un press.',
        },
    },
    {
        match: ['fondos'],
        tip: {
            technique: [
                'Brazos estirados arriba, hombros lejos de las orejas.',
                'Inclinate un poco hacia adelante para que trabaje el pecho.',
                'Bajá hasta que el hombro quede a la altura del codo, no más.',
                'Subí empujando fuerte sin trabar del todo los codos.',
            ],
            coach: 'Si hacés más de 12 limpias, agregá peso con cinturón. Si te molesta el hombro, acortá el recorrido.',
            mistake: 'Bajar demasiado profundo con los hombros encogidos.',
        },
    },

    // ---------- Hombros ----------
    {
        match: ['press arnold'],
        tip: {
            technique: [
                'Sentado, mancuernas al frente con las palmas hacia vos.',
                'Al subir, girá las palmas hacia adelante.',
                'Terminá arriba con los brazos casi estirados.',
                'Bajá girando de vuelta, controlado.',
            ],
            coach: 'Peso moderado, movimiento fluido. Priorizá la rotación limpia antes que la carga.',
            mistake: 'Arquear la espalda baja para subir el peso.',
        },
    },
    {
        match: ['press militar', 'press de hombros'],
        tip: {
            technique: [
                'Agarre apenas más ancho que los hombros, antebrazos verticales.',
                'Apretá glúteos y abdomen: el cuerpo es una tabla, sin arquear la espalda.',
                'Sacá la cabeza hacia atrás para que pase la barra y después metela "por la ventana".',
                'Terminá con la barra sobre la cabeza, brazos estirados.',
            ],
            coach: 'Principal: pesado, 2-3 min de descanso. Si la espalda baja se arquea, el peso es demasiado.',
            mistake: 'Hacer un arco enorme con la espalda y convertirlo en un press inclinado.',
        },
    },
    {
        match: ['elevaciones laterales', 'vuelos laterales'],
        tip: {
            technique: [
                'Leve inclinación hacia adelante, codos apenas flexionados.',
                'Subí "hacia los costados y un poco adelante", liderando con los codos.',
                'Parás a la altura de los hombros, nunca más arriba.',
                'Bajá lento: la bajada también cuenta.',
            ],
            coach: 'LIVIANO y muchas reps. Es el ejercicio que más ego arruina: si balanceás el cuerpo, bajá el peso. Las últimas reps tienen que quemar.',
            mistake: 'Usar mancuernas pesadas y subirlas con impulso y trapecio.',
        },
    },
    {
        match: ['facepull', 'face pull'],
        tip: {
            technique: [
                'Polea a la altura de la cara, soga con agarre desde abajo.',
                'Tirá hacia la frente separando las manos a los costados de la cara.',
                'Terminá con los codos altos y los puños apuntando al techo (pose de "doble bíceps").',
                'Apretá 1 segundo atrás.',
            ],
            coach: 'Liviano, controlado, cero ego. Es salud de hombro: clave para el pádel y para que el press banca no te lastime.',
            mistake: 'Tirar con la espalda baja balanceándote hacia atrás.',
        },
    },
    {
        match: ['pajaros', 'vuelos posteriores', 'reverse fly'],
        tip: {
            technique: [
                'Inclinado hacia adelante, espalda recta, mancuernas colgando.',
                'Abrí los brazos hacia los costados con los codos apenas flexionados.',
                'Pensá en llevar las manos lejos, no hacia atrás.',
                'Sin juntar las escápulas al final: que trabaje el hombro trasero.',
            ],
            coach: 'Muy liviano, 15-20 reps. Si se te mueve el torso, es demasiado peso.',
            mistake: 'Hacer remo en vez de apertura.',
        },
    },

    // ---------- Espalda ----------
    {
        match: ['dominadas supinas', 'chin up'],
        tip: {
            technique: [
                'Agarre con palmas hacia vos, al ancho de los hombros.',
                'Arrancá colgado con los brazos estirados y los hombros activos (no sueltos).',
                'Subí hasta que el mentón pase la barra, pecho hacia la barra.',
                'Bajá controlado hasta estirar del todo.',
            ],
            coach: 'Trabaja mucho bíceps. Rango completo siempre: media dominada no cuenta.',
            mistake: 'Hacer medias reps sin estirar los brazos abajo.',
        },
    },
    {
        match: ['dominadas', 'pull up'],
        tip: {
            technique: [
                'Agarre un poco más ancho que los hombros, palmas hacia afuera.',
                'Antes de flexionar los brazos, bajá los hombros (alejalos de las orejas).',
                'Tirá llevando los codos hacia los bolsillos, pecho hacia la barra.',
                'Bajá en 2 segundos hasta estirar del todo. Sin balanceo.',
            ],
            coach: 'Principal del día. Si hacés más del tope de reps, agregá peso con cinturón o mochila. Descansá 2-3 min.',
            mistake: 'Patear y balancearse para subir, o no estirar abajo.',
        },
    },
    {
        match: ['jalon'],
        tip: {
            technique: [
                'Ajustá el apoyo de piernas para no levantarte.',
                'Pecho arriba, leve inclinación hacia atrás (10-15°).',
                'Bajá la barra al pecho alto llevando los codos hacia abajo y atrás.',
                'Subí controlado hasta estirar bien los dorsales.',
            ],
            coach: 'Peso medio, reps limpias. Sentí la espalda, no los bíceps: pensá que tus manos son ganchos.',
            mistake: 'Tirarse muy atrás y hacer un remo con impulso.',
        },
    },
    {
        match: ['remo con barra', 'remo pendlay'],
        tip: {
            technique: [
                'Rodillas apenas flexionadas, torso inclinado a ~45°, espalda neutra.',
                'Agarre al ancho de los hombros, barra pegada a las piernas.',
                'Tirá la barra hacia el ombligo, codos pegados al cuerpo.',
                'Apretá la espalda arriba y bajá controlado.',
            ],
            coach: 'Principal: pesado pero sin trampa. Si tenés que levantar el torso para subir la barra, sobra peso. Abdomen firme todo el tiempo.',
            mistake: 'Redondear la espalda baja o pararse cada vez más derecho.',
        },
    },
    {
        match: ['remo a una mano', 'remo con mancuerna', 'remo unilateral'],
        tip: {
            technique: [
                'Rodilla y mano del mismo lado apoyadas en el banco, espalda plana.',
                'Mancuerna colgando debajo del hombro.',
                'Tirá llevando el codo hacia la cadera, no hacia arriba.',
                'Estirá bien abajo dejando que el hombro baje.',
            ],
            coach: 'Peso medio-alto, sin girar el torso. Sentí cómo se estira y se contrae el dorsal.',
            mistake: 'Rotar el cuerpo para subir más peso.',
        },
    },
    {
        match: ['remo polea', 'remo en polea', 'remo sentado', 'remo bajo'],
        tip: {
            technique: [
                'Sentado, rodillas apenas flexionadas, pecho arriba.',
                'Tirá el agarre hacia el ombligo con los codos pegados.',
                'Juntá las escápulas atrás y aguantá 1 segundo.',
                'Volvé estirando los brazos y dejá que los hombros vayan adelante, sin redondear la espalda baja.',
            ],
            coach: 'Peso medio, reps controladas. El torso casi no se mueve: si te balanceás, bajá el peso.',
            mistake: 'Hacer el movimiento balanceándose con la espalda.',
        },
    },
    {
        match: ['pullover'],
        tip: {
            technique: [
                'Polea alta, soga o barra, brazos casi estirados.',
                'Leve inclinación hacia adelante.',
                'Bajá las manos en arco hasta los muslos, sin flexionar los codos.',
                'Volvé controlado hasta sentir el estiramiento del dorsal.',
            ],
            coach: 'Liviano y controlado. Es para sentir el dorsal sin que ayuden los bíceps.',
            mistake: 'Flexionar los codos y convertirlo en un tríceps.',
        },
    },

    // ---------- Brazos ----------
    {
        match: ['curl de muneca'],
        tip: {
            technique: [
                'Antebrazos apoyados en el banco, muñecas por afuera del borde.',
                'Dejá caer la barra hasta los dedos.',
                'Subí flexionando solo la muñeca.',
                'Movimiento corto y controlado.',
            ],
            coach: 'Liviano, 15-20 reps hasta que queme. Suma mucho para el agarre en el pádel.',
            mistake: 'Mover el antebrazo en vez de la muñeca.',
        },
    },
    {
        match: ['martillo'],
        tip: {
            technique: [
                'Mancuernas con agarre neutro (palmas mirándose).',
                'Codos pegados al cuerpo y quietos.',
                'Subí sin girar la muñeca.',
                'Bajá lento hasta estirar del todo.',
            ],
            coach: 'Peso medio, sin balanceo. Trabaja el antebrazo y el grosor del brazo: muy útil para el pádel.',
            mistake: 'Llevar los codos adelante y usar el hombro.',
        },
    },
    {
        match: ['curl inclinado'],
        tip: {
            technique: [
                'Banco a 45-60°, espalda apoyada, brazos colgando atrás del cuerpo.',
                'Codos quietos apuntando al piso.',
                'Subí girando las palmas hacia arriba.',
                'Bajá lento hasta estirar del todo: ese estiramiento es la gracia del ejercicio.',
            ],
            coach: 'Liviano. Vas a usar bastante menos peso que en el curl de pie, y está bien así.',
            mistake: 'Despegar los hombros del banco para subir.',
        },
    },
    {
        match: ['curl en polea', 'curl polea'],
        tip: {
            technique: [
                'Polea baja, un paso atrás, codos pegados al cuerpo.',
                'Subí sin mover los codos hacia adelante.',
                'Apretá arriba 1 segundo: la polea mantiene tensión todo el recorrido.',
                'Bajá en 2-3 segundos resistiendo el peso.',
            ],
            coach: 'Peso medio o liviano, reps limpias. Es ideal para cerrar el día: la polea no afloja abajo, así que quema más con menos peso.',
            mistake: 'Balancear el cuerpo para vencer la polea.',
        },
    },
    {
        match: ['curl barra', 'curl con barra', 'curl biceps', 'curl de biceps'],
        tip: {
            technique: [
                'Parado, agarre al ancho de los hombros, codos pegados al cuerpo.',
                'Subí sin mover los codos hacia adelante.',
                'Apretá arriba 1 segundo.',
                'Bajá en 2-3 segundos hasta estirar del todo.',
            ],
            coach: 'Peso medio. Si tenés que balancear la cadera para subir, sobra peso. Las últimas reps tienen que costar de verdad.',
            mistake: 'Hacer "cadera" con cada rep.',
        },
    },
    {
        match: ['triceps frances', 'press frances', 'rompecraneos'],
        tip: {
            technique: [
                'Acostado, barra Z o mancuernas, brazos apuntando arriba y apenas hacia atrás.',
                'Bajá doblando solo los codos, hacia la frente o atrás de la cabeza.',
                'Codos quietos y cerrados, sin abrirse.',
                'Estirá arriba sin trabar de golpe.',
            ],
            coach: 'Peso medio, controlado. Si te duelen los codos, bajá a la nuca en vez de a la frente o pasate a la polea.',
            mistake: 'Abrir los codos y mover los hombros.',
        },
    },
    {
        match: ['triceps'],
        tip: {
            technique: [
                'Parado frente a la polea, leve inclinación adelante.',
                'Codos pegados a los costados del cuerpo y quietos.',
                'Empujá hacia abajo hasta estirar del todo y apretá.',
                'Volvé hasta que el antebrazo quede paralelo al piso, no más arriba.',
            ],
            coach: 'Peso medio, reps limpias. Solo se mueven los antebrazos: si se mueven los hombros, bajá el peso.',
            mistake: 'Tirarse encima de la polea y empujar con el cuerpo.',
        },
    },

    // ---------- Piernas ----------
    {
        match: ['sentadilla bulgara', 'bulgara'],
        tip: {
            technique: [
                'Pie de atrás apoyado en el banco (empeine). El de adelante, a un paso largo.',
                'Bajá recto, como un ascensor, hasta que la rodilla de atrás casi toque el piso.',
                'La rodilla de adelante sigue la línea del pie, sin irse hacia adentro.',
                'Subí empujando con todo el pie de adelante.',
            ],
            coach: 'Es dura: arrancá solo con el cuerpo y después mancuernas. Empezá siempre con la pierna más débil. Torso un poco inclinado = más glúteo.',
            mistake: 'Poner el pie de adelante muy cerca del banco.',
        },
    },
    {
        match: ['sentadilla', 'squat'],
        tip: {
            technique: [
                'Pies al ancho de los hombros, puntas apenas hacia afuera (15-30°).',
                'Barra sobre los trapecios, agarre firme, codos hacia abajo.',
                'Bajá como sentándote atrás y abajo: las rodillas siguen la dirección de las puntas.',
                'Bajá hasta que la cadera quede a la altura de las rodillas o más abajo, con la espalda neutra.',
                'Subí empujando el piso con todo el pie, pecho arriba.',
            ],
            coach: 'Principal del día: pesado, 2-3 min de descanso. Respirá hondo y apretá el abdomen antes de cada bajada. Los talones nunca se despegan.',
            mistake: 'Rodillas que se van hacia adentro al subir o talones que se levantan.',
        },
    },
    {
        match: ['prensa'],
        tip: {
            technique: [
                'Espalda y cadera bien apoyadas en el respaldo.',
                'Pies al ancho de los hombros, en el medio de la plataforma.',
                'Bajá hasta ~90° de rodilla o lo que puedas sin que se despegue la cola.',
                'Empujá con todo el pie, sin trabar las rodillas arriba.',
            ],
            coach: 'Podés ir pesado, pero con rango completo. Mejor menos peso y bajar bien que cargar la máquina y hacer media rep.',
            mistake: 'Bajar tanto que se despega la cadera y se redondea la espalda baja.',
        },
    },
    {
        match: ['extensiones', 'extension de cuadriceps', 'sillon de cuadriceps'],
        tip: {
            technique: [
                'Ajustá el respaldo para que la rodilla quede alineada con el eje de la máquina.',
                'El rodillo apoyado en el tobillo, no en el pie.',
                'Estirá las piernas del todo y apretá 1 segundo arriba.',
                'Bajá en 2-3 segundos.',
            ],
            coach: 'Liviano a medio, muchas reps hasta que queme. Agarrate de las manijas y no levantes la cola del asiento.',
            mistake: 'Patear el peso con impulso.',
        },
    },
    {
        match: ['curl femoral', 'femorales'],
        tip: {
            technique: [
                'Rodilla alineada con el eje de la máquina, rodillo arriba del talón.',
                'Cadera pegada al asiento o al banco.',
                'Flexioná llevando los talones hacia la cola y apretá.',
                'Volvé lento hasta casi estirar.',
            ],
            coach: 'Peso medio, controlado. La bajada lenta es clave: los femorales se lastiman cuando el peso cae solo. Muy importante para correr y frenar en el pádel.',
            mistake: 'Levantar la cadera para ayudarse.',
        },
    },
    {
        match: ['peso muerto rumano', 'rumano'],
        tip: {
            technique: [
                'Parado, barra o mancuernas pegadas a las piernas, rodillas apenas flexionadas y fijas.',
                'Llevá la cadera hacia atrás como si cerraras una puerta con la cola.',
                'La barra baja rozando las piernas hasta media tibia o hasta donde llegues con la espalda recta.',
                'Subí empujando la cadera adelante y apretando glúteos.',
            ],
            coach: 'Pesado pero técnico. Tenés que sentir el femoral estirarse: cuando lo sientas tirante, ahí está tu límite abajo. Espalda neutra siempre.',
            mistake: 'Redondear la espalda o convertirlo en una sentadilla doblando las rodillas.',
        },
    },
    {
        match: ['peso muerto'],
        tip: {
            technique: [
                'Pies al ancho de la cadera, barra sobre el medio del pie.',
                'Agarrá la barra, bajá la cadera y poné la espalda recta y el pecho arriba.',
                'Empujá el piso con las piernas, la barra sube pegada al cuerpo.',
                'Terminá parado con los glúteos apretados, sin tirarte atrás.',
            ],
            coach: 'Ejercicio rey pero exigente: pocas reps y técnica perfecta. Si la espalda se redondea, terminó la serie.',
            mistake: 'Tirar con la espalda redondeada.',
        },
    },
    {
        match: ['hip thrust', 'puente de gluteo'],
        tip: {
            technique: [
                'Espalda alta apoyada en el borde del banco (debajo de los omóplatos).',
                'Barra sobre la cadera con almohadilla, pies al ancho de la cadera.',
                'Mentón hacia el pecho: mirás hacia adelante, no al techo.',
                'Subí hasta que el torso quede paralelo al piso y apretá los glúteos 1-2 segundos.',
            ],
            coach: 'Principal: andá pesado. Arriba, las tibias tienen que quedar verticales; si sentís mucho el femoral, acercá los pies.',
            mistake: 'Arquear la espalda baja arriba en vez de apretar el glúteo.',
        },
    },
    {
        match: ['zancadas', 'estocadas'],
        tip: {
            technique: [
                'Paso largo, torso derecho.',
                'Bajá hasta que la rodilla de atrás casi toque el piso.',
                'La rodilla de adelante en la línea del pie.',
                'Empujá con el talón de adelante para avanzar o volver.',
            ],
            coach: 'Peso medio. Equilibrio y control antes que carga. Muy buenas para el pádel.',
            mistake: 'Pasos cortos que cargan todo en la rodilla.',
        },
    },
    {
        match: ['gemelos sentado'],
        tip: {
            technique: [
                'Rodillas debajo de la almohadilla, puntas de los pies en el borde.',
                'Bajá los talones lo más que puedas y aguantá 1-2 segundos abajo.',
                'Subí bien alto, en puntas.',
                'Sin rebotes.',
            ],
            coach: 'Peso medio, muchas reps. La pausa abajo es lo que hace que funcione.',
            mistake: 'Rebotar con reps cortas y rápidas.',
        },
    },
    {
        match: ['gemelos'],
        tip: {
            technique: [
                'Puntas de los pies en un escalón o en la máquina, rodillas estiradas.',
                'Bajá los talones bien abajo y pausá 1-2 segundos.',
                'Subí lo más alto que puedas y apretá arriba.',
                'Controlá todo el recorrido.',
            ],
            coach: 'Podés ir pesado, pero recorrido completo y pausa abajo. Si rebotás, no trabajan.',
            mistake: 'Reps cortas y con rebote.',
        },
    },
    {
        match: ['abductores'],
        tip: {
            technique: [
                'Sentado bien atrás en la máquina, espalda apoyada.',
                'Abrí las piernas lo más que puedas y aguantá 1 segundo.',
                'Volvé lento sin dejar que choquen los pesos.',
                'Inclinarte un poco adelante trabaja más el glúteo.',
            ],
            coach: 'Liviano a medio, muchas reps hasta que queme.',
            mistake: 'Hacerlo rápido y con impulso.',
        },
    },
    {
        match: ['aductores'],
        tip: {
            technique: [
                'Sentado bien atrás, espalda apoyada.',
                'Cerrá las piernas apretando la parte interna del muslo.',
                'Volvé lento sin pasarte del rango cómodo.',
                'Sin impulso.',
            ],
            coach: 'Liviano y controlado. Previene lesiones de ingle en el pádel.',
            mistake: 'Abrir más de lo que tu cadera tolera.',
        },
    },
    {
        match: ['patada de gluteo'],
        tip: {
            technique: [
                'Tobillera en la polea baja, agarrate de la máquina.',
                'Leve inclinación adelante, abdomen firme.',
                'Llevá la pierna hacia atrás y arriba apretando el glúteo.',
                'Sin arquear la espalda baja.',
            ],
            coach: 'Liviano, muchas reps, apretá arriba.',
            mistake: 'Arquear la espalda para subir más la pierna.',
        },
    },

    // ---------- Core ----------
    {
        match: ['elevaciones de piernas', 'elevacion de piernas'],
        tip: {
            technique: [
                'Colgado de la barra, hombros activos, sin balanceo.',
                'Subí las piernas (o las rodillas si recién empezás) llevando la pelvis hacia arriba.',
                'La clave: enrollá la cadera, no solo subas las piernas.',
                'Bajá lento sin balancearte.',
            ],
            coach: 'Sin impulso. Si te balanceás, frená y empezá de nuevo. Si con piernas estiradas no llegás al rango de reps, hacelas con rodillas flexionadas.',
            mistake: 'Balancearse y usar el impulso.',
        },
    },
    {
        match: ['rueda abdominal', 'rueda'],
        tip: {
            technique: [
                'De rodillas, rueda debajo de los hombros.',
                'Apretá el abdomen y los glúteos: la espalda baja NO se arquea.',
                'Rodá hacia adelante solo hasta donde puedas mantener la espalda neutra.',
                'Volvé tirando con el abdomen, no con la cadera.',
            ],
            coach: 'Empezá con recorrido corto y alargalo semana a semana. Si sentís la espalda baja, acortá el recorrido.',
            mistake: 'Dejar que la espalda baja se hunda.',
        },
    },
    {
        match: ['plancha'],
        tip: {
            technique: [
                'Codos debajo de los hombros.',
                'Cuerpo en línea recta de la cabeza a los talones.',
                'Apretá glúteos y abdomen como si te fueran a pegar en la panza.',
                'Respirá normal.',
            ],
            coach: 'Mejor 30 segundos apretando todo que 2 minutos flojo.',
            mistake: 'Cadera caída o cola para arriba.',
        },
    },
    {
        match: ['pallof'],
        tip: {
            technique: [
                'De costado a la polea, agarre a la altura del pecho.',
                'Empujá los brazos adelante y aguantá sin dejar que la polea te gire.',
                'Abdomen y glúteos apretados.',
                'Volvé lento.',
            ],
            coach: 'Liviano. Es anti-rotación: clave para el core del pádel.',
            mistake: 'Dejar que el torso gire hacia la polea.',
        },
    },
];

const normalize = (s: string) =>
    s.toLowerCase()
        .normalize('NFD').replace(/[̀-ͯ]/g, '')
        .replace(/\(.*?\)/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

export const getExerciseTip = (name: string, isPrimary?: boolean): ExerciseTip => {
    const n = normalize(name);
    const found = TIPS.find(e => e.match.some(m => n.includes(m)));
    if (found) return found.tip;
    return isPrimary
        ? {
            technique: [
                'Arrancá con 1-2 series livianas de calentamiento.',
                'Rango completo en cada rep.',
                'Postura firme: abdomen apretado y espalda neutra.',
            ],
            coach: 'Es un ejercicio principal: pesado, 2-3 min de descanso y 1-2 reps en reserva.',
            mistake: 'Sacrificar la técnica por más peso.',
        }
        : {
            technique: [
                'Movimiento controlado, sin impulso.',
                'Bajada lenta de 2-3 segundos.',
                'Sentí el músculo que estás trabajando.',
            ],
            coach: 'Accesorio: peso medio o liviano, descanso de 60-90 segundos y las últimas reps tienen que quemar.',
            mistake: 'Usar impulso para mover más peso.',
        };
};

/** Indica si el ejercicio va en superserie (lo marcamos en el nombre). */
export const supersetNote = (name: string): string | null => {
    const inner = name.match(/\((superserie[^)]*)\)/i)?.[1];
    return inner ? inner.charAt(0).toUpperCase() + inner.slice(1) : null;
};
