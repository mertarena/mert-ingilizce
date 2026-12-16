// 10 distinct 10-question practice tests per CEFR level (A1-C2 = 600 unique questions)
window.SEVIYE_TEST_SETLERI = {
  A1: [
    // A1 - Test 1: To Be & Basic Greetings
    [
      ['I ___ a student and I love learning English.', ['am', 'is', 'are', 'be'], 0, '"I" oznesi ile "am" kullanilir.', 'I am', 'Ben ...yim'],
      ['She ___ my English teacher.', ['is', 'are', 'am', 'do'], 0, '"She" tekil oznesi ile "is" kullanilir.', 'She is', 'O ...dir'],
      ['They ___ from Izmir.', ['are', 'is', 'am', 'does'], 0, '"They" cogul oznesi ile "are" kullanilir.', 'They are', 'Onlar ...dir'],
      ['"Goodbye" kelimesinin karsiti selamlasma hangisidir?', ['Hello', 'Night', 'Please', 'Sorry'], 0, 'Hello (merhaba) <-> Goodbye (hosca kal).', 'Hello / Goodbye', 'Merhaba / Hosca kal'],
      ['What ___ your name?', ['is', 'are', 'am', 'do'], 0, '"your name" tekil oldugu icin "is" kullanilir.', 'What is your name?', 'Adin nedir?'],
      ['We ___ not tired right now.', ['are', 'is', 'am', 'be'], 0, '"We" ile olumsuz "are not" kullanilir.', 'We are not', 'Biz ... degiliz'],
      ['"Thank you" ifadesinin Turkce anlami nedir?', ['Tesekkur ederim', 'Ozur dilerim', 'Gunaydin', 'Hos geldin'], 0, 'Thank you = Tesekkur ederim.', 'Thank you', 'Tesekkur ederim'],
      ['___ he your brother?', ['Is', 'Are', 'Am', 'Do'], 0, '"He" ile soru sorarken "Is he...?" kullanilir.', 'Is he...?', 'O ... mi?'],
      ['"Good morning" ne zaman soylenir?', ['Sabah', 'Gece yarisi', 'Oglen yemeginde', 'Uyumadan once'], 0, 'Good morning = Gunaydin (sabah).', 'Good morning', 'Gunaydin'],
      ['My parents ___ at home today.', ['are', 'is', 'am', 'has'], 0, '"My parents" cogul oldugu icin "are" alir.', 'Parents are', 'Ebeveynler ...dir']
    ],
    // A1 - Test 2: Articles, Plurals & Demonstratives
    [
      ['She eats ___ apple every morning.', ['an', 'a', 'two', 'are'], 0, 'Sesli harfle okunan tekil isim onunde "an" kullanilir.', 'an apple', 'bir elma'],
      ['"Book" kelimesinin cogulu nedir?', ['books', 'bookes', 'bookies', 'book'], 0, 'Genel cogul kurali: isim + s (books).', 'books', 'kitaplar'],
      ['There ___ a pen on my desk.', ['is', 'are', 'am', 'be'], 0, 'Tekil isim (a pen) icin "There is" kullanilir.', 'There is', 'Var (tekil)'],
      ['There ___ five chairs in the classroom.', ['are', 'is', 'am', 'was'], 0, 'Cogul isim (five chairs) ile "There are" kullanilir.', 'There are', 'Var (cogul)'],
      ['"Child" kelimesinin duzensiz cogulu hangisidir?', ['children', 'childs', 'childes', 'childrens'], 0, 'Child -> children (duzensiz cogul).', 'children', 'cocuklar'],
      ['Look at ___ bird in the sky over there!', ['that', 'these', 'those', 'an'], 0, 'Uzaktaki tekil nesne icin "that" kullanilir.', 'that', 'su'],
      ['___ are my new notebooks right here.', ['These', 'This', 'That', 'It'], 0, 'Yakindaki cogul nesneler icin "These" kullanilir.', 'These', 'bunlar'],
      ['He bought ___ umbrella because it started raining.', ['an', 'a', 'thees', 'some'], 0, '"umbrella" sesli sesle basladigi icin "an" alir.', 'an umbrella', 'bir semsiye'],
      ['"Box" kelimesinin cogul hali hangisidir?', ['boxes', 'boxs', 'boxies', 'boxen'], 0, '-x ile biten isimler cogulda "-es" alir (boxes).', 'boxes', 'kutular'],
      ['Is there ___ university near your house?', ['a', 'an', 'are', 'these'], 0, '"university" /y/ unsuzuyle okundugu icin "a" alir.', 'a university', 'bir universite']
    ],
    // A1 - Test 3: Present Simple Positive & Negative
    [
      ['My sister ___ to school by bus every day.', ['goes', 'go', 'going', 'is go'], 0, '3. tekil sahista (she) "go" fiili "goes" olur.', 'go -> goes', 'gider'],
      ['I ___ coffee every morning.', ['drink', 'drinks', 'drinking', 'am drink'], 0, '"I" oznesi ile genis zamanda fiil yalin kalir.', 'I drink', 'Ben icerim'],
      ['He ___ football on Saturdays.', ['plays', 'play', 'playing', 'are play'], 0, '"He" oznesi genis zamanda fiile -s ekler.', 'plays', 'oynar'],
      ['They ___ live in Ankara; they live in Bursa.', ["don't", "doesn't", "aren't", "isn't"], 0, 'Genis zamanda "they" icin olumsuz "don’t" kullanilir.', "don't live", 'yasamaz'],
      ['She ___ like cold weather.', ["doesn't", "don't", "isn't", "aren't"], 0, '"She" icin genis zaman olumsuzu "doesn’t + V1"dir.', "doesn't like", 'sevmez'],
      ['___ you speak English?', ['Do', 'Does', 'Are', 'Is'], 0, '"You" ile genis zaman sorusu "Do" ile kurulur.', 'Do you...?', 'Sen ... misin?'],
      ['___ your father work in a hospital?', ['Does', 'Do', 'Is', 'Are'], 0, 'Tekil ozne (your father = he) ile "Does" sorulur.', 'Does he...?', 'O ... mi?'],
      ['Water ___ at 100 degrees Celsius.', ['boils', 'boil', 'boiling', 'is boil'], 0, 'Bilimsel gercekler Present Simple ile kurulur (boils).', 'boils', 'kaynar'],
      ['We usually ___ dinner at seven o’clock.', ['have', 'has', 'having', 'are have'], 0, '"We" oznesi ile "have" kullanilir.', 'We have', 'Biz yeriz/sahibiz'],
      ['My cat always ___ on the warm sofa.', ['sleeps', 'sleep', 'sleeping', 'is sleep'], 0, 'Aliskanlik ve tekil ozne (my cat): sleeps.', 'sleeps', 'uyur']
    ],
    // A1 - Test 4: Present Continuous (Right Now)
    [
      ['Look! The baby ___ right now.', ['is sleeping', 'sleeps', 'sleep', 'slept'], 0, '"Look!" ve "right now" simdiki zaman (is sleeping) ister.', 'is sleeping', 'su anda uyuyor'],
      ['I ___ an English book at the moment.', ['am reading', 'read', 'reads', 'reading'], 0, '"at the moment" simdiki zaman gerektirir: am reading.', 'am reading', 'okuyorum'],
      ['They ___ dinner in the kitchen now.', ['are cooking', 'cook', 'cooks', 'is cooking'], 0, '"They" ile simdiki zaman: are cooking.', 'are cooking', 'pisiriyorlar'],
      ['Listen! Someone ___ at the door.', ['is knocking', 'knocks', 'knock', 'are knocking'], 0, '"Listen!" su anda olan eylemi gosterir.', 'is knocking', 'kapiyi caliyor'],
      ['Why ___ you wearing a heavy coat today?', ['are', 'is', 'do', 'does'], 0, 'V-ing ile simdiki zaman sorusunda "are" kullanilir.', 'Why are you...?', 'Neden ...yorsun?'],
      ['She ___ watching TV; she is studying.', ["isn't", "doesn't", "don't", "aren't"], 0, 'Simdiki zamanda "she" olumsuzu: isn’t + V-ing.', "isn't watching", 'izlemiyor'],
      ['The children are ___ in the garden.', ['running', 'runing', 'runs', 'ran'], 0, 'Kisa sesli + unsuzde son harf ciftlesir: running.', 'running', 'kosuyor'],
      ['Be quiet! Our teacher ___ to us.', ['is speaking', 'speaks', 'speak', 'are speaking'], 0, '"Be quiet!" su ana isaret eder: is speaking.', 'is speaking', 'konusuyor'],
      ['We are ___ a letter to our cousin now.', ['writing', 'writeing', 'writes', 'wrote'], 0, '"write" sonundaki -e dusup -ing eklenir: writing.', 'writing', 'yaziyor'],
      ['What ___ Ali doing in his room?', ['is', 'are', 'does', 'do'], 0, 'Ali tekil ozne + doing -> "is".', 'What is he doing?', 'Ne yapiyor?']
    ],
    // A1 - Test 5: Possessives & Pronouns
    [
      ['This is Ahmet. ___ sister is a doctor.', ['His', 'Her', 'Its', 'Their'], 0, 'Erkek sahibi belirtmek icin "His" kullanilir.', 'His', 'Onun (erkek)'],
      ['Ayse loves reading. ___ favorite book is about history.', ['Her', 'His', 'We', 'She'], 0, 'Kadin sahibi belirtmek icin "Her" kullanilir.', 'Her', 'Onun (kadin)'],
      ['We live in a small town. ___ house has a garden.', ['Our', 'Us', 'We', 'Theirs'], 0, '"Bizim" anlaminda "Our" iyelik sifati kullanilir.', 'Our', 'Bizim'],
      ['Please give this notebook to ___. I need it.', ['me', 'I', 'my', 'mine'], 0, 'Edat ("to") sonrasinda nesne zamiri "me" gelir.', 'to me', 'bana'],
      ['That blue bag belongs to Zeynep. It is ___.', ['hers', 'her', 'she', 'him'], 0, 'Isim olmadan "onunki" anlaminda "hers" kullanilir.', 'hers', 'onunki'],
      ['The dog is wagging ___ tail happily.', ['its', "it's", 'his', 'their'], 0, 'Hayvan/cansiz iyelik sifati kesmesiz "its"tir.', 'its', 'onun'],
      ['Can you help ___ with these heavy boxes?', ['us', 'we', 'our', 'ours'], 0, 'Fiil sonrasinda nesne zamiri "us" kullanilir.', 'help us', 'bize yardim et'],
      ['This is ___ teacher, Mr. Kaya.', ["Mert's", 'Merts', 'Mert', 'Mert is'], 0, 'Sahiplik eki tekil isimde ’s ile yazilir (Mert’s).', "Mert's", 'Mert’in'],
      ['Where are the students? I cannot see ___.', ['them', 'they', 'their', 'theirs'], 0, 'Fiilden sonra cogul nesne zamiri "them" gelir.', 'them', 'onlari'],
      ['Whose keys are these? Are they ___?', ['yours', 'your', 'you', 'mine you'], 0, '"Seninki mi?" sorusunda isim yoksa "yours" kullanilir.', 'yours', 'seninki']
    ],
    // A1 - Test 6: Prepositions of Time & Place (in / on / at)
    [
      ['Our English lesson starts ___ nine o’clock.', ['at', 'on', 'in', 'to'], 0, 'Tam saatlerin onunde "at" kullanilir.', 'at 9 o’clock', 'saat dokuzda'],
      ['My birthday is ___ May.', ['in', 'on', 'at', 'by'], 0, 'Aylarin onunde "in" kullanilir.', 'in May', 'Mayis ayinda'],
      ['We have a math quiz ___ Monday.', ['on', 'in', 'at', 'from'], 0, 'Gunlerin onunde "on" kullanilir.', 'on Monday', 'Pazartesi gunu'],
      ['The cat is hiding ___ the table.', ['under', 'between', 'on', 'at'], 0, '"Masanin altinda" = under the table.', 'under', 'altinda'],
      ['She likes drinking warm tea ___ the evening.', ['in', 'on', 'at', 'of'], 0, '"in the morning / afternoon / evening" kalibi kullanilir.', 'in the evening', 'aksamleyin'],
      ['The stars shine brightly ___ night.', ['at', 'in', 'on', 'over'], 0, '"Gece" icin sabit edat "at night"tir.', 'at night', 'geceleyin'],
      ['There is a clock ___ the wall.', ['on', 'in', 'under', 'between'], 0, 'Duvar yuzeyinde asili nesne icin "on the wall" kullanilir.', 'on the wall', 'duvarda'],
      ['The pharmacy is ___ the bank and the bakery.', ['between', 'under', 'inside', 'above'], 0, 'Iki yerin arasinda = between.', 'between', 'arasinda'],
      ['Children love playing snowballs ___ winter.', ['in', 'on', 'at', 'for'], 0, 'Mevsimlerin onunde "in" kullanilir.', 'in winter', 'kisin'],
      ['Wait for me ___ the bus stop.', ['at', 'in', 'under', 'between'], 0, 'Durak/nokta konumlarinda "at the bus stop" kullanilir.', 'at the bus stop', 'otobus duraginda']
    ],
    // A1 - Test 7: Can / Can't & Imperatives
    [
      ['Birds ___ fly high in the sky.', ['can', 'cans', 'are can', 'to can'], 0, 'Yetenek bildiren "can" ek almaz.', 'can fly', 'ucabilir'],
      ['I ___ swim very well; I am still learning.', ["can't", "don't can", "am not can", "not can"], 0, '"can" olumsuzu "can’t" (cannot) seklindedir.', "can't swim", 'yuzemez'],
      ['___ you play the guitar?', ['Can', 'Do can', 'Are can', 'Does can'], 0, '"Can" ile soru cumlesi "Can you...?" diye baslar.', 'Can you...?', '... yapabilir misin?'],
      ['___ your books and turn to page ten, please.', ['Open', 'Opens', 'Opening', 'To open'], 0, 'Emir cumlesi yalin fiil (Open) ile baslar.', 'Open', 'Ac'],
      ['___ forget to bring your dictionary tomorrow.', ["Don't", "Doesn't", "Not", "No"], 0, 'Olumsuz emir cumlesi "Don’t + V1" ile kurulur.', "Don't forget", 'Unutma'],
      ['Fish can swim, ___ they cannot walk.', ['but', 'and', 'or', 'so'], 0, 'Zit yetenekleri "but" (ama) baglaci ayirir.', 'but', 'ama / fakat'],
      ['Please ___ quiet in the library.', ['be', 'is', 'are', 'being'], 0, 'Emir cumlesinde sifat onunde yalin "be" kullanilir.', 'Be quiet', 'Sessiz ol'],
      ['Can your little brother ride a bike? — Yes, he ___.', ['can', 'does', 'is', 'do'], 0, '"Can" sorusuna kisa cevap "Yes, he can." olur.', 'Yes, he can', 'Evet yapabilir'],
      ['You can ___ fresh fruit at that market.', ['buy', 'buys', 'buying', 'bought'], 0, '"can" sonrasinda fiil daima yalin (V1) olur.', 'can + V1', 'satin alabilirsin'],
      ['___ left at the traffic lights.', ['Turn', 'Turns', 'Turning', 'To turn'], 0, 'Yon tarifinde yalin fiille emir verilir: Turn left.', 'Turn left', 'Sola don']
    ],
    // A1 - Test 8: Wh- Questions & Time/Numbers
    [
      ['___ do you live? — In Antalya.', ['Where', 'Who', 'When', 'Why'], 0, 'Yer sormak icin "Where" (nerede) kullanilir.', 'Where', 'Nerede'],
      ['___ is that woman at the door? — She is my aunt.', ['Who', 'What', 'Where', 'Which'], 0, 'Kisi sormak icin "Who" (kim) kullanilir.', 'Who', 'Kim'],
      ['___ does the train leave? — At half past three.', ['When', 'Who', 'Whose', 'How many'], 0, 'Zaman sormak icin "When" (ne zaman) kullanilir.', 'When', 'Ne zaman'],
      ['___ brothers do you have? — Two.', ['How many', 'How much', 'Who', 'What'], 0, 'Sayilabilen cogul isimlerde "How many" kullanilir.', 'How many', 'Kac tane'],
      ['___ is this red T-shirt? — Fifty liras.', ['How much', 'How many', 'How old', 'Where'], 0, 'Fiyat sormak icin "How much" kullanilir.', 'How much', 'Ne kadar'],
      ['___ are you smiling? — Because I passed my exam!', ['Why', 'What', 'Who', 'When'], 0, 'Sebep sormak icin "Why" (neden) kullanilir.', 'Why', 'Neden'],
      ['"Half past four" saati kactir?', ['04:30', '04:15', '03:30', '04:45'], 0, 'Half past four = Dort bucuk (04:30).', 'Half past four', 'Dort bucuk'],
      ['Which day comes right after Wednesday?', ['Thursday', 'Tuesday', 'Friday', 'Monday'], 0, 'Wednesday (Carsamba) -> Thursday (Persembe).', 'Thursday', 'Persembe'],
      ['___ is your favorite color, blue or green?', ['Which', 'Who', 'When', 'Why'], 0, 'Secenekler arasindan sorarken "Which" (hangisi) kullanilir.', 'Which', 'Hangisi'],
      ['___ old is your grandfather? — He is seventy.', ['How', 'What', 'Who', 'Which'], 0, 'Yas sormak icin "How old" kullanilir.', 'How old', 'Kac yasinda']
    ],
    // A1 - Test 9: Core A1 Adjectives & Opposites
    [
      ['"Happy" kelimesinin zit anlamlisi hangisidir?', ['Sad', 'Glad', 'Kind', 'Fast'], 0, 'Happy (mutlu) <-> Sad (uzgun).', 'Happy / Sad', 'Mutlu / Uzgun'],
      ['This suitcase is very ___; I cannot lift it alone.', ['heavy', 'light', 'short', 'clean'], 0, 'Kaldirilamayan bavul "heavy" (agir) olur.', 'heavy', 'agir'],
      ['The turtle is slow, but the cheetah is very ___.', ['fast', 'dirty', 'cold', 'late'], 0, 'Slow (yavas) <-> Fast (hizli).', 'Fast / Slow', 'Hizli / Yavas'],
      ['Wash your hands! They are very ___ after gardening.', ['dirty', 'clean', 'early', 'warm'], 0, 'Clean (temiz) <-> Dirty (kirli).', 'Clean / Dirty', 'Temiz / Kirli'],
      ['"Expensive" kelimesinin zit anlamlisi nedir?', ['Cheap', 'Rich', 'Big', 'Strong'], 0, 'Expensive (pahali) <-> Cheap (ucuz).', 'Cheap / Expensive', 'Ucuz / Pahali'],
      ['My grandmother is 82, and my little cousin is very ___.', ['young', 'old', 'tall', 'heavy'], 0, 'Old (yasli) <-> Young (genc).', 'Young / Old', 'Genc / Yasli'],
      ['It is freezing outside; come inside where it is ___.', ['warm', 'cold', 'noisy', 'empty'], 0, 'Cold (soguk) <-> Warm (ilik/sicak).', 'Warm / Cold', 'Sicak / Soguk'],
      ['This puzzle is not difficult; it is really ___.', ['easy', 'hard', 'slow', 'sad'], 0, 'Difficult (zor) <-> Easy (kolay).', 'Easy / Difficult', 'Kolay / Zor'],
      ['"Quiet" kelimesinin Turkce anlami nedir?', ['Sessiz', 'Gurultulu', 'Guclu', 'Yorgun'], 0, 'Quiet = Sessiz.', 'Quiet', 'Sessiz'],
      ['Please ___ the window; it is very hot in here.', ['open', 'close', 'lock', 'break'], 0, 'Sicak odada pencere "open" (acilir).', 'Open / Close', 'Acmak / Kapatmak']
    ],
    // A1 - Test 10: Essential Daily Vocabulary & Verbs
    [
      ['"Water" kelimesinin Turkcesi nedir?', ['Su', 'Ekmek', 'Sut', 'Meyve'], 0, 'Water = Su.', 'Water', 'Su'],
      ['Every morning I eat cheese, olives, and ___ for breakfast.', ['bread', 'rain', 'shoes', 'chairs'], 0, 'Kahvaltida yenen yiyecek "bread" (ekmek)tir.', 'bread', 'ekmek'],
      ['You use a ___ to write notes in class.', ['pen', 'spoon', 'pillow', 'window'], 0, 'Not yazmak icin "pen" (kalem) kullanilir.', 'pen', 'kalem'],
      ['My uncle works at a hospital; he is a ___.', ['doctor', 'baker', 'pilot', 'farmer'], 0, 'Hastanede calisan meslek "doctor"dir.', 'doctor', 'doktor'],
      ['"Kitchen" evin hangi bolumudur?', ['Mutfak', 'Yatak odasi', 'Banyo', 'Bahce'], 0, 'Kitchen = Mutfak.', 'Kitchen', 'Mutfak'],
      ['We ___ English words every evening to remember them.', ['study', 'sleep', 'jump', 'wash'], 0, 'Kelimeleri hatirlamak icin "study" (calisiriz).', 'study', 'calismak'],
      ['"Always" siklik zarfinin anlami nedir?', ['Her zaman', 'Asla', 'Nadiren', 'Dun'], 0, 'Always = Her zaman.', 'Always', 'Her zaman'],
      ['She takes the ___ to work because she doesn’t have a car.', ['bus', 'tree', 'bed', 'river'], 0, 'Ulasim araci "bus" (otobus)tur.', 'bus', 'otobus'],
      ['"Hungry" ne demektir?', ['Ac', 'Susuz', 'Uykulu', 'Mutlu'], 0, 'Hungry = Ac / karnı acikmis.', 'Hungry', 'Ac'],
      ['Before going to sleep, I always ___ my teeth.', ['brush', 'drive', 'cook', 'build'], 0, 'Dis fircalamak = brush my teeth.', 'brush teeth', 'dis fircalamak']
    ]
  ],
  A2: [
    // A2 - Test 1: Past Simple (Regular & Irregular)
    [
      ['We ___ to Antalya last summer and had a wonderful time.', ['went', 'go', 'have gone', 'are going'], 0, '"last summer" gecmis zaman oldugu icin go -> went olur.', 'go -> went', 'gitti'],
      ['She didn’t ___ the movie because the ending was too slow.', ['enjoy', 'enjoyed', 'enjoys', 'enjoying'], 0, '"didn’t" sonrasinda fiil yalin (V1) kullanilir.', "didn't + V1", 'gecmis olumsuz'],
      ['___ you see Mert at the library yesterday?', ['Did', 'Do', 'Were', 'Are'], 0, 'Fiil cumlelerinde gecmis zaman sorusu "Did" ile kurulur.', 'Did you...?', '... yaptin mi?'],
      ['They ___ a delicious meal for their guests two hours ago.', ['cooked', 'cook', 'cooks', 'cooking'], 0, '"two hours ago" Past Simple (cooked) gerektirir.', 'cooked', 'pisirdi'],
      ['I ___ my umbrella on the train yesterday morning.', ['left', 'leave', 'leaved', 'leaving'], 0, 'Leave fiilinin gecmis hali duzensiz "left"tir.', 'leave -> left', 'birakti/unuttu'],
      ['He ___ very tired after the long hike.', ['was', 'were', 'did', 'is'], 0, 'Tekil ozne (he) ile sifat onunde "was" kullanilir.', 'he was', 'o ... idi'],
      ['Where ___ your parents born?', ['were', 'was', 'did', 'are'], 0, '"born" yapisi cogul ozneyle "were born" alir.', 'were born', 'dogdular'],
      ['We ___ many old photos in the attic last weekend.', ['found', 'find', 'finded', 'are finding'], 0, 'Find -> found (duzensiz gecmis zaman).', 'find -> found', 'buldu'],
      ['The train ___ on time despite the fog.', ['arrived', 'arrive', 'arrives', 'was arrive'], 0, 'Duzenli gecmis fiil: arrived.', 'arrived', 'vardi'],
      ['Who ___ that beautiful letter?', ['wrote', 'write', 'writed', 'writing'], 0, 'Write -> wrote (duzensiz V2).', 'write -> wrote', 'yazdi']
    ],
    // A2 - Test 2: Past Continuous & When / While
    [
      ['While she was cooking dinner, the lights suddenly ___ out.', ['went', 'were going', 'go', 'have gone'], 0, 'Devam eden eylemi kesen ani olay Past Simple (went) olur.', 'While + V-ing, V2', 'kesilen eylem'],
      ['I ___ a book when the phone rang.', ['was reading', 'read', 'am reading', 'were reading'], 0, 'Telefon caldiginda devam etmekte olan eylem: was reading.', 'was reading', 'okuyordu'],
      ['What were you ___ at eight o’clock last night?', ['doing', 'do', 'did', 'does'], 0, 'Past Continuous yapisi: was/were + V-ing.', 'were doing', 'yapiyordun'],
      ['They were playing chess ___ it started to snow.', ['when', 'while', 'during', 'because'], 0, 'Ani olayin ("started") onunde "when" kullanilir.', 'when', '...diginda'],
      ['___ I was walking to school, I met my old neighbor.', ['While', 'During', 'Until', 'After'], 0, 'Arkasindan "was walking" cumlesi geldiginde "While" kullanilir.', 'While', '...iken'],
      ['The students ___ talking when the principal entered.', ['were', 'was', 'did', 'are'], 0, 'Cogul ozne (students) + V-ing -> were.', 'were talking', 'konusuyorlardi'],
      ['At 10 a.m. yesterday, Murat ___ driving to Izmir.', ['was', 'were', 'did', 'is'], 0, 'Murat (he) + driving -> was.', 'was driving', 'suruyordu'],
      ['She wasn’t ___ attention, so she missed the turn.', ['paying', 'pay', 'paid', 'pays'], 0, 'wasn’t + V-ing: wasn’t paying attention.', 'pay attention', 'dikkat etmek'],
      ['While my dad was washing the car, my mom ___ tea.', ['was making', 'makes', 'make', 'has made'], 0, 'Ayni anda suren iki gecmis eylemde ikisi de Past Continuous olur.', 'was making', 'yapiyordu'],
      ['I fell asleep ___ the boring documentary.', ['during', 'while', 'when', 'for'], 0, 'Isim obegi ("the boring documentary") onunde "during" gelir.', 'during', 'sirasinda']
    ],
    // A2 - Test 3: Future (Will vs Be Going To)
    [
      ['Look at those dark clouds! It ___ rain soon.', ['is going to', 'did', 'was', 'has'], 0, 'Gorunen kanita dayali yakin tahminde "be going to" kullanilir.', 'be going to', 'tahmin'],
      ['Wait, those bags look heavy. I ___ help you carry them.', ['will', 'am going', 'did', 'was'], 0, 'Konusma aninda verilen ani karar/yardim teklifi "will"dir.', 'will help', 'yardim edecegim'],
      ['We ___ visit my grandparents in Trabzon next month; we bought the tickets.', ['are going to', 'will be', 'were', 'had'], 0, 'Onceden planlanmis niyet/hazirlik icin "be going to" kullanilir.', 'are going to', 'planlanan gelecek'],
      ['I promise I ___ tell anyone your secret.', ["won't", "am not", "didn't", "don't"], 0, 'Soz verme ve yemin ifadelerinde "will / won’t" kullanilir.', "won't", 'yapmayacagim'],
      ['In fifty years, cars ___ probably fly.', ['will', 'are going', 'did', 'were'], 0, 'Uzak gelecekle ilgili kisisel tahminde "will" kullanilir.', 'will probably', 'muhtemelen ...cek'],
      ['What ___ you going to wear to the graduation party?', ['are', 'is', 'will', 'do'], 0, '"you" + going to -> "are".', 'are you going to', 'ne giyeceksin'],
      ['She isn’t going ___ travel abroad this year.', ['to', 'for', 'at', 'of'], 0, 'Kalip: be going + to + V1.', 'going to', '...ecek'],
      ['Do you think our team ___ win the match tonight?', ['will', 'is going', 'does', 'did'], 0, '"Do you think..." ile tahminlerde "will" kullanilir.', 'will win', 'kazanacak'],
      ['Be careful! That glass is on the edge—it is going to ___!', ['fall', 'falling', 'fell', 'falls'], 0, '"is going to" sonrasinda fiil yalin (V1) kalir.', 'going to + V1', 'dusecek'],
      ['I am sure you ___ pass your English exam easily.', ['will', 'are going', 'were', 'did'], 0, '"I am sure..." ifadesiyle "will" kullanilir.', 'I am sure + will', 'eminim ...cek']
    ],
    // A2 - Test 4: Comparatives & Superlatives
    [
      ['This chair is much ___ than the old one.', ['more comfortable', 'comfortabler', 'most comfortable', 'comfortable'], 0, 'Uzun sifatlarda karsilastirma "more + sifat" ile yapilir.', 'more comfortable', 'daha rahat'],
      ['Mount Everest is the ___ mountain in the world.', ['highest', 'higher', 'most high', 'high'], 0, 'Kisa sifatlarda en ustunluk "-est" (the highest) ile yapilir.', 'the highest', 'en yuksek'],
      ['My English is ___ now than it was last year.', ['better', 'gooder', 'more good', 'best'], 0, 'Good sifatinin duzensiz karsilastirmasi "better"dir.', 'good -> better', 'daha iyi'],
      ['Yesterday was the ___ day of the whole winter.', ['worst', 'baddest', 'worse', 'more bad'], 0, 'Bad -> worse -> the worst.', 'worst', 'en kotu'],
      ['Istanbul is ___ crowded than Eskisehir.', ['more', 'most', 'very', 'much'], 0, 'Uzun sifatta "than" ile "more" kullanilir.', 'more crowded', 'daha kalabalik'],
      ['This puzzle is ___ than the previous one.', ['easier', 'more easy', 'easiest', 'easy'], 0, '-y ile biten kisa sifat: -ier (easier).', 'easier', 'daha kolay'],
      ['She is the ___ student in our entire class.', ['most hardworking', 'more hardworking', 'hardworkingest', 'much hardworking'], 0, 'Uzun sifat en ustunlugu: the most + sifat.', 'the most', 'en ...'],
      ['Silver is not ___ expensive as gold.', ['as', 'than', 'more', 'so than'], 0, 'Esitlik/karsilastirma kalibi: as + sifat + as.', 'as ... as', '... kadar'],
      ['Which river is ___, the Nile or the Amazon?', ['longer', 'longest', 'more long', 'the long'], 0, 'Iki seyi karsilastirirken comparative (longer) kullanilir.', 'longer', 'daha uzun'],
      ['This cafe is ___ from the station than the other one.', ['farther', 'more far', 'farthest', 'far'], 0, 'Far -> farther / further (daha uzak).', 'farther', 'daha uzak']
    ],
    // A2 - Test 5: Countable, Uncountable & Quantifiers
    [
      ['There isn’t ___ milk left in the fridge.', ['any', 'some', 'many', 'a'], 0, 'Olumsuz cumlede sayilamayan isimle "any" kullanilir.', 'any milk', 'hic sut'],
      ['Would you like ___ sugar in your tea?', ['some', 'many', 'a few', 'an'], 0, 'Ikram ve teklif sorularinda "some" kullanilir.', 'some sugar', 'biraz seker'],
      ['How ___ money do we need for the tickets?', ['much', 'many', 'few', 'a'], 0, '"money" sayilamaz oldugu icin "How much" kullanilir.', 'How much', 'Ne kadar'],
      ['We saw ___ interesting museums during our trip.', ['a few', 'a little', 'much', 'any'], 0, 'Sayilabilen cogul isimlerde "birkac" anlaminda "a few" kullanilir.', 'a few', 'birkac'],
      ['Please add ___ salt to the soup.', ['a little', 'a few', 'many', 'several'], 0, 'Sayilamayan isimle "az/biraz" anlaminda "a little" kullanilir.', 'a little', 'biraz'],
      ['She gave me some useful ___ about learning idioms.', ['advice', 'advices', 'an advice', 'many advice'], 0, '"advice" sayilamayan isimdir, cogul -s almaz.', 'advice', 'tavsiye'],
      ['There are too ___ cars in the city center today.', ['many', 'much', 'a little', 'less'], 0, 'Sayilabilen cogul "cars" ile "too many" kullanilir.', 'too many', 'cok fazla'],
      ['I don’t have ___ time before the bus arrives.', ['much', 'many', 'a few', 'several'], 0, 'Olumsuzda sayilamayan "time" ile "much" kullanilir.', 'much time', 'cok zaman'],
      ['Look! There is ___ information on this website.', ['a lot of', 'many', 'a few', 'several'], 0, 'Sayilamayan "information" ile "a lot of" kullanilir.', 'information', 'bilgi'],
      ['Do you have ___ brothers or sisters?', ['any', 'a little', 'much', 'an'], 0, 'Bilgi isteyen normal sorularda "any" kullanilir.', 'any', 'hic']
    ],
    // A2 - Test 6: Basic Modals (Must, Have to, Should, Could)
    [
      ['You look tired; you ___ get some rest tonight.', ['should', 'mustn’t', 'has to', 'could to'], 0, 'Tavsiye verirken "should" (-meli/-mali) kullanilir.', 'should', 'tavsiye'],
      ['Passengers ___ wear seatbelts during takeoff.', ['must', 'can to', 'shouldn’t', 'might not'], 0, 'Zorunluluk ve kural bildirmek icin "must" kullanilir.', 'must', 'zorunluluk'],
      ['You ___ smoke inside the hospital; it is strictly forbidden.', ["mustn't", "don't have to", "couldn't to", "need"], 0, 'Yasak bildirmek icin "mustn’t" kullanilir.', "mustn't", 'yasak'],
      ['Tomorrow is Sunday, so I ___ wake up early.', ["don't have to", "mustn't", "can't", "shouldn't to"], 0, 'Zorunluluk olmadigini soylemek icin "don’t have to" kullanilir.', "don't have to", 'gerek yok'],
      ['___ you pass me the salt, please?', ['Could', 'Must', 'Should', 'Have'], 0, 'Kibar rica icin "Could you...?" kullanilir.', 'Could you...?', 'Rica'],
      ['Does Emre ___ wear a uniform at his new school?', ['have to', 'must', 'should', 'has to'], 0, '"Does" sorusundan sonra yalin "have to" gelir.', 'Does ... have to', 'zorunda mi'],
      ['Mozart ___ play the piano when he was four years old.', ['could', 'can', 'must', 'should'], 0, 'Gecmis yetenek icin "could" kullanilir.', 'could', '-ebiliyordu'],
      ['Take an umbrella; it ___ rain later.', ['might', 'mustn’t', 'has', 'did'], 0, 'Olasilik belirtmek icin "might" (-ebilir) kullanilir.', 'might', 'belki / olasilik'],
      ['She ___ go to the dentist because her tooth hurts.', ['has to', 'have to', 'musts', 'cans'], 0, 'Tekil ozne "she" ile "has to" kullanilir.', 'has to', 'zorunda'],
      ['You shouldn’t ___ too much fast food.', ['eat', 'to eat', 'eating', 'ate'], 0, 'Modal fiillerden ("shouldn’t") sonra fiil yalin (V1) olur.', "shouldn't + V1", 'yememelisin']
    ],
    // A2 - Test 7: Used To, Too & Enough
    [
      ['When I was a child, I ___ play outside all day.', ['used to', 'use to', 'am used', 'was use to'], 0, 'Gecmisteki aliskanliklar icin "used to + V1" kullanilir.', 'used to', 'eskiden ... yapardi'],
      ['Did your town ___ have a movie theater?', ['use to', 'used to', 'using to', 'uses to'], 0, '"Did" sorusunda "-d" duser: Did ... use to.', 'Did ... use to', 'eskiden ... miydi?'],
      ['This tea is ___ hot to drink right now.', ['too', 'enough', 'many', 'much'], 0, 'Olumsuz asirilikta "too + sifat + to" kullanilir.', 'too hot', 'asiri sicak'],
      ['Is your suitcase big ___ for all your winter clothes?', ['enough', 'too', 'very', 'much'], 0, '"enough" sifattan sonra gelir: big enough.', 'big enough', 'yeterince buyuk'],
      ['He isn’t ___ to reach the top shelf.', ['tall enough', 'enough tall', 'too tall', 'tall too'], 0, 'Kural: sifat + enough (tall enough).', 'sifat + enough', 'yeterince uzun'],
      ['We didn’t ___ live near the sea, so we rarely swam.', ['use to', 'used to', 'using', 'used'], 0, '"didn’t" sonrasinda "use to" yalin yazilir.', "didn't use to", 'eskiden yapmazdim'],
      ['There isn’t ___ space in this small bag.', ['enough', 'too', 'many', 'few'], 0, '"enough" isimden once gelir: enough space.', 'enough + isim', 'yeterli alan'],
      ['The movie was ___ boring that we left early.', ['so', 'too', 'enough', 'such'], 0, '"... that" sonucuyla sifat onunde "so" kullanilir.', 'so ... that', 'o kadar ... ki'],
      ['He runs ___ quickly for me to catch up.', ['too', 'enough', 'many', 'such'], 0, 'Zarf onunde asirilik: too quickly.', 'too quickly', 'fazla hizli'],
      ['My grandfather ___ work as a carpenter before he retired.', ['used to', 'use to', 'is using to', 'will use'], 0, 'Gecmisteki meslek/aliskanlik: used to.', 'used to', 'eskiden calisirdi']
    ],
    // A2 - Test 8: A2 Everyday Vocabulary & Phrasal Verbs
    [
      ['Could you ___ me your pen for a minute? I left mine at home.', ['lend', 'borrow', 'spend', 'lose'], 0, 'Baskasina odunc vermek = lend.', 'lend vs borrow', 'odunc vermek'],
      ['"Neighbour" kelimesinin Turkce karsiligi nedir?', ['Komsu', 'Yabanci', 'Yolcu', 'Kuzen'], 0, 'Neighbour = Komsu.', 'Neighbour', 'Komsu'],
      ['I am ___ my keys everywhere, but I can’t find them.', ['looking for', 'looking at', 'turning off', 'putting on'], 0, '"look for" = aramak.', 'look for', 'aramak'],
      ['Please ___ the lights before leaving the room.', ['turn off', 'turn up', 'get on', 'take after'], 0, '"turn off" = isigi/cihazi kapatmak.', 'turn off', 'kapatmak'],
      ['"Affordable" ne demektir?', ['Uygun fiyatli', 'Asiri pahali', 'Tehlikeli', 'Kalabalik'], 0, 'Affordable = Butceye uygun / uygun fiyatli.', 'Affordable', 'Uygun fiyatli'],
      ['What time do you usually ___ in the morning?', ['wake up', 'look after', 'give up', 'break down'], 0, '"wake up" = uyanmak.', 'wake up', 'uyanmak'],
      ['It’s cold outside; don’t forget to ___ your scarf.', ['put on', 'take off', 'put out', 'turn down'], 0, '"put on" = giymek / takmak.', 'put on', 'giymek'],
      ['"Dangerous" kelimesinin zit anlamlisi hangisidir?', ['Safe', 'Risky', 'Loud', 'Heavy'], 0, 'Dangerous (tehlikeli) <-> Safe (guvenli).', 'Dangerous / Safe', 'Tehlikeli / Guvenli'],
      ['Don’t ___! With a little more practice, you will succeed.', ['give up', 'wake up', 'sit down', 'go out'], 0, '"give up" = vazgecmek / pes etmek.', 'give up', 'pes etmek'],
      ['Can you ___ my little cat while I am away?', ['look after', 'look for', 'turn on', 'pick up'], 0, '"look after" = goz kulak olmak / bakmak.', 'look after', 'ilgilenmek/bakmak']
    ],
    // A2 - Test 9: Prepositions of Movement & Linking Words
    [
      ['We walked ___ the bridge to reach the old town.', ['across', 'into', 'between', 'under'], 0, 'Bir uctan diger uca gecmek = across.', 'across', 'karsidan karsiya'],
      ['She poured hot water ___ the teapot.', ['into', 'onto', 'out', 'through'], 0, 'Bir seyin icine dogru hareket = into.', 'into', 'icine'],
      ['The train passed ___ a long dark tunnel.', ['through', 'above', 'along', 'under'], 0, 'Icinden gecip gitmek = through.', 'through', 'icinden'],
      ['I stayed at home ___ it was raining heavily.', ['because', 'but', 'so', 'or'], 0, 'Neden belirtmek icin "because" (cunku) kullanilir.', 'because', 'cunku'],
      ['I missed the early bus, ___ I took a taxi.', ['so', 'because', 'although', 'but'], 0, 'Sonuc bildirmek icin "so" (bu yuzden) kullanilir.', 'so', 'bu yuzden'],
      ['He studied hard, ___ he didn’t feel nervous before the quiz.', ['so', 'because', 'or', 'until'], 0, 'Sonuc baglaci: so.', 'so', 'dolayisiyla'],
      ['They strolled ___ the sunny beach for an hour.', ['along', 'into', 'between', 'down to'], 0, 'Sahil/yol boyunca yurumek = along.', 'along', 'boyunca'],
      ['First wash the fruit; ___, cut it into small pieces.', ['then', 'because', 'although', 'while'], 0, 'Siralama belirtirken "then" (ardindan) kullanilir.', 'then', 'sonra'],
      ['She ran ___ the stairs to answer the door.', ['down', 'among', 'between', 'behind'], 0, 'Merdivenden asagi = down the stairs.', 'down', 'asagi'],
      ['Wait here ___ the rain stops.', ['until', 'so', 'during', 'despite'], 0, '"... olana kadar" anlaminda "until" kullanilir.', 'until', '-e kadar']
    ],
    // A2 - Test 10: A2 Reading & Functional English
    [
      ['At a restaurant, the waiter asks: "Are you ready to ___?"', ['order', 'lend', 'borrow', 'arrive'], 0, 'Siparis vermek = order.', 'order', 'siparis vermek'],
      ['A person who flies an airplane is a ___.', ['pilot', 'mechanic', 'dentist', 'waiter'], 0, 'Ucagi ucuran meslek = pilot.', 'pilot', 'pilot'],
      ['"Excuse me, where is the nearest ___? I need to send a parcel."', ['post office', 'stadium', 'bakery', 'pharmacy'], 0, 'Paket gondermek icin "post office" (postane) gidilir.', 'post office', 'postane'],
      ['"Brave" kelimesinin es anlamlisi hangisidir?', ['Courageous', 'Cowardly', 'Polite', 'Quiet'], 0, 'Brave = Courageous (cesur).', 'Brave / Courageous', 'Cesur'],
      ['How long does it ___ to get to the airport by metro?', ['take', 'spend', 'cost', 'make'], 0, 'Sure sorma kalibi: "How long does it take...?"', 'take time', 'zaman almak'],
      ['"Crowded" kelimesinin zit anlamlisi nedir?', ['Empty', 'Busy', 'Full', 'Loud'], 0, 'Crowded (kalabalik) <-> Empty (bos).', 'Crowded / Empty', 'Kalabalik / Bos'],
      ['Don’t forget to ___ your passport before going to the airport.', ['pack', 'boil', 'paint', 'borrow'], 0, 'Yolculuk icin esya hazirlamak/cantaya koymak = pack.', 'pack', 'bavul hazirlamak'],
      ['"Remember" kelimesinin karsiti nedir?', ['Forget', 'Recall', 'Think', 'Remind'], 0, 'Remember (hatirlamak) <-> Forget (unutmak).', 'Remember / Forget', 'Hatirlamak / Unutmak'],
      ['When you meet someone for the first time, you say: "Nice to ___ you."', ['meet', 'look', 'watch', 'arrive'], 0, 'Tanisma kalibi: Nice to meet you.', 'Nice to meet you', 'Tanistigima memnun oldum'],
      ['"Honest" kelimesinin Turkcesi nedir?', ['Durust', 'Kaba', 'Tembel', 'Endiseli'], 0, 'Honest = Durust.', 'Honest', 'Durust']
    ]
  ],
  B1: [
    // B1 - Test 1: Present Perfect (since, for, yet, already, just)
    [
      ['I have lived in this neighborhood ___ 2018.', ['since', 'for', 'ago', 'during'], 0, 'Baslangic noktasi (2018) verildiginde "since" kullanilir.', 'since vs for', '-den beri'],
      ['Have you finished reading the article ___?', ['yet', 'already', 'just', 'never'], 0, 'Soru cumlelerinin sonunda "henuz" anlaminda "yet" kullanilir.', 'yet', 'henuz'],
      ['She has worked at this bank ___ eight years.', ['for', 'since', 'from', 'ago'], 0, 'Sure uzunlugu ("eight years") onunde "for" kullanilir.', 'for', 'boyunca'],
      ['Don’t wash the cup; I have ___ cleaned it.', ['already', 'yet', 'ever', 'ago'], 0, 'Olumlu cumlede "coktan" anlaminda "already" gelir.', 'already', 'coktan'],
      ['Have you ___ visited Cappadocia?', ['ever', 'never', 'yet', 'since'], 0, 'Deneyim sorularinda "hic" anlaminda "ever" kullanilir.', 'ever', 'hic'],
      ['We have ___ arrived at the hotel; our bags are still by the door.', ['just', 'yet', 'ago', 'since'], 0, 'Az once olan isler icin "have just V3" kullanilir.', 'just', 'az once'],
      ['He hasn’t called me ___ last Tuesday.', ['since', 'for', 'until', 'by'], 0, 'Gecmis tarih (last Tuesday) ile "since" kullanilir.', 'since', '-den beri'],
      ['I have ___ tasted Japanese food before, so I am curious.', ['never', 'ever', 'already', 'yet'], 0, 'Olumlu fiille "hic/asla" anlaminda "never" kullanilir.', 'never', 'hic'],
      ['How long ___ you known your best friend?', ['have', 'did', 'are', 'were'], 0, 'Gecmisten bugune suren durum: How long have you known?', 'How long have...', 'Ne zamandir'],
      ['She has ___ to Ankara twice this month.', ['been', 'gone', 'go', 'went'], 0, 'Gidip donulmus ziyaret deneyimi: "has been to".', 'been vs gone', 'gidip donmek']
    ],
    // B1 - Test 2: Present Perfect vs Past Simple
    [
      ['I ___ my keys an hour ago, and I still haven’t found them.', ['lost', 'have lost', 'lose', 'am losing'], 0, '"an hour ago" kesin gecmis zaman belirteci oldugu icin Past Simple (lost) olur.', 'ago -> V2', 'kesin gecmis'],
      ['Shakespeare ___ thirty-seven plays in his lifetime.', ['wrote', 'has written', 'writes', 'was write'], 0, 'Hayati sona ermis kisinin eserleri Past Simple (wrote) ile anlatilir.', 'wrote', 'yazdi'],
      ['So far this week, our team ___ three reports.', ['has completed', 'completed', 'completes', 'completing'], 0, '"So far this week" (su ana kadar) Present Perfect ister.', 'so far -> have V3', 'su ana kadar'],
      ['When ___ you move to Istanbul?', ['did', 'have', 'are', 'were'], 0, '"When" ile gecmisteki belirli an sorulurken "did" kullanilir.', 'When did...?', 'Ne zaman?'],
      ['Oh no! Someone ___ the window—look at the glass on the floor.', ['has broken', 'broke', 'breaks', 'is break'], 0, 'Etkisi simdi gorulen eylemde zaman yoksa Present Perfect kullanilir.', 'has broken', 'kirmis'],
      ['Did you ___ the email I sent you yesterday?', ['read', 'have read', 'reading', 'reads'], 0, '"Did you + V1" yapisi kullanilir ("yesterday").', 'Did + V1', 'okudun mu'],
      ['My cousin ___ in Berlin since 2021.', ['has lived', 'lived', 'lives', 'is living'], 0, 'Halen devam eden olay ("since 2021") Present Perfect alir.', 'has lived', 'yasiyor'],
      ['Last night we ___ a documentary about space.', ['watched', 'have watched', 'watch', 'watching'], 0, '"Last night" kesin gecmis oldugu icin Past Simple (watched) olur.', 'watched', 'izledi'],
      ['Have you ever ___ a horse?', ['ridden', 'rode', 'ride', 'riding'], 0, '"Have you ever + V3": ride -> ridden.', 'ride -> ridden', 'ata binmek'],
      ['I ___ him since we graduated from university.', ["haven't seen", "didn't see", "don't see", "wasn't seeing"], 0, '"since + V2" yaninda ana cumle Present Perfect olur.', "haven't seen", 'gormedim']
    ],
    // B1 - Test 3: First & Second Conditionals
    [
      ['If it rains tomorrow, we ___ the picnic.', ['will cancel', 'cancel', 'cancelled', 'would cancel'], 0, 'Type 1 gercek kosul: If + Present, will + V1.', 'Type 1', 'gercek kosul'],
      ['If I ___ more free time, I would learn a third language.', ['had', 'have', 'will have', 'would have'], 0, 'Type 2 hayali kosul: If + V2, would + V1.', 'Type 2', 'hayali kosul'],
      ['She won’t pass the test unless she ___ regularly.', ['studies', 'will study', 'studied', 'would study'], 0, '"Unless" (= if not) cumlesinde gelecek anlamda Present Simple (studies) kullanilir.', 'unless + V1', '...mezse'],
      ['If I were you, I ___ accept that scholarship.', ['would', 'will', 'did', 'am'], 0, 'Tavsiye kalibi: If I were you, I would + V1.', 'If I were you', 'Senin yerinde olsam'],
      ['Water freezes if the temperature ___ below zero.', ['drops', 'dropped', 'would drop', 'is dropping'], 0, 'Genel bilimsel kural (Zero Conditional): her iki taraf Present.', 'Zero Conditional', 'genel dogru'],
      ['What would you do if you ___ a wallet on the street?', ['found', 'find', 'will find', 'have found'], 0, 'Ana cumlede "would do" oldugu icin If kisminda V2 (found) gelir.', 'Type 2', 'bulsaydin'],
      ['We will miss the ferry if we ___ hurry up.', ["don't", "won't", "didn't", "wouldn't"], 0, 'Type 1 kosulun If kisminda "will/won’t" kullanilmaz; "don’t" kullanilir.', "If we don't", 'acele etmezsek'],
      ['If he lived closer to the office, he ___ walk to work.', ['could', 'can', 'will', 'has'], 0, 'Type 2 sonuc kisminda "would / could" kullanilir.', 'could', '-ebilirdi'],
      ['Please call me as soon as you ___ home.', ['get', 'will get', 'got', 'would get'], 0, '"as soon as" zaman baglaci gelecek icin Present Simple alir.', 'as soon as + V1', 'varir varmaz'],
      ['If you mix blue and yellow, you ___ green.', ['get', 'got', 'would get', 'are getting'], 0, 'Her zaman gecerli sonuc (Zero Conditional): get.', 'Zero Conditional', 'elde edersin']
    ],
    // B1 - Test 4: Passive Voice (Present & Past)
    [
      ['English ___ in more than fifty countries around the world.', ['is spoken', 'speaks', 'spoke', 'is speaking'], 0, 'Genis zaman edilgen yapi: is/are + V3 (is spoken).', 'is spoken', 'konusulur'],
      ['This historic bridge ___ in the sixteenth century.', ['was built', 'built', 'is built', 'has built'], 0, 'Gecmis zaman edilgen yapi: was/were + V3 (was built).', 'was built', 'insa edildi'],
      ['Thousands of emails ___ sent every second.', ['are', 'is', 'were been', 'have'], 0, 'Cogul ozne (emails) + Present Passive -> are.', 'are sent', 'gonderilir'],
      ['The telephone was invented ___ Alexander Graham Bell.', ['by', 'with', 'from', 'of'], 0, 'Edilgen cumlede isi yapan kisi "by" ile verilir.', 'by', 'tarafindan'],
      ['The classrooms ___ cleaned every afternoon after school.', ['are', 'is', 'do', 'was'], 0, 'Her ogleden sonra yapilan is + cogul ozne: are cleaned.', 'are cleaned', 'temizlenir'],
      ['My bike ___ stolen last night from the yard.', ['was', 'is', 'has', 'did'], 0, 'Tekil ozne + gecmis zaman ("last night") edilgen: was.', 'was stolen', 'calindi'],
      ['Turkish coffee is usually ___ in small cups.', ['served', 'serve', 'serving', 'serves'], 0, 'Edilgen yapida daima V3 (served) kullanilir.', 'is served', 'servis edilir'],
      ['Where ___ these fresh olives grown?', ['are', 'is', 'do', 'did'], 0, 'Cogul "olives" icin Present Passive sorusu: Where are ... grown?', 'are grown', 'yetistirilir'],
      ['The ancient vase was ___ during the excavation.', ['discovered', 'discover', 'discovering', 'discovers'], 0, 'was + V3: was discovered.', 'was discovered', 'kesfedildi'],
      ['A new medicine will ___ tested next spring.', ['be', 'been', 'is', 'being'], 0, 'Gelecek zaman edilgen: will + be + V3.', 'will be tested', 'test edilecek']
    ],
    // B1 - Test 5: Relative Clauses (who, which, that, where, whose)
    [
      ['The woman ___ teaches us grammar is from Izmir.', ['who', 'which', 'where', 'whose'], 0, 'Insanlari nitelemek icin "who" (veya that) kullanilir.', 'who', 'ki o (kisi)'],
      ['This is the dictionary ___ helped me pass the exam.', ['which', 'who', 'where', 'whom'], 0, 'Nesneler icin "which" (veya that) kullanilir.', 'which', 'ki o (nesne)'],
      ['That is the cafe ___ we first met two years ago.', ['where', 'which', 'who', 'whose'], 0, 'Yer ("at the cafe") bildiren ilgi zamiri "where"dir.', 'where', 'orada ki'],
      ['I met a student ___ father is an architect.', ['whose', 'who', 'which', 'whom'], 0, 'Sahiplik ("onun babasi") bildirmek icin "whose" kullanilir.', 'whose', 'onun ...'],
      ['The movie ___ we watched last night was inspiring.', ['that', 'who', 'where', 'whose'], 0, 'Nesne ("the movie") icin "that / which" kullanilir.', 'that', 'ki onu'],
      ['July is the month ___ many families go on holiday.', ['when', 'where', 'which', 'who'], 0, 'Zaman ("July") nitelemek icin "when" kullanilir.', 'when', 'o zaman ki'],
      ['Do you know the boy ___ is sitting near the window?', ['who', 'which', 'whose', 'where'], 0, 'Kisi ("the boy") ozne konumunda "who" alir.', 'who', 'ki o'],
      ['The laptop ___ I bought yesterday works super fast.', ['which', 'who', 'where', 'when'], 0, 'Cansiz nesne ("the laptop") icin "which" kullanilir.', 'which', 'ki onu'],
      ['Antalya is a city ___ attracts millions of tourists.', ['which', 'where', 'who', 'whose'], 0, '"attracts" fiilinin oznesi yerin kendisi oldugu icin "which" gelir.', 'which vs where', 'sehir (ozne)'],
      ['Anyone ___ wants to join the club should sign here.', ['who', 'which', 'where', 'whose'], 0, 'Insan zamiri ("Anyone") ardindan "who" alir.', 'anyone who', 'kim isterse']
    ],
    // B1 - Test 6: Gerunds vs Infinitives
    [
      ['She enjoys ___ English podcasts on her way to work.', ['listening to', 'to listen to', 'listen to', 'listened to'], 0, '"enjoy" fiili ardindan V-ing (gerund) alir.', 'enjoy + V-ing', 'keyif almak'],
      ['We decided ___ a new study plan for the semester.', ['to create', 'creating', 'create', 'created'], 0, '"decide" fiili ardindan "to + V1" (infinitive) alir.', 'decide + to V1', 'karar vermek'],
      ['He is really good at ___ complex grammar rules.', ['explaining', 'to explain', 'explain', 'explained'], 0, 'Edat ("at") sonrasinda fiil daima -ing alir.', 'good at + V-ing', '-de iyi olmak'],
      ['I want ___ fluent in English by next summer.', ['to become', 'becoming', 'become', 'became'], 0, '"want" fiili "to + V1" alir.', 'want + to V1', 'istemek'],
      ['___ regularly is the best way to build a strong vocabulary.', ['Reading', 'Read', 'To reading', 'Reads'], 0, 'Cumle basinda ozne olarak fiilimsiler V-ing (Reading) olur.', 'V-ing (Ozne)', 'Okumak'],
      ['Would you mind ___ the window? It’s a bit stuffy.', ['opening', 'to open', 'open', 'opened'], 0, '"Would you mind..." kalibi V-ing ile devam eder.', 'mind + V-ing', 'sakincasi var mi'],
      ['They promised ___ on time for the seminar.', ['to arrive', 'arriving', 'arrive', 'arrived'], 0, '"promise" fiili "to + V1" alir.', 'promise + to V1', 'soz vermek'],
      ['She avoided ___ too much coffee late at night.', ['drinking', 'to drink', 'drink', 'drank'], 0, '"avoid" fiili ardindan V-ing alir.', 'avoid + V-ing', 'kacinmak'],
      ['It is important ___ every day, even for ten minutes.', ['to practice', 'practicing to', 'practice', 'practiced'], 0, 'Kalip: It is + sifat + to V1.', 'It is ... to V1', '... yapmak onemlidir'],
      ['Thank you for ___ me with my homework.', ['helping', 'to help', 'help', 'helped'], 0, '"for" edati ardindan fiil -ing alir.', 'for + V-ing', 'yardim icin']
    ],
    // B1 - Test 7: Modals, Reported Speech & Indirect Questions
    [
      ['You ___ buy a ticket; the museum is free on Sundays.', ["don't have to", 'must not', 'cannot', 'will not'], 0, 'Zorunluluk olmadiginda "don’t have to" kullanilir.', "don't have to", 'gerek yok'],
      ['She asked me where I ___ from.', ['came', 'do come', 'did come', 'coming'], 0, 'Dolayli soruda duz cumle sirasi ve zaman kaymasi uygulanir.', 'Reported question', 'dolayli soru'],
      ['Could you tell me what time the train ___?', ['leaves', 'does leave', 'is leave', 'did left'], 0, 'Kibar dolayli soruda ("Could you tell me...") duz sira kullanilir.', 'Indirect question', 'saat kacta kalkar'],
      ['He said that he ___ very busy the next day.', ['would be', 'will be', 'is', 'can be'], 0, 'Past aktarma fiili ("said") ile "will" -> "would" olur.', 'will -> would', 'dolayli anlatim'],
      ['That light is on; someone ___ be in the office.', ['must', 'can’t', 'needn’t', 'shouldn’t'], 0, 'Guclu mantiksal cikarimda "must" kullanilir.', 'must be', 'olmali'],
      ['She told me not ___ late for the interview.', ['to be', 'be', 'being', 'was'], 0, 'Emir aktarimi: tell + someone + (not) to + V1.', 'tell + not to V1', 'gec kalma dedi'],
      ['That ___ be Ahmet; he is in London this week.', ["can't", 'must', 'might', 'should'], 0, 'Imkansiz olumsuz cikarimda "can’t be" kullanilir.', "can't be", 'olamaz'],
      ['Do you know if she ___ coming to the meeting?', ['is', 'does', 'has', 'did'], 0, 'Duz cumle sirasi: if + ozne + fiil (if she is coming).', 'if she is', 'gelip gelmedigini'],
      ['My teacher advised me ___ a bilingual dictionary.', ['to use', 'use', 'using', 'used'], 0, 'Kalip: advise + someone + to + V1.', 'advise to', 'tavsiye etmek'],
      ['He ___ me that he had finished the project.', ['told', 'said', 'spoke', 'asked to'], 0, 'Nesne ("me") aldiginda "said" yerine "told" kullanilir.', 'told vs said', 'soyledi']
    ],
    // B1 - Test 8: Conjunctions & Connectors
    [
      ['___ the heavy traffic, we arrived at the conference on time.', ['Despite', 'Although', 'Because', 'Unless'], 0, 'Isim obegi ("the heavy traffic") onunde "Despite" kullanilir.', 'Despite', '-e ragmen'],
      ['___ he was tired, he continued studying until midnight.', ['Although', 'Despite', 'In spite of', 'Because of'], 0, 'Tam cumle ("he was tired") basinda "Although" kullanilir.', 'Although', '-e ragmen'],
      ['The flight was delayed ___ the thick fog.', ['because of', 'because', 'although', 'unless'], 0, 'Isim obegi onunde "because of" (-den dolayi) kullanilir.', 'because of', '-den dolayi'],
      ['He didn’t get the job; ___, he stayed positive.', ['however', 'although', 'because', 'despite'], 0, 'Noktali virgul/nokta sonrasi zitlik zarfi: however.', 'however', 'ancak'],
      ['Turn off your phone ___ you are inside the exam hall.', ['while', 'during', 'despite', 'unless'], 0, 'Arkasindan cumle geldiginde "while" (-iken) kullanilir.', 'while', '...iken'],
      ['She speaks both French ___ Spanish fluently.', ['and', 'or', 'but', 'nor'], 0, 'Esli baglac: both ... and (hem ... hem de).', 'both ... and', 'hem ... hem'],
      ['We can take either the metro ___ the tram.', ['or', 'and', 'nor', 'but'], 0, 'Secenekli esli baglac: either ... or (ya ... ya da).', 'either ... or', 'ya ... ya'],
      ['___ you leave early, you will catch the first ferry.', ['If', 'Unless', 'Despite', 'During'], 0, 'Kosul cumlesi: If (eger).', 'If', 'Eger'],
      ['I took a jacket ___ it got cold in the evening.', ['in case', 'even though', 'despite', 'so that'], 0, 'Tedbir bildirmek icin "in case" (-ir diye) kullanilir.', 'in case', 'olur diye'],
      ['He saved money ___ buy a better computer.', ['in order to', 'so that', 'because of', 'despite'], 0, 'Yalin fiil ("buy") onunde amac icin "in order to" kullanilir.', 'in order to', '-mek icin']
    ],
    // B1 - Test 9: B1 Vocabulary & Synonyms
    [
      ['"Opportunity" kelimesinin es anlamlisi hangisidir?', ['Chance', 'Obstacle', 'Failure', 'Doubt'], 0, 'Opportunity = Chance (firsat).', 'Opportunity', 'Firsat'],
      ['We need to ___ our listening skills by practicing every day.', ['improve', 'worsen', 'ignore', 'delay'], 0, 'Improve = Gelistirmek.', 'Improve', 'Gelistirmek'],
      ['"Reliable" kelimesi ne anlama gelir?', ['Guvenilir', 'Gecici', 'Dikkatli', 'Sabirsiz'], 0, 'Reliable = Guvenilir.', 'Reliable', 'Guvenilir'],
      ['"Postpone" kelimesinin es anlamlisi nedir?', ['Delay', 'Advance', 'Cancel', 'Accept'], 0, 'Postpone = Delay (ertelemek).', 'Postpone / Delay', 'Ertelemek'],
      ['A good mentor always ___ students to ask thoughtful questions.', ['encourages', 'discourages', 'forbids', 'ignores'], 0, 'Encourage = Tesvik etmek.', 'Encourage', 'Tesvik etmek'],
      ['"Temporary" kelimesinin zit anlamlisi hangisidir?', ['Permanent', 'Brief', 'Short', 'Quick'], 0, 'Temporary (gecici) <-> Permanent (kalici).', 'Temporary / Permanent', 'Gecici / Kalici'],
      ['She showed great ___ by completing all tasks on her own.', ['responsibility', 'hesitation', 'ignorance', 'failure'], 0, 'Responsibility = Sorumluluk.', 'Responsibility', 'Sorumluluk'],
      ['"Achieve" fiilinin anlami nedir?', ['Basarmak', 'Kaybetmek', 'Ertelemek', 'Reddetmek'], 0, 'Achieve = Basarmak / elde etmek.', 'Achieve', 'Basarmak'],
      ['Taking short notes is an ___ way to review lessons.', ['efficient', 'wasteful', 'unsteady', 'shy'], 0, 'Efficient = Verimli.', 'Efficient', 'Verimli'],
      ['"Accept" kelimesinin zit anlamlisi hangisidir?', ['Refuse', 'Approve', 'Agree', 'Include'], 0, 'Accept (kabul etmek) <-> Refuse (reddetmek).', 'Accept / Refuse', 'Kabul / Red']
    ],
    // B1 - Test 10: B1 Phrasal Verbs & Prepositions
    [
      ['Who is going to ___ the event if the organizer is sick?', ['call off', 'put on', 'look up', 'get over'], 0, '"call off" = iptal etmek.', 'call off', 'iptal etmek'],
      ['If you don’t know a word, ___ it ___ in the dictionary.', ['look / up', 'give / up', 'turn / off', 'break / down'], 0, '"look up" = sozlukte/kaynakta aramak.', 'look up', 'sozlukten bakmak'],
      ['It took her two weeks to ___ the flu.', ['get over', 'put off', 'carry out', 'run out of'], 0, '"get over" = hastaligi/uzuntuyu atlatmak.', 'get over', 'atlatmak'],
      ['Oh no, we have ___ milk! Can you buy some?', ['run out of', 'looked forward to', 'kept up with', 'made up for'], 0, '"run out of" = tuketmek / bitmek.', 'run out of', 'tukemek'],
      ['I am really looking forward ___ meeting you in person.', ['to', 'for', 'at', 'with'], 0, 'Kalip: look forward to + V-ing / noun.', 'look forward to', 'dort gozle beklemek'],
      ['He is interested ___ learning about astronomy.', ['in', 'on', 'at', 'for'], 0, 'Sifat-edat uyumu: interested in.', 'interested in', 'ilgili'],
      ['She is responsible ___ organizing the weekly quiz.', ['for', 'of', 'with', 'at'], 0, 'Sifat-edat uyumu: responsible for.', 'responsible for', '-den sorumlu'],
      ['This region is famous ___ its olive oil and coastlines.', ['for', 'with', 'about', 'by'], 0, 'Sifat-edat uyumu: famous for.', 'famous for', 'ile unlu'],
      ['They decided to ___ the meeting until Friday.', ['put off', 'turn on', 'bring up', 'find out'], 0, '"put off" = ertelemek.', 'put off', 'ertelemek'],
      ['Are you afraid ___ speaking in front of a large group?', ['of', 'from', 'at', 'with'], 0, 'Sifat-edat uyumu: afraid of.', 'afraid of', '-den korkmak']
    ]
  ],
  B2: [
    // B2 - Test 1: Past Perfect & Narrative Tenses
    [
      ['By the time the ambulance arrived, the bystanders ___ first aid.', ['had already given', 'already give', 'have given', 'were give'], 0, 'Gecmisteki olaydan daha once tamamlanan is Past Perfect (had + V3) olur.', 'had + V3', 'gecmisin gecmisi'],
      ['She realized she ___ her passport at the hotel.', ['had left', 'left', 'has left', 'was leaving'], 0, 'Fark etmeden once unutmus oldugu icin "had left" kullanilir.', 'had left', 'birakmisti'],
      ['They ___ for two hours when the train finally showed up.', ['had been waiting', 'were wait', 'have waited', 'wait'], 0, 'Gecmisteki bir ana kadar suren eylemde Past Perfect Continuous kullanilir.', 'had been waiting', 'beklemekteydi'],
      ['Hardly had I sat down ___ the doorbell rang.', ['when', 'than', 'while', 'as'], 0, 'Kalip: Hardly ... when.', 'Hardly ... when', 'tam ...misti ki'],
      ['After the guests ___, we started tidying up the living room.', ['had left', 'leave', 'were leaving', 'would leave'], 0, 'Once olan olay ("After") Past Perfect (had left) olur.', 'had left', 'ayrilmisti'],
      ['He couldn’t enter the building because he ___ his access card.', ['had lost', 'loses', 'has lost', 'is losing'], 0, 'Once gerceklesen neden: had lost.', 'had lost', 'kaybetmisti'],
      ['Before 2020, few employees ___ from home full-time.', ['had worked', 'have worked', 'work', 'are working'], 0, '2020 oncesi gecmis referansi: had worked.', 'had worked', 'calismisti'],
      ['She looked exhausted because she ___ all night.', ['had been studying', 'studied', 'has been studying', 'is studying'], 0, 'Gecmisteki gorunen sonucun suregelen nedeni: had been studying.', 'had been studying', 'calismisti'],
      ['It was the first time I ___ ever ___ such a breathtaking canyon.', ['had / seen', 'have / seen', 'was / seeing', 'did / see'], 0, '"It was the first time..." kalibi Past Perfect ister.', 'first time + had V3', 'ilk kez'],
      ['As soon as he ___ the contract, he emailed a copy to the team.', ['had signed', 'signs', 'is signing', 'will sign'], 0, 'Gecmiste ardarda/once tamamlanan is: had signed.', 'had signed', 'imzalamisti']
    ],
    // B2 - Test 2: Third Conditional & Wish Clauses
    [
      ['If he ___ the warning signs earlier, the accident would not have happened.', ['had noticed', 'noticed', 'would notice', 'notices'], 0, 'Type 3 kosulun If kisminda "had + V3" kullanilir.', 'If + had V3', 'Type 3 kosul'],
      ['I wish I ___ more carefully before submitting the exam.', ['had checked', 'checked', 'have checked', 'would check'], 0, 'Gecmisle ilgili pismanlik: wish + had + V3.', 'wish + had V3', 'gecmis pismanlik'],
      ['If we had left ten minutes earlier, we ___ caught the ferry.', ['would have', 'would', 'will have', 'had'], 0, 'Type 3 sonuc kismi: would have + V3.', 'would have + V3', 'yakalamis olurduk'],
      ['I wish it ___ raining; I want to go for a walk.', ['would stop', 'stopped', 'had stopped', 'stops'], 0, 'Baskasinin/havanin degismesiyle ilgili sikayet: wish + would + V1.', 'wish + would', 'keske dursa'],
      ['She wishes she ___ speak Spanish fluently right now.', ['could', 'can', 'has', 'will'], 0, 'Simdiki zamanla ilgili gercek disi dilek: wish + V2 / could.', 'wish + could', 'keske konusabilse'],
      ['If only you ___ told me about the deadline yesterday!', ['had', 'have', 'would', 'did'], 0, 'Gecmis keskesi: If only + had + V3.', 'If only + had V3', 'keske soyleseydin'],
      ['He might have won the race if he ___ injured his ankle.', ["hadn't", "didn't", "wouldn't", "hasn't"], 0, 'Type 3 olumsuz If kismi: hadn’t + V3.', "hadn't + V3", 'sakatlanmasaydi'],
      ['I would have visited you in Izmir if I ___ you were there.', ['had known', 'knew', 'know', 'would know'], 0, 'Gecmis kosul: had known.', 'had known', 'bilseydim'],
      ['It’s high time we ___ preparing for the final presentation.', ['started', 'start', 'will start', 'have started'], 0, '"It’s high time" simdiki zaman icin V2 (past subjunctive) alir.', "It's high time + V2", 'zamani geldi'],
      ['Suppose you had missed the flight, what ___ you have done?', ['would', 'will', 'did', 'had'], 0, 'Type 3 soru kalibi: what would you have + V3?', 'would have done', 'ne yapardin']
    ],
    // B2 - Test 3: Advanced Passive & Causatives
    [
      ['A new solar facility ___ in the southern valley right now.', ['is being built', 'is building', 'built', 'has built'], 0, 'Su anda insa ediliyor: Present Continuous Passive (is being built).', 'is being built', 'insa ediliyor'],
      ['We are going to ___ our kitchen painted next week.', ['have', 'make', 'do', 'let'], 0, 'Baskasina bir is yaptirma kalibi: have + nesne + V3.', 'have sth done', 'yaptirmak'],
      ['The report must ___ submitted before Friday afternoon.', ['be', 'been', 'being', 'is'], 0, 'Modal edilgen: must + be + V3.', 'must be V3', 'teslim edilmeli'],
      ['She had her laptop ___ at the service center yesterday.', ['repaired', 'repair', 'repairing', 'to repair'], 0, 'Causative kalip: have + object + V3 (repaired).', 'have sth V3', 'tamir ettirdi'],
      ['All the museum rooms ___ when the power suddenly failed.', ['were being renovated', 'renovated', 'were renovating', 'are renovated'], 0, 'Past Continuous Passive: were being + V3.', 'were being V3', 'yenileniyordu'],
      ['He got his hair ___ before the graduation ceremony.', ['cut', 'cutting', 'to cut', 'cuts'], 0, '"get + something + V3" (cut - cut - cut).', 'get sth cut', 'sac kestirmek'],
      ['Several trees have ___ planted along the boulevard this spring.', ['been', 'be', 'being', 'was'], 0, 'Present Perfect Passive: have/has + been + V3.', 'have been V3', 'dikildi'],
      ['The suspect is believed ___ left the country last week.', ['to have', 'having', 'had', 'to be'], 0, 'Gecmis raporlama edilgeni: is believed to have + V3.', 'to have V3', '...digi dusunuluyor'],
      ['Nothing could ___ done to prevent the sudden hailstorm.', ['be', 'been', 'being', 'have'], 0, 'Modal edilgen: could be + V3.', 'could be done', 'yapilabilirdi'],
      ['You should get your eyes ___ once a year.', ['checked', 'check', 'checking', 'to check'], 0, 'get + nesne + V3 (checked).', 'get checked', 'kontrol ettirmek']
    ],
    // B2 - Test 4: Modals of Deduction (Present & Past)
    [
      ['She ___ have left her bag on the bus; she had it when we got on.', ['must', 'can’t', 'needn’t', 'shouldn’t'], 0, 'Gecmise yonelik guclu cikarim: must have + V3.', 'must have V3', 'birakmis olmali'],
      ['He ___ have finished the 200-page book in ten minutes—that’s impossible!', ["can't", 'must', 'might', 'should'], 0, 'Gecmise yonelik imkansizlik: can’t/couldn’t have + V3.', "can't have V3", 'bitirmis olamaz'],
      ['You ___ have brought an umbrella; the weather stayed sunny all day.', ["needn't", "mustn't", "can't", "mightn't"], 0, 'Gecmişte yapilmis ama gereksiz olan is: needn’t have + V3.', "needn't have V3", 'getirmene gerek yoktu'],
      ['I am not sure where Deniz is; he ___ be at the library.', ['might', 'must', 'can’t', 'would'], 0, 'Belirsiz olasilik: might/may/could.', 'might be', 'olabilir'],
      ['The ground is completely wet; it ___ have rained heavily overnight.', ['must', 'can’t', 'wouldn’t', 'needn’t'], 0, 'Somut kanita dayali gecmis cikarim: must have rained.', 'must have V3', 'yagmis olmali'],
      ['You ___ have told me earlier! Now it’s too late to fix it.', ['should', 'must', 'needn’t', 'can’t'], 0, 'Gecmise yonelik sitem/yapilmasi gereken: should have + V3.', 'should have V3', 'soylemeliydin'],
      ['Why is the office dark? Everyone ___ have gone home.', ['may', 'needn’t', 'shouldn’t', 'cannot'], 0, 'Olasilik tahmini: may/might/could have + V3.', 'may have V3', 'gitmis olabilir'],
      ['They ___ be working right now—today is a national holiday.', ["can't", 'must', 'may', 'ought to'], 0, 'Simdiki imkansiz cikarim: can’t be + V-ing.', "can't be", 'olamazlar'],
      ['She apologized, which she ___ have done because it wasn’t her fault.', ["needn't", "must", "should", "can"], 0, 'Gereksiz yapilmis eylem: needn’t have + V3.', "needn't have", 'gerek yoktu'],
      ['Don’t blame yourself; nobody ___ have predicted that earthquake.', ['could', 'must', 'needn’t', 'shouldn’t'], 0, 'Gecmis ihtimal/yetenek: nobody could have + V3.', 'could have V3', 'tahmin edemezdi']
    ],
    // B2 - Test 5: Gerunds, Infinitives & Participle Clauses
    [
      ['Unless you back up your files, you risk ___ important research.', ['losing', 'to lose', 'lost', 'lose'], 0, '"risk" fiili ardindan V-ing (losing) alir.', 'risk + V-ing', 'kaybetme riski'],
      ['She denied ___ any confidential information to the press.', ['leaking', 'to leak', 'leak', 'leaked'], 0, '"deny" fiili ardindan V-ing alir.', 'deny + V-ing', 'inkar etmek'],
      ['I remember ___ the front door before we left, so it must be locked.', ['locking', 'to lock', 'lock', 'locked'], 0, 'Yapilmis bir ani hatirlama: remember + V-ing.', 'remember + V-ing', 'yaptigini hatirlamak'],
      ['Please remember ___ the front door when you leave tonight.', ['to lock', 'locking', 'lock', 'locked'], 0, 'Yapilacak bir gorevi hatirlama: remember + to V1.', 'remember + to V1', 'yapmayi unutmamak'],
      ['___ by the sudden noise, the birds flew away at once.', ['Startled', 'Startling', 'To startle', 'Having startle'], 0, 'Edilgen ortac cumlecigi: Startled by...', 'Past Participle', 'urkmus olarak'],
      ['He stopped ___ a coffee on his way to the station.', ['to buy', 'buying', 'buy', 'bought'], 0, 'Bir isi yapmak amaciyla durmak: stop + to V1.', 'stop + to V1', 'almak icin durmak'],
      ['The doctor advised him to stop ___ late at night.', ['snacking', 'to snack', 'snack', 'snacked'], 0, 'Bir aliskanligi birakmak: stop + V-ing.', 'stop + V-ing', 'yapmayi birakmak'],
      ['___ her homework, Zeynep went out to meet her friends.', ['Having finished', 'Finish', 'Finished', 'To finishing'], 0, 'Once tamamlanmis etken eylem: Having + V3.', 'Having + V3', 'bitirdikten sonra'],
      ['I can’t stand ___ in long lines at the airport.', ['waiting', 'to wait', 'wait', 'waited'], 0, '"can’t stand" ardindan V-ing alir.', "can't stand + V-ing", 'dayanamamak'],
      ['She prefers reading printed books ___ reading on tablets.', ['to', 'than', 'from', 'over than'], 0, 'Kalip: prefer + V-ing + to + V-ing.', 'prefer ... to ...', 'tercih etmek']
    ],
    // B2 - Test 6: Contrast, Purpose & Condition Connectors
    [
      ['He speaks English fluently, ___ his brother prefers writing.', ['whereas', 'therefore', 'moreover', 'hence'], 0, 'Iki durumu karsilastiran zitlik baglaci: whereas (oysaki).', 'whereas', 'oysaki'],
      ['You can borrow my notes ___ you return them by Friday.', ['provided that', 'even though', 'despite', 'whereas'], 0, '"... sartiyla" anlaminda "provided that / as long as" kullanilir.', 'provided that', 'sartiyla'],
      ['___ the research was costly, it yielded vital medical insights.', ['Even though', 'Despite', 'In spite of', 'Due to'], 0, 'Tam cumle basinda zitlik: Even though.', 'Even though', '-e karsin'],
      ['The match was cancelled ___ the severe thunderstorm.', ['due to', 'because', 'although', 'since'], 0, 'Isim obegi onunde neden: due to.', 'due to', 'nedeniyle'],
      ['She set an alarm ___ she wouldn’t oversleep.', ['so that', 'in order to', 'despite', 'whereas'], 0, 'Arkasindan ozne + modal cumlesi gelen amac baglaci: so that.', 'so that', '-sin diye'],
      ['The software is powerful; ___, it takes time to master.', ['nevertheless', 'therefore', 'consequently', 'furthermore'], 0, 'Zitlik bildiren cumle zarfi: nevertheless (buna ragmen).', 'nevertheless', 'buna ragmen'],
      ['___ of the cold wind, they hiked all the way to the summit.', ['In spite', 'Despite', 'Although', 'Even though'], 0, '"of" edatiyla kullanilan yapi: In spite of.', 'In spite of', '-e ragmen'],
      ['We should leave early ___ avoid rush-hour traffic.', ['in order to', 'so that', 'for', 'because'], 0, 'Yalin fiil ("avoid") onunde amac: in order to.', 'in order to', '-mek amaciyla'],
      ['___ you finish all sections, you won’t receive the certificate.', ['Unless', 'If', 'As long as', 'Provided'], 0, '"-medikce / -mazsan" anlaminda "Unless" kullanilir.', 'Unless', '-medikce'],
      ['He is both hardworking ___ remarkably creative.', ['and', 'but', 'or', 'nor'], 0, 'Esli baglac: both ... and.', 'both ... and', 'hem ... hem']
    ],
    // B2 - Test 7: B2 Vocabulary & Academic Meaning
    [
      ['"Consequence" kelimesine en yakin anlam hangisidir?', ['Outcome', 'Cause', 'Origin', 'Attempt'], 0, 'Consequence = Outcome / Result (sonuc).', 'Consequence', 'Sonuc'],
      ['"Resilience" kelimesinin Turkce karsiligi nedir?', ['Dayaniklilik', 'Kirilganlik', 'Tereddut', 'Rekabet'], 0, 'Resilience = Dayaniklilik / toparlanma gucu.', 'Resilience', 'Dayaniklilik'],
      ['The two firms met to ___ the terms of a five-year partnership.', ['negotiate', 'refuse', 'abandon', 'hesitate'], 0, 'Negotiate = Muzakere etmek.', 'Negotiate', 'Muzakere etmek'],
      ['Green parks help ___ extreme urban heat during summer.', ['alleviate', 'intensify', 'aggravate', 'provoke'], 0, 'Alleviate = Hafifletmek / azaltmak.', 'Alleviate', 'Hafifletmek'],
      ['Editors ___ every statistic carefully before publishing an article.', ['scrutinize', 'overlook', 'ignore', 'neglect'], 0, 'Scrutinize = Titizlikle incelemek.', 'Scrutinize', 'Titizlikle incelemek'],
      ['"Plausible" kelimesinin es anlamlisi nedir?', ['Credible', 'Implausible', 'Absurd', 'Fragile'], 0, 'Plausible = Credible (makul / inandirici).', 'Plausible', 'Makul'],
      ['Energy prices tend to ___ sharply during winter months.', ['fluctuate', 'stabilize', 'halt', 'shrink'], 0, 'Fluctuate = Dalgalanmak.', 'Fluctuate', 'Dalgalanmak'],
      ['"Indispensable" ne demektir?', ['Vazgecilmez', 'Gereksiz', 'Gecici', 'Yetersiz'], 0, 'Indispensable = Essential (vazgecilmez).', 'Indispensable', 'Vazgecilmez'],
      ['Building a solar station on the roof is financially ___.', ['feasible', 'impractical', 'futile', 'chaotic'], 0, 'Feasible = Uygulanabilir / mumkun.', 'Feasible', 'Uygulanabilir'],
      ['Without strict rules, air quality can quickly ___.', ['deteriorate', 'improve', 'flourish', 'stabilize'], 0, 'Deteriorate = Kotulesmek / bozulmak.', 'Deteriorate', 'Kotulesmek']
    ],
    // B2 - Test 8: B2 Phrasal Verbs & Collocations
    [
      ['Scientists are trying to ___ a new battery that charges in seconds.', ['come up with', 'put up with', 'get away with', 'run out of'], 0, '"come up with" = bir fikir/cozum uretmek.', 'come up with', 'fikir uretmek'],
      ['I can’t ___ this constant construction noise anymore.', ['put up with', 'look up to', 'carry on', 'take over'], 0, '"put up with" = katlanmak / tahammul etmek.', 'put up with', 'katlanmak'],
      ['Many young athletes ___ experienced Olympic champions.', ['look up to', 'look down on', 'turn down', 'break up'], 0, '"look up to" = hayranlik duymak / ornek almak.', 'look up to', 'ornek almak'],
      ['The company decided to ___ the offer because the salary was too low.', ['turn down', 'bring about', 'take up', 'set off'], 0, '"turn down" = teklifi reddetmek.', 'turn down', 'reddetmek'],
      ['She decided to ___ photography as a weekend hobby.', ['take up', 'give in', 'call off', 'carry out'], 0, '"take up" = bir hobiye/spora baslamak.', 'take up', 'hobiye baslamak'],
      ['The researchers will ___ a comprehensive survey next month.', ['carry out', 'put off', 'look into', 'break out'], 0, '"carry out" = arastirma/anket yurutmek.', 'carry out', 'yurutmek'],
      ['Police are ___ the cause of the power outage.', ['looking into', 'making up', 'taking off', 'getting across'], 0, '"look into" = arastirmak / incelemek.', 'look into', 'incelemek'],
      ['Make sure you ___ a sharp distinction between facts and opinions.', ['make', 'do', 'take', 'have'], 0, 'Esdizim: make a distinction (ayrim yapmak).', 'make a distinction', 'ayrim yapmak'],
      ['The new regulations will ___ major changes in urban transit.', ['bring about', 'turn off', 'run into', 'fall behind'], 0, '"bring about" = yol acmak / meydana getirmek.', 'bring about', 'yol acmak'],
      ['While shopping downtown, I unexpectedly ___ an old classmate.', ['ran into', 'put out', 'took after', 'checked out'], 0, '"run into" = tesadufen karsilasmak.', 'run into', 'tesadufen karsilasmak']
    ],
    // B2 - Test 9: Word Formation & Prepositional Phrases
    [
      ['The new policy led to a ___ drop in plastic waste.', ['substantial', 'substance', 'substantially', 'substantiate'], 0, 'Isim ("drop") onunde sifat (substantial) kullanilir.', 'substantial', 'kayda deger'],
      ['Rising fuel costs will ___ affect small delivery companies.', ['inevitably', 'inevitable', 'inevitability', 'unavoidable'], 0, 'Fiili ("affect") niteleyen zarf (inevitably) gelir.', 'inevitably', 'kacinilmaz olarak'],
      ['She is deeply committed ___ protecting marine ecosystems.', ['to', 'for', 'with', 'about'], 0, 'Kalip: committed to + V-ing / noun.', 'committed to', 'adanmis'],
      ['His decision was completely ___ of outside pressure.', ['independent', 'independently', 'independence', 'depend'], 0, 'Kalip: independent of.', 'independent of', '-den bagimsiz'],
      ['Are you aware ___ the updated exam schedule?', ['of', 'with', 'for', 'on'], 0, 'Sifat-edat: aware of (farkinda).', 'aware of', 'farkinda'],
      ['The team succeeded ___ solving the bug before launch.', ['in', 'on', 'at', 'for'], 0, 'Fiil-edat: succeed in + V-ing.', 'succeed in', '-de basarmak'],
      ['Contrary ___ popular belief, bats are not blind.', ['to', 'with', 'from', 'against'], 0, 'Kalip: Contrary to (aksine).', 'Contrary to', 'aksine'],
      ['Her presentation had a strong impact ___ the audience.', ['on', 'at', 'to', 'with'], 0, 'Kalip: have an impact on.', 'impact on', 'uzerinde etki'],
      ['You must focus ___ accuracy rather than speed.', ['on', 'in', 'to', 'by'], 0, 'Fiil-edat: focus on.', 'focus on', 'odaklanmak'],
      ['There is a growing demand ___ clean renewable energy.', ['for', 'of', 'to', 'with'], 0, 'Isim-edat: demand for (-e talep).', 'demand for', '-e talep']
    ],
    // B2 - Test 10: Sentence Structure, Clefts & Comparison
    [
      ['The ___ you practice speaking, the more confident you become.', ['more', 'most', 'much', 'many'], 0, 'Orantili artis kalibi: The more ..., the more ...', 'The more ... the more', 'ne kadar ... o kadar'],
      ['Neither the teacher nor the students ___ satisfied with the sound system.', ['were', 'was', 'is', 'has been'], 0, '"Neither A nor B" yapisi en yakin ozneye ("students") uyar: were.', 'Neither ... nor', 'ne ... ne de'],
      ['Every single participant ___ expected to arrive by nine.', ['is', 'are', 'were', 'have'], 0, '"Every" daima tekil fiil (is) alir.', 'Every + tekil', 'her biri'],
      ['She is by far the ___ experienced candidate on the list.', ['most', 'more', 'very', 'much'], 0, '"by far" en ustunluk ("the most") yapisiyla guclendirir.', 'by far the most', 'acik ara en'],
      ['Had we checked the weather forecast, we ___ stayed indoors.', ['would have', 'will have', 'had', 'were'], 0, 'Devrik Type 3: Had we V3, we would have V3.', 'Had we V3', 'kontrol etseydik'],
      ['Not only the library ___ the science lab was upgraded.', ['but also', 'and also', 'as well', 'or else'], 0, 'Esli baglac: Not only ... but also.', 'Not only ... but also', 'sadece ... degil'],
      ['I would rather ___ at home than go out in this storm.', ['stay', 'to stay', 'staying', 'stayed'], 0, '"would rather" ayni ozneyle yalin fiil (stay) alir.', 'would rather + V1', 'tercih ederim'],
      ['It is ___ an inspiring book that I read it twice.', ['such', 'so', 'too', 'very'], 0, 'Sifat + tekil isim ("an inspiring book") onunde "such" kullanilir.', 'such a/an ... that', 'o kadar ... ki'],
      ['He behaved as if he ___ the manager of the whole hotel.', ['were', 'is', 'has been', 'will be'], 0, '"as if" gercek disi benzetmede gecmis/were alir.', 'as if + were', 'sanki ...ymis gibi'],
      ['A number of scholars ___ attending the symposium today.', ['are', 'is', 'was', 'has'], 0, '"A number of + cogul isim" cogul fiil (are) alir.', 'A number of + are', 'birkac ...']
    ]
  ],
  C1: [
    // C1 - Test 1: Inversion (Negative & Restrictive Adverbials)
    [
      ['Seldom ___ such an eloquent defense of environmental policy.', ['have I heard', 'I have heard', 'heard I', 'did I heard'], 0, '"Seldom" cumle basina gelince devrik soru sirasi (have I heard) gerekir.', 'Seldom + Aux + S', 'devrik yapi'],
      ['Not only ___ the essay on time, but she also won first prize.', ['did she submit', 'she submitted', 'submitted she', 'was she submit'], 0, '"Not only" basta olunca devrik gecmis zaman: did she submit.', 'Not only + did S V1', 'devrik yapi'],
      ['Little ___ that their discovery would reshape modern medicine.', ['did they know', 'they knew', 'knew they', 'had they knew'], 0, '"Little" cumle basinda devrik yapi alir: did they know.', 'Little did they know', 'hic bilmiyorlardi'],
      ['Under no circumstances ___ this confidential data be shared.', ['should', 'it should', 'does', 'mustn’t'], 0, '"Under no circumstances" sonrasinda modal + ozne gelir: should this data.', 'Under no circumstances', 'hicbir kosulda'],
      ['Rarely ___ witnesses agree so closely on every detail.', ['do', 'are', 'have', 'did they'], 0, 'Genis zaman cogul ozne ("witnesses") devrigi: Rarely do witnesses agree.', 'Rarely do', 'nadiren'],
      ['Only after the storm passed ___ the full extent of the damage.', ['did residents see', 'residents saw', 'saw residents', 'have residents see'], 0, '"Only after..." cumle basinda ana cumleyi devrik yapar.', 'Only after + devrik', 'ancak ... sonra'],
      ['Never before ___ encountered such a complex linguistic puzzle.', ['have I', 'I have', 'did I', 'had I been'], 0, '"Never before" + Present Perfect devrik: have I encountered.', 'Never before have I', 'daha once hic'],
      ['At no point ___ to compromise on safety standards.', ['were the engineers willing', 'the engineers were willing', 'did the engineers willing', 'willing were the engineers'], 0, '"At no point" devrik siralamasi: were the engineers willing.', 'At no point', 'hicbir noktada'],
      ['Only by collaborating closely ___ solve global climate challenges.', ['can nations', 'nations can', 'do nations can', 'will can nations'], 0, '"Only by + V-ing" basta gelince ana cumle devrik olur: can nations.', 'Only by + devrik', 'ancak ... yoluyla'],
      ['Scarcely had the lecture begun ___ the projector malfunctioned.', ['when', 'than', 'until', 'while'], 0, 'Kalip: Scarcely had ... when ...', 'Scarcely ... when', 'tam ...misti ki']
    ],
    // C1 - Test 2: Mixed Conditionals & Formal Conditionals
    [
      ['If they had invested in solar tech a decade ago, they ___ leading the market today.', ['would be', 'would have been', 'are', 'were'], 0, 'Gecmis kosul + bugunku sonuc ("today") = Mixed Conditional (would be).', 'Mixed Conditional', 'karma kosul'],
      ['Were the committee ___ reject the proposal, funding would stop immediately.', ['to', 'should', 'had', 'would'], 0, 'Resmi Type 2 devrigi: Were + ozne + to + V1.', 'Were S to V1', 'reddedecek olsa'],
      ['If she weren’t so diligent, she ___ passed that demanding bar exam last year.', ["wouldn't have", "wouldn't", "hadn't", "won't have"], 0, 'Bugunku kalici ozellik + gecmisteki sonuc = Mixed Conditional (wouldn’t have V3).', 'Mixed Conditional', 'olmazdi (gecmis)'],
      ['___ you need further clarification, please contact our academic office.', ['Should', 'Were', 'Had', 'Would'], 0, 'Resmi Type 1 devrigi: Should you need (= If you should need).', 'Should you V1', 'ihtiyac duyarsaniz'],
      ['But for your timely intervention, the experiment ___ failed completely.', ['would have', 'would', 'will have', 'had'], 0, '"But for + isim" (= If it hadn’t been for) gecmis kosulda would have + V3 alir.', 'But for', '... olmasaydi'],
      ['Had he followed the safety protocol, he ___ recovering in hospital now.', ["wouldn't be", "wouldn't have been", "isn't", "wasn't"], 0, 'Gecmis kosul + su anki sonuc ("now"): wouldn’t be recovering.', 'Mixed Conditional', 'su anda ... olmazdi'],
      ['Suppose the grant ___ approved next week; how would you allocate it?', ['were', 'is', 'has been', 'will be'], 0, 'Ana cumlede "would" oldugundan Type 2: Suppose + were.', 'Suppose + were', 'varsayalim ki'],
      ['___ it not for public libraries, many learners would lack quiet study spaces.', ['Were', 'Had', 'Should', 'Was'], 0, 'Simdiki zaman devrik kosul: Were it not for...', 'Were it not for', '... olmasa'],
      ['On condition that the deadline ___ met, a bonus will be awarded.', ['is', 'will be', 'were', 'had been'], 0, '"On condition that" Type 1 kosulda Present Simple (is) alir.', 'On condition that', 'kosuluyla'],
      ['Even if he ___ apologized yesterday, I doubt they would trust him today.', ['had', 'has', 'would have', 'did'], 0, 'Gecmis varsayim ("yesterday") + bugun ("today"): Even if he had V3.', 'Even if + had V3', 'ozur dileseydi bile']
    ],
    // C1 - Test 3: Subjunctive, Wish & Unreal Past
    [
      ['I wish I ___ so hastily before reading the entire contract.', ["hadn't signed", "didn't sign", "haven't signed", "wouldn't sign"], 0, 'Gecmis pismanlik: wish + hadn’t + V3.', 'wish + had V3', 'gecmis pismanlik'],
      ['The board recommended that every applicant ___ an oral interview.', ['attend', 'attends', 'attended', 'to attend'], 0, 'Resmi "recommend that..." yapisi yalin fiil (Subjunctive: attend) alir.', 'Subjunctive', 'katilmasi onerildi'],
      ['It is imperative that the laboratory ___ strictly sterile at all times.', ['remain', 'remains', 'remained', 'to remain'], 0, '"It is imperative that + ozne + yalin fiil (remain)".', 'Subjunctive', 'kalmasi sart'],
      ['I’d rather you ___ disclose those preliminary figures yet.', ["didn't", "don't", "haven't", "won't"], 0, 'Baskasi hakkinda simdiki tercih: I’d rather + ozne + V2/didn’t.', "would rather + didn't", 'aciklamamani isterim'],
      ['Suppose we ___ to postpone the summit—how would partners react?', ['were', 'are', 'have', 'had been'], 0, '"Suppose" + Type 2 hayali senaryo: were to.', 'Suppose + were to', 'erteleyecek olsak'],
      ['The judge insisted that the witness ___ the whole truth.', ['tell', 'tells', 'told', 'telling'], 0, '"insist that" resmi zorunlulukta yalin fiil (tell) kullanir.', 'insist that + V1', 'soylemesinde israr'],
      ['It’s about time local authorities ___ air-quality sensors downtown.', ['installed', 'install', 'will install', 'have installed'], 0, '"It’s about time" + gecmis zaman (installed).', "It's about time + V2", 'zamani geldi'],
      ['He acts as though he ___ personally written every line of the treaty.', ['had', 'has', 'have', 'was'], 0, 'Gecmise ait gercek disi benzetme: as though + had V3.', 'as though + had V3', 'sanki yazmis gibi'],
      ['The dean demanded that the plagiarism policy ___ strictly enforced.', ['be', 'is', 'was', 'being'], 0, 'Subjunctive edilgen: demanded that + ozne + be + V3.', 'Subjunctive passive', 'uygulanmali'],
      ['If only I ___ more fluent when I gave that keynote talk last year!', ['had been', 'were', 'am', 'would be'], 0, 'Gecmis keskesi ("last year"): If only + had been.', 'If only + had been', 'keske olsaydim']
    ],
    // C1 - Test 4: Participle Clauses & Reduced Relatives
    [
      ['___ by lack of data, the researchers postponed their final conclusion.', ['Constrained', 'Constraining', 'To constrain', 'Having constrain'], 0, 'Edilgen ortac yapisi: (Being) Constrained by...', 'Past Participle', 'kisitlanmis olarak'],
      ['The papers ___ on the desk belong to the visiting professor.', ['lying', 'lain', 'lay', 'are lying'], 0, 'Etken kisaltma: (which are) lying on the desk.', 'Reduced relative', 'uzerinde duran'],
      ['___ the warning twice, the driver finally slowed down.', ['Having heard', 'Heard', 'To hear', 'Hearing to'], 0, 'Once gerceklesen etken eylem: Having heard.', 'Having + V3', 'duymus olarak'],
      ['Written in 1923, the essay ___ surprisingly relevant today.', ['remains', 'remaining', 'remained', 'to remain'], 0, 'Baslangictaki ortac ("Written...") ardindan ana fiil (remains) gelir.', 'Ana fiil uyumu', 'kalmaktadir'],
      ['Anyone ___ to apply for the grant must submit two references.', ['wishing', 'wished', 'wishes', 'to wishing'], 0, 'Etken ilgi cumlesi kisaltmasi: Anyone (who is) wishing...', 'wishing', 'isteyen herkes'],
      ['Not ___ what to say, he remained politely silent.', ['knowing', 'known', 'knew', 'to know'], 0, 'Olumsuz ortac: Not knowing.', 'Not + V-ing', 'bilmediginden'],
      ['The bridge ___ across the strait last year cut travel time in half.', ['opened', 'opening', 'was opened', 'to open'], 0, 'Edilgen kisaltma ("which was opened"): opened.', 'opened', 'acilan kopru'],
      ['___ from a distance, the cliff resembles an ancient castle.', ['Seen', 'Seeing', 'Having see', 'To see'], 0, 'Oznesi ("the cliff") edilgen oldugu icin "Seen from..." kullanilir.', 'Seen from', 'goruldugunde'],
      ['Walking through the archive, I ___ across an unpublished letter.', ['came', 'coming', 'had come to', 'was came'], 0, 'Ayni ozne ("I") ile devam eden ana cumle fiili: came across.', 'come across', 'tesadufen bulmak'],
      ['The person ___ for the schedule update will email us soon.', ['responsible', 'responsibly', 'responsibility', 'responding to'], 0, 'Kisaltilmis ilgi cumlesi: (who is) responsible for...', 'Sifat kisaltma', 'sorumlu kisi']
    ],
    // C1 - Test 5: Cleft Sentences & Advanced Reporting
    [
      ['What the students needed most ___ clear, step-by-step feedback.', ['was', 'were', 'have', 'are'], 0, '"What + cumle" tekil sayildigi icin tekil fiil (was) alir.', 'What-cleft', 'en cok gereken sey'],
      ['It was only after reviewing the logs ___ they spotted the flaw.', ['that', 'which', 'what', 'when'], 0, 'It-cleft vurgusunda baglac daima "that" olur (never "when").', 'It was ... that', 'vurgu cumlesi'],
      ['The ancient manuscript is thought ___ over eight centuries old.', ['to be', 'being', 'been', 'that is'], 0, 'Edilgen raporlama: is thought + to be.', 'is thought to be', 'oldugu dusunuluyor'],
      ['At least three witnesses are reported ___ seen the meteor.', ['to have', 'having', 'had', 'to be'], 0, 'Gecmise ait edilgen raporlama: are reported to have + V3.', 'to have + V3', 'gormus olduklari'],
      ['All I want is ___ quietly for an hour before the seminar.', ['to read', 'reading', 'read to', 'have read'], 0, 'Kalip: All I want is (to) V1 -> burada "to read" tam dogrudur.', 'All I want is to', 'tek istedigim'],
      ['Little did we realize that ___ was the final train of the night.', ['that', 'who', 'whom', 'whose'], 0, 'Cumle icinde isaret zamiri: that.', 'that', 'onun'],
      ['It was the mentor’s patience, rather than strict drills, ___ inspired her.', ['that', 'what', 'whom', 'whose'], 0, 'It-cleft yapisi: It was X that...', 'It was ... that', 'ilham veren sey'],
      ['What matters most in speaking fluency ___ regular practice.', ['is', 'are', 'were', 'being'], 0, '"What matters..." tekil ozne sayilir -> is.', 'What matters is', 'onemli olan'],
      ['She is alleged ___ falsified the quarterly figures.', ['to have', 'to be', 'having', 'that she'], 0, 'Gecmis suclamada raporlama: is alleged to have + V3.', 'is alleged to have', 'iddia ediliyor'],
      ['Never have I met a colleague ___ more dedicated than Hakan.', ['who is', 'whose', 'whom', 'which is'], 0, 'Insan niteleme: who is more dedicated.', 'who is', 'olan biri']
    ],
    // C1 - Test 6: Future Perfect, Future Continuous & Aspect
    [
      ['By 2030, engineers ___ the high-speed railway tunnel.', ['will have completed', 'have completed', 'complete', 'completed'], 0, '"By 2030" gelecege kadar bitmis is: Future Perfect (will have V3).', 'will have V3', 'tamamlamis olacak'],
      ['This time next week, we ___ over the Aegean Sea.', ['will be flying', 'will fly', 'have flown', 'flew'], 0, 'Gelecekte belli bir anda suren is: Future Continuous (will be V-ing).', 'will be V-ing', 'ucuyor olacagiz'],
      ['By the end of this term, she ___ 500 academic words.', ['will have mastered', 'masters', 'has mastered', 'was mastering'], 0, '"By the end of..." + Future Perfect.', 'will have V3', 'ogrenmis olacak'],
      ['Don’t call at 8 p.m.; I ___ giving an online lecture then.', ['will be', 'will have', 'am been', 'have'], 0, 'Gelecekteki tam saatte devam eden eylem: will be giving.', 'will be V-ing', 'veriyor olacagim'],
      ['In October, my parents ___ married for thirty years.', ['will have been', 'will be being', 'are', 'have'], 0, 'Gelecekteki bir tarihte dolacak sure: will have been.', 'will have been', 'olmus olacak'],
      ['The conference is ___ to open on Monday morning.', ['due', 'about', 'bound to be', 'likely of'], 0, 'Planli takvim beklentisi: is due to + V1.', 'be due to', 'planlanmakta'],
      ['Wait just a second; the presentation is ___ to begin.', ['about', 'due', 'bound', 'going for'], 0, 'Hemen simdi baslamak uzere = be about to + V1.', 'be about to', 'uzere olmak'],
      ['With that steady effort, she is ___ to earn top marks.', ['bound', 'about', 'due', 'likely of'], 0, 'Kuvvetli kesinlik: be bound to + V1.', 'be bound to', 'kesinlikle ...ecek'],
      ['We ___ working on this dataset for six months by June.', ['will have been', 'will be', 'are', 'have'], 0, 'Future Perfect Continuous: will have been + V-ing.', 'will have been V-ing', 'calisiyor olacagiz'],
      ['By the time you arrive tomorrow, I ___ already ___ the drafts.', ['will / have edited', 'am / editing', 'had / edited', 'was / edit'], 0, 'Gelecek bir andan once bitmis olacak is: will have edited.', 'will have V3', 'duzenlemis olacagim']
    ],
    // C1 - Test 7: C1 Academic Verbs & Adjectives
    [
      ['"Ambiguous" kelimesinin zit anlamlisi hangisidir?', ['Explicit', 'Vague', 'Subtle', 'Obscure'], 0, 'Ambiguous (belirsiz) <-> Explicit (acik/net).', 'Ambiguous / Explicit', 'Belirsiz / Net'],
      ['New measurements ___ the scientist’s initial hypothesis.', ['corroborate', 'undermine', 'obfuscate', 'neglect'], 0, 'Corroborate = Dogrulamak / desteklemek.', 'Corroborate', 'Dogrulamak'],
      ['"Pragmatic" kelimesinin es anlamlisi nedir?', ['Practical', 'Idealistic', 'Fragile', 'Hostile'], 0, 'Pragmatic = Practical (gercekci / uygulamaya donuk).', 'Pragmatic', 'Gercekci'],
      ['Misinformation on social media can ___ public trust in science.', ['undermine', 'bolster', 'corroborate', 'substantiate'], 0, 'Undermine = Zayiflatmak / baltalamak.', 'Undermine', 'Zayiflatmak'],
      ['Coastal wetlands help ___ the destructive impact of floods.', ['mitigate', 'aggravate', 'intensify', 'escalate'], 0, 'Mitigate = Hafifletmek / azaltmak.', 'Mitigate', 'Hafifletmek'],
      ['Auditors noticed a sharp ___ between the two financial records.', ['discrepancy', 'harmony', 'consensus', 'clarity'], 0, 'Discrepancy = Tutarsizlik / farklilik.', 'Discrepancy', 'Tutarsizlik'],
      ['"Comprehensive" kelimesinin es anlamlisi hangisidir?', ['Thorough', 'Partial', 'Superficial', 'Vague'], 0, 'Comprehensive = Thorough (kapsamli / detayli).', 'Comprehensive', 'Kapsamli'],
      ['The professor gave a remarkably ___ summary of quantum optics.', ['lucid', 'muddled', 'ambiguous', 'obscure'], 0, 'Lucid = Acik, berrak ve anlasilir.', 'Lucid', 'Acik / Anlasilir'],
      ['Evaluators must avoid ___ grading criteria and use clear rubrics.', ['arbitrary', 'reasoned', 'systematic', 'objective'], 0, 'Arbitrary = Keyfi / rastgele.', 'Arbitrary', 'Keyfi'],
      ['"Prevalent" kelimesinin zit anlamlisi nedir?', ['Rare', 'Widespread', 'Common', 'Pervasive'], 0, 'Prevalent (yaygin) <-> Rare (nadir).', 'Prevalent / Rare', 'Yaygin / Nadir']
    ],
    // C1 - Test 8: C1 Prepositional & Formal Structures
    [
      ['Every investment carries an ___ degree of risk.', ['inherent', 'extrinsic', 'arbitrary', 'eloquent'], 0, 'Inherent = Dogasinda/yapisinda var olan.', 'Inherent', 'Dogasinda olan'],
      ['The two proposals are mutually exclusive; it is hard to ___ them.', ['reconcile', 'estrange', 'undermine', 'proliferate'], 0, 'Reconcile = Uzlastirmak / bagdastirmak.', 'Reconcile', 'Bagdastirmak'],
      ['Her absence from the annual summit was quite ___.', ['conspicuous', 'inconspicuous', 'tentative', 'implicit'], 0, 'Conspicuous = Goze carpan / belirgin.', 'Conspicuous', 'Belirgin'],
      ['They reached a ___ agreement pending final legal review.', ['tentative', 'definitive', 'irreversible', 'rigid'], 0, 'Tentative = Kesin olmayan / gecici.', 'Tentative', 'Gecici / Taslak'],
      ['Online learning platforms have begun to ___ worldwide.', ['proliferate', 'dwindle', 'subside', 'cease'], 0, 'Proliferate = Hizla cogalmak / yayilmak.', 'Proliferate', 'Cogalmak'],
      ['This legislation applies ___ all regional energy suppliers.', ['irrespective of', 'regardless to', 'despite of', 'excepting for'], 0, 'Dogru edat yapisi: irrespective of (-e bakilmaksizin).', 'irrespective of', 'bakilmaksizin'],
      ['The museum’s restoration budget is ___ strict oversight.', ['subject to', 'prone for', 'liable on', 'adjacent at'], 0, 'Kalip: subject to (-e tabi).', 'subject to', '-e tabi'],
      ['He refrained ___ commenting until the official report appeared.', ['from', 'of', 'against', 'out'], 0, 'Fiil-edat: refrain from + V-ing (kacinmak).', 'refrain from', 'kacinmak'],
      ['The new findings are consistent ___ our earlier observations.', ['with', 'to', 'for', 'against'], 0, 'Sifat-edat: consistent with (ile tutarli).', 'consistent with', 'ile tutarli'],
      ['She attributed her fluency ___ daily reading and speaking.', ['to', 'for', 'with', 'from'], 0, 'Fiil-edat: attribute X to Y (-e baglamak).', 'attribute to', '-e baglamak']
    ],
    // C1 - Test 9: Advanced Conjunctions & Discourse Markers
    [
      ['The hypothesis was compelling; ___, empirical data proved otherwise.', ['nonetheless', 'moreover', 'consequently', 'likewise'], 0, 'Zitlik zarfi: nonetheless (buna ragmen).', 'nonetheless', 'buna ragmen'],
      ['___ its compact size, the telescope captures remarkably sharp images.', ['Notwithstanding', 'Albeit', 'Provided', 'Whereas'], 0, '"Notwithstanding + isim" = Despite (-e ragmen).', 'Notwithstanding', '-e ragmen'],
      ['The novel is brilliant, ___ somewhat slow in the opening chapter.', ['albeit', 'therefore', 'unless', 'lest'], 0, '"albeit" (= although it is) sifat/zarf obegi baglar.', 'albeit', '-sa da / her ne kadar'],
      ['She backed up the database twice ___ any technical failure occur.', ['lest', 'provided', 'unless', 'moreover'], 0, '"lest + ozne + yalin fiil/should" (-mesin diye / korkusuyla).', 'lest', '-mesin diye'],
      ['___ the committee approves the draft, work can begin in March.', ['Assuming that', 'Even so', 'Notwithstanding', 'Conversely'], 0, 'Kosul: Assuming that (varsayarsak ki).', 'Assuming that', 'varsayarsak'],
      ['Solar costs fell dramatically; ___, wind turbine efficiency rose.', ['likewise', 'conversely', 'nevertheless', 'otherwise'], 0, 'Benzer paralel gelisme: likewise (benzer sekilde).', 'likewise', 'benzer sekilde'],
      ['___ being outnumbered, the small research team finished first.', ['Despite', 'Although', 'However', 'Even though'], 0, '"being outnumbered" isim-fiil obegi onunde "Despite" gelir.', 'Despite + V-ing', '-e ragmen'],
      ['Save your work regularly; ___, a sudden power cut could erase hours of effort.', ['otherwise', 'thereby', 'moreover', 'hence'], 0, '"otherwise" (aksi takdirde).', 'otherwise', 'aksi halde'],
      ['The treaty cut tariffs, ___ boosting cross-border trade.', ['thereby', 'whereas', 'albeit', 'lest'], 0, '"thereby + V-ing" (boylece / bu sayede).', 'thereby', 'boylelikle'],
      ['___ the cost, renovating the historic library proved worthwhile.', ['Whatever', 'However', 'Whichever', 'Whether'], 0, 'Isim ("the cost") onunde "Whatever" (ne olursa olsun) kullanilir.', 'Whatever', 'her ne olursa']
    ],
    // C1 - Test 10: Subtle Vocabulary & C1 Collocations
    [
      ['There is a ___ distinction between empathy and sympathy.', ['subtle', 'blatant', 'crude', 'loud'], 0, 'Subtle = Ince, ustaca, hemen fark edilmeyen.', 'Subtle', 'Ince / Nuansli'],
      ['She delivered an ___ defense of academic freedom at the forum.', ['eloquent', 'incoherent', 'hesitant', 'clumsy'], 0, 'Eloquent = Etkileyici ve akici konusan.', 'Eloquent', 'Etkileyici konusan'],
      ['Remote work triggered a major ___ shift in corporate culture.', ['paradigm', 'anomaly', 'symptom', 'obstacle'], 0, 'Collocation: paradigm shift (paradigma degisimi).', 'paradigm shift', 'paradigma degisimi'],
      ['Modern satellites rely on ___ optical imaging sensors.', ['sophisticated', 'crude', 'archaic', 'obsolete'], 0, 'Sophisticated = Gelismis / yuksek teknolojili.', 'Sophisticated', 'Gelismis'],
      ['The researcher spent months trying to ___ the noisy dataset.', ['streamline', 'aggravate', 'complicate', 'deteriorate'], 0, 'Streamline = Duzenleyip verimli hale getirmek.', 'Streamline', 'Verimlilestirmek'],
      ['Could you ___ on that point with a concrete case study?', ['elaborate', 'abbreviate', 'evade', 'conceal'], 0, 'Elaborate on = Detaylandirmak / aciklamak.', 'elaborate on', 'detaylandirmak'],
      ['The committee unanimously ___ the new ethics guidelines.', ['endorsed', 'vetoed', 'refuted', 'dismissed'], 0, 'Endorse = Onaylamak / desteklemek.', 'Endorse', 'Onaylamak'],
      ['Strict regulations have helped ___ industrial emissions.', ['curb', 'amplify', 'exacerbate', 'escalate'], 0, 'Curb = Dizginlemek / azaltmak.', 'Curb', 'Dizginlemek'],
      ['Her argument rests on a solid ___ foundation.', ['empirical', 'speculative', 'fictional', 'arbitrary'], 0, 'Empirical = Deneysel / gozleme dayali.', 'Empirical', 'Deneysel'],
      ['The report strikes a careful ___ between growth and sustainability.', ['balance', 'discrepancy', 'rift', 'conflict'], 0, 'Collocation: strike a balance (denge kurmak).', 'strike a balance', 'denge kurmak']
    ]
  ],
  C2: [
    // C2 - Test 1: Rare Inversions & Literary Syntax
    [
      ['No sooner had the treaty been signed ___ trade resumed across the border.', ['than', 'when', 'while', 'as'], 0, 'Kalip: No sooner ... than.', 'No sooner ... than', '... olur olmaz'],
      ['Had it not been for the backup system, vital records ___ lost.', ['would have been', 'will be', 'were', 'had been'], 0, 'Devrik Type 3 sonuc kismi: would have been.', 'Had it not been for', '... olmasaydi'],
      ['So intricate ___ that even seasoned linguists struggled to parse it.', ['was the syntax', 'the syntax was', 'had the syntax', 'did the syntax'], 0, '"So + sifat" cumle basinda devrik fiil + ozne alir: was the syntax.', 'So + adj + V + S', 'o kadar karmasikti ki'],
      ['Such ___ of the manuscript that scholars traveled continents to view it.', ['was the rarity', 'the rarity was', 'is being rare', 'rare was it'], 0, '"Such + be + noun + that..." devrik vurgu kalibi.', 'Such was ... that', 'oyle nadir ki'],
      ['Hardly a week goes by ___ a new archaeological discovery is reported.', ['without', 'than', 'when', 'unless'], 0, 'Kalip: Hardly a week goes by without...', 'Hardly ... without', 'neredeyse ... olmadan gecmez'],
      ['___ as the criticism was, the architect defended her bold design.', ['Fierce', 'Fiercely', 'Although fierce', 'Despite fierce'], 0, '"Adjective + as + S + be" odunleme devrigi (Fierce as it was = Although it was fierce).', 'Adj + as + S + be', 'ne kadar sert olsa da'],
      ['Try ___ might, he could not recall the obscure quote verbatim.', ['as he', 'though did he', 'how he', 'like he'], 0, '"Verb + as + S + might" = ne kadar ugrassa da.', 'Try as he might', 'ne kadar ugrassa da'],
      ['Not once ___ remorse for the misleading statements in the memo.', ['did the director express', 'the director expressed', 'expressed the director', 'was the director express'], 0, '"Not once" cumle basinda devrik gecmis: did the director express.', 'Not once + did', 'bir kez bile'],
      ['Only in retrospect ___ discern the subtle pattern in the data.', ['could researchers', 'researchers could', 'did researchers could', 'can researchers had'], 0, '"Only in retrospect" devrik siralamasi: could researchers.', 'Only + devrik', 'ancak geriye bakinca'],
      ['Were it not for peer review, flawed claims ___ unchecked.', ['would proliferate', 'will proliferate', 'proliferated', 'had proliferated'], 0, '"Were it not for..." + Type 2 sonuc: would proliferate.', 'Were it not for', '... olmasa']
    ],
    // C2 - Test 2: C2 Vocabulary (Precision & Register)
    [
      ['"Ephemeral" kelimesinin zit anlamlisi hangisidir?', ['Perpetual', 'Transient', 'Brief', 'Fleeting'], 0, 'Ephemeral (gecici) <-> Perpetual (surekli/kalici).', 'Ephemeral / Perpetual', 'Gecici / Kalici'],
      ['The report’s dense jargon seemed designed to ___ rather than clarify.', ['obfuscate', 'elucidate', 'illuminate', 'validate'], 0, 'Obfuscate = Kafa karistirmak / gizlemek.', 'Obfuscate', 'Kafa karistirmak'],
      ['"Ubiquitous" ne anlama gelir?', ['Her yerde bulunan', 'Cok nadir', 'Tarif edilemez', 'Asiri kibirli'], 0, 'Ubiquitous = Her yerde bulunan (omnipresent).', 'Ubiquitous', 'Her yerde bulunan'],
      ['No single policy acts as a ___ for complex socioeconomic challenges.', ['panacea', 'discrepancy', 'conundrum', 'corollary'], 0, 'Panacea = Her derde deva cozum.', 'Panacea', 'Her derde deva'],
      ['She was ___ in victory and warmly praised her rival.', ['magnanimous', 'petty', 'supercilious', 'vindictive'], 0, 'Magnanimous = Alicenap / yuce gonullu.', 'Magnanimous', 'Alicenap'],
      ['Ignoring early symptoms can ___ chronic medical conditions.', ['exacerbate', 'ameliorate', 'mitigate', 'alleviate'], 0, 'Exacerbate = Kotulestirmek / siddetlendirmek.', 'Exacerbate', 'Siddetlendirmek'],
      ['A ___ critic quickly detects subtle flaws others overlook.', ['perspicacious', 'obtuse', 'complacent', 'credulous'], 0, 'Perspicacious = Keskin zekali / ileri goruslu.', 'Perspicacious', 'Keskin zekali'],
      ['Decades later, newly opened archives helped ___ the scholar’s thesis.', ['vindicate', 'incriminate', 'refute', 'undermine'], 0, 'Vindicate = Hakli cikarmak / aklamak.', 'Vindicate', 'Hakli cikarmak'],
      ['The spokesperson offered an ___ reply that satisfied neither side.', ['equivocal', 'unequivocal', 'explicit', 'lucid'], 0, 'Equivocal = Muallak / iki anlama cekilebilir.', 'Equivocal', 'Muallak'],
      ['"Succinct" kelimesinin zit anlamlisi hangisidir?', ['Verbose', 'Concise', 'Terse', 'Brief'], 0, 'Succinct (kisa ve oz) <-> Verbose (gereksiz uzun).', 'Succinct / Verbose', 'Oz / Uzatilmis']
    ],
    // C2 - Test 3: Advanced Participles, Absolutes & Clefts
    [
      ['___ all primary sources, the historian drafted her final chapter.', ['Having consulted', 'Consulted', 'To be consulted', 'Being consult'], 0, 'Etken ve once tamamlanmis eylem: Having consulted.', 'Having + V3', 'etken ortac'],
      ['It was the subtle irony in her tone ___ made the lecture unforgettable.', ['that', 'what', 'whom', 'whose'], 0, 'Cleft sentence (It was X that...) yapisi.', 'It was ... that', 'vurgu cumlesi'],
      ['Weather ___, the observatory will open its dome at midnight.', ['permitting', 'permitted', 'to permit', 'having permit'], 0, 'Absolute clause kalibi: Weather permitting (hava musait olursa).', 'Weather permitting', 'hava elverirse'],
      ['All things ___, the pilot study produced encouraging outcomes.', ['considered', 'considering', 'to consider', 'have considered'], 0, 'Absolute kalip: All things considered (her sey hesaba katildiginda).', 'All things considered', 'her sey dusunuldugunde'],
      ['There ___ no further questions, the chair adjourned the session.', ['being', 'was', 'were', 'to be'], 0, 'Bagimsiz ortac yapisi: There being no...', 'There being', 'olmadigindan'],
      ['He spoke at length, ___ his audience’s growing impatience.', ['oblivious to', 'oblivious of to', 'being oblivious for', 'obliviously'], 0, 'Ortacsiz sifat obegi + edat: oblivious to (farkinda olmadan).', 'oblivious to', 'bihaber olarak'],
      ['___ to what the press speculated, the merger remains on track.', ['Contrary', 'Opposite', 'Contrast', 'Inversely'], 0, 'Kalip: Contrary to + clause/noun.', 'Contrary to', 'aksine'],
      ['The evidence, ___ carefully analyzed, leaves little room for doubt.', ['once', 'while being to', 'however', 'lest'], 0, 'Kisaltilmis yan cumle: once (it is) carefully analyzed.', 'once + V3', 'analiz edilince'],
      ['Far from ___ the dispute, the memo only deepened the rift.', ['resolving', 'resolve', 'to resolve', 'resolved'], 0, '"Far from + V-ing" (cozmek soyle dursun).', 'Far from + V-ing', '... bir yana'],
      ['Soaring inflation, ___ with sluggish wages, strained household budgets.', ['coupled', 'coupling', 'to couple', 'having couple'], 0, 'Edilgen baglanti: coupled with (ile birlesince).', 'coupled with', 'ile birlesince']
    ],
    // C2 - Test 4: Lexical Precision & Confusable Words
    [
      ['The journalist’s sharp question managed to ___ a candid admission.', ['elicit', 'illicit', 'allude', 'evade'], 0, 'Elicit = Ortaya cikarmak / agzindan almak (illicit = yasa disi).', 'elicit vs illicit', 'ortaya cikarmak'],
      ['As an impartial judge, she remained completely ___ in the dispute.', ['disinterested', 'uninterested', 'indifferent', 'apathetic'], 0, 'Disinterested = Tarafsiz, cikar gozetmeyen (uninterested = ilgisiz).', 'disinterested', 'tarafsiz'],
      ['After three consecutive wins, the team grew dangerously ___.', ['complacent', 'complaisant', 'fastidious', 'meticulous'], 0, 'Complacent = Rehavete kapilmis / halinden fazla memnun.', 'complacent', 'rehavete kapilmis'],
      ['The speaker did not cite the poem directly, choosing only to ___ to it.', ['allude', 'elude', 'delude', 'collude'], 0, 'Allude to = Ima etmek / dolayli gondermede bulunmak.', 'allude to', 'ima etmek'],
      ['Strict aviation laws ___ carrying flammable liquids in cabin luggage.', ['proscribe', 'prescribe', 'inscribe', 'subscribe'], 0, 'Proscribe = Yasaklamak (prescribe = recete/kural yazmak).', 'proscribe vs prescribe', 'yasaklamak'],
      ['The new policy will ___ major changes, though its long-term ___ remains unclear.', ['effect / effect', 'affect / affect', 'effect / affect', 'affect / effect'], 0, 'Fiil "effect" = meydana getirmek; isim "effect" = etki/sonuc.', 'effect vs affect', 'meydana getirmek'],
      ['His witty remarks helped ___ the tension in the negotiation room.', ['defuse', 'diffuse', 'confuse', 'refuse'], 0, 'Defuse = Gerginligi yatistirmak (diffuse = yaymak).', 'defuse vs diffuse', 'yatistirmak'],
      ['Rather than blindly ___ competitors, the studio crafted a novel style.', ['emulating', 'simulating', 'dissimulating', 'eluding'], 0, 'Emulate = Ornek alip asmaya calismak (simulate = taklit etmek).', 'emulate vs simulate', 'ornek almak'],
      ['The suspect gave a ___ account that collapsed under cross-examination.', ['fabricated', 'corroborated', 'vindicated', 'substantiated'], 0, 'Fabricated = Uydurulmus / sahte.', 'fabricated', 'uydurma'],
      ['Critics praised the essay for its ___ and scholarly restraint.', ['rigor', 'apathy', 'verbosity', 'levity'], 0, 'Rigor = Bilimsel titizlik ve kesinlik.', 'Rigor', 'titizlik']
    ],
    // C2 - Test 5: C2 Idioms & Figurative Language
    [
      ['To avoid controversy, the spokesperson carefully ___ the delicate issue.', ['skirted around', 'zeroed in on', 'nailed down', 'hammered out'], 0, '"skirt around" = hassas konunun etrafindan dolasip kacinmak.', 'skirt around', 'konudan kacinmak'],
      ['Both sides worked overnight to ___ a mutually acceptable compromise.', ['hammer out', 'brush off', 'water down', 'write off'], 0, '"hammer out" = uzun ugrasla anlasma/cozum uretmek.', 'hammer out', 'uzlasma saglamak'],
      ['Critics argued that late revisions had ___ the original reform bill.', ['watered down', 'fleshed out', 'bolstered up', 'zeroed in'], 0, '"water down" = etkisini sulandirmak / zayiflatmak.', 'water down', 'sulandirmak'],
      ['She took his harsh critique ___ and improved her draft immediately.', ['in her stride', 'for granted', 'out of hand', 'at odds'], 0, '"take sth in one’s stride" = sogukkanlilikla karsilayip ustesinden gelmek.', 'in her stride', 'sogukkanlilikla'],
      ['Publishing unverified rumors only serves to ___ public anxiety.', ['fan the flames of', 'nip in the bud', 'stem the tide of', 'turn a blind eye to'], 0, '"fan the flames of" = gerginligi/atesi koruklemek.', 'fan the flames', 'koruklemek'],
      ['By investing early in clean tech, the firm stayed firmly ___.', ['ahead of the curve', 'behind the eight ball', 'at a loose end', 'on the fence'], 0, '"ahead of the curve" = rakiplerin/cagin onunde olmak.', 'ahead of the curve', 'cagin onunde'],
      ['The committee chose to ___ minor clerical slips in order to focus on substance.', ['turn a blind eye to', 'shed light on', 'zero in on', 'clamp down on'], 0, '"turn a blind eye to" = gormezden gelmek.', 'turn a blind eye', 'gormezden gelmek'],
      ['Once the prototype worked, engineers began to ___ the full design.', ['flesh out', 'brush aside', 'gloss over', 'taper off'], 0, '"flesh out" = ayrintilandirip etlendirmek.', 'flesh out', 'detaylandirmak'],
      ['The manager tried to ___ the safety lapses as minor glitches.', ['gloss over', 'hinge on', 'delve into', 'spell out'], 0, '"gloss over" = ustunu ortmek / gecistirmek.', 'gloss over', 'gecistirmek'],
      ['Everything in the expedition’s success will ___ accurate weather forecasts.', ['hinge on', 'stem from', 'revert to', 'refrain from'], 0, '"hinge on" = tamamen bir seye bagli olmak.', 'hinge on', '-e bagli olmak']
    ],
    // C2 - Test 6: C2 Vocabulary II (Literary & Analytical)
    [
      ['Her ___ voice captivated everyone in the concert hall.', ['mellifluous', 'cacophonous', 'raucous', 'strident'], 0, 'Mellifluous = Kulaga tatli ve akici gelen.', 'Mellifluous', 'Kulaga hos gelen'],
      ['Even ___ skeptics eventually acknowledged the study’s methodology.', ['recalcitrant', 'compliant', 'acquiescent', 'docile'], 0, 'Recalcitrant = Inatci / boyun egmeyen.', 'Recalcitrant', 'Inatci'],
      ['The novelist is celebrated for her ___ yet deeply moving prose style.', ['idiosyncratic', 'conventional', 'banal', 'formulaic'], 0, 'Idiosyncratic = Kendine ozgu / sahsina munhasir.', 'Idiosyncratic', 'Kendine ozgu'],
      ['___ archivists catalog every fragile manuscript with white gloves.', ['Fastidious', 'Sloppy', 'Negligent', 'Cursory'], 0, 'Fastidious = Asiri titiz / ince eleyip sik dokuyan.', 'Fastidious', 'Asiri titiz'],
      ['Travel memoirs grant readers a ___ taste of distant expeditions.', ['vicarious', 'firsthand', 'tangible', 'direct'], 0, 'Vicarious = Baskasinin deneyimi uzerinden hissedilen.', 'Vicarious', 'Dolayli hissedilen'],
      ['His ___ tone during the panel alienated potential collaborators.', ['supercilious', 'humble', 'deferential', 'affable'], 0, 'Supercilious = Kibirli / tepeden bakan.', 'Supercilious', 'Tepeden bakan'],
      ['He is a true ___ of Ottoman calligraphy and classical ceramics.', ['connoisseur', 'novice', 'amateur', 'layperson'], 0, 'Connoisseur = Sanat/lezzet uzmani, erbab.', 'Connoisseur', 'Uzman / Erbab'],
      ['Gazing at the aurora brought an ___ sense of awe and stillness.', ['ineffable', 'expressible', 'trivial', 'mundane'], 0, 'Ineffable = Soze sigmayan / tarif edilemez.', 'Ineffable', 'Tarif edilemez'],
      ['Strong coffee in a porcelain cup is ___ Viennese cafe culture.', ['quintessential', 'atypical', 'peripheral', 'aberrant'], 0, 'Quintessential = En tipik / ozunu yansitan.', 'Quintessential', 'En tipik'],
      ['Penicillin emerged from a ___ laboratory oversight.', ['fortuitous', 'premeditated', 'contrived', 'deliberate'], 0, 'Fortuitous = Tesadufen sansli olan.', 'Fortuitous', 'Tesadufi / Sansli']
    ],
    // C2 - Test 7: Advanced Prepositions, Conjunctions & Concession
    [
      ['___ the complexity of the proof, the mathematician explained it clearly.', ['Notwithstanding', 'Whereas', 'Albeit', 'Inasmuch'], 0, '"Notwithstanding + noun" = In spite of (-e karsin).', 'Notwithstanding', '-e ragmen'],
      ['The plan is viable, ___ that funding arrives before Q3.', ['insofar as / assuming', 'only', 'provided', 'unless'], 2, 'Kalip: provided that + clause (-mesi kosuluyla).', 'provided that', 'sartiyla'],
      ['___ his vast erudition, he never condescended to his students.', ['For all', 'Forasmuch', 'As for', 'By way of'], 0, '"For all + noun" = Despite all (tum ...e ragmen).', 'For all', 'tum ...e ragmen'],
      ['The proposal is intriguing, ___ lacking concrete budget estimates.', ['albeit', 'whereas', 'hence', 'thereby'], 0, '"albeit" sifat/ortac onunde "her ne kadar ... olsa da" anlami verir.', 'albeit', '-sa da'],
      ['Much ___ I admire her determination, I question the timeline.', ['as', 'though', 'even', 'while'], 0, 'Kalip: Much as + S + V (= Although I greatly...).', 'Much as', 'her ne kadar cok'],
      ['She accepted the post ___ the express condition that she lead R&D.', ['on', 'in', 'with', 'at'], 0, 'Sabit kalip: on the condition that.', 'on the condition', 'sartiyla'],
      ['The court ruled ___ favor of preserving the wetlands.', ['in', 'on', 'to', 'by'], 0, 'Kalip: rule in favor of (lehine karar vermek).', 'in favor of', 'lehine'],
      ['The treaty was ratified ___ the backdrop of rising energy prices.', ['against', 'under', 'besides', 'across'], 0, 'Collocation: against the backdrop of (... arka planinda).', 'against the backdrop', 'arka planinda'],
      ['___ that the deadline is tomorrow, we must prioritize core edits.', ['Given', 'Giving', 'Provided of', 'Since of'], 0, '"Given that..." (... goz onune alindiginda).', 'Given that', 'dikkate alindiginda'],
      ['He persisted in his research ___ repeated institutional setbacks.', ['in the face of', 'on behalf of', 'by virtue of', 'with a view to'], 0, 'Kalip: in the face of (karsisinda).', 'in the face of', 'karsisinda']
    ],
    // C2 - Test 8: Subtle Grammar Traps & Stylistic Inversion
    [
      ['Not a single manuscript ___ in the monastery fire of 1812.', ['survived', 'did survive it', 'surviving', 'was survived'], 0, 'Oznenin kendisi ("Not a single manuscript") olumsuz olunca devrik degil duz fiil (survived) gelir!', 'Ozne olumsuzu', 'devrik olmaz'],
      ['Scarcely anything ___ more valuable than uninterrupted focus.', ['is', 'are', 'were', 'have been'], 0, '"Scarcely anything" tekil ozne sayilir -> is.', 'Scarcely anything', 'neredeyse hicbir sey'],
      ['Whoever ___ the archive last forgot to lock the climate vault.', ['visited', 'had visit', 'was visited', 'visiting'], 0, '"Whoever" aktif ozne oldugu icin etken fiil (visited) alir.', 'Whoever', 'her kim'],
      ['It is imperative that the envoy ___ neither side prematurely.', ['endorse', 'endorses', 'endorsed', 'to endorse'], 0, 'Olumsuz/coklu subjunctive: endorse (yalin).', 'Subjunctive', 'desteklememesi'],
      ['Were you ___ reconsider your resignation, the board would welcome it.', ['to', 'should', 'had', 'for'], 0, 'Type 2 devrik kalip: Were + ozne + to + V1.', 'Were you to', 'yeniden dusunseydiniz'],
      ['Each of the three symphonies ___ a distinct thematic arc.', ['exhibits', 'exhibit', 'are exhibiting', 'have exhibited'], 0, '"Each of + cogul isim" daima tekil fiil (exhibits) alir.', 'Each of + tekil', 'her biri'],
      ['More than one historian ___ challenged that conventional timeline.', ['has', 'have', 'are', 'were'], 0, 'Ismi tekil oldugu icin "More than one + tekil isim" tekil fiil (has) alir.', 'More than one + has', 'birden fazla ...'],
      ['The criteria for fellowship selection ___ strictly confidential.', ['remain', 'remains', 'is remaining', 'was remained'], 0, '"criteria" (criterion kelimesinin coguludur) cogul fiil (remain) alir.', 'criteria (cogul)', 'olcutler'],
      ['Neither the appendices nor the preface ___ updated in the second edition.', ['was', 'were', 'are', 'have been'], 0, 'En yakin ozne ("the preface") tekil -> was.', 'Neither ... nor', 'en yakin ozne'],
      ['By no means ___ that the task will be effortless.', ['am I suggesting', 'I am suggesting', 'I suggest', 'suggest I'], 0, '"By no means" basta olunca devrik soru sirasi: am I suggesting.', 'By no means', 'hicbir sekilde']
    ],
    // C2 - Test 9: Academic Discourse & Collocations
    [
      ['The findings ___ significant doubt on the prevailing model.', ['cast', 'throw out', 'lay down', 'set off'], 0, 'Collocation: cast doubt on (suphe dusurmek).', 'cast doubt on', 'suphe dusurmek'],
      ['The committee reached a ___ consensus after seven hours of debate.', ['hard-won', 'fastidious', 'ephemeral', 'arbitrary'], 0, 'Collocation: hard-won consensus (zorlukla elde edilen uzlasi).', 'hard-won', 'zorlukla kazanilan'],
      ['Researchers must ___ the temptation to overgeneralize small samples.', ['resist', 'succumb', 'concede', 'comply'], 0, 'Collocation: resist the temptation (cazibesine direnmek).', 'resist temptation', 'direnmek'],
      ['A glaring ___ in the witness’s timeline invalidated his alibi.', ['inconsistency', 'veracity', 'precision', 'congruence'], 0, 'Collocation: glaring inconsistency (goze batan tutarsizlik).', 'glaring inconsistency', 'bariz tutarsizlik'],
      ['The diplomat navigated the talks with consummate ___.', ['tact', 'apathy', 'hubris', 'discord'], 0, 'Collocation: consummate tact (kusursuz nezaket/diplomasi).', 'consummate tact', 'ustun incelik'],
      ['Unchecked urban sprawl poses a ___ threat to local biodiversity.', ['grave', 'trivial', 'benign', 'negligible'], 0, 'Collocation: pose a grave threat (ciddi tehdit olusturmak).', 'grave threat', 'ciddi tehdit'],
      ['His critique was praised for its incisive wit and ___ brevity.', ['trenchant', 'verbose', 'prolix', 'rambling'], 0, 'Trenchant = Keskin, vurucu ve net.', 'Trenchant', 'keskin / vurucu'],
      ['The archival discovery helped ___ a centuries-old historical mystery.', ['unravel', 'obfuscate', 'compound', 'perpetuate'], 0, 'Collocation: unravel a mystery (gizemi cozmek).', 'unravel a mystery', 'gizemi cozmek'],
      ['The policy won broad ___ across otherwise divided parties.', ['bipartisan support', 'partisan discord', 'inertia', 'reticence'], 0, 'Bipartisan support = Iki/cok partili ortak destek.', 'bipartisan support', 'ortak destek'],
      ['Without verifiable data, such claims remain purely ___.', ['conjectural', 'incontrovertible', 'empirical', 'axiomatic'], 0, 'Conjectural = Varsayima dayali / kanitsiz.', 'Conjectural', 'varsayimsal']
    ],
    // C2 - Test 10: C2 Synthesis & Register Mastery
    [
      ['The curator’s opening remarks set a ___ tone for the retrospective.', ['reverent', 'flippant', 'cavalier', 'trite'], 0, 'Reverent = Saygili ve agirbasli (retrospective = retrospektif sergi).', 'Reverent', 'saygili'],
      ['No amount of rhetorical polish can ___ a fundamentally flawed premise.', ['salvage', 'imperil', 'subvert', 'forfeit'], 0, 'Salvage = Kurtarmak / telafi etmek.', 'Salvage', 'kurtarmak'],
      ['The treatise is written in an ___ style accessible only to specialists.', ['esoteric', 'pedestrian', 'colloquial', 'lucid'], 0, 'Esoteric = Yalnizca uzmanlarin anlayabilecegi derin/kapali.', 'Esoteric', 'uzmanlara ozgu'],
      ['She refused to ___ her principles for short-term political expediency.', ['compromise', 'uphold', 'cherish', 'affirm'], 0, 'Compromise one’s principles = Ilkelerinden odun vermek.', 'compromise principles', 'odun vermek'],
      ['The essay deftly bridges the ___ between theoretical physics and ethics.', ['chasm', 'affinity', 'accord', 'symmetry'], 0, 'Collocation: bridge the chasm (derin ucurumu kapatmak).', 'bridge the chasm', 'ucurumu kapatmak'],
      ['His ___ refusal to reconsider delayed the project by six months.', ['adamant', 'pliable', 'vacillating', 'tentative'], 0, 'Adamant = Kararli, geri adim atmayan, inatci.', 'Adamant', 'kesin kararli'],
      ['The symposium aims to foster ___ dialogue across disciplines.', ['fruitful', 'futile', 'sterile', 'barren'], 0, 'Collocation: fruitful dialogue (verimli diyalog).', 'fruitful dialogue', 'verimli diyalog'],
      ['Critics noted a ___ irony in the billionaire’s praise of austerity.', ['palpable', 'imperceptible', 'dormant', 'obsolete'], 0, 'Palpable = Elle tutulur derecede belirgin.', 'Palpable', 'bariz / hissedilir'],
      ['To succeed, the initiative requires ___ commitment from every agency.', ['unwavering', 'sporadic', 'halfhearted', 'fitful'], 0, 'Collocation: unwavering commitment (sarsilmaz baglilik).', 'unwavering', 'sarsilmaz'],
      ['Only through ___ inquiry can scholars distinguish fact from legend.', ['dispassionate', 'biased', 'credulous', 'dogmatic'], 0, 'Dispassionate = Duygulardan arinmis, nesnel ve tarafsiz.', 'Dispassionate', 'nesnel / tarafsiz']
    ]
  ]
};
