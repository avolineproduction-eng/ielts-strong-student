// IELTS Reading Lab — three full passages, 40 questions (like a real Academic test)
// [[n|...]] marks the evidence for question n.
const TESTS = [
/* ───────────────────────── PASSAGE 1 ───────────────────────── */
{
  id: "p1", num: 1, title: "Two Wheels: A Short History of the Bicycle", level: "Easier",
  text: { title: "Two Wheels: A Short History of the Bicycle", paras: [
    ["A", "In June 1817, a German civil servant named Karl Drais rode a strange wooden machine for about fourteen kilometres along a road near the city of Mannheim. His 'running machine', as he called it, had two wheels in a line, a seat and a handle for steering, but no pedals: the rider pushed it forward with his feet, as a child does on a modern balance bike. [[1|The journey took him a little under an hour, considerably faster than walking.]]"],
    ["B", "Some historians have suggested that Drais was inspired by a crisis. In 1815 a huge volcanic eruption in Indonesia sent so much ash into the atmosphere that the following year became known in Europe as 'the year without a summer'. Crops failed, the price of oats rose sharply and many horses died or were slaughtered. A machine that could replace the horse for short journeys would therefore have been extremely welcome. Attractive as this theory is, however, [[2|there is no direct evidence in Drais's own writing that the shortage of horses was his motivation]]."],
    ["C", "The running machine was briefly fashionable among wealthy young men in Germany, France and Britain, but the craze soon faded. Riders were often criticised for using pavements, and [[3|several cities, including Milan and London, introduced bans]]. [[4|It was not until the 1860s that French mechanics attached pedals directly to the front wheel, creating the velocipede.]] [[7|Because it had an iron frame and wooden wheels with iron tyres, the ride was so uncomfortable on cobbled streets that English speakers gave it the nickname 'boneshaker'.]]"],
    ["D", "Since each turn of the pedals produced only one turn of the front wheel, the only way to go faster was to make that wheel larger. By the 1870s this had led to the high-wheeler, later known in Britain as the penny-farthing, whose front wheel could be up to one and a half metres in diameter. It was fast, but it was also dangerous. The rider sat almost directly above the front wheel, and [[8|hitting a stone could throw him forward over the handlebars — an accident so common that it was given its own name, 'taking a header']]. [[5|As a result, cycling became a sport mainly for athletic young men willing to take risks.]]"],
    ["E", "The design that solved this problem appeared in 1885. [[9|John Kemp Starley's Rover had two wheels of similar size and a chain that transferred power from the pedals to the rear wheel.]] Because the rider sat lower and further back, falls were far less serious, and the machine was soon marketed as the 'safety bicycle'. [[6|Three years later, a Scottish vet working in Belfast, John Boyd Dunlop, developed an air-filled rubber tyre to make his son's tricycle more comfortable.]] Combined with Starley's frame, it produced a machine that is recognisably the bicycle we ride today."],
    ["F", "The 1890s brought a genuine bicycle boom. [[10|Mass production lowered prices]], and for the first time ordinary workers could afford a means of transport that allowed them to live further from factories and to explore the countryside at weekends. The effect on women was particularly significant. [[11|Long skirts were impractical on a bicycle, and the popularity of cycling helped to make lighter, looser clothing socially acceptable.]] Many campaigners for women's rights saw the bicycle as a symbol of independence."],
    ["G", "Today there are thought to be over a billion bicycles in the world. [[12|In some countries, notably the Netherlands and Denmark, cycling has remained a normal part of daily life, supported by networks of separate cycle lanes.]] Elsewhere, interest has revived since the early 2000s, encouraged by concerns about traffic, pollution and health — and, more recently, [[13|by the spread of electric bicycles, which make longer and hillier journeys possible for riders of all ages]]."]
  ] },
  groups: [
    { range: "1–6", instr: "Do the following statements agree with the information given in the passage? Choose TRUE, FALSE or NOT GIVEN.", type: "tfng", items: [
      { t: "ch", q: "Drais's machine allowed him to travel more quickly than he could on foot.", o: TFNG, a: "TRUE", why: "<i>considerably faster than walking</i>" },
      { t: "ch", q: "Drais wrote that the lack of horses encouraged him to build his machine.", o: TFNG, a: "FALSE", why: "There is <i>no direct evidence in Drais's own writing</i>, so he did not write that. The horse story is only historians' theory." },
      { t: "ch", q: "The running machine was banned in some cities.", o: TFNG, a: "TRUE", why: "Several cities introduced bans." },
      { t: "ch", q: "The velocipede was more expensive than the running machine.", o: TFNG, a: "NOT GIVEN", why: "Paragraph C describes how the velocipede was made, but nothing about price. This is a comparison trap." },
      { t: "ch", q: "The penny-farthing was popular with riders of all ages.", o: TFNG, a: "FALSE", why: "It was mainly for <i>athletic young men</i>." },
      { t: "ch", q: "Dunlop sold his tyre invention to Starley's company.", o: TFNG, a: "NOT GIVEN", why: "Dunlop's tyre and Starley's frame were <i>combined</i>, but no sale or business deal is mentioned." }
    ] },
    { range: "7–10", instr: "Complete the sentences. Choose NO MORE THAN THREE WORDS from the passage for each answer.", type: "sentence", lim: 3, items: [
      { t: "gap", q: "English speakers called the velocipede the '___' because riding it was so uncomfortable.", a: ["boneshaker","bone shaker","bone-shaker"], why: "the nickname 'boneshaker'" },
      { t: "gap", q: "Riders thrown over the handlebars of a high-wheeler were said to be '___'.", a: ["taking a header"], why: "'taking a header'. That's exactly 3 words." },
      { t: "gap", q: "On the Rover, a ___ carried power to the back wheel.", a: ["chain"], why: "a chain that transferred power… to the rear wheel" },
      { t: "gap", q: "In the 1890s, ___ made bicycles cheaper.", a: ["mass production"], why: "Mass production lowered prices." }
    ] },
    { range: "11–13", instr: "Answer the questions. Choose NO MORE THAN THREE WORDS from the passage for each answer.", type: "short", lim: 3, items: [
      { t: "gap", q: "What kind of clothing did cycling help to make acceptable for women?", a: ["lighter, looser clothing","lighter looser clothing","lighter clothing","looser clothing","lighter, looser","lighter and looser clothing"], why: "lighter, looser clothing" },
      { t: "gap", q: "What helps to support cycling in the Netherlands and Denmark?", a: ["separate cycle lanes","cycle lanes","networks of cycle lanes"], why: "networks of separate cycle lanes. Write <i>separate cycle lanes</i> to stay within 3 words." },
      { t: "gap", q: "What has recently made longer journeys possible for people of all ages?", a: ["electric bicycles","electric bikes"], why: "the spread of electric bicycles" }
    ] }
  ]
},
/* ───────────────────────── PASSAGE 2 ───────────────────────── */
{
  id: "p2", num: 2, title: "Saving the World's Coral Reefs", level: "Medium",
  text: { title: "Saving the World's Coral Reefs", paras: [
    ["A", "Coral reefs cover less than one per cent of the ocean floor, yet they are home to roughly a quarter of all known marine species. They protect coastlines from storms, support fishing industries that feed hundreds of millions of people, and attract tourists worth billions of dollars each year. It is hardly surprising, then, that the rapid decline of reefs around the world has alarmed scientists and governments alike."],
    ["B", "[[14|Despite their rock-like appearance, corals are animals.]] Each coral is made up of thousands of tiny creatures called polyps, which live in partnership with microscopic algae. [[25|The algae live inside the coral's tissue and produce food through photosynthesis, supplying most of the coral's energy]]; in return, the coral provides the algae with shelter. [[14|The algae are also responsible for the bright colours for which reefs are famous.]]"],
    ["C", "[[15|This partnership is extremely sensitive to temperature.]] [[26|When the water becomes just one or two degrees warmer than usual for several weeks, the stressed coral expels its algae and turns white — a process known as bleaching.]] [[27|Bleached coral is not dead, and it can recover if temperatures return to normal quickly.]] If the heat continues, however, the coral starves. Marine biologist Dr Lena Moreau, who has monitored reefs in the Indian Ocean for twenty years, [[20|points out that mass bleaching events were almost unknown before the 1980s. 'What was once a rare disaster,' she says, 'is becoming an ordinary summer.']]"],
    ["D", "[[16|Rising temperatures are not the only threat.]] Pollution from farms carries fertilisers into coastal waters, encouraging the growth of seaweed that competes with coral for space. Overfishing removes the fish that would normally eat this seaweed. [[16|Professor Daniel Okoye, an ecologist who studies Caribbean reefs, argues that these local pressures have been underestimated.]] [[19|In his view, reefs that are free from pollution and overfishing are far more likely to survive a bleaching event, which means that local action can buy valuable time.]]"],
    ["E", "[[17|Other scientists are trying more direct methods.]] In 'coral gardening', small fragments of coral are grown on underwater frames and later attached to damaged reefs. Dr Sara Lindqvist, who leads a restoration project in the Red Sea, has shown that fragments can grow several times faster in nurseries than in the wild. [[21|She admits, however, that gardening is expensive and slow: even large projects restore only a few hectares, while reefs worldwide cover hundreds of thousands of square kilometres.]] [[22|Meanwhile, Dr Kenji Arai is exploring what he calls 'assisted evolution' — selecting and breeding corals that have survived heatwaves, in the hope of producing populations that can tolerate warmer seas.]]"],
    ["F", "[[18|Not everyone is enthusiastic about such technological solutions.]] [[23|Professor Ruth Halden, a climate scientist, warns that they risk giving the impression that the problem can be fixed without reducing greenhouse gas emissions. 'Restoration projects are valuable,' she says, 'but they treat the symptoms rather than the cause.']] Most researchers agree that, without rapid cuts in emissions, even the most heat-resistant corals will eventually struggle. [[24|Okoye, characteristically, remains cautiously optimistic: reefs, he notes, have recovered from disasters before, provided they were given the chance.]]"]
  ] },
  groups: [
    { range: "14–18", instr: "Passage 2 has six paragraphs, A–F. Choose the correct heading for paragraphs B–F from the list of headings below. (Example: Paragraph A → i)", type: "headings",
      legend: [["i","The many values of reefs"],["ii","How heat damages a delicate relationship"],["iii","Growing and breeding new coral"],["iv","A warning against relying on technology"],["v","The biology behind a reef's colour and energy"],["vi","Problems caused closer to home"],["vii","Why tourism is the greatest danger"],["viii","Reefs that have already disappeared"],["ix","A new way of measuring sea temperature"]],
      items: [
        { t: "ch", q: "Paragraph B", o: ["ii","iii","iv","v","vi","vii","viii","ix"], a: "v", why: "Corals are animals that live with algae, which provide energy and colour: the biology." },
        { t: "ch", q: "Paragraph C", o: ["ii","iii","iv","v","vi","vii","viii","ix"], a: "ii", why: "Warm water breaks the coral–algae partnership (bleaching). <b>ix</b> is a word trap: temperature is mentioned, but not how it's measured." },
        { t: "ch", q: "Paragraph D", o: ["ii","iii","iv","v","vi","vii","viii","ix"], a: "vi", why: "Pollution and overfishing are <i>local pressures</i>, problems closer to home." },
        { t: "ch", q: "Paragraph E", o: ["ii","iii","iv","v","vi","vii","viii","ix"], a: "iii", why: "Coral gardening (growing) and assisted evolution (breeding)." },
        { t: "ch", q: "Paragraph F", o: ["ii","iii","iv","v","vi","vii","viii","ix"], a: "iv", why: "Halden warns that technology may distract from cutting emissions." }
      ] },
    { range: "19–24", instr: "Look at the following statements and the list of researchers below. Match each statement with the correct researcher, A–E. NB You may use any letter more than once.", type: "features",
      legend: [["A","Lena Moreau"],["B","Daniel Okoye"],["C","Sara Lindqvist"],["D","Kenji Arai"],["E","Ruth Halden"]],
      items: [
        { t: "ch", q: "Reducing local threats can give reefs more time.", o: ["A","B","C","D","E"], a: "B", why: "Okoye: local action can <i>buy valuable time</i>." },
        { t: "ch", q: "Bleaching has become far more frequent in recent decades.", o: ["A","B","C","D","E"], a: "A", why: "Moreau: almost unknown before the 1980s, now <i>an ordinary summer</i>." },
        { t: "ch", q: "A current method cannot be carried out on a large enough scale.", o: ["A","B","C","D","E"], a: "C", why: "Lindqvist: gardening restores only a few hectares, while reefs cover hundreds of thousands of km²." },
        { t: "ch", q: "Corals that survive high temperatures could be used to create tougher populations.", o: ["A","B","C","D","E"], a: "D", why: "Arai: breeding survivors of heatwaves = assisted evolution." },
        { t: "ch", q: "Some solutions may distract attention from the main cause of the problem.", o: ["A","B","C","D","E"], a: "E", why: "Halden: they <i>treat the symptoms rather than the cause</i>." },
        { t: "ch", q: "Reefs have a history of recovering from damage.", o: ["A","B","C","D","E"], a: "B", why: "Okoye again, at the end of paragraph F: <i>reefs have recovered from disasters before</i>. Did you find his second mention?" }
      ] },
    { range: "25–27", instr: "Complete the summary using the list of words, A–H, below.", type: "summary",
      legend: [["A","shelter"],["B","energy"],["C","white"],["D","dead"],["E","slowly"],["F","soon"],["G","colourful"],["H","protection"]],
      items: [
        { t: "ch", q: "Corals depend on algae living inside them, which provide most of the coral's ___.", o: ["A","B","C","D","E","F","G","H"], a: "B", why: "supplying most of the coral's energy. <b>A</b> (shelter) is what the coral gives the algae." },
        { t: "ch", q: "If the sea stays too warm for several weeks, the coral loses its algae and becomes ___.", o: ["A","B","C","D","E","F","G","H"], a: "C", why: "turns white" },
        { t: "ch", q: "Such coral can survive if normal temperatures return ___; otherwise it starves.", o: ["A","B","C","D","E","F","G","H"], a: "F", why: "if temperatures return to normal quickly = soon. <b>D</b> is a trap: bleached coral is <i>not dead</i>." }
      ] }
  ]
},
/* ───────────────────────── PASSAGE 3 ───────────────────────── */
{
  id: "p3", num: 3, title: "The Paradox of Choice", level: "Harder",
  text: { title: "The Paradox of Choice", paras: [
    ["A", "Modern consumers are faced with an extraordinary range of options. A typical large supermarket may stock more than 30,000 different products, and online shops offer millions. It is commonly assumed that this abundance is a good thing: the more choices people have, the more likely they are to find exactly what they want. Over the past twenty-five years, however, psychologists have begun to question whether more choice really makes us happier — and the answers have turned out to be more complicated than either side expected."],
    ["B", "The idea that people do not always look for the best option is older than the current debate. [[36|In the 1950s, the economist and psychologist Herbert Simon argued that real decision-makers lack the time and information to compare every possibility.]] Instead, he suggested, they search until they find something that is 'good enough' and then stop — a strategy he called 'satisficing', a combination of 'satisfy' and 'suffice'. [[28|Simon saw this not as a weakness but as a sensible response to the limits of the human mind, and I believe he was right to do so.]]"],
    ["C", "The study that brought the subject to public attention was carried out in 2000 by Sheena Iyengar and Mark Lepper. On different days, shoppers in a Californian supermarket were offered a tasting stall with either 24 or 6 varieties of jam. [[35|The larger display attracted more visitors, but only about three per cent of them went on to buy a jar, compared with around thirty per cent of those who saw the smaller selection.]] [[37|Iyengar and Lepper concluded that too much choice can discourage people from choosing at all.]]"],
    ["D", "The jam study was enthusiastically taken up by the psychologist Barry Schwartz, whose 2004 book The Paradox of Choice argued that an excess of options leads not only to inaction but to anxiety and regret. Schwartz distinguished between 'maximisers', who try to make the best possible choice, and 'satisficers', who are content with an option that meets their standards. [[33|According to his research, maximisers often achieve objectively better outcomes — a higher starting salary, for instance — yet feel less satisfied with them, because they keep thinking about the alternatives they rejected.]]"],
    ["E", "It is easy to see why this argument proved so popular. Most of us have stood in front of a shelf of nearly identical products and felt mildly overwhelmed. [[29|Yet the evidence is less solid than the book's success might suggest.]] [[39|In 2010 a team led by Benjamin Scheibehenne combined the results of fifty experiments on the subject and found that, on average, the size of the effect was close to zero.]] In some studies more choice reduced satisfaction, in others it increased it, and in many it made no difference at all."],
    ["F", "[[30|Scheibehenne did not conclude that choice overload is a myth.]] [[34|Rather, his analysis suggests that it occurs only under particular conditions: when people do not have clear preferences, when the options are difficult to compare, or when they must decide quickly.]] [[38|Someone who already knows exactly which jam they like is unlikely to be troubled by twenty alternatives.]] [[31|In my view, this is the most useful lesson of the whole debate. The question is not whether choice is good or bad, but how choices are presented.]]"],
    ["G", "Some businesses have already drawn this conclusion. Rather than reducing their range, many online retailers now organise products into clear categories, offer filters, or recommend a small number of popular items. [[32|Whether such methods genuinely help customers or simply steer them towards products that are more profitable for the seller is, of course, another matter]] — and one that deserves closer study than it has so far received."]
  ] },
  groups: [
    { range: "28–32", instr: "Do the following statements agree with the claims of the writer? Choose YES, NO or NOT GIVEN.", type: "ynng", items: [
      { t: "ch", q: "Simon was correct to regard satisficing as a reasonable strategy.", o: YNNG, a: "YES", why: "<i>I believe he was right to do so.</i>" },
      { t: "ch", q: "The popularity of Schwartz's book reflects how strong the evidence for his argument is.", o: YNNG, a: "NO", why: "<i>The evidence is less solid than the book's success might suggest.</i>" },
      { t: "ch", q: "Choice overload never really happens.", o: YNNG, a: "NO", why: "It is <i>not a myth</i>: it happens under particular conditions, and the writer accepts this." },
      { t: "ch", q: "The way options are displayed matters more than how many there are.", o: YNNG, a: "YES", why: "<i>The question is not whether choice is good or bad, but how choices are presented.</i>" },
      { t: "ch", q: "Online retailers' recommendation methods mainly benefit the sellers.", o: YNNG, a: "NOT GIVEN", why: "The writer says this is <i>another matter</i> that needs more study and does not give a view." }
    ] },
    { range: "33–36", instr: "Look at the following statements and the list of researchers below. Match each statement with the correct researcher or researchers, A–D.", type: "features",
      legend: [["A","Herbert Simon"],["B","Sheena Iyengar and Mark Lepper"],["C","Barry Schwartz"],["D","Benjamin Scheibehenne"]],
      items: [
        { t: "ch", q: "People who aim for the best result may end up less happy with it.", o: ["A","B","C","D"], a: "C", why: "Schwartz: maximisers get better outcomes but feel less satisfied." },
        { t: "ch", q: "Whether choice overload occurs depends on the circumstances of the decision.", o: ["A","B","C","D"], a: "D", why: "Scheibehenne: it occurs <i>only under particular conditions</i>." },
        { t: "ch", q: "A wide selection attracted interest but led to fewer purchases.", o: ["A","B","C","D"], a: "B", why: "Iyengar and Lepper: more visitors at 24 jams, but only 3% bought." },
        { t: "ch", q: "People rarely have enough time or knowledge to examine every option.", o: ["A","B","C","D"], a: "A", why: "Simon: decision-makers <i>lack the time and information to compare every possibility</i>." }
      ] },
    { range: "37–38", instr: "Complete each sentence with the correct ending, A–E.", type: "endings",
      legend: [["A","are not usually affected by a large number of options."],["B","always choose the most popular product."],["C","were less likely to buy anything."],["D","tend to earn lower salaries."],["E","prefer shopping online."]],
      items: [
        { t: "ch", q: "Shoppers who saw the larger display of jam", o: ["A","B","C","D","E"], a: "C", why: "3% bought from the large display vs 30% from the small one." },
        { t: "ch", q: "People with clear preferences", o: ["A","B","C","D","E"], a: "A", why: "Someone who knows which jam they like is <i>unlikely to be troubled</i> by many alternatives." }
      ] },
    { range: "39–40", instr: "Choose the correct letter, A, B, C or D.", type: "mcq", items: [
      { t: "ch", q: "What did Scheibehenne's 2010 analysis find?", o: [["A","Most studies showed clear evidence of choice overload."],["B","On average, the effect of the number of options was very small."],["C","More choice always increases satisfaction."],["D","The jam study had been badly designed."]], a: "B", why: "The size of the effect was <i>close to zero</i> on average. C is too extreme; A and D are not stated." },
      { t: "ch", q: "What is the writer's main purpose in the passage?", o: [["A","to prove that more choice makes people unhappy"],["B","to describe how supermarkets design their displays"],["C","to show that the effects of choice are more complex than often believed"],["D","to criticise the methods of Iyengar and Lepper"]], a: "C", why: "From paragraph A (<i>more complicated than either side expected</i>) to F (<i>how choices are presented</i>): the effects are complex." }
    ] }
  ]
}
];
