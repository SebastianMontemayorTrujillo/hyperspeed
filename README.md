# Hyperspeed · El valle de Pío

Cuatro espacios de juego en español de México para jugar antes de leer por cuenta propia. Toca a Pío para escuchar el menú. Empieza por **Lectura → Letras → Con Pío**. La bocina repite la pista actual. En **Familias** puedes activar el texto de la narración.

**[Rutina de lectura de 15 a 20 minutos](RUTINA.md)** · Un cuento corto para leer juntos y juegos con papel, pelota y peluches. También hay una versión breve en **Familias**.

<img src="docs/valle.png" width="48%" alt="Pío en el valle con Lectura como primera aventura"> <img src="docs/letras.png" width="48%" alt="Las 27 letras en ambas formas y el botón Con Pío">

- **Lectura → Letras** presenta las 27 letras del español. Elige una para escuchar su nombre y una palabra, o toca **Con Pío** para empezar con la M. Busca la mayúscula y la minúscula. Con M y las vocales, junta los sonidos y prueba otra vocal.
- **Lectura → Escuchar** lleva cinco pollitos a su nido. Para *mano* elige entre *mariposa* y *pato*. Luego escucha la diferencia entre *mesa* y *mapa*.
- **Lectura → Leer** muestra una palabra y dos dibujos que empiezan igual. Intenta leerla. Tócala para escuchar las sílabas y ver cómo se juntan. Entre LUNA y LUPA solo cambia una letra. Al final, lee una frase y descubre quién mira a quién.
- **Contar → Repartir** reparte fresas, averigua cuántas faltan y arregla un reparto injusto moviendo una sola fruta.
- **Contar → Esconder** invita a contar de tres a cinco fresas y tocar la canasta. Algunas desaparecen. Elige el plato con tantas fresas como se escondieron. Al terminar, la siguiente partida en esa pestaña cambia las cantidades.
- **Dibujar** permite crear una casa, cambiar de color y deshacer un trazo. El dibujo se queda a la vista al terminar y desaparece al salir.
- **Compu** practica mover, hacer clic, arrastrar y usar la barra espaciadora. En el iPad las instrucciones piden tocar, arrastrar y usar una barra en pantalla.

<img src="docs/leer.png" width="48%" alt="La palabra LUNA se separa en LU y NA sobre los dibujos de una lupa y una luna"> <img src="docs/esconder.png" width="48%" alt="Pista de Esconder con una fresa visible y dos lugares vacíos">

En **Familias → Tarjetas sin pistas**, el juego guarda silencio. Pídele que señale la I. Cambia las letras de lugar y vuelve a preguntar. Cuando aparezca **MI**, dale tiempo para juntar los sonidos. En la última tarjeta hay tres fresas. Toca una para quitarla y pregunta «¿Cuántas quedan?». La flecha avanza a mano y la × cierra las tarjetas.

Cada cuento termina con una invitación a jugar sin pantalla. La aplicación funciona sin cuenta, anuncios, cámara, micrófono ni telemetría. Letras y Reto guardan los avances en el navegador. Las voces se incluyen en el archivo. Un servidor local puede mostrar solicitudes en la terminal.

## Probar algo nuevo

**Letras → Con Pío** pide una minúscula por su nombre entre tres tarjetas antes de volver a enseñar su dibujo. Hagan esta prueba al comenzar otro día, antes de elegir una letra por su cuenta. Si acierta a la primera, Pío puede presentar una letra nueva. Si necesita una pista o deja la pregunta, la misma letra vuelve como práctica ese día. Siempre pueden explorar las demás.

**Familias → Ver avances** separa las letras vistas de las respuestas en otro día. Conserva por letra la fecha inicial, la última visita y la primera elección de la última prueba contestada. Elegir una letra al oír su nombre todavía no demuestra que pueda leer la palabra.

La estrella de **Lectura → Reto** y **Contar → Reto** abre dos turnos. Empiecen antes de practicar. Si resuelve el primero sin pista, el juego busca algo más difícil. Si necesita ayuda, busca algo más sencillo. La práctica normal sigue disponible en **Leer** y **Esconder**.

- **Lectura**. Dale tiempo de decir la palabra antes de tocar la flecha. La flecha muestra los dibujos. Tocar las letras reproduce la respuesta y cuenta como ayuda.
- **Matemáticas**. Cuenten las fresas y toquen la canasta. Pregunta cuántas se escondieron. Puede poner o quitar fresas del plato antes de confirmar con la palomita.
- **Familias → Ver avances** separa el primer día de los siguientes. Anota si lo dijo bien antes de elegir, si se equivocó en voz alta o si recibió ayuda. Un acierto entre dos dibujos puede ser casual. Para comprobarlo, escucha cómo lo resuelve otro día.

**Nuevo** significa que esa pregunta no se había mostrado en este historial. Hay 12 palabras y 9 problemas reservados. Se presentan hasta dos nuevos por área al día. Volver al valle sin contestar deja la pregunta como vista. **Repaso** reutiliza preguntas vistas sin cambiar los resultados.

**Un historial por navegador y dirección del juego.** En Reto se guardan la fecha local, la pregunta, la primera elección, el uso de ayuda y una observación opcional. Todos los que usen ese perfil comparten los resultados. La Mac y el iPad llevan historiales separados. Si cambias de navegador, dirección de red o archivo, el historial puede cambiar. Usa el mismo para comparar días. Si el navegador bloquea el almacenamiento, los resultados nuevos solo duran en esa pestaña.

**Familias → Ver avances → Borrar avances** pide confirmación. Al borrar, incluso las preguntas vistas pueden volver a aparecer como nuevas.

## Preparar los dos archivos

Desde la raíz del proyecto, con Python 3.9 o posterior en Linux o macOS, ejecuta lo siguiente.

```sh
python3 build.py
```

Abre `dist/hyperspeed.html` en el navegador de la computadora. Puedes copiarlo a otra máquina sin instalar software ni conectarte a internet. Para el iPad usa `dist/ipad/index.html`. Ambas ediciones incluyen sus propios audios, dibujos, estilos y código. No hace falta descargar los modelos de voz.

## Abrir en un iPad por la misma red Wi-Fi

En una Mac conectada a una red privada de confianza, abre `iPad.command`. En el iPad abre en Safari la dirección que sale en la terminal. Deja la Mac despierta para que se pueda volver a cargar la página. Al terminar, presiona Control y C en la terminal. Cualquier dispositivo que alcance esa dirección mientras el servidor esté activo puede abrir el juego. Solo se sirve la carpeta `dist/ipad`.

En Linux, compila primero. Sustituye la dirección del ejemplo por la dirección IPv4 privada de la computadora en esa red.

```sh
python3 -m http.server 49362 --bind 192.168.1.20 --directory dist/ipad
```

Abre `http://192.168.1.20:49362/` con la dirección elegida. La red debe permitir comunicación entre dispositivos. Una vez cargado, el juego puede continuar en esa pestaña sin conexión. Una recarga necesita el servidor otra vez.

## Revisar una actividad

Lee [cómo se diseñaron las actividades y cómo ponerlas a prueba](PEDAGOGY.md). La [lista de fuentes](docs/sources.csv) distingue lo que se usó (`used`), lo que se podría adaptar revisando las condiciones (`candidate`), las referencias de diseño (`reference`) y lo que se deja como enlace (`link-only`). Las filas identifican recursos concretos. Algunas corresponden a distintas ediciones del mismo cuento. Los enlaces a X se verificaron mediante las páginas que contienen los mensajes. Los foros aportan ideas para probar, sin demostrar eficacia.

La [lógica del juego](js/app.js) usa las voces de [guion.csv](voz/guion.csv). Para cambiar una pregunta actualiza el texto y su MP3. Los sufijos `-b` invierten el orden hablado de las dos opciones. El sufijo `-ipad` reemplaza una instrucción del teclado o ratón. La compilación comprueba que cada texto tenga audio. Escucha cada toma antes de integrarla.

### Pruebas opcionales

Las pruebas usan Node.js 22 o posterior y Playwright con Chrome y WebKit. No son dependencias del juego. En una copia limpia, después de compilar, puedes instalarlas en un directorio temporal.

```sh
tools=$(mktemp -d)
npm install --prefix "$tools" --no-audit --no-fund playwright@1.63.0
"$tools/node_modules/.bin/playwright" install chromium webkit
CHANNEL=chromium NODE_PATH="$tools/node_modules" node --test --test-concurrency=1 test*.cjs
```

## Procedencia y licencias

Este proyecto deriva de [BlitzCount, versión 1.8.3](https://github.com/KorbinianP/BlitzCount/tree/896501781aac0703109225cf5775e662c072126d). Conserva en [stimuli.js](js/stimuli.js) la distribución de puntos y adapta el generador de frutas. Esta rama se centra en los cuentos web. El historial mantiene la aplicación original y su versión para Android. El código y las ilustraciones originales de esta edición se distribuyen bajo [MIT](LICENSE).

- En **Reto**, el registro del primer intento adapta [AssessmentWrapper de Kolibri](https://github.com/learningequality/kolibri/blob/bc0ebd1d8d1d9310bc6e7a912893d163ea5d5eeb/kolibri/plugins/learn/frontend/views/AssessmentWrapper/index.vue#L397-L446), de Learning Equality y colaboradores ([MIT](https://github.com/learningequality/kolibri/blob/bc0ebd1d8d1d9310bc6e7a912893d163ea5d5eeb/LICENSE)). La selección de preguntas y las reglas para volver otro día son propias.
- Las palabras de Reto se cotejaron con la [lista de español de Letterpress](https://github.com/lorenbrichter/Words/blob/f4976d6a6d34beb431dec8d4b443a138f4dc8bee/Words/es.txt), de Loren Brichter y colaboradores ([CC0](https://github.com/lorenbrichter/Words/blob/f4976d6a6d34beb431dec8d4b443a138f4dc8bee/LICENSE)). El juego conserva la ortografía con tildes.
- Los 48 dibujos de Letras, Leer y Reto son de [OpenMoji](https://github.com/hfg-gmuend/openmoji/blob/122132b88b586f31f75e50794908a81c9718314e/data/openmoji.csv) y se incluyen sin cambios bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Consulta [autor y archivo de cada dibujo](docs/imagenes.csv).
- Para **Leer** se adaptaron [la separación y unión de sílabas](https://github.com/XPRIZE/GLEXP-Team-onebillion/blob/4e590b8b5c418c87444da1b4605df2f768d24368/app/src/main/java/org/onebillion/onecourse/mainui/oc_lettersandsounds/OC_Segblend.java#L240-L329) y [la elección entre imágenes](https://github.com/XPRIZE/GLEXP-Team-onebillion/blob/4e590b8b5c418c87444da1b4605df2f768d24368/app/src/main/java/org/onebillion/onecourse/mainui/oc_lettersandsounds/OC_Sm3c.java#L25-L69) de onecourse, de alan (2016 y 2017), con [licencia Apache 2.0](assets/onecourse-LICENSE.txt). En esta versión web el niño pide la ayuda al tocar la palabra. La narración en español y los ejemplos son propios.
- Las tarjetas toman las vocales del primer nivel en español de [GCompris](https://github.com/KDE/gcompris/blob/fada5add01db6042652752f0f2d209c1321ad10d/src/activities/click_on_letter/resource/levels-es.json), de Bruno Coudoin ([CC0](https://github.com/KDE/gcompris/blob/fada5add01db6042652752f0f2d209c1321ad10d/REUSE.toml#L1468-L1471)). Las tarjetas silenciosas excluyen la Y para evitar la ambigüedad de su sonido. El abecedario incluye la Y y adapta también los grupos de los niveles 6 y 12.
- Para **Esconder** adaptamos [Basic Hiding](https://files.eric.ed.gov/fulltext/ED544376.pdf#page=29), de Frye y colaboradores (2013, dominio público), y [What’s Behind My Back?](https://im.kendallhunt.com/k5/teachers/kindergarten/unit-5/lesson-14/lesson.html), © 2021 Illustrative Mathematics ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Cambiamos las torres de diez cubos por grupos de tres a cinco fresas. Añadimos una canasta y una pista visual para la versión digital.
- La [canasta de OpenMoji](https://github.com/hfg-gmuend/openmoji/blob/122132b88b586f31f75e50794908a81c9718314e/color/svg/1F9FA.svg), obra de [Tonia Reinhardt](https://github.com/hfg-gmuend/openmoji/blob/122132b88b586f31f75e50794908a81c9718314e/data/openmoji.csv#L3443) (2019), se incluye [sin cambios](assets/canasta.svg) bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). También aparece en la captura de Esconder.
- La [mariposa de GCompris](https://github.com/KDE/gcompris/blob/fada5add01db6042652752f0f2d209c1321ad10d/src/activities/memory-enumerate/resource/butterfly.svg) es obra de Timothée Giet (2023). Se incluye [sin cambios](assets/mariposa.svg) bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- La función que cambia el orden de las opciones se adaptó de [jsPsych 6.3.1](https://github.com/jspsych/jsPsych/blob/fb2ad412242e60cad5ea9531546158aa70ab9e7b/jspsych.js#L2200-L2218), de Joshua R. de Leeuw ([MIT](https://github.com/jspsych/jsPsych/blob/fb2ad412242e60cad5ea9531546158aa70ab9e7b/license.txt)).
- La fuente Fredoka de The Fredoka Project Authors se incluye sin modificar desde [Fontsource 5.3.1](https://www.npmjs.com/package/@fontsource-variable/fredoka/v/5.3.1) con [SIL OFL 1.1](assets/OFL.txt). El compilador incluye las licencias MIT y OFL en el HTML.
- Las narraciones son síntesis local de textos propios con Piper 1.9.2 y [es_MX-claude-high](https://huggingface.co/rhasspy/piper-voices/blob/97f2183611472245675bc257b5849a85ad0e853e/es/es_MX/claude/high/MODEL_CARD). FFmpeg las convierte a MP3 mono de 22 050 Hz. Los modelos y los programas de síntesis no se distribuyen con el juego.
- El [fragmento de *Contando animales*](PEDAGOGY.md#quantity-and-sharing) mantiene su licencia CC BY 3.0 y los créditos junto al texto. El registro bibliográfico no concede derechos sobre otras obras.
