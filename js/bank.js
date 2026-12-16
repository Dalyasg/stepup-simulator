/* StepUp · Dalia Alotibi
   Question bank + generators. Every item is ORIGINAL and written in the STEP format
   (not official Qiyas / ETEC material).
   - Reading & Listening: a pool of passages/clips; each test draws a different set,
     shuffles question order and answer order.
   - Structure & Compositional: template generators with random people, places and words,
     so almost every attempt produces brand-new sentences.
   Item shape: {s:"R|S|L|C", p?:passageId, q, o:[4 options], a:index of correct, e:explanation} */

/* ---------- Reading passages (q: [question, correct, wrong, wrong, wrong, explanation]) ---------- */
const PASSAGES = {
r1:{t:"Desert Solar Farms",x:"Saudi Arabia receives some of the strongest sunlight on Earth, which makes it an ideal location for large solar farms. In recent years, several projects have been built in the desert, where land is wide and flat. However, building in the desert is not without problems. Sand and dust settle on the solar panels and can reduce the amount of electricity they produce by as much as a quarter. To solve this, engineers have developed robots that move along the rows of panels at night and clean them without using water. Water is precious in desert regions, so dry-cleaning methods are especially valuable. Experts believe that, as costs continue to fall, solar energy will supply a growing share of the country's electricity.",
q:[["What is the main idea of the passage?","Desert solar farms face problems that technology is helping to solve","Oil will soon disappear completely","Robots are replacing engineers","Water is the main cause of panel damage","The passage gives a problem (dust) and a solution (robots)."],
["By how much can dust reduce electricity production?","About 25%","About 10%","About 50%","About 75%","'as much as a quarter' = 25%."],
["Why are dry-cleaning methods especially valuable?","Water is scarce in the desert","They are faster than people","They only work in summer","They are cheaper than panels","'Water is precious in desert regions'."],
["The word 'precious' is closest in meaning to …","valuable","dangerous","dirty","heavy","Precious = of great value."],
["When do the cleaning robots work?","At night","At noon","During sandstorms","Only in winter","'move along the rows of panels at night'."]]},
r2:{t:"The Forgetting Curve",x:"In the late nineteenth century, the German psychologist Hermann Ebbinghaus carried out a series of experiments on his own memory. He memorised lists of nonsense syllables and then tested himself after different periods of time. He found that most forgetting happens very quickly: within a day, he had lost more than half of what he had learned. After that, the rate of forgetting slowed down. Ebbinghaus also discovered that reviewing the material at increasing intervals made it last much longer. Today this idea, known as spaced repetition, is used by many language-learning apps, which remind learners to review a word just before they are likely to forget it.",
q:[["What did Ebbinghaus memorise in his experiments?","Nonsense syllables","Poems","German vocabulary","Telephone numbers","'He memorised lists of nonsense syllables'."],
["According to the passage, most forgetting happens …","very quickly","after a month","only in old age","after reviewing","'most forgetting happens very quickly'."],
["The word 'it' in 'made it last much longer' refers to …","the material","the interval","the experiment","the day","Reviewing the material made the material last longer."],
["What can be inferred about language-learning apps?","They apply findings similar to Ebbinghaus's","They ignore memory research","They were invented by Ebbinghaus","They remove the need to review","They use spaced repetition, which grew from his work."],
["The best title for the passage is …","Why We Forget, and How to Remember","How to Learn German","A Psychologist Who Forgot Everything","The History of Apps","It covers forgetting and its remedy."]]},
r3:{t:"Coffee and the Arabian Peninsula",x:"Long before coffee became popular in Europe, it was a part of daily life in Yemen and the wider Arabian Peninsula. By the fifteenth century, coffee was being prepared in Yemeni towns, and the port of Mocha became famous for exporting the beans. In Saudi Arabia today, Arabic coffee, or qahwa, is lightly roasted and often flavoured with cardamom. It is usually served in small cups without handles, together with dates. Serving coffee is a sign of hospitality, and there are traditional customs connected with it: the host pours with the left hand and offers the cup with the right, and a guest who has had enough gently shakes the cup from side to side.",
q:[["Which port became famous for exporting coffee?","Mocha","Jeddah","Aden","Muscat","'the port of Mocha became famous for exporting the beans'."],
["How is Saudi Arabic coffee described?","Lightly roasted and flavoured with cardamom","Dark and very sweet","Served with milk","Always drunk cold","'lightly roasted and often flavoured with cardamom'."],
["What does a guest do to show they have had enough?","Shakes the cup gently","Puts the cup upside down","Says nothing and leaves","Asks for water","'gently shakes the cup from side to side'."],
["The word 'hospitality' is closest in meaning to …","welcoming guests generously","selling products","cooking skills","travelling abroad","Hospitality = friendly, generous treatment of guests."],
["What is the passage mainly about?","The history and customs of coffee in Arabia","How to grow coffee beans","Why coffee is unhealthy","European cafés","History (Yemen, Mocha) and customs (serving)."]]},
r4:{t:"Remote Work",x:"Before 2020, working from home was unusual for most office employees. When the pandemic forced companies to close their offices, millions of people suddenly had to work remotely. Many discovered advantages: no time lost commuting, more flexible hours and fewer interruptions. Employers noticed that productivity did not fall as much as they had feared. However, remote work also brought challenges. Some employees felt isolated, and new staff found it harder to learn from experienced colleagues. As a result, many organisations have now adopted a hybrid model, in which employees spend part of the week in the office and part at home.",
q:[["According to the passage, what is a hybrid model?","Working partly at the office and partly at home","Working only at night","Working for two companies","Working only from home","'part of the week in the office and part at home'."],
["Which is NOT mentioned as an advantage of remote work?","Higher salaries","No commuting","Flexible hours","Fewer interruptions","Salaries are never mentioned."],
["Why did new staff find remote work difficult?","They could not easily learn from experienced colleagues","They had no computers","They worked longer hours","Their managers were absent","'harder to learn from experienced colleagues'."],
["The word 'isolated' is closest in meaning to …","alone","tired","busy","angry","Isolated = separated from others."],
["What did employers notice about productivity?","It did not fall as much as expected","It doubled","It fell sharply","It was impossible to measure","'did not fall as much as they had feared'."]]},
r5:{t:"Honeybees",x:"Honeybees live in colonies that can contain more than fifty thousand individuals. Each colony has a single queen, whose main job is to lay eggs, while thousands of female worker bees collect food, clean the hive and protect it. When a worker finds a good source of flowers, she returns to the hive and performs a 'waggle dance'. The direction of the dance tells the other bees which way to fly, and its length shows how far away the flowers are. Bees are essential to agriculture because they pollinate many of the crops we eat. Scientists are worried, however, because bee populations in several countries have declined sharply in recent decades.",
q:[["What is the queen's main job?","Laying eggs","Collecting food","Protecting the hive","Dancing","'whose main job is to lay eggs'."],
["What does the length of the waggle dance show?","How far away the flowers are","Which way to fly","How many flowers there are","The time of day","'its length shows how far away the flowers are'."],
["Why are bees important to agriculture?","They pollinate many crops","They eat harmful insects","They make the soil richer","They produce wax for farmers","'they pollinate many of the crops we eat'."],
["The word 'declined' is closest in meaning to …","decreased","increased","moved","changed colour","Decline = go down."],
["Why are scientists worried?","Bee numbers have fallen","Bees are becoming aggressive","Queens are disappearing","Flowers are growing too fast","'bee populations … have declined sharply'."]]},
r6:{t:"The Hejaz Railway",x:"The Hejaz Railway was built in the early twentieth century to connect Damascus with Madinah. Its main purpose was to make the long pilgrimage journey faster and safer: a trip that took about forty days by camel could be completed in less than a week by train. The line opened in 1908, but it was used for only about ten years. During the First World War it was repeatedly attacked and badly damaged, and it was never fully repaired. Today, several old stations, including the beautifully restored station in Madinah, have become museums that attract visitors interested in the history of the region.",
q:[["What did the railway connect?","Damascus and Madinah","Riyadh and Jeddah","Cairo and Makkah","Amman and Riyadh","'connect Damascus with Madinah'."],
["How long did the journey take by camel?","About forty days","About a week","About ten days","About four months","'a trip that took about forty days by camel'."],
["For how long was the railway used?","About ten years","About forty years","Less than a week","It is still used today","'it was used for only about ten years'."],
["Why did the railway stop working?","It was damaged during the war and not fully repaired","Pilgrims preferred camels","It was too expensive to ride","A new airport opened","Attacks in WWI, never fully repaired."],
["What has happened to some old stations?","They have become museums","They were demolished","They are used as hotels","They are new train stations","'have become museums'."]]},
r7:{t:"Sleep and Learning",x:"Many students believe that staying up late to study is the best way to prepare for an exam. Research suggests the opposite. During deep sleep, the brain replays and organises the information it collected during the day, moving it from short-term to long-term memory. In one study, students who slept eight hours after learning a list of words remembered about twenty percent more than students who stayed awake. Lack of sleep also affects attention, so tired students make more careless mistakes. Experts therefore recommend regular sleep times, short reviews before bed and avoiding phones and screens for at least thirty minutes before sleeping.",
q:[["What does the brain do during deep sleep?","Organises information and stores it in long-term memory","Deletes all new information","Stops working completely","Creates new vocabulary","'moving it from short-term to long-term memory'."],
["How much more did the students who slept remember?","About 20%","About 8%","About 50%","About 30%","'about twenty percent more'."],
["Which recommendation is mentioned?","Avoid screens before sleeping","Study all night before exams","Drink coffee before bed","Sleep only four hours","'avoiding phones and screens for at least thirty minutes'."],
["The phrase 'the opposite' refers to the idea that …","sleeping well is better than staying up late","students should never study","exams are not important","phones help memory","Research contradicts staying up late."],
["What is the writer's purpose?","To explain why sleep helps learning","To advertise a phone","To describe a dream","To criticise teachers","The passage explains the link between sleep and memory."]]},
r8:{t:"Plastic in the Oceans",x:"Every year, millions of tonnes of plastic enter the world's oceans. Because plastic does not break down naturally, it can remain in the water for hundreds of years. Over time, sunlight and waves break larger items into tiny pieces known as microplastics. Fish and seabirds often mistake these pieces for food, and the plastic can then enter the human food chain. Several countries have responded by banning single-use plastic bags and straws. Individuals can also help by carrying reusable bottles and bags, and by recycling correctly. Scientists stress, however, that reducing the amount of plastic we produce is more effective than cleaning it up afterwards.",
q:[["What are microplastics?","Tiny pieces of broken plastic","New types of fish food","Plastic bags and straws","Recycled bottles","'break larger items into tiny pieces known as microplastics'."],
["Why does plastic stay in the ocean for so long?","It does not break down naturally","It sinks to the bottom","Fish protect it","It is too heavy","'plastic does not break down naturally'."],
["According to scientists, what is MOST effective?","Producing less plastic","Cleaning beaches","Feeding seabirds","Banning fishing","'reducing the amount of plastic we produce is more effective'."],
["The word 'mistake' in the passage means …","wrongly think one thing is another","break","avoid","carry","Mistake X for Y = think X is Y."],
["How can plastic reach humans?","Through the food chain","Through the air","Through rain","Through sunlight","'can then enter the human food chain'."]]},
r9:{t:"Ibn al-Haytham",x:"Ibn al-Haytham, who was born in Basra around the year 965, is often called the father of modern optics. Before his work, many scholars believed that we see because the eye sends out rays of light. Ibn al-Haytham argued instead that light travels from objects into the eye. Unusually for his time, he tested his ideas through careful experiments, for example with a dark room that had a small hole in one wall. This device, the camera obscura, showed how an upside-down image is formed. His 'Book of Optics' was later translated into Latin and influenced European scientists for centuries.",
q:[["What did many earlier scholars believe?","The eye sends out rays of light","Light travels into the eye","Light does not exist","Images are always upside down","'the eye sends out rays of light'."],
["What made Ibn al-Haytham unusual for his time?","He tested ideas through experiments","He was born in Basra","He wrote in Latin","He built telescopes","'Unusually … he tested his ideas through careful experiments'."],
["What did the camera obscura show?","How an upside-down image is formed","How to make glass","The speed of light","How the eye sends rays","'showed how an upside-down image is formed'."],
["The word 'influenced' is closest in meaning to …","affected","ignored","translated","copied exactly","Influence = have an effect on."],
["Why is he called the father of modern optics?","His work changed how people understood light and vision","He invented the camera","He was the first scientist","He lived for a long time","His theory and experiments shaped optics."]]},
r10:{t:"Electric Cars",x:"Electric cars are becoming more common on the roads of many countries. Unlike traditional cars, they do not burn fuel, so they produce no exhaust gases while driving. They are also quieter and usually cheaper to maintain, because they have fewer moving parts. However, there are still disadvantages. Electric cars are often more expensive to buy, and charging the battery takes longer than filling a tank with petrol. In addition, drivers sometimes worry about finding charging stations on long journeys. Governments are trying to solve this by building more stations, and battery prices have fallen by more than eighty percent in the last decade.",
q:[["Why are electric cars cheaper to maintain?","They have fewer moving parts","They use less electricity","Their tyres last longer","They are smaller","'because they have fewer moving parts'."],
["Which is a disadvantage mentioned in the passage?","Charging takes longer than filling a tank","They produce exhaust gases","They are very noisy","They cannot drive at night","'charging the battery takes longer'."],
["How much have battery prices fallen in the last decade?","More than 80%","About 8%","Around 50%","They have increased","'fallen by more than eighty percent'."],
["What are governments doing?","Building more charging stations","Banning petrol stations","Reducing roads","Making cars smaller","'by building more stations'."],
["The passage is organised by …","comparing advantages and disadvantages","telling a personal story","listing car brands","giving instructions","Advantages first, then disadvantages."]]},
r11:{t:"Mangrove Forests",x:"Along parts of the Red Sea and Arabian Gulf coasts grow mangroves, unusual trees that can live in salty water. Their roots grow above the ground and help the trees breathe in the muddy soil. Mangrove forests are extremely important for the environment. They protect coastlines from storms and erosion, provide a home for young fish and birds, and store large amounts of carbon, which helps to slow climate change. Unfortunately, many mangrove areas have been lost to coastal construction. In recent years, Saudi Arabia has launched programmes to plant millions of new mangrove trees as part of its wider green initiatives.",
q:[["What is unusual about mangroves?","They can live in salty water","They grow only in deserts","They have no roots","They lose their leaves in summer","'trees that can live in salty water'."],
["Which benefit of mangroves is NOT mentioned?","They provide fruit for people","They protect coastlines","They are homes for young fish","They store carbon","Fruit is not mentioned."],
["Why have many mangrove areas been lost?","Coastal construction","Too much rain","Fishing","Cold weather","'lost to coastal construction'."],
["The word 'erosion' most likely means …","the gradual wearing away of land","a kind of tree","heavy rain","a type of fish","Storms wear the coast away: erosion."],
["What is Saudi Arabia doing?","Planting millions of new mangroves","Cutting mangroves for wood","Building ports in mangroves","Importing mangroves from Europe","'launched programmes to plant millions of new mangrove trees'."]]},
r12:{t:"Learning a Second Language",x:"People often say that children learn languages more easily than adults. This is partly true: young children usually develop a more native-like accent. However, adults have some important advantages. They can understand grammar rules, use dictionaries and apply learning strategies. Studies show that, in the first months of learning, adults often make faster progress than children. The most important factor at any age seems to be exposure: the more a learner hears, reads and uses the language in real situations, the better they become. Motivation also matters, because learners who have a clear reason to learn tend to practise more regularly.",
q:[["In what way do children often have an advantage?","A more native-like accent","Understanding grammar rules","Using dictionaries","Faster progress in the first months","'young children usually develop a more native-like accent'."],
["According to the passage, what is the most important factor?","Exposure to the language","The learner's age","Expensive courses","Memorising lists","'The most important factor at any age seems to be exposure'."],
["Why does motivation matter?","Motivated learners practise more regularly","It improves the accent","It replaces exposure","It makes grammar easier","'tend to practise more regularly'."],
["The word 'strategies' is closest in meaning to …","methods","mistakes","teachers","exams","Strategies = planned methods."],
["What does the writer suggest about the saying in the first sentence?","It is only partly true","It is completely true","It is completely false","It applies only to adults","'This is partly true'."]]},
r13:{t:"The Empty Quarter",x:"The Rub' al Khali, or Empty Quarter, is the largest continuous sand desert in the world. It covers about 650,000 square kilometres across Saudi Arabia, Oman, the UAE and Yemen. Some of its dunes rise higher than 250 metres. Summer temperatures can exceed 50 degrees Celsius, and in some years almost no rain falls at all. Despite these harsh conditions, the desert is not lifeless: scorpions, rodents and hardy plants have adapted to survive there. For centuries, Bedouin travellers crossed parts of the region using camels, relying on their knowledge of the stars and of rare water sources.",
q:[["What is the Empty Quarter?","The largest continuous sand desert in the world","A city in Oman","A mountain range","A large lake","'the largest continuous sand desert in the world'."],
["How high can some dunes rise?","More than 250 metres","About 50 metres","650 metres","1,000 metres","'higher than 250 metres'."],
["The word 'harsh' is closest in meaning to …","severe","pleasant","wet","unknown","Harsh conditions = severe, difficult."],
["How did Bedouin travellers find their way?","Using the stars and knowledge of water sources","Using maps and GPS","Following rivers","By train","'relying on their knowledge of the stars and of rare water sources'."],
["What does the writer say about life in the desert?","Some animals and plants have adapted to live there","Nothing can live there","Only camels live there","It rains often","'the desert is not lifeless'."]]},
r14:{t:"Online Security",x:"As more of our lives move online, protecting personal information has become essential. One of the most common threats is phishing, in which criminals send messages that appear to come from a bank or a well-known company. The message usually asks the reader to click a link and enter a password. Security experts give simple advice: check the sender's address carefully, never share codes sent to your phone, and use a different password for each account. Turning on two-factor authentication adds an extra layer of protection, because even if a criminal steals a password, they still need a second code to log in.",
q:[["What is phishing?","Fake messages that try to steal information","A type of computer virus that deletes files","A way to send money","A strong password","Criminals send messages that look official to steal passwords."],
["Why is two-factor authentication useful?","A stolen password alone is not enough to log in","It removes the need for passwords","It makes the internet faster","It blocks all emails","'they still need a second code to log in'."],
["Which advice is NOT given in the passage?","Share codes only with your bank","Check the sender's address","Use a different password for each account","Turn on two-factor authentication","The passage says never share codes."],
["The word 'threats' is closest in meaning to …","dangers","rules","messages","customers","Threat = possible danger."],
["Who is the passage mainly written for?","Ordinary internet users","Bank managers only","Criminals","Software engineers only","It gives simple everyday advice."]]},
r15:{t:"Fermented Foods",x:"Fermentation is one of the oldest methods of preserving food. It happens when tiny living organisms, such as bacteria and yeast, change sugars into acids, gases or alcohol. This process not only helps food last longer but also changes its taste and texture. Yoghurt, cheese and bread all depend on fermentation. In many cultures, fermented vegetables are an important part of the diet. Some researchers believe that certain fermented foods support healthy digestion, although they point out that more studies are needed before strong claims can be made. What is clear is that, without refrigerators, fermentation allowed people to store food safely for months.",
q:[["What causes fermentation?","Bacteria and yeast","Sunlight","Salt only","Freezing","'tiny living organisms, such as bacteria and yeast'."],
["Which food is NOT mentioned as depending on fermentation?","Rice","Yoghurt","Cheese","Bread","Rice is not mentioned."],
["What do researchers say about health benefits?","More studies are needed","They are proven beyond doubt","There are none","Fermented foods are dangerous","'more studies are needed before strong claims can be made'."],
["Why was fermentation important in the past?","It allowed food to be stored safely","It made food cheaper","It was required by law","It made food sweeter","'allowed people to store food safely for months'."],
["The word 'preserving' is closest in meaning to …","keeping something in good condition","cooking quickly","selling","decorating","Preserve = keep from going bad."]]},
r16:{t:"Volunteering",x:"Volunteering means giving your time to help others without being paid. In Saudi Arabia, the number of registered volunteers has grown quickly, supported by national platforms that connect people with opportunities. Volunteers work in many areas, from helping pilgrims and organising events to supporting patients and cleaning beaches. Research shows that volunteering benefits not only the community but also the volunteers themselves. People who volunteer often report greater happiness and develop skills such as teamwork, communication and problem-solving. For young people, these experiences can also strengthen a CV and open the door to future employment.",
q:[["What is volunteering?","Helping others without being paid","A part-time job","A university course","Working for the government only","'giving your time to help others without being paid'."],
["What has helped the number of volunteers grow?","National platforms that connect people with opportunities","Higher salaries","Compulsory service","Fewer events","'supported by national platforms'."],
["Which skill is mentioned as a benefit?","Teamwork","Driving","Cooking","Programming","'teamwork, communication and problem-solving'."],
["How can volunteering help young people's careers?","It can strengthen a CV","It replaces a degree","It guarantees a job","It is paid well","'strengthen a CV and open the door to future employment'."],
["The phrase 'open the door to' means …","create an opportunity for","close","delay","forget","Figurative: give access to."]]}
};

/* ---------- Listening clips (read aloud with text-to-speech; transcript shown in review) ---------- */
const LISTEN = {
l1:{x:"Good morning, everyone. A quick announcement before we start. The computer lab on the second floor will be closed on Thursday for maintenance. Thursday's networking session will move to Lab Three on the ground floor, at the same time, ten o'clock. Please bring your laptops, because the lab computers will not have the new software installed yet.",
q:[["Why will the second-floor lab be closed?","For maintenance","For an exam","For a holiday","For new students","'closed on Thursday for maintenance'."],["What should students bring on Thursday?","Their laptops","Their ID cards","Printed notes","Nothing","'Please bring your laptops'."]]},
l2:{x:"Woman: Excuse me, is this the bus to the city centre? Man: No, this one goes to the airport. You need number twelve, but it only comes every forty minutes. Woman: Oh no, I have a meeting at nine. Man: In that case, a taxi might be faster. The taxi stand is just behind the station.",
q:[["Where does the bus at the stop go?","To the airport","To the city centre","To the university","To the hospital","'No, this one goes to the airport.'"],["What does the man suggest?","Taking a taxi","Waiting for bus twelve","Walking","Cancelling the meeting","'a taxi might be faster'."]]},
l3:{x:"According to a recent survey of university students, sixty percent said they study better in the early morning, while only fifteen percent preferred late at night. Interestingly, the students who studied in the morning also reported getting more sleep. The researchers suggest that a regular sleep schedule may be more important for learning than the exact time of day.",
q:[["What percentage prefer studying late at night?","15%","60%","25%","40%","'only fifteen percent preferred late at night'."],["What do the researchers suggest is most important?","A regular sleep schedule","Studying at night","Studying in groups","Drinking coffee","'a regular sleep schedule may be more important'."]]},
l4:{x:"Man: Hi, I'd like to book a table for four people on Friday evening. Woman: Certainly. What time would you like? Man: Around eight, if possible. Woman: I'm sorry, eight is fully booked. I can offer you seven thirty or nine fifteen. Man: Seven thirty is fine. Woman: Great. Could I have your name and phone number, please?",
q:[["How many people is the booking for?","Four","Two","Eight","Seven","'a table for four people'."],["What time is the table booked for?","Seven thirty","Eight","Nine fifteen","Seven","'Seven thirty is fine.'"]]},
l5:{x:"Attention, passengers. Flight SV one-two-three to Jeddah, which was scheduled to depart at fourteen twenty, has been delayed by approximately forty-five minutes due to bad weather. The new boarding gate is B seven. We apologise for the inconvenience. Passengers are kindly asked to remain near the gate.",
q:[["Why is the flight delayed?","Bad weather","A technical problem","A missing pilot","A strike","'due to bad weather'."],["What is the new boarding gate?","B7","B17","A7","C7","'The new boarding gate is B seven.'"]]},
l6:{x:"Woman: Have you finished the report for the manager? Man: Almost. I just need to add the sales figures for March. Woman: You know the deadline is tomorrow at noon, right? Man: Yes, I'll send it to you this evening so you can check it first. Woman: Perfect, thanks.",
q:[["What does the man still need to add?","Sales figures for March","A title page","The manager's comments","Photos","'add the sales figures for March'."],["When is the deadline?","Tomorrow at noon","This evening","Next week","Today at noon","'the deadline is tomorrow at noon'."]]},
l7:{x:"Welcome to the National Museum. Today's guided tour will last about ninety minutes. We'll begin in the Prehistory Hall and finish in the Hall of the Two Holy Mosques. Photography is allowed, but please do not use a flash. The museum café on the ground floor is open until five o'clock.",
q:[["How long is the tour?","About ninety minutes","About thirty minutes","Two hours","Five hours","'about ninety minutes'."],["What are visitors NOT allowed to do?","Use a flash","Take photos","Visit the café","Join the tour","'please do not use a flash'."]]},
l8:{x:"Man: I'm thinking of joining the gym near the office. Woman: Which one, the one next to the bank? Man: Yes. They have a special offer: three months for the price of two. Woman: That sounds good, but I heard it's very crowded after work. Man: Then I'll go early in the morning, before work.",
q:[["What is the gym's special offer?","Three months for the price of two","Half price for students","One free month","Free personal training","'three months for the price of two'."],["When does the man decide to go?","Early in the morning","After work","At lunchtime","At weekends only","'I'll go early in the morning, before work.'"]]},
l9:{x:"Here is the weather forecast for Riyadh. Tomorrow will be sunny and hot, with a high of forty-three degrees. Winds will increase in the afternoon, and there is a chance of dust in the evening, so people with breathing problems should stay indoors. Temperatures will fall slightly at the weekend.",
q:[["What will the highest temperature be tomorrow?","43 degrees","34 degrees","40 degrees","45 degrees","'a high of forty-three degrees'."],["What is expected in the evening?","Dust","Rain","Fog","Snow","'a chance of dust in the evening'."]]},
l10:{x:"Woman: Good afternoon, technical support. How can I help? Man: Hello, I can't log in to the training platform. It says my password is wrong. Woman: When did you last change your password? Man: About six months ago. Woman: Passwords expire every ninety days. I'll send a reset link to your work email now.",
q:[["What is the man's problem?","He cannot log in to the platform","His computer is broken","He forgot his email address","The internet is slow","'I can't log in to the training platform'."],["What will the woman do?","Send a reset link to his work email","Change his username","Call his manager","Give him a new computer","'I'll send a reset link to your work email now.'"]]},
l11:{x:"Good evening, and welcome to today's lecture on healthy habits. Did you know that adults should aim to walk about seven thousand to ten thousand steps a day? Even short walks of ten minutes after meals can help control blood sugar. Tonight, I'll share three simple habits you can start this week.",
q:[["How many steps should adults aim for each day?","About 7,000 to 10,000","About 1,000","Exactly 3,000","20,000","'about seven thousand to ten thousand steps a day'."],["What can short walks after meals help with?","Controlling blood sugar","Improving eyesight","Learning languages","Sleeping less","'can help control blood sugar'."]]},
l12:{x:"Man: Excuse me, how do I get to the library? Woman: Go straight along this corridor, then turn left at the cafeteria. The library is the second door on your right. Man: Is it open now? Woman: Yes, until nine tonight, but the printing room closes at six.",
q:[["Where should the man turn left?","At the cafeteria","At the library","At the printing room","At the main gate","'turn left at the cafeteria'."],["When does the printing room close?","At six","At nine","At noon","It is closed today","'the printing room closes at six'."]]}
};

/* ---------- Random helpers ---------- */
let RND = Math.random;
function seedRandom(seed){let a=seed>>>0;RND=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const pick = arr => arr[Math.floor(RND()*arr.length)];
function shuffle(arr){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(RND()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
/* build an item with the correct answer first, then shuffle options */
function item(s,q,correct,wrongs,e,p){const o=shuffle([correct,...wrongs]);return{s,q,o,a:o.indexOf(correct),e,p}}

const W_ = {
 she:["Sara","Noura","Lama","Reem","Huda","Maha","Abeer","Hessa"],
 he:["Ahmed","Khalid","Faisal","Omar","Yousef","Saad","Turki","Majed"],
 place:["Jeddah","Abha","Dammam","Madinah","Taif","Tabuk","AlUla","Riyadh"],
 time:["last week","yesterday","two days ago","last month","in 2022","last Sunday"],
};
const person = () => RND()<.5?{n:pick(W_.she),p:"she",o:"her",x:"her"}:{n:pick(W_.he),p:"he",o:"him",x:"his"};
const cap = s => s[0].toUpperCase()+s.slice(1);

/* ---------- Structure (grammar) generators ---------- */
const STRUCT = [
 ()=>{const P=person(),[a,b]=pick([["more time","join the evening course"],["a car","drive to work"],["more money","buy a new laptop"],["a garden","grow vegetables"]]);
  return item("S",`If ${P.n} ___ ${a}, ${P.p} would ${b}.`,"had",["has","will have","having"],"Second conditional (unreal present): If + past simple, would + base verb.")},
 ()=>{const [sub,c,f,r]=pick([["it","rains",["will rain","rained","raining"],"we will stay at home"],["the bus","arrives",["will arrive","arrived","arriving"],"we will be late for work"],["it","is",["will be","was","being"],"they will go to the beach"],["the meeting","finishes",["will finish","finished","finishing"],"we will have lunch together"]]);
  const mid=c==="is"?" sunny":c==="finishes"?" early":c==="arrives"?" late":"";
  return item("S",`If ${sub} ___${mid} tomorrow, ${r}.`,c,f,"First conditional: If + present simple, will + base verb.")},
 ()=>{const P=person(),[v,c,w,obj]=pick([["studied harder","would have passed",["would pass","will pass","had passed"],"the exam"],["left earlier","would have caught",["would catch","will catch","had caught"],"the train"],["saved the file","wouldn't have lost",["won't lose","didn't lose","hadn't lost"],"the data"]]);
  return item("S",`If ${P.n} had ${v}, ${P.p} ___ ${obj}.`,c,w,"Third conditional (past regret): If + past perfect, would have + past participle.")},
 ()=>{const [n,pp,ing,ag]=pick([["report","prepared","preparing","the committee"],["new bridge","opened","opening","the minister"],["letter","written","writing","the director"],["project","approved","approving","the board"],["email","sent","sending","the HR team"]]);
  return item("S",`The ${n} ___ by ${ag} ${pick(W_.time)}.`,"was "+pp,[pp,"has "+pp,"is "+ing],"Passive voice, past simple: was/were + past participle (a finished time is given).")},
 ()=>{const [n,pp]=pick([["new labs","opened"],["trees","planted"],["schools","built"],["courses","added"]]);const k=pick(["Three","Several","Many","Five"]);
  return item("S",`${k} ${n} ___ in the city since last year.`,"have been "+pp,["has been "+pp,"have "+pp,"were "+pp.replace(/ed$/,"ing")],"Present perfect passive with 'since': have/has been + past participle; plural subject → have.")},
 ()=>{const P=person(),[adj,prep,rest]=pick([["interested","in","learning data analysis"],["good","at","solving problems"],["afraid","of","flying"],["proud","of","her team"],["responsible","for","the training budget"],["famous","for","its dates"],["keen","on","photography"],["similar","to","the old version"],["different","from","the others"]]);
  const subj=adj==="famous"?pick(["Qassim","AlAhsa","Madinah"]):adj==="similar"||adj==="different"?"This design":P.n; const be="is";
  return item("S",`${subj} ${be} ${adj} ___ ${rest.replace("her team",P.x+" team")}.`,prep,shuffle(["in","at","of","for","to","on","from","with"].filter(x=>x!==prep)).slice(0,3),`The adjective '${adj}' is followed by '${prep}'.`)},
 ()=>{const v=pick([["Each of the trainees","has","have",["are","were"],"'Each of' takes a singular verb."],["Neither the manager nor the trainers","are","is",["be","was"],"With neither…nor, the verb agrees with the nearer subject (trainers → are)."],["The number of students","is","are",["were","have"],"'The number of' takes a singular verb."],["Everyone in the class","has","have",["are","were"],"'Everyone' is singular."],["A number of employees","have","has",["is","was"],"'A number of' means 'many' and takes a plural verb."]]);
  const tail=v[1]==="is"||v[2]==="is"&&v[1]==="are"?(v[0].startsWith("Neither")?"available today.":"increasing every year."):"a laptop.";
  const tl=v[0].startsWith("Neither")?" available today.":v[0].startsWith("The number")?" increasing every year.":v[0].startsWith("A number")?" asked for a day off.":" a laptop.";
  const q=v[0].startsWith("A number")?`${v[0]} ___ asked for a day off.`:`${v[0]} ___${tl}`;
  const fix=v[0].startsWith("A number")?["have","has","is","was"]:null;
  return item("S",q,v[1],[v[2],...v[3]],v[4])},
 ()=>{const [adj,sup,cmp,wr]=pick([["difficult","the most difficult","more difficult","difficultest"],["interesting","the most interesting","more interesting","interestingest"],["expensive","the most expensive","more expensive","expensivest"],["useful","the most useful","more useful","usefulest"]]);const n=pick(["project","course","book","task"]);
  return item("S",`This is ___ ${n} I have ever ${{project:"worked on",course:"taken",book:"read",task:"done"}[n]}.`,sup,[cmp,"the "+wr,adj],"Superlative of a long adjective: the most + adjective.")},
 ()=>{const [a,cmp,wr1,wr2]=pick([["tall","taller","more tall","tallest"],["fast","faster","more fast","fastest"],["cheap","cheaper","more cheaper","cheapest"],["big","bigger","biger","more big"],["easy","easier","more easy","easyer"]]);const P=person(),Q=person();
  return item("S",`${P.n}'s ${pick(["car","phone","laptop","bag"])} is ___ than ${Q.n}'s.`,cmp,[wr1,wr2,a],"Short adjective comparative: adjective + -er + than.")},
 ()=>{const P=person(),ev=pick(["lecture","meeting","film","match","workshop"]);
  return item("S",`By the time ${P.n} arrived, the ${ev} ___.`,"had already started",["has already started","already starts","is starting"],"Past perfect: an action completed before another past action.")},
 ()=>{const P=person(),[v,kind,ing,base,rest]=pick([["looks forward to","ing","meeting","meet","the new manager"],["enjoys","ing","reading","read","novels"],["avoided","ing","driving","drive","in the rain"],["suggested","ing","taking","take","a short break"],["decided","to","studying","study","abroad"],["hopes","to","getting","get","a scholarship"],["agreed","to","helping","help","us"],["plans","to","visiting","visit","AlUla"]]);
  const corr=kind==="ing"?ing:"to "+base;
  return item("S",`${P.n} ${v} ___ ${rest}.`,corr,kind==="ing"?["to "+base,base,base.replace(/e$/,"")+"ed"]:[ing,base,"to "+ing],kind==="ing"?`'${v.split(" ")[0]}' is followed by the -ing form.`:`'${v}' is followed by to + base verb.`)},
 ()=>{const [blank,ans,w,why]=pick([["___ the heavy rain, the event continued as planned.","Despite",["Although","Because","However"],"Despite + noun phrase; although needs a full clause."],["___ it was raining, the event continued as planned.","Although",["Despite","Because of","In spite"],"Although + clause (subject + verb)."],["The road was closed. ___, we arrived on time.","However",["Although","Despite","Because"],"However links two sentences and shows contrast."],["We stayed at home ___ the sandstorm.","because of",["because","although","despite of"],"Because of + noun phrase; because + clause."]]);
  return item("S",blank,ans,w,why)},
 ()=>{const P=person(),[wh,v,pres]=pick([["where","lived","live"],["when","started","start"],["why","left","leave"],["how","travelled","travel"]]);
  return item("S",`${P.n} asked me ${wh} ___.`,"I "+v,["did I "+pres,"do I "+pres,"I did "+v],"Reported questions use statement word order (subject + verb) and no 'do/did'.")},
 ()=>{const [n,c]=pick([["milk",0],["money",0],["information",0],["water",0],["chairs",1],["students",1],["books",1],["apples",1]]);
  return c?item("S",`There aren't ___ ${n} left in the room.`,"many",["much","a little","less"],"'Many' with plural countable nouns."):item("S",`There isn't ___ ${n} left.`,"much",["many","a few","few"],"'Much' with uncountable nouns in negatives and questions.")},
 ()=>{const v=pick([["The trainer ___ course I took was excellent.","whose",["who","which","whom"],"'Whose' shows possession."],["This is the city ___ I was born.","where",["which","who","whose"],"'Where' for places (= in which)."],["The woman ___ called you is my manager.","who",["which","whose","where"],"'Who' for people as the subject."],["The laptop ___ I bought last week is very fast.","which",["who","where","whose"],"'Which/that' for things."]]);
  return item("S",v[0],v[1],v[2],v[3])},
 ()=>{const P=person(),[job,art]=pick([["engineer","an"],["honest person","an"],["university student","a"],["doctor","a"],["IT specialist","an"],["teacher","a"]]);
  return item("S",`${P.n} is ___ ${job}.`,art,[art==="an"?"a":"an","the","—"],art==="an"?"'An' before a vowel sound (an hour, an honest, an engineer).":"'A' before a consonant sound (a university, a doctor).")},
 ()=>{const P=person(),[t,ans]=pick([["five years","for"],["2019","since"],["a long time","for"],["last summer","since"],["three months","for"],["January","since"]]);
  return item("S",`${P.n} has worked at the institute ___ ${t}.`,ans,[ans==="for"?"since":"for","during","from"],ans==="for"?"'For' + a period of time.":"'Since' + a starting point in time.")},
 ()=>{const P=person();const a=pick(["play football","live in Abha","walk to school","drink tea"]);
  return item("S",`${P.n} ___ ${a} when ${P.p} was a child, but not anymore.`,"used to",["use to","is used to","was used"],"'Used to' + base verb = a past habit that is no longer true.")},
 ()=>{const v=pick([["This box is ___ heavy for me to carry.","too",["enough","so","such"],"Too + adjective = more than is acceptable."],["He isn't old ___ to drive.","enough",["too","so","very"],"Adjective + enough."],["It was ___ a good film that we watched it twice.","such",["so","too","very"],"Such + a + adjective + noun + that."],["The test was ___ easy that everyone passed.","so",["such","too","enough"],"So + adjective + that."]]);
  return item("S",v[0],v[1],v[2],v[3])},
 ()=>{const P=person(),v=pick([["is a trainer",`isn't ${P.p}`,[`doesn't ${P.p}`,`is ${P.p}`,`wasn't ${P.p}`],"Positive 'is' → negative tag 'isn't'."],["can swim",`can't ${P.p}`,[`doesn't ${P.p}`,`can ${P.p}`,`couldn't ${P.p}`],"Modal 'can' → tag 'can't'."],["finished the work",`didn't ${P.p}`,[`hasn't ${P.p}`,`wasn't ${P.p}`,`did ${P.p}`],"Past simple → tag with 'didn't'."],["has already left",`hasn't ${P.p}`,[`didn't ${P.p}`,`isn't ${P.p}`,`has ${P.p}`],"Present perfect 'has' → tag 'hasn't'."]]);
  return item("S",`${P.n} ${v[0]}, ___?`,v[1],v[2],"Question tag: "+v[3])},
 ()=>{const a=pick(["more free time","a bigger office","a faster computer","my own car"]);
  return item("S",`I wish I ___ ${a}.`,"had",["have","will have","having"],"Wish + past simple for an unreal present situation.")},
 ()=>{const P=person();
  return item("S",`${P.n} ___ to ${pick(W_.place)} ${pick(["last year","in 2021","two weeks ago","last summer"])}.`,"went",["has gone","goes","has been going"],"Past simple with a finished past time expression.")},
 ()=>{const v=pick([["The lights are off. They ___ be at home.","can't",["mustn't","needn't","shouldn't"],"'Can't' = logical certainty that something is not true."],["He has been working all day. He ___ be tired.","must",["can't","needn't","mustn't"],"'Must' = logical certainty that something is true."],["You ___ bring food; lunch is provided.","don't have to",["mustn't","can't","haven't"],"'Don't have to' = not necessary."]]);
  return item("S",v[0],v[1],v[2],v[3])},
 ()=>{const [corr,ws,frame]=pick([["informative",["inform","information","informatively"],"The trainer gave a very ___ presentation."],["successfully",["success","successful","succeed"],"The team ___ completed the project."],["decision",["decide","decisive","decided"],"The manager made an important ___."],["improvement",["improve","improved","improving"],"There has been a big ___ in the results."],["carefully",["careful","care","careless"],"Please read the instructions ___."]]);
  return item("S",frame,corr,ws,"Word form: choose the part of speech the sentence needs (adjective before a noun, adverb to describe a verb, noun after an article).")},
 ()=>{const k=pick(["children","students","workers"]);
  return item("S",`Look! The ${k} ___ in the garden.`,"are playing",["play","plays","played"],"Present continuous for an action happening now ('Look!').")},
 ()=>{return item("S",`You will miss the ${pick(["bus","flight","train","lecture"])} ___ you hurry.`,"unless",["if","when","because"],"Unless = if … not.")},
 ()=>{const P=person(),[n,pp,base]=pick([["car","repaired","repair"],["hair","cut","cut"],["laptop","fixed","fix"],["house","painted","paint"]]);
  return item("S",`${P.n} had ${P.x} ${n} ___ ${pick(["yesterday","last week"])}.`,pp,[base==="cut"?"cutting":base,base==="cut"?"to cut":base+"ing","to "+(base==="cut"?"cutting":base)],"Causative: have + object + past participle (someone else did it).")},
 ()=>{return item("S",`Look at those dark clouds! It ___ rain.`,"is going to",["will be","is","would"],"'Be going to' for a prediction based on present evidence.")},
 ()=>{const P=person(),[pl,v]=pick([["library","borrow a book"],["bank","open an account"],["pharmacy","buy some medicine"],["airport","meet a friend"]]);const base=v.split(" ")[0],rest=v.split(" ").slice(1).join(" ");
  return item("S",`${P.n} went to the ${pl} ___ ${rest}.`,"to "+base,["for "+base,base+"ing","for "+base+"ing"],"Infinitive of purpose: to + base verb.")},
 ()=>{const P=person();return item("S",`${P.n} has been studying English ___ three hours.`,"for",["since","from","during"],"Present perfect continuous + for + duration.")},
];

/* ---------- Compositional analysis generators ---------- */
/* Type 1: find the underlined part with an error. Segments are marked [A]..[D]. */
function errItem(segs,bad,why){return{s:"C",q:"Choose the underlined part that contains an error:  "+segs.map((x,i)=>`[${"ABCD"[i]}]${x}`).join(" "),o:["A","B","C","D"],a:bad,e:why}}
const COMP = [
 ()=>{const k=pick(["students","trainees","engineers","employees"]);return errItem([`The ${k}`,"has finished",`their ${pick(["projects","reports","tasks"])}`,"on time."],1,`Plural subject '${k}' needs 'have finished'.`)},
 ()=>{const P=person();return errItem([P.n,"didn't went",`to the ${pick(["meeting","lecture","party"])}`,`${pick(["yesterday","last night"])}.`],1,"After 'didn't' use the base form: 'didn't go'.")},
 ()=>errItem(["Each of the",pick(["trainees","students","workers"]),"have","a laptop."],2,"'Each of' takes a singular verb: 'has'."),
 ()=>{const P=person(),Q=person();return errItem([`${P.n} is`,"more taller","than",`${Q.n}.`],1,"Double comparative: 'taller' already compares, so remove 'more'.")},
 ()=>errItem(["I have lived here","since five years,","and I","really like it."],1,"Use 'for' with a period of time: 'for five years'."),
 ()=>{const u=pick(["informations","advices","equipments","furnitures"]);return errItem([`The ${u}`,"you sent","were","very useful."],0,`'${u.replace(/s$/,"")}' is uncountable: 'The ${u.replace(/s$/,"")} … was'.`)},
 ()=>{const P=person();return errItem([P.n,"speaks English","very good","at work."],2,"Use the adverb 'well' to describe a verb.")},
 ()=>{const P=person();return errItem([`${P.n} is`,"interested on","learning","new skills."],1,"The correct preposition is 'interested in'.")},
 ()=>{const P=person();return errItem([P.n,"is studying at","a university","for become a nurse."],3,"Infinitive of purpose: 'to become', not 'for become'.")},
 ()=>{const P=person();return errItem([`${P.n} looks forward`,"to see","you","next week."],1,"'Look forward to' is followed by -ing: 'to seeing'.")},
 ()=>{const P=person(),Q=person();return errItem([`${P.n} has known ${Q.n}`,"since","they","are children."],3,"With 'since' + past event: 'since they were children'.")},
 ()=>errItem(["If I","will have","time, I","will call you."],1,"First conditional: 'If I have time' (no 'will' in the if-clause).")
];
/* Type 2: choose the correctly written sentence. */
const COMP2 = [
 ()=>{const P=person();return item("C","Choose the correctly written sentence:",`I don't know where ${P.n} lives.`,[`I don't know where does ${P.n} live.`,`I don't know where ${P.n} does live.`,`I don't know where lives ${P.n}.`],"Indirect questions use statement word order.")},
 ()=>{const P=person(),pl=pick(W_.place);return item("C","Choose the correctly written sentence:",`${P.n} has never been to ${pl}.`,[`${P.n} has never went to ${pl}.`,`${P.n} never has been to ${pl}.`,`${P.n} have never been to ${pl}.`],"Present perfect: has + past participle (been), and the adverb goes after 'has'.")},
 ()=>item("C","Choose the sentence with correct punctuation and grammar:","Although it was late, we continued working.",["Although it was late but we continued working.","Although it was late. We continued working.","Despite it was late, we continued working."],"Use either 'although' or 'but', not both; 'despite' needs a noun phrase."),
 ()=>item("C","Choose the best sentence to complete the paragraph: 'Many people want to learn new skills. ___ Online courses solve this problem.'","However, they often have little free time.",["Therefore, they have plenty of free time.","For example, courses are online.","In conclusion, skills are important."],"The missing sentence must present the problem that the next sentence solves.")
];

/* ---------- Test builder ---------- */
const SIZES = { quick:{R:16,S:12,L:8,C:4,min:60}, full:{R:40,S:30,L:20,C:10,min:180} };
function lastSeen(){try{return JSON.parse(localStorage.getItem("stepup_seen")||"[]")}catch(e){return[]}}
function remember(ids){try{localStorage.setItem("stepup_seen",JSON.stringify(ids))}catch(e){}}
function drawPool(pool,count,per,seen){
 // prefer items not used in the previous attempt
 const keys=Object.keys(pool),fresh=shuffle(keys.filter(k=>!seen.includes(k))),old=shuffle(keys.filter(k=>seen.includes(k)));
 return fresh.concat(old).slice(0,Math.ceil(count/per));
}
function makeTest(size,seed){
 seedRandom(seed);const N=SIZES[size],seen=lastSeen(),out=[];
 const rIds=drawPool(PASSAGES,N.R,5,seen),lIds=drawPool(LISTEN,N.L,2,seen);
 rIds.forEach(id=>shuffle(PASSAGES[id].q).slice(0,Math.min(5,N.R/rIds.length|0||5)).forEach(z=>out.push(item("R",z[0],z[1],z.slice(2,5),z[5],id))));
 lIds.forEach(id=>LISTEN[id].q.forEach(z=>out.push(item("L",z[0],z[1],z.slice(2,5),z[5],id))));
 const R=out.filter(x=>x.s==="R").slice(0,N.R),L=out.filter(x=>x.s==="L").slice(0,N.L);
 const fam=shuffle(STRUCT.map((f,i)=>i));const S=[];const used=new Set();
 for(let k=0;S.length<N.S;k++){const it=STRUCT[fam[k%fam.length]]();if(used.has(it.q))continue;used.add(it.q);S.push(it)}
 const cf=shuffle(COMP),c2=shuffle(COMP2),C=[];
 for(let k=0;C.length<N.C;k++){const it=(k%3===2?c2[(k/3|0)%c2.length]:cf[k%cf.length])();if(used.has(it.q+it.o.join()))continue;used.add(it.q+it.o.join());C.push(it)}
 remember(rIds.concat(lIds));
 return R.concat(S,L,C).map((q,i)=>({...q,id:i}));
}
