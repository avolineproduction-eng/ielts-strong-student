// Weak Spot Gym — content. All people and studies in passages marked (fictional) are invented for practice.
const ROMAN = ["i","ii","iii","iv","v","vi","vii","viii","ix","x"];
const TFNG = ["TRUE","FALSE","NOT GIVEN"];
const YNNG = ["YES","NO","NOT GIVEN"];

/* ───────── 1. HEADINGS: GIST OR TRAP? ───────── */
const GIST = [
 {p:"When the first public lending libraries opened in Britain in the 1850s, many critics feared that free novels would make workers lazy. Some councils refused to buy fiction at all. Yet borrowing records from Manchester show that history, travel and science books were taken out almost as often as novels, and evening reading rooms were full of men studying for technical exams.",
  opts:["Critics who hated novels","Early libraries were used for self-improvement, not only entertainment","The cost of building libraries in the 1850s"],a:1,
  why:"The critics are only the <b>starting point</b>. The paragraph turns on <b>“Yet…”</b> and the rest proves people used libraries to learn. Option 1 is a <b>detail trap</b>; option 3 is never mentioned."},
 {p:"Octopuses have around 500 million neurons, but two-thirds of them are not in the brain at all. They sit in the arms, which can taste, touch and even make simple decisions without instructions from the centre. In experiments, an arm that has been separated from the body will still reach for food and pass it towards where the mouth would be.",
  opts:["The size of the octopus brain","How octopuses catch their food","Intelligence spread through the body"],a:2,
  why:"The word “brain” appears, but the point is that most neurons are <b>not</b> in the brain → a <b>word-match trap</b>. Food is just one example in the experiment."},
 {p:"For decades, the standard advice to new runners was to stretch for ten minutes before every run. Recent studies tell a different story. Static stretching before exercise does little to prevent injury, and in some trials it slightly reduced speed and power. A short, gentle warm-up that copies the movement of running appears far more useful.",
  opts:["Why runners get injured","Old advice on stretching questioned","Ten minutes is the ideal warm-up"],a:1,
  why:"Signal: <b>“Recent studies tell a different story.”</b> The whole paragraph challenges the old advice. “Ten minutes” is the <b>old</b> advice, not the ideal → distortion."},
 {p:"The town of Kiruna in northern Sweden is moving. The iron mine beneath it has made the ground unstable, so since 2004 the town has been relocating about three kilometres east. Some historic buildings, including the wooden church, are being lifted onto trailers and driven to the new centre; others are being rebuilt from scratch.",
  opts:["A town relocated because of mining","Transporting a wooden church","The history of Swedish iron"],a:0,
  why:"First sentence + cause = the gist. The church is <b>one example</b> (detail trap). “Iron” is a word-match trap — there is no history of iron."},
 {p:"Supermarkets have long known that what we hear affects what we buy. In one study, when French music played in a wine shop, French wine outsold German wine by five to one; when German music played, the pattern reversed. Shoppers, when asked, almost never mentioned the music as a reason for their choice.",
  opts:["The popularity of French wine","Why shoppers ignore music","Background music shapes choices without our noticing"],a:2,
  why:"First sentence (effect of sound) + last sentence (shoppers didn’t notice) = the heading. Shoppers don’t <b>ignore</b> music — it works on them. French wine is only the example."},
 {p:"Translating a joke is one of the hardest jobs in any language. Puns rely on sounds that rarely exist in the target language, and cultural references may mean nothing abroad. Many subtitle writers therefore replace the original joke with a new one that works locally, accepting that accuracy must sometimes be sacrificed for the laugh.",
  opts:["How subtitles are written","Choosing effect over accuracy when translating humour","A list of untranslatable puns"],a:1,
  why:"“therefore… accuracy must sometimes be sacrificed for the laugh” is the conclusion. “How subtitles are written” is <b>too broad</b>; there is no list of puns."}
];

/* ───────── 2. HEADINGS: SEED VAULT ───────── */
const VAULT = {
 title:"The Doomsday Vault",
 heads:["Ownership remains with the depositors","A flood that destroyed the vault","A narrowing range of crops","Living diversity versus frozen diversity","A location chosen for natural protection","The cost of building the vault","Why existing collections were not enough","The first test of the system","How seeds are frozen in laboratories"],
 paras:[
  {L:"A",t:"In the early twentieth century, farmers around the world grew thousands of local varieties of wheat, rice and maize, each adapted to its own soil and climate. Over the following hundred years, most of these were replaced by a small number of high-yield varieties. Experts estimate that around three-quarters of the genetic diversity of food crops has been lost, and with it, traits that might one day help plants survive new diseases or hotter summers.",a:2,
   why:"Thousands of varieties → a few. The whole paragraph is about the <b>loss</b> of variety."},
  {L:"B",t:"Seed banks were created to protect what remained, but many of them proved fragile. National collections in Iraq and Afghanistan were damaged during conflicts, and a bank in the Philippines was flooded by a typhoon in 2006. Scientists began to argue for a back-up of the back-ups: a single site so secure that it could survive almost any disaster.",a:6,
   why:"“proved fragile” + “a back-up of the back-ups” = old banks weren’t enough. Trap ii: the flood hit a bank in the Philippines, <b>not the vault</b>."},
  {L:"C",t:"The site chosen was Svalbard, a group of Norwegian islands far inside the Arctic Circle. The vault was cut 120 metres into a mountain of sandstone, well above the level the sea could reach even if all the ice in Greenland melted. The permafrost around it acts as a natural freezer, so even if the electricity failed, the seeds would stay frozen for years.",a:4,
   why:"Mountain, height above the sea, permafrost as a natural freezer → <b>natural protection</b>. Trap ix: nothing about laboratories."},
  {L:"D",t:"The vault does not own the seeds it stores. It works like a safety-deposit box: each country or institution sends sealed boxes, and only the depositor may open them or ask for them back. Norway pays for the building, while an international trust covers the running costs, so depositing seeds is free.",a:0,
   why:"First sentence = the gist: the vault doesn’t own the seeds. Trap vi: money is mentioned only at the end, as a detail."},
  {L:"E",t:"For seven years, nothing left the vault. Then, in 2015, a research centre that had moved out of the Syrian city of Aleppo asked for its seeds back. Using the duplicates, scientists in Lebanon and Morocco were able to regrow the collection and later send fresh seeds back to Svalbard. The vault had proved it could do the job it was built for.",a:7,
   why:"Last sentence sums it up: “proved it could do the job” = the <b>first test</b>."},
  {L:"F",t:"Not everyone is convinced that a frozen collection is enough. Critics point out that seeds stored in a mountain cannot evolve alongside changing pests and climates, as they would in farmers’ fields. They argue that money should also go to farmers who keep growing traditional varieties, so that diversity remains alive rather than simply preserved.",a:3,
   why:"Frozen in a mountain vs growing in fields: “<b>alive</b> rather than simply <b>preserved</b>”."}
 ]
};

/* ───────── 3. HEADINGS: QUEUES (HARD) ───────── */
const QUEUE = {
 title:"The Psychology of Waiting",
 heads:["Places where people wait the longest","Final moments shape the memory","The value of knowing what to expect","Waiting feels longer than it really is","A cheap way to make lifts faster","Why one line can feel better than many","The importance of a fast start","Filling empty time reduces complaints"],
 paras:[
  {L:"A",t:"Every year, people in large cities spend days of their lives waiting in lines. Yet the frustration we feel is only loosely connected to the actual time involved. Studies of airport passengers, bank customers and theme-park visitors consistently find that people overestimate their waiting time by around a third, and that some waits feel far longer than others of exactly the same length.",a:3,
   why:"“overestimate their waiting time by around a third”. Trap i: airports and banks are examples, not a ranking of the longest waits."},
  {L:"B",t:"One major factor is whether the time is occupied. In the 1950s, a hotel in New York received complaints about slow lifts. Rather than install new lifts, the manager put mirrors beside the doors. Guests began checking their appearance while they waited, and the complaints almost disappeared, even though the lifts were as slow as before.",a:7,
   why:"Topic sentence: “whether the time is occupied”. Trap v: the lifts were <b>as slow as before</b> — they were not faster."},
  {L:"C",t:"Uncertainty is another. A wait of unknown length is more stressful than a longer wait that is clearly explained. This is why many transport systems now display the number of minutes until the next train, and why theme parks often overstate waiting times slightly: visitors who are told forty-five minutes and get on after thirty-five feel they have gained something.",a:2,
   why:"Uncertainty is bad, a clear explanation is good → knowing what to expect. The theme-park detail supports this."},
  {L:"D",t:"Fairness matters even more than speed. Research in Israel found that people in a single long line were happier than those in several short lines moving at the same average rate, because in multiple lines someone who arrived later might be served first. Many supermarkets have therefore replaced separate checkout lines with one ‘snake’ queue feeding several tills.",a:5,
   why:"A single long line > several short lines. The supermarkets did not reduce tills — one queue feeds <b>several</b> tills."},
  {L:"E",t:"Finally, how a wait ends affects how it is remembered. If the last few minutes move quickly, people tend to judge the whole experience as better, even when the total time was long. Some call centres take advantage of this by giving customers a falling position number – ‘You are now number three’ – so that the end of the wait feels like steady progress.",a:1,
   why:"“how a wait <b>ends</b> affects how it is remembered”. Trap vii is the opposite — a fast <b>start</b>."}
 ]
};

/* ───────── 4. PARAPHRASE ───────── */
const PARA = [
 {q:"a sharp rise",opts:["a steady growth","a dramatic increase","a slight change","a sudden fall"],a:1,why:"sharp = dramatic, sudden and big; rise = increase. “Steady” means slow and regular."},
 {q:"not widely accepted",opts:["it was widely ignored","few people agreed with it","it was later proven","it was accepted by many"],a:1,why:"not widely accepted = only a few agreed. “Ignored” means nobody paid attention — that’s different."},
 {q:"a lack of funding",opts:["a waste of money","expensive equipment","insufficient financial support","funding was delayed"],a:2,why:"lack = insufficient (not enough). “Delayed” money still arrives."},
 {q:"is likely to",opts:["will certainly","will probably","has already","is unable to"],a:1,why:"likely = probably. “Certainly” is too strong — a classic T/F/NG trap."},
 {q:"the majority of participants",opts:["all the volunteers","several subjects","a large number of researchers","most of those taking part"],a:3,why:"majority = most; participants = those taking part. Not “all”, and not researchers."},
 {q:"outdated methods",opts:["techniques that are no longer current","traditional skills that are respected","new and untested methods","rarely used tools"],a:0,why:"outdated = no longer current. “Rarely used” is close but doesn’t say they are old-fashioned."},
 {q:"doubled",opts:["grew by half","increased twofold","was split in two","rose by two per cent"],a:1,why:"doubled = ×2 = twofold. Grew by half = ×1.5."},
 {q:"is not entirely understood",opts:["is completely unknown","has been fully explained","remains partly a mystery","is often misunderstood"],a:2,why:"not entirely = partly. “Completely unknown” is too strong."},
 {q:"had little impact on",opts:["was not related to","made almost no difference to","had a negative effect on","completely changed"],a:1,why:"little impact = almost no difference. “Not related” means no connection at all, which is a different idea."},
 {q:"was abandoned",opts:["was postponed","was criticised","was given up","was reduced"],a:2,why:"abandoned = given up for ever. Postponed = moved to later."},
 {q:"a widespread belief",opts:["a strong argument","a commonly held view","a well-known fact","a popular habit"],a:1,why:"widespread = common; belief = view. A <b>fact</b> is proven, a belief is not."},
 {q:"contrary to earlier assumptions",opts:["as previously believed","as earlier studies predicted","despite new findings","unlike what had been thought before"],a:3,why:"contrary to = unlike / against; assumptions = what had been thought. Options 1 and 2 mean the opposite."}
];

const SAME = [
 {a1:"Most experts agree with the theory.",b:"All experts agree with the theory.",a:1,why:"most ≠ all. One small word changes the answer to FALSE / NOT GIVEN."},
 {a1:"The method may reduce costs.",b:"The method will reduce costs.",a:1,why:"may (possibility) ≠ will (certainty)."},
 {a1:"The bridge was completed ahead of schedule.",b:"The bridge was finished earlier than planned.",a:0,why:"completed = finished; ahead of schedule = earlier than planned."},
 {a1:"Sales fell slightly.",b:"Sales dropped considerably.",a:1,why:"Same direction, different size: slightly ≠ considerably."},
 {a1:"Few visitors returned.",b:"Hardly any visitors came back.",a:0,why:"few = hardly any; returned = came back."},
 {a1:"The drug was tested on animals before humans.",b:"Animal trials came after human trials.",a:1,why:"The order is reversed. Always check before/after."},
 {a1:"The idea was not new.",b:"Others had suggested it earlier.",a:0,why:"not new = someone had already suggested it."},
 {a1:"The town grew because of the railway.",b:"The town grew at the same time as the railway arrived.",a:1,why:"Cause ≠ time. “At the same time” doesn’t say the railway <b>caused</b> it."}
];

/* ───────── 5. SENTENCE ENDINGS ───────── */
const SE = {
 title:"The Penny Universities",
 text:[
  "The first coffee house in London opened in 1652, and within fifty years there were several hundred. Unlike taverns, they served no alcohol, and a cup of coffee cost a penny, which allowed people of modest means to spend hours reading the newspapers provided for customers. For this reason they were sometimes called ‘penny universities’.",
  "Coffee houses quickly became places of business. Merchants and ship owners met at Edward Lloyd’s coffee house to exchange news about voyages, and the information shared there eventually led to the creation of the insurance market that still carries his name. Stockbrokers, who had been thrown out of the Royal Exchange for their bad manners, did their deals at Jonathan’s coffee house instead.",
  "Not everyone approved. In 1675, King Charles II tried to close the coffee houses, believing they were centres of political criticism against his government. The order caused such public anger that it was withdrawn after only eleven days. A pamphlet written by a group of women also complained that men wasted so much time in coffee houses that they neglected their families, although historians suspect it was intended partly as a joke.",
  "By the late eighteenth century, the coffee house was in decline. Tea, promoted by the East India Company, had become cheaper and was easier to prepare at home, and many of the regular groups who had met in coffee houses moved into private clubs with paid membership."
 ],
 ends:["they had been excluded from another building.","written by the East India Company.","customers could read and learn for the price of a drink.","entirely serious.","news exchanged by merchants and ship owners.","was cancelled because of the public reaction.","the government paid for the newspapers.","tea could be made more easily at home.","were banned from selling coffee after 1675."],
 items:[
  {q:"Coffee houses were called ‘penny universities’ because",a:2,why:"“a cup of coffee cost a penny, which allowed people… to spend hours reading”. G is grammatical but the text never says who paid for the newspapers."},
  {q:"Lloyd’s insurance market developed from",a:4,why:"“the information shared there eventually led to the creation of the insurance market”."},
  {q:"Stockbrokers did business at Jonathan’s because",a:0,why:"“thrown out of the Royal Exchange” = excluded from another building."},
  {q:"Charles II’s attempt to close the coffee houses",a:5,why:"“withdrawn after only eleven days” because of “public anger”. I doesn’t fit grammatically (attempt <b>were</b>) and is false."},
  {q:"The women’s pamphlet may not have been",a:3,why:"“intended partly as a joke” → not entirely serious. B fits the grammar, but the text says a group of women wrote it."},
  {q:"One reason for the decline of coffee houses was that",a:7,why:"“Tea… was easier to prepare at home”."}
 ]
};

/* ───────── 6. T/F/NG & Y/N/NG ───────── */
const HAND = {
 title:"The Case for Handwriting",
 text:[
  "In 2011, a number of American states removed joined-up handwriting from the list of skills schools were required to teach, and several countries, including Finland, followed with similar changes a few years later. The logic seemed obvious: children would spend most of their adult lives typing, so why spend hours on a skill they would rarely use?",
  "Research since then has made the decision look less obvious. In a widely reported study at two American universities, students who took lecture notes by hand remembered the ideas better a week later than those who typed, although both groups remembered facts equally well. The researchers suggested that because handwriting is slower, it forces the writer to summarise rather than copy word for word. Brain-imaging studies of young children have also found that forming letters by hand activates areas linked to reading more strongly than pressing keys does.",
  "I do not believe these findings mean that schools should return to hours of copying exercises. Neat, joined-up writing was always more about appearance than learning, and the time is better spent elsewhere. But it would be a mistake to let handwriting disappear from the early years of school altogether. The evidence suggests that young children learn to recognise letters faster when they write them, and that benefit is too valuable to give up for the sake of a few extra typing lessons.",
  "Some teachers argue that the solution is to let older pupils choose whichever method suits them. That seems sensible to me, provided they understand what each method is good for. A student revising for an exam should know that a laptop may produce more complete notes but not necessarily better understanding."
 ],
 tf:[
  {q:"Finland changed its rules on handwriting before the American states did.",a:1,why:"Finland “followed… a few years <b>later</b>” → the order is reversed → FALSE."},
  {q:"Students who typed their notes remembered facts less well than those who wrote by hand.",a:1,why:"“both groups remembered facts <b>equally well</b>” → FALSE. (The difference was in <b>ideas</b>.)"},
  {q:"The university study was later repeated in several other countries.",a:2,why:"Nothing about repeating the study → NOT GIVEN."},
  {q:"The researchers believed that slower writing makes students summarise.",a:0,why:"“because handwriting is slower, it forces the writer to summarise” → TRUE."},
  {q:"The brain-imaging studies compared writing by hand with typing.",a:0,why:"“…more strongly <b>than pressing keys does</b>” → both were compared → TRUE."},
  {q:"Typing lessons were introduced in 2011 to replace handwriting.",a:2,why:"2011 is about removing handwriting; nothing says typing lessons started then → NOT GIVEN."}
 ],
 yn:[
  {q:"Schools should bring back long copying exercises.",a:1,why:"“I do not believe… schools should return to hours of copying exercises” → NO."},
  {q:"Joined-up writing was valued mainly for how it looked.",a:0,why:"“more about appearance than learning” → YES."},
  {q:"Handwriting should be removed from the first years of school.",a:1,why:"“it would be a mistake to let handwriting disappear from the early years” → NO."},
  {q:"Children who write by hand become better readers as adults.",a:2,why:"The writer only says they <b>recognise letters faster</b>. Nothing about adults → NOT GIVEN."},
  {q:"Older pupils should be allowed to choose how they take notes.",a:0,why:"“That seems sensible to me” (with a condition) → YES."},
  {q:"Most teachers are against letting pupils choose.",a:2,why:"“<b>Some</b> teachers argue…” — we know nothing about most teachers → NOT GIVEN."}
 ]
};

/* ───────── 7. MATCHING FEATURES ───────── */
const PURR = {
 title:"Why Do Cats Purr?",
 people:["Karen Lindqvist","Dennis Hart","Elena Marsh","Priya Nair","Robert Okafor"],
 text:[
  "For a sound so familiar, the purr has been surprisingly difficult to explain. For a long time it was assumed that cats purr simply because they are content, but this idea does not survive close observation. Veterinary surgeon <span class='nm'>Karen Lindqvist</span> noticed in the 1990s that cats often purr when they are injured, giving birth or even dying. ‘Whatever the purr means,’ she wrote, ‘it cannot mean only happiness.’",
  "The mechanism itself was settled earlier. In 1972, the physiologist <span class='nm'>Dennis Hart</span> used small sensors to show that the sound comes from the muscles of the larynx, which open and close the vocal cords twenty to thirty times a second as the cat breathes in and out. Before his work, some scientists believed the vibration came from blood moving through a large vein in the chest.",
  "Why a cat would purr when in pain is a newer question. <span class='nm'>Elena Marsh</span>, a sound researcher, recorded the purrs of several species, from house cats to cheetahs, and found that most fall between 25 and 150 hertz. She pointed out that vibrations in this range are used in human medicine to help heal bones, and suggested that purring may be a low-energy way for a resting cat to keep its bones and muscles strong. She admits, however, that this has not yet been tested directly on cats.",
  "Other researchers focus on communication. <span class='nm'>Priya Nair</span> found that some cats add a high-pitched cry to their purr when they want food, and that people find this ‘asking purr’ harder to ignore than an ordinary one. Nair believes cats may have learned this from living with humans, since the cry is similar in frequency to a human baby’s.",
  "Not all scientists accept that the purr has a single purpose. Animal behaviourist <span class='nm'>Robert Okafor</span> argues that it began as a signal between a mother and her kittens, who are born blind and deaf but can feel vibration, and only later took on other uses. In his view, asking what the purr is ‘for’ is the wrong question: it is a tool cats use in many different situations."
 ],
 items:[
  {q:"Purring may help to keep a cat’s body in good condition.",a:2,why:"Marsh: “keep its bones and muscles strong”."},
  {q:"The sound is produced in the throat, not in the chest.",a:1,why:"Hart: “muscles of the larynx” (larynx = throat). The chest was the <b>old</b> idea."},
  {q:"Purring cannot be explained only as a sign of pleasure.",a:0,why:"Lindqvist: “it cannot mean only happiness” (pleasure = happiness)."},
  {q:"Cats may have changed their behaviour as a result of living with people.",a:3,why:"Nair: “cats may have learned this from living with humans”."},
  {q:"The purr probably first developed between a mother and her young.",a:4,why:"Okafor: “began as a signal between a mother and her kittens”."},
  {q:"An earlier explanation of where the sound comes from was wrong.",a:1,why:"Hart’s work replaced the idea about “blood moving through a large vein”."},
  {q:"An idea about purring still needs to be checked by experiment.",a:2,why:"Marsh: “this has not yet been tested directly on cats”."},
  {q:"Looking for one single function of the purr is a mistake.",a:4,why:"Okafor: “asking what the purr is ‘for’ is the wrong question”."}
 ]
};

/* ───────── 8. WORD LIMIT ───────── */
const LIGHT = {
 title:"The Last Lighthouse Keepers",
 limit:"ONE WORD AND/OR A NUMBER",max:1,
 text:"Until the twentieth century, every lighthouse needed keepers. A typical station had three of them, working in shifts so that the lamp was watched through the night. Their most important job was to keep the lens clean, since even a thin layer of soot from the oil lamp could reduce the beam’s range. Keepers also recorded the weather every three hours in a logbook. Life at remote stations was lonely, and supplies arrived by boat roughly once a fortnight, weather permitting. Automation began in the 1960s, and the last keepers in Britain left the Foreland lighthouse in Kent in 1998.",
 gaps:[
  {pre:"Usual number of keepers at a station:",post:"",acc:["three","3"],why:"“A typical station had three of them”."},
  {pre:"Keepers worked in",post:"so the lamp was watched all night",acc:["shifts"],why:"“working in shifts”."},
  {pre:"Most important task: cleaning the",post:"",acc:["lens"],why:"Just <b>lens</b>. “the lens” = 2 words → wrong. The gap already has “the”."},
  {pre:"Danger to the beam:",post:"from the oil lamp",acc:["soot"],why:"“a thin layer of soot” is 5 words. The core word is <b>soot</b>."},
  {pre:"Weather written in a",post:"every three hours",acc:["logbook","log-book"],why:"“in a logbook”."},
  {pre:"Supplies came about once a",post:"",acc:["fortnight"],why:"“roughly once a fortnight”."},
  {pre:"Automation started in the",post:"",acc:["1960s","1960's"],why:"“Automation began in the 1960s” — a number counts as one item."},
  {pre:"The last British keepers left in",post:"",acc:["1998"],why:"“…in 1998”. (Kent is where, not when.)"}
 ]
};

/* ───────── 9. BOSS PASSAGE ───────── */
const BOSS = {
 title:"The Frozen Water Trade",
 minutes:20,
 paras:[
  {L:"A",t:"In 1806, a young Boston businessman named Frederic Tudor loaded a ship with 130 tonnes of ice cut from a frozen pond and sent it to the Caribbean island of Martinique. Most of his friends thought the plan was ridiculous, and in commercial terms they were right: much of the ice melted on the voyage, the islanders had no idea what to do with the rest, and Tudor lost several thousand dollars."},
  {L:"B",t:"Tudor spent the next fifteen years solving the problem of melting. He experimented with different insulating materials and found that sawdust, a waste product that timber mills were happy to give away, worked better than straw or wood shavings. He also built ice houses in the ports he supplied, with double walls that kept the ice frozen for months after it arrived."},
  {L:"C",t:"Equally important was creating demand. Tudor’s agents gave away cold drinks in bars and taught bar owners to sell them at the same price as warm ones. Doctors were offered ice to cool patients with fevers. Once customers had grown used to cold drinks, Tudor raised the price, confident that they would not want to go back."},
  {L:"D",t:"By the 1830s, the business was booming, helped by an invention from one of Tudor’s suppliers, Nathaniel Wyeth. His horse-drawn ice cutter divided the frozen surface of a pond into an even grid, so blocks could be cut to the same size, stacked tightly and stored with far less waste. In 1833 Tudor sent a cargo all the way to Calcutta in India, a four-month journey; about two-thirds of the ice survived."},
  {L:"E",t:"The trade did not last. From the 1850s, inventors in Australia, France and the United States developed machines that could make ice artificially. At first, many customers distrusted machine-made ice, believing it was less pure than the natural product, and the natural trade actually reached its peak around 1886. But growing pollution of rivers and lakes near cities gradually reversed that opinion."}
 ],
 heads:["Teaching customers to want ice","Doctors discover a new medicine","A disastrous first voyage","An industry overtaken by machines","Finding a cheap way to stop melting","Technology makes long-distance trade possible","Customers trust factory ice from the start","The ice trade in Australia"],
 headAns:[2,4,0,5,3],
 headWhy:["Ice melted, islanders confused, money lost → disaster.","Sawdust was free (“happy to give away”) and stopped melting.","“creating demand”. Doctors are only one example (trap ii).","The cutter + a four-month voyage to India.","Machines replaced natural ice. Trap vii is the opposite: at first customers <b>distrusted</b> it."],
 tf:[
  {q:"Tudor’s first shipment of ice made a profit.",a:1,why:"“Tudor lost several thousand dollars” → FALSE."},
  {q:"Sawdust was a more effective insulator than straw.",a:0,why:"“worked better than straw” → TRUE."},
  {q:"At first, Tudor’s agents charged more for cold drinks than for warm ones.",a:1,why:"“at the same price as warm ones” → FALSE."},
  {q:"Wyeth received a share of Tudor’s profits for his invention.",a:2,why:"Nothing about payment → NOT GIVEN."}
 ],
 ends:["the ice stayed frozen for a long time after delivery.","it was cheaper than sawdust.","blocks of equal size could be packed closely.","natural sources near cities became dirtier.","doctors recommended it for fevers.","the voyage to India took only four months."],
 se:[
  {q:"Tudor built ice houses in the ports so that",a:0,why:"“kept the ice frozen for months after it arrived”."},
  {q:"Wyeth’s ice cutter reduced waste because",a:2,why:"“cut to the same size, stacked tightly”."},
  {q:"People finally accepted machine-made ice because",a:3,why:"“growing pollution of rivers and lakes near cities”."}
 ],
 gaps:[
  {pre:"Sawdust was given away free by",post:"",acc:["timber mills","mills"],why:"“timber mills were happy to give away”. Two words = within the limit."},
  {pre:"The natural ice trade was at its highest around",post:"",acc:["1886"],why:"“reached its peak around 1886”. Not 1850s — that’s when machines appeared."}
 ],
 limit:"NO MORE THAN TWO WORDS AND/OR A NUMBER",max:2
};

const SECTIONS = [
 {id:"gist",name:"Headings: gist or trap?",max:6},
 {id:"vault",name:"Headings: Seed Vault",max:6},
 {id:"queue",name:"Headings: Queues (hard)",max:5},
 {id:"para",name:"Paraphrase quick-fire",max:12},
 {id:"same",name:"Same or different?",max:8},
 {id:"se",name:"Sentence endings",max:6},
 {id:"tf",name:"T/F/NG",max:6},
 {id:"yn",name:"Y/N/NG",max:6},
 {id:"mf",name:"Matching features",max:8},
 {id:"wl",name:"Word-limit trap",max:8},
 {id:"boss",name:"Boss passage (timed)",max:14}
];
