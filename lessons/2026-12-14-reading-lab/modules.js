// IELTS Reading Lab — question-type modules (learn + practice)
// Text markup: [[n|...]] marks the evidence for question n.
const TFNG = ["TRUE", "FALSE", "NOT GIVEN"];
const YNNG = ["YES", "NO", "NOT GIVEN"];

const MODULES = [
/* ───────────────────────── 0. PARAPHRASE ───────────────────────── */
{
  id: "skills", num: "00", title: "Paraphrase Radar", tag: "Core skill",
  short: "How the test hides answers: synonyms, word forms, skimming and scanning.",
  learn: [
    { h: "The Reading test in one minute", html: `
      <ul class="facts">
        <li><b>3</b> passages, <b>40</b> questions, <b>60</b> minutes. No extra time to transfer answers.</li>
        <li>Passages get harder: Passage 3 is usually the longest and most abstract.</li>
        <li>Aim for about <b>20 minutes per passage</b>. Don't get stuck on one question.</li>
        <li>Spelling counts. Copy words <b>exactly</b> from the text.</li>
        <li>Every correct answer is 1 mark. A wrong answer loses nothing, so <b>never leave a gap empty</b>.</li>
      </ul>` },
    { h: "The golden rule: questions paraphrase the text", html: `
      <p>The question almost never uses the same words as the passage. It says the same idea in different words. Your job is to recognise the idea.</p>
      <table class="tbl">
        <tr><th>Paraphrase type</th><th>Text</th><th>Question</th></tr>
        <tr><td>Synonym</td><td>prices <i>rose sharply</i></td><td>prices <i>increased rapidly</i></td></tr>
        <tr><td>Word form</td><td>they <i>developed</i> a vaccine</td><td>the <i>development</i> of a vaccine</td></tr>
        <tr><td>Active ↔ passive</td><td>engineers <i>built</i> the dam</td><td>the dam <i>was constructed</i></td></tr>
        <tr><td>Negative ↔ positive</td><td><i>not uncommon</i></td><td><i>fairly common</i></td></tr>
        <tr><td>General ↔ specific</td><td>cars, lorries and buses</td><td>vehicles</td></tr>
        <tr><td>Numbers & time</td><td>a decade</td><td>ten years</td></tr>
      </table>` },
    { h: "Skimming vs scanning", html: `
      <div class="two">
        <div class="card-in"><h4>Skim: get the map</h4><p>Spend about 2 minutes reading the title, the first sentence of each paragraph and any words in italics. Ask yourself what each paragraph is about. Don't try to understand every word.</p></div>
        <div class="card-in"><h4>Scan: find the place</h4><p>Hunt for one target: a name, a number, a date, a word with a capital letter or a technical term. Move your eyes fast and stop when you see it.</p></div>
      </div>
      <p class="tip"><b>Locating words vs testing words.</b> Scan for the words that <i>can't</i> be paraphrased much, such as names, numbers and technical terms. Then read the sentence slowly to check the words that <i>decide</i> the answer, such as <i>only, all, never, more than</i> and <i>caused</i>.</p>` },
    { h: "Worked example", html: `
      <div class="passage-mini">The museum's visitor numbers <b>fell by almost half</b> in the two years <b>after</b> it began charging for entry.</div>
      <p>Question: <i>"Introducing an admission fee led to a significant drop in attendance."</i></p>
      <details><summary>Find the paraphrases</summary>
      <ul><li>admission fee = charging for entry</li><li>significant drop = fell by almost half</li><li>attendance = visitor numbers</li><li>led to = after it began… (the time sequence shows the cause)</li></ul></details>` }
  ],
  sets: [
    { id: "skills-a", title: "Spot the paraphrase", instr: "Choose the option that means the same as the phrase in the question.",
      items: [
        { t: "ch", ctx: "The number of applicants <b>rose steadily</b> throughout the 1990s.", q: "Which phrase means the same as <i>rose steadily</i>?", o: [["A","increased gradually"],["B","rose suddenly"],["C","remained stable"]], a: "A", why: "<i>Steadily</i> means at a regular pace, so it is <i>gradual</i>, not sudden." },
        { t: "ch", ctx: "Such storms are <b>by no means rare</b> in the region.", q: "<i>By no means rare</i> means the storms are…", o: [["A","unusual"],["B","fairly common"],["C","dangerous"]], a: "B", why: "A double negative: not rare = common." },
        { t: "ch", ctx: "The council <b>abandoned</b> the plan after protests from residents.", q: "Which statement matches?", o: [["A","The plan was delayed."],["B","The plan was dropped."],["C","The plan was changed."]], a: "B", why: "<i>Abandon</i> = give up completely = drop." },
        { t: "ch", ctx: "Over a decade, the factory <b>cut its energy use by a third</b>.", q: "Which statement matches?", o: [["A","Energy use fell by 30% in three years."],["B","Energy consumption was reduced by about 33% in ten years."],["C","The factory used three times less energy."]], a: "B", why: "A decade = ten years; a third ≈ 33%. Option C would mean it now uses only 1/3, which is a two-thirds cut." },
        { t: "ch", ctx: "<b>Apples, pears and plums</b> are grown on the farm.", q: "Which word could replace <i>apples, pears and plums</i> in a question?", o: [["A","vegetables"],["B","crops of fruit"],["C","tropical produce"]], a: "B", why: "General ↔ specific: three fruits = fruit. They are not tropical." },
        { t: "ch", ctx: "The bridge <b>was designed by</b> a young Swiss engineer.", q: "Which statement matches?", o: [["A","A young Swiss engineer was responsible for the bridge's design."],["B","A young Swiss engineer built the bridge."],["C","The bridge was designed in Switzerland."]], a: "A", why: "Active ↔ passive. <i>Designed</i> ≠ <i>built</i>: the text says nothing about who built it." },
        { t: "ch", ctx: "The drug <b>proved ineffective</b> in older patients.", q: "Which statement matches?", o: [["A","The drug did not work for older patients."],["B","The drug was dangerous for older patients."],["C","Older patients refused the drug."]], a: "A", why: "Ineffective = did not work. Nothing is said about danger." },
        { t: "ch", ctx: "Researchers <b>have yet to</b> explain why the birds migrate at night.", q: "Which statement matches?", o: [["A","Researchers have explained the birds' night migration."],["B","The reason for the night migration is still unknown."],["C","Researchers are not interested in the night migration."]], a: "B", why: "<i>Have yet to</i> = have not done it so far." },
        { t: "ch", ctx: "Rainfall in the area is <b>highly unpredictable</b>.", q: "Which phrase means the same?", o: [["A","very heavy"],["B","difficult to forecast"],["C","rare"]], a: "B", why: "Unpredictable = hard to predict/forecast. Nothing about amount." },
        { t: "ch", ctx: "The scheme was <b>introduced on a trial basis</b> in two schools.", q: "Which statement matches?", o: [["A","The scheme was tested in two schools first."],["B","The scheme was used in all schools."],["C","The scheme failed in two schools."]], a: "A", why: "On a trial basis = as a test." }
      ] }
  ]
},
/* ───────────────────────── 1. TFNG ───────────────────────── */
{
  id: "tfng", num: "01", title: "True / False / Not Given", tag: "Facts",
  short: "Does the statement agree with the facts, contradict them, or is the information missing?",
  focus: true,
  learn: [
    { h: "What you have to do", html: `
      <p>You read statements and decide if each one agrees with the <b>information</b> in the passage.</p>
      <table class="tbl">
        <tr><td class="ok">TRUE</td><td>The text says the same thing, usually in different words.</td></tr>
        <tr><td class="bad">FALSE</td><td>The text says the <b>opposite</b>, or something that cannot be true at the same time.</td></tr>
        <tr><td class="ng">NOT GIVEN</td><td>The text does not say. There is no information to prove the statement true or false.</td></tr>
      </table>
      <p class="tip">The answers follow the <b>order of the text</b>. If Q3 is in paragraph B, Q4 is after it.</p>` },
    { h: "The big one: FALSE or NOT GIVEN?", html: `
      <p>Ask yourself one question:</p>
      <div class="big-q">"Can I point to a sentence that <u>proves</u> the statement is wrong?"</div>
      <div class="two">
        <div class="card-in bad-b"><h4>Yes → FALSE</h4><p>Text: <i>The tower was built in 1890.</i><br>Statement: <i>The tower was built in the 20th century.</i><br>1890 proves it wrong.</p></div>
        <div class="card-in ng-b"><h4>No, the text just doesn't mention it → NOT GIVEN</h4><p>Text: <i>The tower was built in 1890.</i><br>Statement: <i>The tower was built by Italian workers.</i><br>No information about workers.</p></div>
      </div>
      <p>NOT GIVEN often happens when the text talks about the <b>same topic</b> but not the <b>exact point</b> in the statement. Don't fill the gap with your own knowledge or with what seems logical.</p>` },
    { h: "Trap words: the small words decide", html: `
      <table class="tbl">
        <tr><th>Type</th><th>Watch for</th><th>Example trap</th></tr>
        <tr><td>Quantity</td><td>all, most, some, only, few, none</td><td>Text: <i>most</i> visitors → Statement: <i>all</i> visitors = FALSE</td></tr>
        <tr><td>Frequency</td><td>always, usually, sometimes, never</td><td>Text: <i>often</i> → Statement: <i>always</i> = FALSE</td></tr>
        <tr><td>Time</td><td>first, still, no longer, before, at the time</td><td>Text: <i>was the largest at the time</i> → Statement: <i>is still the largest</i> = NOT GIVEN</td></tr>
        <tr><td>Comparison</td><td>more than, the biggest, the same as</td><td>Text gives one number only → Statement compares two things = often NOT GIVEN</td></tr>
        <tr><td>Cause</td><td>because, led to, caused, as a result</td><td>Text: X and Y happened → Statement: X <i>caused</i> Y = NOT GIVEN</td></tr>
        <tr><td>Certainty</td><td>plans to, hopes, may, proved</td><td>Text: <i>plans to test</i> → Statement: <i>has tested</i> = FALSE</td></tr>
      </table>` },
    { h: "Step-by-step method", html: `
      <ol class="steps">
        <li>Read the statement. <b>Underline</b> the locating words (names, numbers, terms) and <b>circle</b> the testing words (only, first, more, caused…).</li>
        <li>Scan the text for the locating words or their synonyms.</li>
        <li>Read the sentence <b>plus one before and one after</b>.</li>
        <li>Compare <b>every part</b> of the statement. A statement is TRUE only if all of it is supported.</li>
        <li>Can't find the specific point after a careful search? It's probably NOT GIVEN. Choose it and move on.</li>
      </ol>
      <p class="tip">Use only the text. A statement can be true in real life and still be NOT GIVEN in the test.</p>` },
    { h: "Worked example", html: `
      <div class="passage-mini">The bridge, completed in 1932, was at the time the longest of its kind in Europe. Its designer, Anna Holm, had previously worked only on railway stations.</div>
      <ol class="we">
        <li>The bridge was finished in the 1930s. <details><summary>Answer</summary><b class="ok">TRUE</b>: completed = finished, 1932 = the 1930s.</details></li>
        <li>Holm had designed other bridges before. <details><summary>Answer</summary><b class="bad">FALSE</b>: she worked <i>only</i> on railway stations, so no bridges.</details></li>
        <li>The bridge is still the longest in Europe. <details><summary>Answer</summary><b class="ng">NOT GIVEN</b>: "at the time" tells us about 1932, not about today.</details></li>
        <li>Holm was paid more than other engineers. <details><summary>Answer</summary><b class="ng">NOT GIVEN</b>: there is no information about pay.</details></li>
      </ol>` }
  ],
  sets: [
    { id: "tfng-a", title: "Drill A · False or Not Given?", instr: "Read each extract. Does the statement agree with the information?",
      items: [
        { t: "ch", ctx: "Most of the volunteers who joined the study were university students, although a small number were retired teachers.", q: "All of the volunteers were students.", o: TFNG, a: "FALSE", why: "A small number were retired teachers, so <i>all</i> is contradicted." },
        { t: "ch", ctx: "The company opened its first overseas office in Singapore in 2009.", q: "The Singapore office was the company's most profitable branch.", o: TFNG, a: "NOT GIVEN", why: "The topic is the Singapore office, but nothing is said about profit." },
        { t: "ch", ctx: "Despite heavy rain, attendance at the festival was higher than in any previous year.", q: "The bad weather reduced the number of visitors to the festival.", o: TFNG, a: "FALSE", why: "<i>Despite</i> the rain, attendance was the highest ever, so it was not reduced." },
        { t: "ch", ctx: "Researchers have suggested that the decline in bee populations may be linked to certain pesticides, but so far no direct causal connection has been established.", q: "It has been proven that pesticides cause the decline in bee populations.", o: TFNG, a: "FALSE", why: "<i>No direct causal connection has been established</i> means it has not been proven." },
        { t: "ch", ctx: "The new library, designed by a local architect, contains over 200,000 books.", q: "The architect had designed several other public buildings.", o: TFNG, a: "NOT GIVEN", why: "We only know the architect is local. Nothing is said about other buildings." },
        { t: "ch", ctx: "Before the invention of the refrigerator, ice was cut from frozen lakes and stored in insulated buildings.", q: "Ice used to be kept in specially protected buildings.", o: TFNG, a: "TRUE", why: "Insulated buildings = specially protected buildings; <i>before the refrigerator</i> = used to." },
        { t: "ch", ctx: "Only two of the twelve species found on the island are found nowhere else in the world.", q: "Most of the species on the island are unique to it.", o: TFNG, a: "FALSE", why: "Only 2 of 12 are unique, which is a minority, not most." },
        { t: "ch", ctx: "The author's second novel was translated into fourteen languages.", q: "The author's first novel was less successful than the second.", o: TFNG, a: "NOT GIVEN", why: "There is no information about the first novel. This is a comparison trap." },
        { t: "ch", ctx: "Sea levels in the region rose by 3 cm over the past decade, a rate that scientists describe as alarming.", q: "Scientists are concerned about the rate at which sea levels are rising in the region.", o: TFNG, a: "TRUE", why: "Alarming = worrying, so the scientists are concerned." },
        { t: "ch", ctx: "The museum no longer charges an entrance fee on Sundays.", q: "Visitors to the museum have never had to pay on Sundays.", o: TFNG, a: "FALSE", why: "<i>No longer</i> means they used to pay, so <i>never</i> is wrong." },
        { t: "ch", ctx: "The engineers plan to test the new engine next spring.", q: "The new engine has already been tested.", o: TFNG, a: "FALSE", why: "The test is planned for the future, so it has not happened yet." },
        { t: "ch", ctx: "Children who slept fewer than eight hours performed worse on memory tasks than those who slept longer.", q: "Lack of sleep affects adults' memory in the same way as children's.", o: TFNG, a: "NOT GIVEN", why: "The study is only about children. Adults are not mentioned." },
        { t: "ch", ctx: "Fewer than half of the participants completed the course.", q: "The majority of participants did not finish the course.", o: TFNG, a: "TRUE", why: "Fewer than half finished, so more than half (the majority) did not." },
        { t: "ch", ctx: "Coffee was first brought to Europe by merchants in the 17th century.", q: "Coffee became popular in Europe immediately after it arrived.", o: TFNG, a: "NOT GIVEN", why: "We know when coffee arrived, but not how quickly it became popular." },
        { t: "ch", ctx: "The city's population has doubled since 1990, largely because of migration from rural areas.", q: "Movement of people from the countryside is the main reason for the city's growth.", o: TFNG, a: "TRUE", why: "Largely because of = the main reason; rural areas = the countryside." }
      ] },
    { id: "tfng-b", title: "Drill B · Short passage", instr: "Do the following statements agree with the information given in the passage? Choose TRUE, FALSE or NOT GIVEN.",
      text: { title: "The Lighthouse Keepers", paras: [
        ["A", "For more than two centuries, lighthouses along the British coast were operated by resident keepers. [[1|The job demanded patience rather than physical strength]]: a keeper's main duties were to keep the lamp burning through the night, clean the lenses, and [[2|record the weather every few hours]]. Keepers usually worked in teams of three, so that one could rest while another was on watch."],
        ["B", "Life on offshore rock stations was particularly isolating. [[3|Supplies arrived by boat roughly once a fortnight]], but [[4|storms could delay a delivery for weeks]]. Several keepers kept detailed diaries, and [[5|these documents have become a valuable source for historians studying nineteenth-century weather patterns]]."],
        ["C", "The introduction of automatic lamps in the twentieth century gradually made keepers unnecessary. [[6|The last keepers left the North Foreland lighthouse in Kent in 1998.]] [[7|Many former keepers' cottages have since been converted into holiday homes, although some local groups argue that they should instead be used as museums.]]"]
      ] },
      items: [
        { t: "ch", q: "Physical strength was the most important quality for a lighthouse keeper.", o: TFNG, a: "FALSE", ev: 1, why: "The job needed <i>patience rather than physical strength</i>." },
        { t: "ch", q: "Keepers were required to record weather conditions regularly.", o: TFNG, a: "TRUE", ev: 2, why: "Every few hours = regularly." },
        { t: "ch", q: "Keepers on offshore rock stations were paid higher wages.", o: TFNG, a: "NOT GIVEN", ev: 3, why: "Paragraph B is about isolation and supplies. Wages are never mentioned." },
        { t: "ch", q: "Bad weather sometimes prevented supplies from reaching keepers on time.", o: TFNG, a: "TRUE", ev: 4, why: "Storms could delay a delivery = bad weather prevented supplies from arriving on time." },
        { t: "ch", q: "Historians have used keepers' diaries to study past weather.", o: TFNG, a: "TRUE", ev: 5, why: "The diaries are a source for historians studying 19th-century weather." },
        { t: "ch", q: "North Foreland was the first lighthouse in Britain to become automatic.", o: TFNG, a: "NOT GIVEN", ev: 6, why: "The text says the <i>last</i> keepers left in 1998. It doesn't say whether it was the first lighthouse to become automatic." },
        { t: "ch", q: "All former keepers' cottages are now used as museums.", o: TFNG, a: "FALSE", ev: 7, why: "Many are holiday homes. Some groups only <i>argue</i> they should be museums." }
      ] }
  ]
},
/* ───────────────────────── 2. YNNG ───────────────────────── */
{
  id: "ynng", num: "02", title: "Yes / No / Not Given", tag: "Opinions",
  short: "Does the statement agree with the writer's views or claims?",
  learn: [
    { h: "TFNG's cousin: opinions, not facts", html: `
      <table class="tbl">
        <tr><td class="ok">YES</td><td>The statement agrees with the <b>writer's</b> view or claim.</td></tr>
        <tr><td class="bad">NO</td><td>The statement contradicts the writer's view.</td></tr>
        <tr><td class="ng">NOT GIVEN</td><td>It is impossible to say what the writer thinks about this.</td></tr>
      </table>
      <p>These texts are usually argumentative: reviews, essays, discussions. The method is the same as TFNG, but you are looking for <b>the writer's attitude</b>.</p>` },
    { h: "Signals of the writer's opinion", html: `
      <ul class="facts">
        <li><b>Evaluative adjectives & adverbs:</b> <i>unfortunately, rightly, surprisingly, misguided, overwhelming</i></li>
        <li><b>Modals:</b> <i>should, must, ought to, it would be wise to</i></li>
        <li><b>Opinion phrases:</b> <i>in my view, I would argue, it is clear that, there is little doubt</i></li>
        <li><b>Contrast:</b> <i>however, yet, that said</i>. The writer's real view often comes <b>after</b> the contrast.</li>
      </ul>` },
    { h: "The biggest trap: other people's opinions", html: `
      <div class="passage-mini">Critics claim that the new stadium will damage local businesses. <b>This fear is understandable but misplaced.</b></div>
      <p>Statement: <i>The new stadium will damage local businesses.</i></p>
      <details><summary>Answer</summary><b class="bad">NO</b>. The critics believe it, but the writer calls this fear <i>misplaced</i>. Always check whether the writer agrees with the people he/she reports.</details>
      <p class="tip">If the writer reports a view and gives no reaction at all, the writer's own opinion may be NOT GIVEN.</p>` }
  ],
  sets: [
    { id: "ynng-a", title: "Drill · Car-free cities", instr: "Do the following statements agree with the views of the writer? Choose YES, NO or NOT GIVEN.",
      text: { title: "Should cities ban cars?", paras: [
        ["A", "Over the past decade, a growing number of European cities have closed their historic centres to private cars. Supporters of these schemes point to cleaner air and quieter streets, and [[1|the evidence for these benefits is, in my view, overwhelming]]. Air quality measurements in Oslo, for example, improved within months of the first restrictions."],
        ["B", "Critics argue that car-free zones damage local businesses because shoppers can no longer drive to the shops. [[2|This fear is understandable, but it is largely misplaced.]] [[3|Studies of shopping streets repeatedly find that pedestrians and cyclists visit more often and spend more in total over a month than drivers do.]]"],
        ["C", "That said, [[4|it would be naive to pretend that such schemes suit every city]]. In places with poor public transport, banning cars simply moves the problem elsewhere, and elderly or disabled residents may find themselves cut off. [[5|A ban should therefore come only after reliable public transport is in place, not before it.]]"],
        ["D", "Some planners have proposed charging drivers to enter city centres as an alternative. [[6|Whether this approach is fairer than a ban remains an open question, and I do not intend to settle it here.]]"]
      ] },
      items: [
        { t: "ch", q: "There is strong evidence that car-free zones improve air quality.", o: YNNG, a: "YES", ev: 1, why: "The writer says the evidence is <i>overwhelming</i>." },
        { t: "ch", q: "Local businesses usually lose money when car-free zones are introduced.", o: YNNG, a: "NO", ev: 2, why: "This is the critics' view. The writer calls the fear <i>largely misplaced</i>." },
        { t: "ch", q: "Drivers spend more money per visit than pedestrians.", o: YNNG, a: "NOT GIVEN", ev: 3, why: "The text compares spending <i>in total over a month</i>. Spending per visit is not mentioned." },
        { t: "ch", q: "Car-free zones are suitable for all cities.", o: YNNG, a: "NO", ev: 4, why: "It would be <i>naive to pretend</i> they suit every city." },
        { t: "ch", q: "Cities should improve public transport before banning cars.", o: YNNG, a: "YES", ev: 5, why: "A ban should come only after reliable public transport is in place." },
        { t: "ch", q: "Charging drivers is a fairer solution than a ban.", o: YNNG, a: "NOT GIVEN", ev: 6, why: "The writer explicitly refuses to decide: <i>an open question</i>." }
      ] }
  ]
},
/* ───────────────────────── 3. MCQ ───────────────────────── */
{
  id: "mcq", num: "03", title: "Multiple Choice", tag: "Choose A–D",
  short: "Choose one answer, or choose TWO/THREE from a list.",
  learn: [
    { h: "Two formats", html: `
      <ul class="facts">
        <li><b>One answer from A–D:</b> a question or an unfinished sentence.</li>
        <li><b>Choose TWO (or THREE) from A–E/G:</b> any order, and each correct letter is 1 mark.</li>
      </ul>
      <p>Questions follow the order of the text. The last question may ask about the <b>whole text</b>, e.g. the writer's purpose or the best title.</p>` },
    { h: "Method", html: `
      <ol class="steps">
        <li>Read the <b>question stem</b> first, not the options. Find it in the text.</li>
        <li>Read that part carefully and decide the answer <b>in your own words</b>.</li>
        <li>Now look at the options and <b>eliminate</b>.</li>
      </ol>
      <p>Wrong options usually fall into one of four types:</p>
      <table class="tbl">
        <tr><td><b>Word trap</b></td><td>It uses words from the text but changes the meaning.</td></tr>
        <tr><td><b>True but irrelevant</b></td><td>It is correct, but it doesn't answer this question.</td></tr>
        <tr><td><b>Too extreme</b></td><td><i>always, completely, proved</i> when the text is softer.</td></tr>
        <tr><td><b>Not mentioned</b></td><td>It sounds logical but isn't in the text.</td></tr>
      </table>` },
    { h: "Best title / writer's purpose", html: `
      <p>The correct option covers the <b>whole</b> text. Wrong options are usually too narrow (about one paragraph only) or too wide, or they include a detail that isn't there.</p>
      <p class="tip">Do this question last: by then you know the text well.</p>` }
  ],
  sets: [
    { id: "mcq-a", title: "Drill · Why do we yawn?", instr: "Choose the correct letter. For the 'Choose TWO' question, choose two letters.",
      text: { title: "The Science of Yawning", paras: [
        ["A", "For a long time, scientists assumed that people yawn because their blood needs more oxygen. This explanation seemed logical, but [[1|experiments in the 1980s, in which volunteers breathed air with extra oxygen, found that they yawned just as often as before]]."],
        ["B", "A more recent theory, developed by psychologist Andrew Gallup, suggests that yawning cools the brain. [[2|Gallup found that people yawn more in spring and autumn than in hot summer weather, when the air is too warm to have a cooling effect.]] Holding a cold pack to the forehead also reduced how often volunteers yawned."],
        ["C", "Yawning is also famously contagious. [[3|Seeing, hearing or even reading about a yawn can trigger one.]] Interestingly, [[3|children under the age of about four rarely catch yawns from others, and people are more likely to catch a yawn from a family member than from a stranger]]. [[3|This has led some researchers to link contagious yawning with empathy, although the connection is still debated.]]"],
        ["D", "Humans are far from the only animals that yawn. [[4|Fish, birds and snakes do it too, which suggests that the behaviour appeared very early in evolution.]]"]
      ] },
      items: [
        { t: "ch", q: "The experiments in the 1980s showed that", o: [["A","yawning increases oxygen in the blood."],["B","extra oxygen did not make people yawn less."],["C","people yawn less in fresh air."],["D","the oxygen theory was partly correct."]], a: "B", ev: 1, why: "Volunteers with extra oxygen yawned <i>just as often</i>. C is a word trap: fresh air isn't mentioned." },
        { t: "ch", q: "According to Gallup, people yawn less in summer because", o: [["A","they sleep better."],["B","they spend more time outdoors."],["C","warm air cannot cool the brain."],["D","the brain is already cool."]], a: "C", ev: 2, why: "The air is too warm to have a cooling effect." },
        { t: "multi", n: 2, q: "Which <b>TWO</b> statements are made about contagious yawning?", o: [["A","Very young children rarely catch yawns."],["B","It only happens when we see someone yawn."],["C","It happens more often with people we know."],["D","Scientists have proved it is caused by empathy."],["E","It is most common in people over sixty."]], a: ["A","C"], ev: 3, why: "A and C are stated. B is wrong because hearing or reading also works. D is too extreme: the link is <i>still debated</i>. E is not mentioned." },
        { t: "ch", q: "The writer mentions fish, birds and snakes to show that", o: [["A","yawning is linked to brain size."],["B","yawning probably has a very long history."],["C","animals can catch yawns from humans."],["D","the cooling theory is wrong."]], a: "B", ev: 4, why: "Appeared very early in evolution = a very long history." },
        { t: "ch", q: "Which is the best title for the passage?", o: [["A","Why we yawn: theories and puzzles"],["B","Yawning and sleep problems"],["C","How to stop yawning"],["D","The life and work of Andrew Gallup"]], a: "A", why: "The text covers several theories and open questions. D is too narrow (only paragraph B); B and C are not discussed." }
      ] }
  ]
},
/* ───────────────────────── 4. MATCHING INFO ───────────────────────── */
{
  id: "info", num: "04", title: "Matching Information", tag: "Which paragraph?",
  short: "Which paragraph contains a reason, an example, a figure, a prediction…?",
  learn: [
    { h: "What you have to do", html: `
      <p>You get statements like <i>"a reference to…", "an example of…", "a description of…"</i> and decide which paragraph (A, B, C…) contains that information.</p>
      <ul class="facts">
        <li>The questions are <b>not</b> in text order.</li>
        <li>The information is often a small <b>detail</b>, not the main idea of the paragraph.</li>
        <li>Read the instructions: <i>"You may use any letter more than once"</i> means some paragraphs are used twice and some not at all.</li>
      </ul>` },
    { h: "Method", html: `
      <ol class="steps">
        <li>Do this task <b>last</b> in a passage. By then you'll already know where things are.</li>
        <li>For each statement, notice <b>what kind</b> of information you need: a number? a reason? a comparison? a prediction (<i>will, in future</i>)? a criticism?</li>
        <li>Find the most specific word in the statement, e.g. <i>figures</i> means look for numbers.</li>
        <li>Check the whole paragraph, including the middle. Details hide there.</li>
      </ol>
      <p class="tip">Statement <i>"a prediction about…"</i> → look for <i>will, is likely to, in future, expect</i>.<br>Statement <i>"a criticism of…"</i> → look for <i>critics, argue, however, problem</i>.</p>` }
  ],
  sets: [
    { id: "info-a", title: "Drill · Bees in the city", instr: "Which paragraph contains the following information? Choose A–F.",
      legend: null,
      text: { title: "Urban Beekeeping", paras: [
        ["A", "Beekeeping, once seen as a rural hobby, has become surprisingly popular in cities. [[2|In London alone, the number of registered hives more than doubled between 2008 and 2013]], and similar growth has been recorded in Paris, New York and Tokyo."],
        ["B", "Part of the appeal lies in the variety of flowers found in urban areas. Parks, private gardens, balconies and even railway embankments provide a mix of plants that flower at different times of the year, [[3|so city bees often have a longer feeding season than those in the countryside]], where large fields may contain a single crop."],
        ["C", "However, conservationists have started to raise concerns. [[5|Honeybees are only one of around 270 bee species in Britain]], and most of the others are wild, solitary bees. When too many hives are placed in one area, honeybees may take nectar and pollen that wild species depend on."],
        ["D", "A 2019 study in Zurich found exactly this pattern: in districts with the highest density of hives, wild bees were noticeably less common. [[1|The researchers recommended that cities set limits on the number of hives per square kilometre.]]"],
        ["E", "Some companies have installed hives on office roofs as part of their environmental programmes. [[6|Critics describe this as 'greenwashing', arguing that planting more flowers would do more for pollinators than adding more honeybees.]]"],
        ["F", "Experienced beekeepers suggest that newcomers should start by learning about the needs of all pollinators. [[4|In future, they predict, city beekeeping will be judged less by the amount of honey produced and more by its contribution to biodiversity.]]"]
      ] },
      items: [
        { t: "ch", q: "a recommendation for city authorities", o: ["A","B","C","D","E","F"], a: "D", ev: 1, why: "D: researchers <i>recommended that cities set limits</i>. (F also gives advice, but to newcomers, not to authorities.)" },
        { t: "ch", q: "figures showing a rapid rise in hive numbers", o: ["A","B","C","D","E","F"], a: "A", ev: 2, why: "A: the number <i>more than doubled between 2008 and 2013</i>." },
        { t: "ch", q: "a reason why urban bees can feed for more months of the year", o: ["A","B","C","D","E","F"], a: "B", ev: 3, why: "B: plants flower at different times, so the feeding season is longer." },
        { t: "ch", q: "a prediction about how city beekeeping will be evaluated", o: ["A","B","C","D","E","F"], a: "F", ev: 4, why: "F: <i>in future… will be judged</i> = a prediction about evaluation." },
        { t: "ch", q: "the number of bee species in one country", o: ["A","B","C","D","E","F"], a: "C", ev: 5, why: "C: around 270 bee species in Britain." },
        { t: "ch", q: "an accusation made against businesses", o: ["A","B","C","D","E","F"], a: "E", ev: 6, why: "E: critics call companies' hives <i>greenwashing</i>." }
      ] }
  ]
},
/* ───────────────────────── 5. HEADINGS ───────────────────────── */
{
  id: "headings", num: "05", title: "Matching Headings", tag: "Main ideas",
  short: "Choose the heading that sums up the main idea of each paragraph.",
  learn: [
    { h: "What you have to do", html: `
      <p>There are <b>more headings than paragraphs</b>. A heading must express the <b>main idea of the whole paragraph</b>, not one detail.</p>
      <p>This is often the first task for a passage, and it's a great way to understand the text structure.</p>` },
    { h: "Method", html: `
      <ol class="steps">
        <li><b>Read the paragraph first</b>, before looking at the headings. Read the first and last sentences and watch for <i>however / yet / but</i>, where the focus often changes.</li>
        <li>Sum up the paragraph in 3–5 words of your own.</li>
        <li>Now find the heading that matches your summary.</li>
        <li>Do the easy paragraphs first and <b>cross out</b> used headings.</li>
      </ol>` },
    { h: "Traps", html: `
      <table class="tbl">
        <tr><td><b>Detail trap</b></td><td>The heading matches one sentence, but not the whole paragraph.</td></tr>
        <tr><td><b>Word trap</b></td><td>The heading repeats a word from the paragraph, e.g. "airlines", but the paragraph is really about something else.</td></tr>
        <tr><td><b>Turn trap</b></td><td>The first sentence introduces a topic, then <i>however…</i> and the real point follows.</td></tr>
      </table>` }
  ],
  sets: [
    { id: "head-a", title: "Drill · Night trains", instr: "Choose the correct heading for each paragraph from the list of headings.",
      legend: [["i","A shift in what travellers value"],["ii","Why the trains disappeared"],["iii","The cost of building new railway lines"],["iv","Obstacles that still remain"],["v","A comeback led by one company"],["vi","A call for a different kind of support"],["vii","The comfort of modern sleeper carriages"],["viii","Competition between airlines"]],
      text: { title: "The Return of the Night Train", paras: [
        ["A", "[[1|In the 1990s and early 2000s, overnight trains across Europe were closed one after another.]] Cheap airlines could carry passengers between capitals in two hours, and railway companies saw sleeper carriages, which require staff all night and carry relatively few people, as too expensive to run."],
        ["B", "[[2|Over the last decade, however, the trend has reversed. Austria's national railway launched a new network of night services in 2016]], and within a few years routes connected Vienna with cities such as Amsterdam, Brussels and Rome. Several other operators have followed."],
        ["C", "[[3|The main driver of this revival has been concern about the climate.]] A passenger travelling from Vienna to Brussels by train produces a fraction of the carbon emissions of the same journey by plane, and [[3|many travellers, especially younger ones, now take this into account when choosing how to travel]]."],
        ["D", "[[4|Yet running night trains remains difficult.]] Each country has its own safety rules and electrical systems, so trains crossing several borders need special equipment and drivers trained for each network. Tickets are also hard to book, because there is no single European booking system."],
        ["E", "[[5|Supporters argue that governments should treat night trains as public infrastructure rather than businesses expected to make a profit.]] If that happens, they believe, sleeper services could once again become a normal way to cross the continent."]
      ] },
      items: [
        { t: "ch", q: "Paragraph A", o: ["i","ii","iii","iv","v","vi","vii","viii"], a: "ii", ev: 1, why: "The whole paragraph explains why night trains were closed. <b>viii</b> is a word trap: airlines are mentioned only as one reason." },
        { t: "ch", q: "Paragraph B", o: ["i","ii","iii","iv","v","vi","vii","viii"], a: "v", ev: 2, why: "The trend reversed, led by Austria's national railway (one company)." },
        { t: "ch", q: "Paragraph C", o: ["i","ii","iii","iv","v","vi","vii","viii"], a: "i", ev: 3, why: "Travellers now care about climate: a shift in what they value." },
        { t: "ch", q: "Paragraph D", o: ["i","ii","iii","iv","v","vi","vii","viii"], a: "iv", ev: 4, why: "<i>Yet… remains difficult</i>: different rules and booking problems are obstacles." },
        { t: "ch", q: "Paragraph E", o: ["i","ii","iii","iv","v","vi","vii","viii"], a: "vi", ev: 5, why: "Treat trains as public infrastructure, not profit-making businesses: a different kind of support." }
      ] }
  ]
},
/* ───────────────────────── 6. FEATURES ───────────────────────── */
{
  id: "features", num: "06", title: "Matching Features", tag: "Who said what?",
  short: "Match statements to people (researchers), dates or places. Track names carefully.",
  focus: true,
  learn: [
    { h: "What you have to do", html: `
      <p>You get a list of features (usually <b>people</b>, e.g. researchers A–E, sometimes dates, places or theories) and statements that describe their findings or opinions. Match each statement to the correct person.</p>
      <ul class="facts">
        <li>Statements are <b>not</b> in text order.</li>
        <li><i>"You may use any letter more than once"</i> means one person can match two statements, and some people may match none.</li>
        <li>The statements are paraphrased: you are matching <b>ideas</b>, not words.</li>
      </ul>` },
    { h: "Why it feels hard", html: `
      <ul class="facts">
        <li>One person can appear in <b>several places</b>, e.g. in paragraph B and again in F.</li>
        <li>After the first mention, the text uses <b>surnames, pronouns or descriptions</b>: <i>Richards… he… the Canadian neuroscientist… his team</i>.</li>
        <li>Inside one person's paragraph, the text may report <b>someone else's</b> view.</li>
        <li>Reporting verbs change meaning: <i>found, argued, rejected, challenged, agreed with, questioned</i>.</li>
      </ul>` },
    { h: "Method: person by person", html: `
      <ol class="steps">
        <li><b>Scan for every name</b> in the list and mark <b>all</b> the places it appears. Look for surnames on their own too.</li>
        <li>Take one person. Read <b>everything</b> the text says about them and sum up their idea in 3–4 words, e.g. <i>Loftus: memories can be changed</i>.</li>
        <li>Compare your summary with the statements. Match the obvious ones first.</li>
        <li>Remaining statements: scan for their key idea (synonyms!) and check <b>whose</b> idea it is.</li>
      </ol>
      <p class="tip">If the list of people is long and the statements are short, going person by person is usually faster than going statement by statement.</p>` },
    { h: "Reporting-verb traps", html: `
      <table class="tbl">
        <tr><th>Text</th><th>Whose idea?</th></tr>
        <tr><td><i>Hart challenged Lee's claim that X.</i></td><td>X belongs to <b>Lee</b>. Hart disagrees.</td></tr>
        <tr><td><i>Morgan rejected the idea that X.</i></td><td>Morgan believes <b>the opposite</b> of X.</td></tr>
        <tr><td><i>Building on Chen's work, Berg found X.</i></td><td>X is <b>Berg's</b> finding.</td></tr>
        <tr><td><i>Kaplan agrees with Ward that X, but insists Y.</i></td><td>X = <b>both</b>; Y = <b>Kaplan</b> only.</td></tr>
        <tr><td><i>Unlike Svensson, Okafor included children. She found X.</i></td><td><i>She</i> = <b>Okafor</b>.</td></tr>
      </table>` }
  ],
  sets: [
    { id: "feat-a", title: "Drill A · Whose idea is it?", instr: "Read each extract and choose the correct person.",
      items: [
        { t: "ch", ctx: "Dr Lee's results were later challenged by Professor Hart, who argued that the sample was too small.", q: "Who criticised the size of the study?", o: [["A","Dr Lee"],["B","Professor Hart"]], a: "B", why: "Hart <i>argued that the sample was too small</i>." },
        { t: "ch", ctx: "Morgan rejected Patel's claim that diet has little effect on sleep.", q: "Who believes that diet has little effect on sleep?", o: [["A","Morgan"],["B","Patel"]], a: "B", why: "It is <i>Patel's claim</i>. Morgan rejected it." },
        { t: "ch", ctx: "Unlike Svensson, who studied only adults, Okafor included children in her research. She found that the effect was strongest in the youngest group.", q: "Who found that the effect was strongest in the youngest participants?", o: [["A","Svensson"],["B","Okafor"]], a: "B", why: "<i>She</i> refers to Okafor, the one who included children." },
        { t: "ch", ctx: "Chen's 2015 experiment was repeated by a team in Oslo, led by Berg, which obtained the same results.", q: "Whose work confirmed an earlier finding?", o: [["A","Chen"],["B","Berg"]], a: "B", why: "Berg's team repeated the experiment and got the same results, which confirmed Chen's finding." },
        { t: "ch", ctx: "According to Rossi, the theory first proposed by Adams in 1972 has never been properly tested.", q: "Who developed the original theory?", o: [["A","Rossi"],["B","Adams"]], a: "B", why: "The theory was <i>first proposed by Adams</i>." },
        { t: "ch", ctx: "According to Rossi, the theory first proposed by Adams in 1972 has never been properly tested.", q: "Who claims the theory has not been tested properly?", o: [["A","Rossi"],["B","Adams"]], a: "A", why: "<i>According to Rossi</i>, so the claim belongs to Rossi." },
        { t: "ch", ctx: "Although Kaplan agrees with Ward that the climate played a part, he insists that disease was the main cause of the city's decline.", q: "Who considers disease the most important factor?", o: [["A","Kaplan"],["B","Ward"],["C","both of them"]], a: "A", why: "<i>He</i> = Kaplan insists on disease." },
        { t: "ch", ctx: "Although Kaplan agrees with Ward that the climate played a part, he insists that disease was the main cause of the city's decline.", q: "Who believes that the climate contributed to the decline?", o: [["A","Kaplan"],["B","Ward"],["C","both of them"]], a: "C", why: "Kaplan <i>agrees with Ward</i> about climate, so it is both." },
        { t: "ch", ctx: "The idea that bilingual children learn to read later than others was popular in the 1960s, but Dr Nair's research showed the opposite.", q: "Who showed that bilingualism does not delay reading?", o: [["A","Dr Nair"],["B","researchers in the 1960s"]], a: "A", why: "Nair showed <i>the opposite</i> of the 1960s idea." }
      ] },
    { id: "feat-b", title: "Drill B · Why do we forget?", instr: "Match each statement with the correct person or people, A–E. NB You may use any letter more than once.",
      legend: [["A","Hermann Ebbinghaus"],["B","Jenkins and Dallenbach"],["C","Blake Richards"],["D","Michael Anderson"],["E","Elizabeth Loftus"]],
      text: { title: "Why Do We Forget?", paras: [
        ["A", "Forgetting is usually seen as a failure of memory, but many scientists now believe it plays a useful role. The first systematic study of forgetting was carried out in the 1880s by the German psychologist Hermann Ebbinghaus, who memorised lists of meaningless syllables and tested himself at different intervals. [[5|He found that most of the material was lost within the first day, after which the rate of forgetting slowed considerably.]]"],
        ["B", "For much of the twentieth century, researchers assumed that memories simply fade over time. This view was challenged by John Jenkins and Karl Dallenbach, [[2|whose 1924 experiment showed that people who slept after learning remembered more than those who stayed awake]]. [[7|Their conclusion was that forgetting is caused less by the passage of time than by new experiences interfering with old ones.]]"],
        ["C", "More recently, Blake Richards, a neuroscientist at McGill University, has argued that forgetting is not a flaw at all. [[3|In his view, the brain deliberately removes details so that we can generalise from experience and adapt to a changing world.]] [[8|A memory system that stored everything, Richards suggests, would make decisions harder rather than easier.]]"],
        ["D", "Michael Anderson, based at the University of Cambridge, has focused on whether people can choose to forget. In his laboratory, volunteers who were told to actively suppress certain words later recalled fewer of them. [[4|Anderson believes this ability may help people cope with unpleasant memories, although he stresses that it varies greatly between individuals.]]"],
        ["E", "Not everyone accepts these optimistic interpretations. [[1|Psychologist Elizabeth Loftus has spent decades showing how easily memories can be changed by misleading questions.]] Her work suggests that what people believe they remember may be partly constructed after the event — a finding that has had major consequences for the use of eyewitness evidence in courts."],
        ["F", "Ebbinghaus himself would perhaps not be surprised by any of this. [[6|In his later writing, he noted that the meaningless syllables he had used were very different from the memories of real life]], which are tied to emotions and meaning."]
      ] },
      items: [
        { t: "ch", q: "Memories can be altered by the way people are questioned.", o: ["A","B","C","D","E"], a: "E", ev: 1, why: "Loftus: memories <i>changed by misleading questions</i>." },
        { t: "ch", q: "Sleep after learning helps people to retain information.", o: ["A","B","C","D","E"], a: "B", ev: 2, why: "Jenkins and Dallenbach: people who slept remembered more." },
        { t: "ch", q: "Forgetting helps us to deal with new situations.", o: ["A","B","C","D","E"], a: "C", ev: 3, why: "Richards: we forget details so that we can <i>adapt to a changing world</i>." },
        { t: "ch", q: "The ability to forget deliberately differs from person to person.", o: ["A","B","C","D","E"], a: "D", ev: 4, why: "Anderson: <i>it varies greatly between individuals</i>." },
        { t: "ch", q: "Memory loss is fastest shortly after learning.", o: ["A","B","C","D","E"], a: "A", ev: 5, why: "Ebbinghaus: most was lost in the first day, then forgetting slowed." },
        { t: "ch", q: "The material used in early research did not reflect everyday memory.", o: ["A","B","C","D","E"], a: "A", ev: 6, why: "Ebbinghaus again, this time in paragraph F. That's why you must find <b>every</b> mention of a name." },
        { t: "ch", q: "Forgetting is caused more by later experiences than by time.", o: ["A","B","C","D","E"], a: "B", ev: 7, why: "Jenkins and Dallenbach: <i>less by the passage of time than by new experiences</i>. B is used twice." },
        { t: "ch", q: "Remembering everything would make it more difficult to make choices.", o: ["A","B","C","D","E"], a: "C", ev: 8, why: "Richards: storing everything would make decisions <i>harder</i>." }
      ] }
  ]
},
/* ───────────────────────── 7. SENTENCE ENDINGS ───────────────────────── */
{
  id: "endings", num: "07", title: "Matching Sentence Endings", tag: "Finish the idea",
  short: "Join the first half of a sentence to the correct ending.",
  learn: [
    { h: "What you have to do", html: `
      <p>You get sentence beginnings and a list of endings, with <b>more endings than beginnings</b>. Join them so the full sentence matches the text.</p>
      <p>The beginnings follow the <b>order of the text</b>, which helps you find them.</p>` },
    { h: "Method", html: `
      <ol class="steps">
        <li>Find the key words of the <b>beginning</b> in the text.</li>
        <li>Read the sentence and <b>predict</b> the ending in your own words.</li>
        <li>Find the ending that matches your prediction.</li>
        <li>Grammar can help (e.g. <i>because</i> + a clause, <i>can</i> + a base verb), but the <b>meaning</b> decides. Several endings will fit the grammar.</li>
      </ol>
      <p class="tip">Distractors often mention things from the text, but they are connected to the wrong subject.</p>` }
  ],
  sets: [
    { id: "end-a", title: "Drill · Desert plants", instr: "Complete each sentence with the correct ending, A–H.",
      legend: [["A","remain inactive in the soil for long periods."],["B","store water in their thick leaves."],["C","protect them from thirsty animals."],["D","flower in the same month every year."],["E","less water is lost when the air is cool."],["F","photosynthesis is impossible during the day."],["G","obtain water from deep underground."],["H","both gather and conserve water."]],
      text: { title: "Surviving the Desert", paras: [
        ["", "Cacti are perhaps the best-known desert plants, but they are only one of many groups that have adapted to extreme dryness. [[5|Most desert plants share a single challenge: they must collect as much water as possible while losing as little as they can.]]"],
        ["", "Cacti solve the second part of this problem by having no true leaves. Their spines, which are modified leaves, lose almost no water, and [[1|they also provide shade and protect the plant from animals looking for moisture]]."],
        ["", "[[2|Many desert plants open their pores, or stomata, only at night, when the air is cooler and less water evaporates.]] They store carbon dioxide overnight and use it for photosynthesis during the day."],
        ["", "Some species avoid the driest months altogether. [[3|Desert wildflowers can survive for years as seeds in the soil, germinating only after heavy rain]] and completing their life cycle in a few weeks."],
        ["", "Other plants rely on extremely long roots. [[4|The roots of the mesquite tree have been found more than 50 metres below the surface, where they reach underground water.]]"]
      ] },
      items: [
        { t: "ch", q: "Cacti have spines that", o: ["A","B","C","D","E","F","G","H"], a: "C", ev: 1, why: "Spines protect the plant <i>from animals looking for moisture</i>. B is wrong: cacti have no true leaves." },
        { t: "ch", q: "Many desert plants open their stomata at night because", o: ["A","B","C","D","E","F","G","H"], a: "E", ev: 2, why: "The air is cooler and less water evaporates. F is a trap: photosynthesis happens during the day." },
        { t: "ch", q: "Desert wildflowers can", o: ["A","B","C","D","E","F","G","H"], a: "A", ev: 3, why: "They survive for years as seeds: inactive for long periods. D is wrong: they grow only after heavy rain, not in a fixed month." },
        { t: "ch", q: "The mesquite tree is able to", o: ["A","B","C","D","E","F","G","H"], a: "G", ev: 4, why: "Its roots reach underground water more than 50 m down." },
        { t: "ch", q: "Most desert plants have to", o: ["A","B","C","D","E","F","G","H"], a: "H", ev: 5, why: "Collect as much water as possible = gather; lose as little as possible = conserve." }
      ] }
  ]
},
/* ───────────────────────── 8. SENTENCE COMPLETION ───────────────────────── */
{
  id: "sentence", num: "08", title: "Sentence Completion", tag: "Words from text",
  short: "Fill the gap with words copied from the passage. Watch the word limit.",
  learn: [
    { h: "What you have to do", html: `
      <p>Complete sentences with words <b>taken from the text</b>. The instructions give a <b>word limit</b>:</p>
      <div class="big-q">NO MORE THAN TWO WORDS AND/OR A NUMBER</div>
      <ul class="facts">
        <li>That means 1 or 2 words, or a number, or a word + a number. If you write 3 words, it's <b>wrong</b>, even if the answer is "in there".</li>
        <li>Hyphenated words (<i>well-known</i>) count as one word. A number written in figures (<i>130</i>) counts as one.</li>
        <li>Copy the words <b>exactly</b>. Don't change the word form, and check your spelling.</li>
        <li>The questions follow the order of the text.</li>
      </ul>` },
    { h: "Method", html: `
      <ol class="steps">
        <li>Read the sentence and <b>predict</b> the type of word: noun? number? adjective? plural?</li>
        <li>Find the place in the text using the key words.</li>
        <li>Copy the exact words and re-read the whole sentence. Is it grammatical? Does it make sense?</li>
      </ol>
      <p class="tip">Gap after <i>a/an</i> → singular noun. After <i>the number of</i> → plural noun. After <i>by</i> + year → a year.</p>` }
  ],
  sets: [
    { id: "sent-a", title: "Drill · The Great Stink", instr: "Complete the sentences. Choose NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage for each answer.", lim: 3,
      text: { title: "The Great Stink of 1858", paras: [
        ["", "In the summer of 1858, [[1|an unusually hot spell]] turned the River Thames in London into an open sewer. For decades, the city's waste had flowed directly into the river, and as temperatures rose the smell became so powerful that the period became known as the Great Stink."],
        ["", "At the time, [[2|many doctors believed that diseases such as cholera were spread by 'miasma', or bad air]]. Although this theory was wrong — [[3|cholera is in fact spread through contaminated water]] — it had a useful effect: [[4|politicians, who could smell the river from the Houses of Parliament]], were finally persuaded to act."],
        ["", "Within weeks, Parliament approved funding for a new sewer system designed by the engineer Joseph Bazalgette. [[5|His plan involved building around 130 kilometres of large brick sewers]] that would carry waste east, away from the city centre. [[6|Bazalgette deliberately made the pipes twice as wide as his calculations required, predicting correctly that London's population would continue to grow.]]"],
        ["", "[[7|The system was largely complete by 1875.]] Cholera outbreaks in the areas it served stopped, and parts of Bazalgette's network are still in use today."]
      ] },
      items: [
        { t: "gap", q: "The problem was made worse by an unusually ___ in the summer of 1858.", a: ["hot spell"], ev: 1, why: "<i>an unusually hot spell</i>. The gap needs a noun phrase after <i>an unusually</i>." },
        { t: "gap", q: "Many doctors thought that cholera was carried by ___.", a: ["miasma","bad air","miasma or bad air"], ev: 2, why: "<i>spread by 'miasma', or bad air</i>. Either form is accepted." },
        { t: "gap", q: "In reality, cholera is transmitted through ___.", a: ["contaminated water"], ev: 3, why: "Transmitted = spread." },
        { t: "gap", q: "Politicians took action because they could smell the river from the ___.", a: ["houses of parliament"], ev: 4, why: "<i>Houses of Parliament</i> is 3 words, and <i>the</i> is already in the sentence." },
        { t: "gap", q: "Bazalgette's network included about ___ of brick sewers.", a: ["130 kilometres","130 kilometers","130 km","130km"], ev: 5, why: "<i>around 130 kilometres</i>: a number + a word = within the limit." },
        { t: "gap", q: "The pipes were made larger than necessary because Bazalgette expected the city's ___ to increase.", a: ["population"], ev: 6, why: "<i>London's population would continue to grow</i>. <i>City's</i> is already in the sentence, so you only need <i>population</i>." },
        { t: "gap", q: "Most of the new system had been finished by ___.", a: ["1875"], ev: 7, why: "Largely complete = most of it was finished." }
      ] }
  ]
},
/* ───────────────────────── 9. SUMMARY / NOTES / TABLE ───────────────────────── */
{
  id: "summary", num: "09", title: "Summary, Notes & Table Completion", tag: "Fill the gaps",
  short: "Complete a summary from a word box, or notes and tables with words from the text.",
  learn: [
    { h: "Two versions", html: `
      <div class="two">
        <div class="card-in"><h4>Words from the passage</h4><p>Same rules as sentence completion: copy exact words and keep to the word limit.</p></div>
        <div class="card-in"><h4>Choose from a box (A–J)</h4><p>The words in the box are often <b>synonyms</b>, not the words from the text. There are more words than gaps.</p></div>
      </div>
      <p>A summary usually covers <b>one part</b> of the text, not all of it. Inside that part, the answers are normally in order.</p>` },
    { h: "Method", html: `
      <ol class="steps">
        <li>Read the <b>title</b> and the <b>whole summary</b> first to get the idea.</li>
        <li>Find which part of the passage it summarises.</li>
        <li>For each gap, predict the word type. With a box, grammar quickly removes options: <i>a</i> + noun, <i>more</i> + adjective, plural verbs…</li>
        <li>For <b>tables and notes</b>, use the column and row headings. They tell you exactly what kind of information is missing.</li>
      </ol>` }
  ],
  sets: [
    { id: "sum-a", title: "Drill A · Summary with a word box", instr: "Complete the summary using the list of words, A–J.",
      legend: [["A","bitter"],["B","sweet"],["C","currency"],["D","medicine"],["E","rich"],["F","poor"],["G","nineteenth"],["H","eighteenth"],["I","cheaper"],["J","preferred"]],
      text: { title: "Chocolate's Journey", paras: [
        ["", "The cacao tree is native to the rainforests of Central and South America, [[1|where its seeds were used to make a bitter drink at least 3,000 years ago]]. [[2|The Aztecs valued the seeds so highly that they used them as money.]]"],
        ["", "Spanish explorers brought cacao to Europe in the sixteenth century. [[3|At first the drink was enjoyed only by wealthy people]], and it was usually sweetened with sugar and flavoured with cinnamon."],
        ["", "[[4|Solid chocolate did not appear until 1847]], when a British company found a way to mix cocoa powder, sugar and cocoa butter into a paste that could be pressed into a mould. [[5|In 1875 a Swiss manufacturer added milk powder, creating milk chocolate, which soon became more popular than the dark variety.]]"]
      ] },
      items: [
        { t: "ch", q: "Cacao seeds were first used in the Americas to produce a ___ drink.", o: ["A","B","C","D","E","F","G","H","I","J"], a: "A", ev: 1, why: "<i>a bitter drink</i>. <b>B</b> (sweet) is a trap: sugar was added later, in Europe." },
        { t: "ch", q: "The Aztecs even used the seeds as a form of ___.", o: ["A","B","C","D","E","F","G","H","I","J"], a: "C", ev: 2, why: "Money = currency." },
        { t: "ch", q: "In Europe, the drink was at first a luxury for the ___.", o: ["A","B","C","D","E","F","G","H","I","J"], a: "E", ev: 3, why: "Wealthy people = the rich." },
        { t: "ch", q: "Solid chocolate was invented in Britain in the ___ century.", o: ["A","B","C","D","E","F","G","H","I","J"], a: "G", ev: 4, why: "1847 belongs to the nineteenth century (the 1800s)." },
        { t: "ch", q: "Later, milk chocolate quickly became the ___ type.", o: ["A","B","C","D","E","F","G","H","I","J"], a: "J", ev: 5, why: "More popular than dark = preferred. <i>Cheaper</i> is not mentioned." }
      ] },
    { id: "sum-b", title: "Drill B · Table completion", instr: "Complete the table. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.", lim: 1,
      table: { head: ["Bridge","Opened","Notable feature","Other information"], rows: [
        ["Golden Gate","{1}","its colour can be seen in the {2}","official colour name: International Orange"],
        ["Sydney Harbour","1932","its nickname comes from its {3} design","carries eight traffic lanes and two {4} lines"],
        ["Millau Viaduct","2004","the world's {5} bridge","built to reduce traffic in Millau during the {6} holidays"]
      ] },
      text: { title: "Three Famous Bridges", paras: [
        ["", "[[1|The Golden Gate Bridge in San Francisco opened in 1937.]] Its famous orange colour, officially called 'International Orange', was chosen partly because [[2|it remains visible in the fog that often covers the bay]]."],
        ["", "Sydney Harbour Bridge, completed in 1932, [[3|is nicknamed 'the Coathanger' because of its arch-based design]]. It is still the widest long-span bridge in the world, [[4|carrying eight traffic lanes, two railway lines, a footpath and a cycleway]]."],
        ["", "The Millau Viaduct in southern France, opened in 2004, [[5|is the tallest bridge in the world]]: one of its supporting towers is higher than the Eiffel Tower. [[6|It was built to reduce traffic jams in the town of Millau during the summer holidays.]]"]
      ] },
      items: [
        { t: "gap", q: "Golden Gate opened in: ___", a: ["1937"], ev: 1, why: "Opened in 1937." },
        { t: "gap", q: "Its colour can be seen in the ___", a: ["fog"], ev: 2, why: "Visible in the fog." },
        { t: "gap", q: "Sydney's nickname comes from its ___ design", a: ["arch","arch-based"], ev: 3, why: "<i>arch-based design</i>. A hyphenated word counts as one word, so both answers are accepted." },
        { t: "gap", q: "Carries eight traffic lanes and two ___ lines", a: ["railway"], ev: 4, why: "two railway lines" },
        { t: "gap", q: "Millau is the world's ___ bridge", a: ["tallest"], ev: 5, why: "the tallest bridge in the world" },
        { t: "gap", q: "Built to reduce traffic during the ___ holidays", a: ["summer"], ev: 6, why: "during the summer holidays" }
      ] }
  ]
},
/* ───────────────────────── 10. DIAGRAM & FLOW-CHART ───────────────────────── */
{
  id: "diagram", num: "10", title: "Diagram & Flow-chart Completion", tag: "Processes",
  short: "Label a diagram or complete the steps of a process with words from the text.",
  learn: [
    { h: "What you have to do", html: `
      <ul class="facts">
        <li><b>Diagram:</b> label the parts of a machine, a building or a natural object.</li>
        <li><b>Flow-chart:</b> complete the stages of a process, in order.</li>
        <li>Words come from the text and there is a word limit.</li>
        <li>The information is usually in <b>one or two paragraphs</b> full of description.</li>
      </ul>` },
    { h: "Method", html: `
      <ol class="steps">
        <li>Study the picture first. What is it? Which parts are already labelled? Those labels are your <b>anchors</b> in the text.</li>
        <li>Find the descriptive paragraph and follow it with your finger along the picture.</li>
        <li>Watch place words: <i>above, below, at the base, inside, next to, at the lower edge</i>.</li>
        <li>For flow-charts, look for sequence words: <i>first, then, as… , once, from there, finally</i>. Gaps often need a <b>verb</b> or a <b>noun</b>.</li>
      </ol>` }
  ],
  sets: [
    { id: "diag-a", title: "Drill · The solar still", instr: "Label the diagram and complete the flow-chart. Choose NO MORE THAN TWO WORDS from the passage for each answer.", lim: 2, diagram: "still",
      text: { title: "How a Solar Still Works", paras: [
        ["", "A solar still is a simple device that uses the sun's heat to produce clean drinking water from dirty or salty water. It is especially useful in desert regions and on small boats."],
        ["", "[[2|The most basic design consists of a shallow black basin, which holds the dirty water.]] The black colour helps the basin absorb as much heat from the sun as possible. [[1|The basin is covered by a sloping sheet of glass]], which allows sunlight in but keeps the warm air trapped inside."],
        ["", "[[5|As the water in the basin heats up, it evaporates, leaving salt and other impurities behind.]] [[6|The water vapour rises until it reaches the cooler glass, where it condenses into small droplets.]] Because the glass is angled, [[3|these droplets run down its inner surface and drip into a narrow channel at the lower edge]]. [[4|From there, the clean water flows through a pipe into a collection bottle.]]"]
      ] },
      items: [
        { t: "gap", q: "Label 1 (the sloping cover): ___", a: ["glass","sheet of glass","glass sheet","sloping glass"], ev: 1, why: "A sloping sheet of <i>glass</i>." },
        { t: "gap", q: "Label 2 (holds the dirty water): ___", a: ["basin","black basin","shallow basin"], ev: 2, why: "A shallow black <i>basin</i>." },
        { t: "gap", q: "Label 3 (at the lower edge): ___", a: ["channel","narrow channel"], ev: 3, why: "A narrow <i>channel</i> at the lower edge." },
        { t: "gap", q: "Label 4 (where clean water is stored): ___", a: ["collection bottle","bottle"], ev: 4, why: "A <i>collection bottle</i>." },
        { t: "gap", q: "Flow-chart: The sun heats the dirty water and it ___, leaving salt behind.", a: ["evaporates"], ev: 5, why: "The gap needs a verb in the present simple: <i>evaporates</i>." },
        { t: "gap", q: "Flow-chart: On the cooler glass, the vapour ___ into droplets.", a: ["condenses"], ev: 6, why: "<i>condenses into small droplets</i>" }
      ] }
  ]
},
/* ───────────────────────── 11. SHORT ANSWER ───────────────────────── */
{
  id: "short", num: "11", title: "Short-answer Questions", tag: "Wh- questions",
  short: "Answer questions with a few words from the text.",
  learn: [
    { h: "What you have to do", html: `
      <p>Answer <i>wh-</i> questions with words from the passage, within the word limit. Write <b>only the answer</b>, not a sentence.</p>
      <table class="tbl">
        <tr><th>Question word</th><th>Look for</th></tr>
        <tr><td>When / In which year</td><td>a date, year, period</td></tr>
        <tr><td>How many / How much / How long</td><td>a number + unit</td></tr>
        <tr><td>Where</td><td>a place</td></tr>
        <tr><td>Who</td><td>a person or group</td></tr>
        <tr><td>What / Which</td><td>a thing (noun)</td></tr>
      </table>` },
    { h: "Method", html: `
      <ol class="steps">
        <li>Underline the question word: it tells you <b>what type</b> of answer to look for.</li>
        <li>Scan using key words from the question. The answers are in text order.</li>
        <li>Copy the shortest correct answer. Fewer words = less risk.</li>
      </ol>` }
  ],
  sets: [
    { id: "short-a", title: "Drill · Kon-Tiki", instr: "Answer the questions. Choose NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage for each answer.", lim: 3,
      text: { title: "The Voyage of the Kon-Tiki", paras: [
        ["", "In 1947 [[1|the Norwegian explorer Thor Heyerdahl]] set out to prove that people from South America could have reached the islands of Polynesia in prehistoric times. Most experts at the time insisted that the islands had been settled only from Asia."],
        ["", "To test his idea, [[2|Heyerdahl and a crew of five]] [[3|built a raft using balsa wood, a light material that floats extremely well]], together with ropes made of hemp. They deliberately used no modern materials such as nails or wire. The raft was named Kon-Tiki, after an ancient sun god."],
        ["", "The crew left Peru in April and drifted west with the ocean currents. [[4|Their diet consisted mainly of fish they caught on the way]], supplemented by coconuts and sweet potatoes they had brought with them. [[5|After 101 days]] and almost 7,000 kilometres, [[6|the raft crashed into a reef near the island of Raroia]]."],
        ["", "The voyage made Heyerdahl famous, but it did not settle the argument. [[7|Most researchers still believe that Polynesia was first settled by people from Asia]], although DNA studies suggest there was some contact with South America around 800 years ago."]
      ] },
      items: [
        { t: "gap", q: "What nationality was Heyerdahl?", a: ["norwegian"], ev: 1, why: "the Norwegian explorer" },
        { t: "gap", q: "How many crew members sailed with Heyerdahl?", a: ["five","5"], ev: 2, why: "a crew of five" },
        { t: "gap", q: "What type of wood was the raft made from?", a: ["balsa","balsa wood"], ev: 3, why: "balsa wood" },
        { t: "gap", q: "What did the crew mainly eat during the voyage?", a: ["fish"], ev: 4, why: "Their diet consisted mainly of fish." },
        { t: "gap", q: "How long did the voyage last?", a: ["101 days"], ev: 5, why: "After 101 days" },
        { t: "gap", q: "What did the raft hit at the end of the journey?", a: ["a reef","reef","reef near raroia"], ev: 6, why: "crashed into a reef. The shortest answer is safest." },
        { t: "gap", q: "According to most researchers, where did Polynesia's first settlers come from?", a: ["asia"], ev: 7, why: "first settled by people from Asia" }
      ] }
  ]
}
];
