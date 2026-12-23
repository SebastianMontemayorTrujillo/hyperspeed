# What would count as learning in El valle de Pío?

**A field guide for families, teachers and contributors.** The two priorities are hearing how a spoken word maps to print and explaining how a set of objects can be shared. Drawing and device use give a child more ways to show what they know. The child can point, move things or speak in Spanish. An adult can read this guide.

The starting assumption is that the learner recognizes some initial sounds and can hand over five objects on request. Check both in play. A different starting point calls for a different amount of help.

## From one sound to a sentence

Start with the [15-minute family routine in Spanish](RUTINA.md). A shared story can be more complex than anything a child can read independently. Give the child the animal voices and keep the short printed tasks within reach.

**Letters.** The [RAE spelling guide](https://www.rae.es/diccionario-estudiante/docs/ortografia.pdf) distinguishes the 27 letters from digraphs and describes sounds that vary with context. The alphabet shows both cases and one spoken example per letter. In *piña* and *taxi* the highlighted letter is inside the word. One example cannot cover every sound of C, G, R or X. The routine includes contrasts to try in context. The [Spanish pre-K guide from Aprendamos todos a leer](https://publications.iadb.org/publications/spanish/document/Aprendamos-todos-a-leer-Preescolar-Guia-para-el-docente-Primer-semestre-Transicion-Tomo-1.pdf#page=6) discusses manipulating sounds in spoken words. Our teaching order starts with M and vowels to make early blending possible. Its pace and order are design choices.

**A later attempt.** [Letras](js/letters.js) uses one browser record per letter under `hyperspeed.letras.v1`. It holds the letter, the first and last local dates it appeared as a target, and the first choice on the latest answered later-day check. Opening a model counts as exposure. Start with **Con Pío** on a new date. After the first visit, the guide asks for a lowercase letter by name without a picture. It prefers previously missed or unchecked letters, oldest visit first. A first-choice match allows one new letter. Missing, taking a hint after the miss, or leaving the prompt keeps that letter in practice for the day. Tapping any tile still gives direct access. Once every letter has appeared, the checks continue. The stored choice changes only with another answered later-day check. The same family reset clears this record and Reto.

A child can guess among three options. A day boundary can be a few minutes away. Other players, captions and assistive speech can supply clues. Use this result to choose what to practice. On paper, shuffle the letters, ask for the sound and listen to a new combination before giving help.

**Blending and meaning.** With M and the vowels the speaker models the consonant, a vowel and the combined syllable. The underline follows the recording. Change just the vowel and ask for a second syllable among two printed choices. This is a listening task. To test decoding, show a new combination on paper and wait for the child to say it. The [IES foundational reading guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/21) connects letter sounds, word decoding and practice with connected text. It concerns English-language instruction. The Spanish examples, lengths and thresholds here need their own evaluation.

After the three word pairs, [Leer](js/sentence.js) reverses the roles of the same animals in *El oso mira al pato* and *El pato mira al oso*. It asks who looks or who is seen, independently of picture placement. The first view offers print alone and optional spoken help. Have the child act it out, switch the animals, and read it again. Two familiar sentences can be solved by position. For a stronger check, use the four-line story in the routine. No syllable or sentence practice enters the Reto results.

## How to check transfer in Reto

**One question to settle.** Can the child use a familiar strategy when the print or the quantities change? Start with the star before practice. Leave the first response alone. On another day, use the same browser and address and try a fresh item before any coaching. A day is a local calendar date, so a new date alone cannot establish a full night or a 24-hour interval.

**Reading.** Twelve printed Spanish targets and their 12 picture alternatives are held out of the word-pair lessons. Ask «¿Qué dice aquí?» while the word is alone. Listen before the arrow reveals two pictures. A tap on the word plays the answer. If a screen reader, another child or a parent supplies the answer, choose *Recibió ayuda externa* in Familias. If the child says the wrong word and then picks correctly, choose *Se equivocó en voz alta*. A lucky pick should not outweigh the response you heard. A child may know the word but call a drawing something different. Ask what they saw after the turn.

A child who knows only the first letter can sometimes succeed when the pictures have different initials. The next contrast keeps the consonant, then the entire first syllable, in common. These are real words and may already be familiar outside the game. For a stronger check on decoding, write a new pretend animal name with syllables the child already knows, such as *LUMI* after practicing LU and MI. Ask them to say it before inventing a drawing. The [phonics assessment framework, section 3.1](https://www.gov.uk/government/publications/assessment-framework-for-the-development-of-the-year-1-phonics-screening-check/assessment-framework-for-the-development-of-the-year-1-phonics-screening-check) discusses why unfamiliar letter strings can help distinguish decoding from recognition. Its English test and benchmarks do not apply to this Spanish game.

**Math.** Nine reserved total-and-visible pairs differ from those used for basket practice. The child builds the missing group instead of choosing a plate. Adding and removing fruit are edits. The first checkmark is the answer. An error brings out empty spaces to count. A correct answer after that help is useful practice. It cannot replace the first attempt. The first problems use four berries. The easier set leaves one hidden. The stretch set uses six. A later change of objects can reveal whether the child understood the relationship. Try toys under a cloth and let the child check your guess. Compare the [EDC hidden-counter activity](https://youngmathematicians.edc.org/math_games/how-many-are-hiding-2/).

**How the next item is chosen.** Each visit lasts two turns. Each subject starts in the middle. A clean first answer requests a harder follow-up and a miss or hint requests an easier one. On the next visit the most recent miss or help requests the easier level. Two recent independent first responses request the harder level. Otherwise the game starts in the middle. It chooses the nearest eligible unused level, reserving harder questions until the child earns that step. These are teaching decisions and have no validated diagnostic threshold.

**How to interpret the numbers.** Only the first exposure to an item contributes. Each subject gets at most two new questions per local date. Displaying the challenge reserves it, even if the child leaves. An unanswered item is shown separately and omitted from the success denominator. The game falls back to labeled review when the daily limit is reached or there are no eligible new items. Review can change the next turn within a visit but never adds evidence. Once a bank is exhausted, it stays in review. Resetting erases the history and invalidates comparisons with earlier visits.

The report separates the first answered day from later dates. Talk about the individual items and the child's explanation. The game changes difficulty, and these small counts are not scores on an equivalent test. A correct unaided tap, a parent-confirmed spoken answer and a demonstrated strategy on paper are different observations. Even several correct answers cannot tell us whether the game caused the learning.

**Implementation and privacy.** The [first-attempt rule](https://github.com/learningequality/kolibri/blob/bc0ebd1d8d1d9310bc6e7a912893d163ea5d5eeb/kolibri/plugins/learn/frontend/views/AssessmentWrapper/index.vue#L397-L446) is adapted from Kolibri under MIT. [Selection](js/progress.js), [device storage](js/challenge.js) and the [family report](js/report.js) are inspectable. The browser stores one record per item under <code>hyperspeed.retos.v1</code> with an item ID, date, first choice, prior help flag and optional observation. No microphone or identity is involved. All players on the same browser origin share that history. Keep one browser profile per learner when comparisons matter.

## A five-minute visit

1. **Before play**, ask the child to name the pictures or objects. Agree on the words you will use. A child who calls the table *escritorio* has a perfectly good reason to miss a question about *mesa*.
2. **Pick one story.** Tapping Pío repeats the menu. Within an activity the speaker repeats the current prompt. Keep the volume comfortable. Stop as soon as the child wants to stop.
3. **Protect the first attempt.** Ask once and wait. Keep your eyes and hands away from the answer. If the child requests help, offer a single clue. A demonstration can count as an explanation.
4. **Change the materials.** Try the same relationship with paper or toys, with no screen in sight. On another day, try a fresh version before opening the game. Leave the answer diagram below out of view.

A solo round is practice. Reserve the short time with a parent for the surprising parts. «¿Cómo lo supiste?» and «¿Me enseñas otra forma?» are often more informative than a second round.

### A first attempt without a spoken model

Open **Familias → Tarjetas sin pistas**. The adult controls the arrow. The game stays silent and records nothing. Make sure both letters are visible. Ask «¿Dónde está la i?» and wait for a point. The next card reverses the positions. A child who points to the same side twice may be following location. The third card pairs I with a different vowel to check whether the child simply avoided M.

On the second card, if both sounds are familiar, slide a finger from M to I and ask «¿Cómo suenan juntas?». Say nothing else until the child responds or asks for help. If you model *mi*, count the next repetition as practice. Try *mu* on paper another day, once U is familiar.

On the last card, ask the child to take one of three strawberries away by tapping it. Ask «¿Cuántas quedan?» and watch how they find out. Counting the visible berries is a valid strategy. To see if they can anticipate the result, start another day with four real objects. Ask how many will remain **before** moving one, then let the child check.

## Predict a missing part before counting it

In **Contar → Esconder**, wait for the child to count the full set and tap the basket. Some berries disappear. The three plates stay in the same places for that visit. A child can point, tap or use the keyboard without reading numerals. The first attempt shows no empty spaces. After an error, an outline marks each unfilled place. Picking the right plate then demonstrates counting with help. On success, a gold border groups the hidden fruit beside the visible fruit and the narrator describes the sum.

- **Three total, one outside.** «Había tres y ves una. ¿Cuántas están en la canasta?» Watch for a child who chooses one by copying the visible set. Repeat the question before offering help.
- **Three total, two outside.** Keep the total fixed and exchange the two parts. Ask «¿Ahora hay más o menos adentro? ¿Cómo lo sabes?» A child who says there are two inside again might be repeating the last answer.
- **Five total, two outside.** The visible set stays the same. If the child predicts a different hidden part, ask what changed. The useful comparison is between the last two turns.

**On a second visit in the same tab**, the totals are five, five and four. The visible parts are two, three and three. This reverses the last comparison. «Si ves las mismas tres, pero antes había cinco y ahora cuatro, ¿qué cambió en la canasta?» Completing a set switches to the other one. Reloading starts fresh. There is no individual tracking, and repeated play can still reward memory.

**Check away from the game.** Tomorrow draw four stars. Cover three with paper. Ask «¿Cuántas tapé?» before lifting the paper. Then give the child the paper and trade roles. Ask them to explain how to check your guess. This reverses the four-berry problem. Now one is visible and three are hidden. If they forget how many there were, show the whole set again and treat the next try as supported.

This activity adapts Frye et al., [Basic Hiding and its extension, printed pp. 16 and 23](https://files.eric.ed.gov/fulltext/ED544376.pdf#page=29), and [What’s Behind My Back?, stage 2](https://im.kendallhunt.com/k5/teachers/kindergarten/unit-5/lesson-14/lesson.html), © 2021 Illustrative Mathematics, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Our version replaces the ten-cube tower with three to five berries, a child-controlled reveal and an optional counting aid. The particular progression is a design choice to test.

## One puzzle, two different claims

Three chicks have three strawberries. One child might count both collections and say the food is enough. Another might point to a hungry chick and say it is not fair. **Both are right.** There is enough food in total, and one chick still has nothing.

![Two, one and zero strawberries become one each by moving a single strawberry. The two totals remain three.](docs/reparto.svg)

Try it with three toys and three paper strawberries. Start with two at one toy, one at a second and none at the third. Vary which toy is hungry. Ask «¿Puedes hacer que a todos les toque una moviendo una sola fresa?»

- **First proof.** Pair each fruit with its owner. Any unpaired toy shows the job is unfinished.
- **Second proof.** There are exactly three fruits. Giving one away changes who holds it, while keeping the total fixed. The toy with two can give one and still have one. The toy with one cannot.
- **Why one move is the minimum.** Leaving everything in place leaves one toy hungry. The proposed move fixes it. Zero fails and one works. Let the child show this before offering the words.
- **A counterexample.** Quietly put one fruit away. Now can moving fruit alone work? If the child fetches a fourth object, ask which rule they changed. Celebrate noticing that the new problem requires a different action.

### How the mathematical traditions enter this puzzle

**Moscow math circles.** Alexander Zvonkin’s [preschool circle diary, figure 5](https://math.ru/lib/files/pdf/zv-book.pdf#page=21) describes the difficulty of using a visible collection to infer the size of a hidden partner collection. His [English book](https://books.google.com/books?id=iTN-AwAAQBAJ) is a practitioner’s account. Try pairing four stuffed animals with four drawn beds, hiding just the animals and spreading the beds apart. «¿Cuántos animales están dormidos? ¿Cómo lo sabes?» Recover the pairing if the child wants to check.

[Konstantinov and Skopenkov’s Moscow circle](https://mccme.ru/circles/oim/oimpeng.pdf#page=1) discussed individual solutions and offered hints to teenagers. The preschool version borrows the conversation. The adult asks for a construction and tries to find a counterexample. Timing, rankings and formal proof notation play no part.

**Chinese teaching through variation, 变式.** [Xu’s account of mathematical variation](https://teaching.math.rs/vol/tm2123.pdf#page=1) motivates a controlled change. In the two consecutive five-chick scenes the plates keep the same positions and quantities. Only one chick’s starting allocation changes. The right answer changes from five to four. Ask what changed before asking for the number. [China’s early childhood guide, mathematics goal 2](https://zyk.bjhd.gov.cn/jbdt/auto4489_51785/zdly/bzxzf_59592/202107/t20210701_4471755_hd.shtml) provides the age-relevant precedent for pairing, rearranging and reasoning about missing objects.

**Chinese Olympiad problem solving.** [Xiong and He, sections 3.1–3.2 and 4](https://www.mathunion.org/fileadmin/ICMI/Conferences/ICME/ICME%2014/Proceedings/Invited%20Lecturers/IL%20%23Xiong%20Bin.pdf#page=20) discuss transferring methods and looking for another solution. They also caution against premature competition. Here the child can reason by matching or by counting and repairing. Change the story from snacks to beds and see which method travels. These are our adaptations. No national team curriculum has been validated for this game.

## What Bloom’s two sigma means here

[Benjamin Bloom’s 1984 paper](https://web.mit.edu/5.95/readings/bloom-two-sigma.pdf#page=2) describes comparisons among conventional instruction, classroom mastery learning and tutoring with formative checks and corrections. In the reported comparison the average tutored student scored about two control-group standard deviations above the conventional group on an achievement test. The unit is a difference between group means scaled by a test-score spread. It says nothing about an individual child’s IQ or learning twice as fast.

The comparison is a reason to examine *what tutors do*. For scale, the [published 2024 meta-analysis by Nickow, Oreopoulos and Quan](https://eric.ed.gov/?id=EJ1406037) reports a pooled effect of 0.288 standard deviations for tutoring field experiments across varied contexts. The studies have different populations and designs. Neither number predicts an effect for software.

The part we can implement is a small feedback cycle.

1. **Elicit a choice.** The game asks for a plate or a sound match without giving the answer. Both the order of spoken alternatives and the order of their pictures can reverse together.
2. **Give information about the error.** A too-small plate prompts a search for more. A too-large plate prompts a search for fewer. A missed sound prompts a slower example. The same question remains available.
3. **Ask a nearby question.** Change one condition and remove the clue. A successful retry may be elimination or memory. The second five-chick scene and the harder *mano* pair provide fresh contrasts.
4. **Check later.** A parent can try the new task below. Letras and Reto keep separate local records. The program cannot observe reasoning or establish mastery. A fixed hint cannot tell whether the problem was vocabulary, hearing, counting or mouse control.

## Reading begins with a distinction the screen can hide

Say *mano*, *mapa*, *mesa*. **MA** is the initial syllable of the first two. **/m/** is the consonant sound all three share. **M** is its written letter, called *eme*. Hearing the first sound is a useful starting point. Hearing the syllable, recognizing the letter and reading a new word are separate achievements.

1. In *pato* versus *pala* and *luna* versus *lupa*, the child listens and selects a picture. Only after the choice does the game underline the common syllable in print.
2. The first *mano* question offers two animals, *mariposa* and *pato*. The child could choose the butterfly using just /m/, its longer name, or a preference for the picture. Keep *mano* as the cue and change **both** choices to *mesa* and *mapa*. The previous winning picture is gone. Both new words start with /m/, have two syllables, carry stress on the first and end in *a*. Listen for the vowel after /m/. If the child chooses *mesa*, acknowledge the shared sound. «Sí, las dos empiezan con mmm. Ahora escucha la vocal. Ma, me. ¿Cuál empieza con ma?»
3. The child hears *mesa* and sees M and P. The first prompt withholds the letter name. The hint reveals it. Success here shows recognition under a two-choice prompt. It cannot establish independent decoding.

The design draws on [IES, Preparing Young Children for School, recommendation 6](https://ies.ed.gov/ncee/WWC/PracticeGuide/30) and [Rosemberg and Stein, Guía 3, pp. 31–34](https://www.unicef.org/argentina/media/716/file/Juegos%20con%20palabras%20y%20conceptos%20para%20promover%20el%20aprendizaje%20del%20vocabulario.pdf#page=32). The guide concerns early instruction. The particular drawings and recordings still need testing with local speakers. [A discussion of ambiguous picture labels](https://www.losandes.com.ar/por-las-redes/un-dolor-de-cabeza-el-ejercicio-para-ninos-de-5-anos-que-nadie-logro-resolver-y-se-volvio-viral) suggests a useful failure check.

### Can the child use the end of a word?

Choose **Lectura → Leer**. Each round draws one printed word from a pair and separately shuffles the pictures. *Luna* and *lupa* differ by one consonant. *Mano* and *mapa*, then *pato* and *pala*, share a first syllable but differ in the second. Give the child a chance to choose before offering sound. If they tap the word, the print separates, each part is spoken and underlined, then the print rejoins. A wrong attempt keeps the pictures in place. The narrator names the whole word only after a match.

Note whether the first choice came before or after hearing the parts. Both are useful, but listening and blending aloud is a different task from decoding print. A screen reader can vocalize the label, which also counts as help. All six pictures are familiar from the listening activity. A correct selection could still be a guess or recognition of the whole shape.

**Try a change on paper.** On another day, write LUNA. Cover N with a paper P. Ask «¿Y ahora qué dice? ¿Qué cambió?» Let the child draw the result before showing either picture. If they read the first word again, point to the changed letter and compare the final syllables. Stop after one try if interest fades.

**Paper bridge.** Write M and A on separate sheets. Model a sustained /m/ flowing into /a/. Slide the sheets together. Replace A with a vowel the child already knows. Let them blend without seeing a picture. If the vowel is unfamiliar, teach it separately first. When ready, two MA cards let the child try *MAMÁ* with the accent added to the second A. Because this word is highly familiar, check another combination before claiming the child can decode new print.

## What to look for tomorrow

Choose one check. Keep it playful. A repeat in a different position helps rule out pointing to the same side. A single success is weak evidence, especially with two options.

### Sounds and letters

Say «¿Cuál empieza con la misma sílaba que *moño*, *molino* o *mano*?» Then show M and P on paper in exchanged positions. Ask for the first letter of *música*. The correct picture or spoken choice is *molino*. The letter is M. If the child gives M for both words but struggles with *mo*, return to a slow vowel contrast. If the child can name the letter but cannot make its sound, model the sound.

### Quantity and sharing

Put four toys at a table. Give one a paper cup. Ask «¿Cuántos vasos faltan para que cada quien tenga uno?» Let the child obtain exactly three and check by pairing. If they bring four, move the toy that already has a cup slightly aside. Then try a new arrangement without that hint. The [IES early math guide](https://ies.ed.gov/ncee/WWC/PracticeGuide/18) supports building from small quantities and using objects.

**A second context from an open book.** Read these two lines aloud from [*Contando animales*](https://github.com/global-asp/global-asp/blob/37aa41c3bf929b09adaebbefb763d8c6770ff2bf/es/0327_contando-animales.md).

> Un elefante va a beber agua.
>
> Dos jirafas van a beber agua.

Put one drawing of an elephant and two of giraffes on the table. Place one paper cup by the elephant. «¿Cuántos vasos más faltan? ¿Qué pasaría si el elefante se va con su vaso?» Two remain to be supplied in both cases. This is harder because the number of animals changes while the need stays constant.

The two sentences are unchanged excerpts by Zanele Buthelezi, Thembani Dladla and Clare Verbeek, translated into Spanish by Espen Stranger-Johannessen. The [item license](https://github.com/global-asp/global-asp/blob/37aa41c3bf929b09adaebbefb763d8c6770ff2bf/es/README.md#L46) is [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The cup question is new. No book artwork or recording is included.

### Drawing and device use

Invite the child to draw a way out of Pío’s house. Ask someone else to trace it without coaching. Move the door. Does the child revise just the part that needs changing? A line, gap or gesture can communicate a route. Neatness is irrelevant. [Cambridge NRICH’s mapping activity](https://nrich.maths.org/eyfs-activities/mapping) motivates using a drawing to communicate a spatial relationship.

On the laptop, separate finding Pío, moving the pointer, clicking, dragging and locating a key. A successful tap on a tablet establishes none of the mouse skills. In a new setting ask the child to select a color, draw one short line and undo it. If they can point to a target but miss with the cursor, model the motor action once. [Queensland’s early-learning guidance](https://earlychildhood.qld.gov.au/early-years/early-learning-at-home/read-and-count/learning-about-technology) describes modeling these operations.

**Finger, stylus or paper?** Start with a finger for selecting pictures and making a broad path. Offer an Apple Pencil if the finger covers a corner or doorway. Repeat the same shape on paper with a crayon. Ask which tool made it easiest to put a line where the child wanted it. Compare the drawings by asking someone to follow the path.

A [shape-copying experiment with 73 children aged two to five](https://pubmed.ncbi.nlm.nih.gov/31697094/) found that finger drawing narrowed age differences in whether shapes could be identified. A [seven-week study of 147 kindergarteners](https://pubmed.ncbi.nlm.nih.gov/32038412/) compared handwriting on paper, stylus input and typing. Outcomes varied by task. Neither study establishes a universally better tool or specifically evaluates this Apple Pencil activity. The tablet edition substitutes tapping for keyboard practice, so check the physical key separately on a laptop.

## How to judge the design

- **Start with what was already possible.** Before introducing a lesson, try a comparable problem once without hints. If the child already succeeds, this lesson can be practice. Improvement cannot be inferred from that success.
- **Record only what helps the next decision.** If the family wants a note, keep it on paper with the first action, any clue, and what happened on the fresh problem. Distinguish an independent response, a response after a cue, an adult model and a skipped turn. Do not upload recordings or identify a child in a repo.
- **Look for disconfirming observations.** If screen success disappears with new objects, investigate picture familiarity, repeated answer position and adult cues. If a child solves the paper problem while missing the screen version, inspect the controls and audio before changing the lesson.
- **Keep claims proportional.** Two fresh successes on different days with a visible strategy are a practical reason to try a harder variation. This is a family decision rule without a validated cutoff. Demonstrating product efficacy would require separate consent, a comparison condition, predetermined outcomes, and independent assessment across learners. A child’s play session cannot answer that question.

## What a reviewer can reproduce

The [spoken script](voz/guion.csv), [lesson logic](js/app.js), [SVG pictures](assets/words.svg), [drawing tool](js/drawing.js), [browser tests](test.cjs) and [source register](docs/sources.csv) expose the design choices. The automated checks can establish whether the correct alternative is reachable, the narration matches the order, and retries behave as intended. They cannot establish that a child heard the distinction.

The short adventure structure draws on [Infinilearn’s use of academic problems to advance a story](https://www.infinilearn.com/). The game combines original illustrations with credited open artwork. The [Apple accessibility guidance](https://developer.apple.com/design/human-interface-guidelines/accessibility) informs large targets, visible focus, optional captions, reduced motion and a click alternative to dragging. Each activity ends with a physical invitation. Whether this displaces passive screen time is a separate family observation.
