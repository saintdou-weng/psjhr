/* 題庫追加包 6（2026-11-29）：動物與植物 +44、品牌 +44、居家與家具 +44、食品與飲食 +43、邏輯與數理 +42、圖形推理 +44（SVG 圖）— 各補到 50 題。
   三語＋詳解；只往後加，不改舊題。 */
/* nature 追加 (2026-11-28) */
(function () {
  const ADD = window.QUIZ_ADD; if (!ADD) return;
  const T3 = (zh, en, km) => [zh, en, km];
  const mc = (q, o, a, ex) => ({ t: 'mc', q, o, a, ex });
  const tf = (q, a, ex) => ({ t: 'tf', q, a: a ? 0 : 1, ex });
  ADD('nature', [
    /* 1 最大的動物 */
    mc(T3("現在地球上體型最大的動物是哪一種？", "Which is the largest animal alive on Earth today?", "តើសត្វអ្វីធំជាងគេបំផុតដែលរស់នៅលើផែនដីសព្វថ្ងៃ?"),
      [T3("藍鯨", "Blue whale", "ត្រីបាឡែនខៀវ"),
       T3("非洲象", "African elephant", "ដំរីអាហ្វ្រិក"),
       T3("大白鯊", "Great white shark", "ត្រីឆ្លាមស"),
       T3("長頸鹿", "Giraffe", "សត្វហ្សីរ៉ាហ្វ")], 0,
      T3("藍鯨可以長到約 30 公尺長，比大象重很多倍，是現在最大的動物。例如：一條藍鯨的長度，差不多等於工廠裡兩、三條車縫線排起來那麼長。",
         "A blue whale can grow to about 30 metres long and weighs many times more than an elephant. It is the largest animal alive today. Example: one blue whale is about as long as two or three sewing lines placed end to end.",
         "ត្រីបាឡែនខៀវអាចវែងប្រហែល ៣០ ម៉ែត្រ និងធ្ងន់ជាងដំរីច្រើនដង។ វាជាសត្វធំជាងគេដែលរស់នៅសព្វថ្ងៃ។ ឧទាហរណ៍៖ ត្រីបាឡែនខៀវមួយក្បាល វែងប្រហែលនឹងខ្សែដេរពីរ ឬបីតភ្ជាប់គ្នា។")),
    /* 2 陸地最快 */
    mc(T3("陸地上跑得最快的動物是哪一種？", "Which is the fastest animal on land?", "តើសត្វអ្វីរត់លឿនជាងគេនៅលើគោក?"),
      [T3("獅子", "Lion", "តោ"),
       T3("獵豹", "Cheetah", "សត្វជីតា (Cheetah)"),
       T3("馬", "Horse", "សេះ"),
       T3("鴕鳥", "Ostrich", "សត្វអូទ្រុស")], 1,
      T3("獵豹短距離衝刺時速可超過 100 公里，但只能跑幾百公尺就要休息。例如：獵豹的速度跟在高速公路上開車差不多快。",
         "A cheetah can sprint at over 100 km per hour, but only for a few hundred metres before it must rest. Example: that is about as fast as a car on a highway.",
         "សត្វជីតាអាចរត់លឿនជាង ១០០ គីឡូម៉ែត្រក្នុងមួយម៉ោង ប៉ុន្តែបានតែពីរបីរយម៉ែត្រ ហើយត្រូវសម្រាក។ ឧទាហរណ៍៖ ល្បឿននេះប្រហែលនឹងឡានបើកលើផ្លូវល្បឿនលឿន។")),
    /* 3 俯衝最快 */
    mc(T3("哪一種動物在空中往下俯衝時，是全世界速度最快的？", "Which animal is the fastest in the world when diving down through the air?", "តើសត្វអ្វីលឿនជាងគេលើលោក ពេលហោះចុះពីលើអាកាស?"),
      [T3("麻雀", "Sparrow", "ចាប"),
       T3("蝙蝠", "Bat", "សត្វប្រចៀវ"),
       T3("遊隼", "Peregrine falcon", "សត្វស្ទាំងប៉េរេហ្គ្រីន (Peregrine falcon)"),
       T3("孔雀", "Peacock", "ក្ងោក")], 2,
      T3("遊隼抓獵物時從高空俯衝，時速可超過 300 公里，比高速火車還快。例如：牠從高處衝下來抓鴿子，鴿子幾乎來不及反應。",
         "When a peregrine falcon dives from high up to catch prey, it can go over 300 km per hour, faster than a high-speed train. Example: when it dives at a pigeon, the pigeon has almost no time to react.",
         "ពេលសត្វស្ទាំងប៉េរេហ្គ្រីនហោះចុះពីលើខ្ពស់ដើម្បីចាប់ចំណី វាអាចលឿនជាង ៣០០ គីឡូម៉ែត្រក្នុងមួយម៉ោង លឿនជាងរថភ្លើងល្បឿនលឿន។ ឧទាហរណ៍៖ ពេលវាហោះចុះចាប់ព្រាប ព្រាបស្ទើរតែគ្មានពេលគេចទេ។")),
    /* 4 最高的動物 */
    mc(T3("世界上最高的動物是哪一種？", "Which is the tallest animal in the world?", "តើសត្វអ្វីខ្ពស់ជាងគេលើលោក?"),
      [T3("大象", "Elephant", "ដំរី"),
       T3("駱駝", "Camel", "អូដ្ឋ"),
       T3("鴕鳥", "Ostrich", "សត្វអូទ្រុស"),
       T3("長頸鹿", "Giraffe", "សត្វហ្សីរ៉ាហ្វ")], 3,
      T3("成年公長頸鹿可以高達 5 公尺以上，長脖子讓牠吃得到高樹上的葉子。例如：牠站在工廠旁邊，頭可以碰到二樓的窗戶。",
         "An adult male giraffe can be over 5 metres tall. Its long neck lets it eat leaves high up in trees. Example: standing next to the factory, its head could reach a second-floor window.",
         "សត្វហ្សីរ៉ាហ្វឈ្មោលពេញវ័យអាចខ្ពស់ជាង ៥ ម៉ែត្រ។ កវែងរបស់វាជួយឱ្យស៊ីស្លឹកឈើនៅខ្ពស់ៗបាន។ ឧទាហរណ៍៖ បើវាឈរក្បែររោងចក្រ ក្បាលវាអាចដល់បង្អួចជាន់ទីពីរ។")),
    /* 5 最大的鳥 */
    mc(T3("世界上最大、最重的鳥是哪一種？", "Which is the largest and heaviest bird in the world?", "តើបក្សីអ្វីធំ និងធ្ងន់ជាងគេលើលោក?"),
      [T3("鴕鳥", "Ostrich", "សត្វអូទ្រុស"),
       T3("老鷹", "Eagle", "ឥន្ទ្រី"),
       T3("鵝", "Goose", "ក្ងាន"),
       T3("鸚鵡", "Parrot", "សេក")], 0,
      T3("鴕鳥可以長到 2 公尺多高、超過 100 公斤，不會飛但跑得很快，也會下世界上最大的鳥蛋。例如：一顆鴕鳥蛋大約等於 20 多顆雞蛋。",
         "An ostrich can be over 2 metres tall and weigh more than 100 kg. It cannot fly but runs fast, and it lays the largest bird eggs. Example: one ostrich egg is about the same as 20 or more chicken eggs.",
         "សត្វអូទ្រុសអាចខ្ពស់ជាង ២ ម៉ែត្រ និងធ្ងន់ជាង ១០០ គីឡូក្រាម។ វាហោះមិនរួចទេ តែរត់លឿន ហើយពងធំជាងគេក្នុងចំណោមបក្សី។ ឧទាហរណ៍៖ ពងអូទ្រុសមួយ ស្មើនឹងពងមាន់ប្រហែល ២០ ជាង។")),
    /* 6 企鵝 */
    tf(T3("企鵝是鳥類，但是不會飛。", "Penguins are birds, but they cannot fly.", "សត្វភេនឃ្វីនជាបក្សី ប៉ុន្តែហោះមិនរួចទេ។"), true,
      T3("對。企鵝有羽毛、會下蛋，是鳥類；牠們的翅膀變成像船槳一樣，用來在水裡游泳。例如：雞也是鳥，但也只能飛一小段，大部分時間在地上走。",
         "True. Penguins have feathers and lay eggs, so they are birds. Their wings work like paddles for swimming in water. Example: chickens are also birds that can only fly a short way and mostly walk.",
         "ត្រូវ។ សត្វភេនឃ្វីនមានរោម និងពង ដូច្នេះជាបក្សី។ ស្លាបរបស់វាប្រើដូចចែវទូក សម្រាប់ហែលទឹក។ ឧទាហរណ៍៖ មាន់ក៏ជាបក្សីដែរ តែហោះបានតែបន្តិច ហើយដើរលើដីភាគច្រើន។")),
    /* 7 會飛的哺乳動物 */
    mc(T3("哪一種哺乳動物真的會拍動翅膀飛行？", "Which mammal can truly fly by flapping its wings?", "តើថនិកសត្វណាមួយអាចហោះពិតប្រាកដដោយទះស្លាប?"),
      [T3("松鼠", "Squirrel", "កំប្រុក"),
       T3("蝙蝠", "Bat", "សត្វប្រចៀវ"),
       T3("猴子", "Monkey", "ស្វា"),
       T3("老鼠", "Rat", "កណ្តុរ")], 1,
      T3("蝙蝠是唯一真的會飛的哺乳動物，牠胎生、餵母奶，翅膀是手指之間的皮膜。例如：傍晚在工廠路燈附近飛來飛去抓蟲的，常常就是蝙蝠。",
         "Bats are the only mammals that can truly fly. They give birth to live young and feed them milk; their wings are skin stretched between long fingers. Example: the animals flying around the factory street lights at dusk catching insects are often bats.",
         "សត្វប្រចៀវជាថនិកសត្វតែមួយគត់ដែលហោះបានពិតប្រាកដ។ វាកើតកូន និងបំបៅដោះកូន ស្លាបវាជាស្បែកលាតនៅចន្លោះម្រាមដៃវែងៗ។ ឧទាហរណ៍៖ សត្វដែលហោះចាប់សត្វល្អិតជុំវិញភ្លើងបំភ្លឺផ្លូវរោងចក្រពេលល្ងាច ច្រើនតែជាប្រចៀវ។")),
    /* 8 章魚的心臟 */
    mc(T3("章魚有幾顆心臟？", "How many hearts does an octopus have?", "តើរតីយាវ (octopus) មានបេះដូងប៉ុន្មាន?"),
      ["1", "2", "3", "4"], 2,
      T3("章魚有 3 顆心臟：2 顆把血送到鰓，1 顆把血送到全身；牠的血還是藍色的。例如：人只有 1 顆心臟，章魚是我們的 3 倍。",
         "An octopus has 3 hearts: 2 pump blood to the gills and 1 pumps it to the rest of the body. Its blood is even blue. Example: a person has just 1 heart, so an octopus has 3 times as many.",
         "រតីយាវមានបេះដូង ៣៖ ២ បូមឈាមទៅស្រកី ហើយ ១ បូមឈាមទៅពេញខ្លួន។ ឈាមរបស់វាថែមទាំងពណ៌ខៀវទៀតផង។ ឧទាហរណ៍៖ មនុស្សមានបេះដូងតែ ១ ដូច្នេះរតីយាវមានច្រើនជាងយើង ៣ ដង។")),
    /* 9 大象懷孕 */
    mc(T3("母象懷孕大約要多久才生下小象？", "About how long is an elephant pregnant before the baby is born?", "តើដំរីញីមានផ្ទៃពោះប្រហែលរយៈពេលប៉ុន្មាន ទើបកើតកូន?"),
      [T3("約 3 個月", "About 3 months", "ប្រហែល ៣ ខែ"),
       T3("約 6 個月", "About 6 months", "ប្រហែល ៦ ខែ"),
       T3("約 9 個月", "About 9 months", "ប្រហែល ៩ ខែ"),
       T3("約 22 個月", "About 22 months", "ប្រហែល ២២ ខែ")], 3,
      T3("大象懷孕約 22 個月，將近 2 年，是陸地哺乳動物中最久的。例如：人懷孕約 9 個月，大象要多一倍以上的時間。",
         "An elephant is pregnant for about 22 months, almost 2 years, the longest of any land mammal. Example: a human pregnancy is about 9 months, so an elephant takes more than twice as long.",
         "ដំរីមានផ្ទៃពោះប្រហែល ២២ ខែ ជិត ២ ឆ្នាំ យូរជាងគេក្នុងចំណោមថនិកសត្វលើគោក។ ឧទាហរណ៍៖ មនុស្សមានផ្ទៃពោះប្រហែល ៩ ខែ ដំរីត្រូវការពេលច្រើនជាងទ្វេដង។")),
    /* 10 青蛙 */
    tf(T3("青蛙小時候是蝌蚪，住在水裡，用鰓呼吸。", "A frog starts life as a tadpole that lives in water and breathes with gills.", "កង្កែបពេលតូចជាកូនកង្កែប (tadpole) រស់នៅក្នុងទឹក និងដកដង្ហើមតាមស្រកី។"), true,
      T3("對。青蛙是兩棲動物：蝌蚪在水裡用鰓呼吸，長大後長出腳、尾巴消失，改用肺和皮膚呼吸。例如：雨季時工廠旁的水溝常可以看到一群群蝌蚪。",
         "True. Frogs are amphibians: tadpoles live in water and use gills, then grow legs, lose their tail and breathe with lungs and skin. Example: in the rainy season you can often see groups of tadpoles in the ditch beside the factory.",
         "ត្រូវ។ កង្កែបជាសត្វរស់បានទាំងលើគោក និងក្នុងទឹក៖ កូនកង្កែបរស់ក្នុងទឹក ប្រើស្រកី បន្ទាប់មកដុះជើង កន្ទុយបាត់ ហើយដកដង្ហើមតាមសួត និងស្បែក។ ឧទាហរណ៍៖ រដូវភ្លៀង គេតែងឃើញកូនកង្កែបជាហ្វូងៗនៅក្នុងប្រឡាយក្បែររោងចក្រ។")),
    /* 11 毛毛蟲 */
    mc(T3("毛毛蟲長大以後，會變成什麼？", "What does a caterpillar turn into when it grows up?", "តើដង្កូវ (caterpillar) ពេលធំឡើង ក្លាយជាអ្វី?"),
      [T3("蝴蝶或蛾", "A butterfly or moth", "មេអំបៅ ឬមេអំបៅយប់"),
       T3("蜘蛛", "A spider", "ពីងពាង"),
       T3("螞蟻", "An ant", "ស្រមោច"),
       T3("蚯蚓", "An earthworm", "ជន្លេន")], 0,
      T3("蝴蝶的一生是：卵 → 毛毛蟲 → 蛹 → 蝴蝶，這叫「完全變態」。例如：葉子上被咬出很多洞，常常是毛毛蟲在吃，過幾週就會變成蝴蝶飛走。",
         "A butterfly's life goes: egg → caterpillar → pupa → butterfly. This is called complete metamorphosis. Example: leaves full of holes are often eaten by caterpillars, which a few weeks later fly away as butterflies.",
         "ជីវិតមេអំបៅ៖ ពង → ដង្កូវ → ដឹកដឿ → មេអំបៅ។ នេះហៅថាការប្រែរូបរាងពេញលេញ។ ឧទាហរណ៍៖ ស្លឹកឈើដែលមានរន្ធច្រើន ច្រើនតែដង្កូវស៊ី ហើយប៉ុន្មានសប្តាហ៍ក្រោយ វាក្លាយជាមេអំបៅហោះចេញ។")),
    /* 12 蜂蜜 */
    mc(T3("蜜蜂是用什麼做成蜂蜜的？", "What do bees use to make honey?", "តើឃ្មុំប្រើអ្វីដើម្បីធ្វើទឹកឃ្មុំ?"),
      [T3("樹葉", "Leaves", "ស្លឹកឈើ"),
       T3("花蜜", "Flower nectar", "ទឹកដមផ្កា"),
       T3("泥土", "Soil", "ដី"),
       T3("雨水", "Rain water", "ទឹកភ្លៀង")], 1,
      T3("蜜蜂吸取花朵裡的花蜜，帶回蜂巢，在蜂巢裡讓水分蒸發，慢慢變成濃稠的蜂蜜。例如：鄉下種龍眼、芒果的地方，常有人養蜂收蜂蜜。",
         "Bees collect nectar from flowers, carry it to the hive and let the water evaporate until it becomes thick honey. Example: in the countryside near longan or mango trees, people often keep bees for honey.",
         "ឃ្មុំបឺតទឹកដមពីផ្កា យកទៅសំបុក ហើយទុកឱ្យទឹកហួត រហូតក្លាយជាទឹកឃ្មុំខាប់។ ឧទាហរណ៍៖ នៅជនបទក្បែរដើមមៀន ឬស្វាយ គេតែងចិញ្ចឹមឃ្មុំយកទឹកឃ្មុំ។")),
    /* 13 駱駝駝峰 */
    mc(T3("駱駝背上的駝峰裡主要儲存什麼？", "What is mainly stored in a camel's hump?", "តើបូកលើខ្នងអូដ្ឋ ផ្ទុកអ្វីជាចម្បង?"),
      [T3("水", "Water", "ទឹក"),
       T3("空氣", "Air", "ខ្យល់"),
       T3("脂肪", "Fat", "ខ្លាញ់"),
       T3("骨頭", "Bone", "ឆ្អឹង")], 2,
      T3("駝峰裡主要是脂肪，沒有食物時可以當成能量來用。駱駝耐渴是因為身體很會保存水分，不是駝峰裝水。例如：就像便當帶在身上，餓了才拿出來吃。",
         "A hump is mostly fat, used for energy when there is no food. Camels go long without water because their bodies save water well, not because the hump holds water. Example: it is like carrying a lunch box to eat later when hungry.",
         "បូកអូដ្ឋភាគច្រើនជាខ្លាញ់ ប្រើជាថាមពលពេលគ្មានអាហារ។ អូដ្ឋទ្រាំស្រេកបានយូរ ព្រោះរាងកាយវារក្សាទឹកបានល្អ មិនមែនបូកផ្ទុកទឹកទេ។ ឧទាហរណ៍៖ ដូចជាយកប្រអប់បាយទៅជាមួយ ពេលឃ្លានទើបយកមកញ៉ាំ។")),
    /* 14 海馬 */
    tf(T3("海馬是由公海馬懷著卵，最後把小海馬生出來。", "In seahorses, the male carries the eggs and gives birth to the babies.", "ចំពោះសេះសមុទ្រ ឈ្មោលជាអ្នកផ្ទុកពង ហើយបង្កើតកូនចេញមក។"), true,
      T3("對。母海馬把卵放進公海馬肚子上的育兒袋，公海馬照顧到小海馬孵出來再「生」出來。例如：這是動物界少見的「爸爸生小孩」。",
         "True. The female puts her eggs into a pouch on the male's belly, and he carries them until the babies hatch and come out. Example: it is a rare case in nature of the father giving birth.",
         "ត្រូវ។ សេះសមុទ្រញីដាក់ពងចូលក្នុងថង់នៅលើពោះឈ្មោល ហើយឈ្មោលផ្ទុកវារហូតកូនញាស់ចេញមក។ ឧទាហរណ៍៖ នេះជាករណីកម្រក្នុងធម្មជាតិ ដែលឪពុកជាអ្នកកើតកូន។")),
    /* 15 蛇的舌頭 */
    mc(T3("蛇常常把舌頭伸出來吐一吐，主要是為了做什麼？", "Why does a snake keep flicking its tongue out?", "ហេតុអ្វីពស់តែងលៀនអណ្តាតចេញចូល?"),
      [T3("嚇走敵人", "To scare enemies", "ដើម្បីបំភ័យសត្រូវ"),
       T3("喝水", "To drink water", "ដើម្បីផឹកទឹក"),
       T3("降低體溫", "To cool down", "ដើម្បីបន្ថយកម្តៅខ្លួន"),
       T3("收集空氣中的氣味", "To pick up smells from the air", "ដើម្បីប្រមូលក្លិនពីខ្យល់")], 3,
      T3("蛇的舌頭把空氣中的氣味分子帶進嘴裡的特殊器官，用來「聞」出獵物和危險。例如：看到蛇在倉庫角落吐舌頭，是牠在探路，請保持距離並通知管理人員。",
         "A snake's tongue carries smell particles from the air to a special organ in its mouth, so it can 'smell' prey and danger. Example: if you see a snake flicking its tongue in a warehouse corner, it is sensing around; keep away and tell a supervisor.",
         "អណ្តាតពស់នាំភាគល្អិតក្លិនពីខ្យល់ ទៅសរីរាង្គពិសេសក្នុងមាត់ ដើម្បីធុំក្លិនចំណី និងគ្រោះថ្នាក់។ ឧទាហរណ៍៖ បើឃើញពស់លៀនអណ្តាតនៅជ្រុងឃ្លាំង មានន័យថាវាកំពុងស្វែងរកផ្លូវ សូមនៅឱ្យឆ្ងាយ ហើយប្រាប់អ្នកគ្រប់គ្រង។")),
    /* 16 熊貓 */
    mc(T3("大熊貓平常主要吃什麼？", "What does a giant panda mainly eat?", "តើខ្លាឃ្មុំផេនដាស៊ីអ្វីជាចម្បង?"),
      [T3("竹子", "Bamboo", "ឫស្សី"),
       T3("魚", "Fish", "ត្រី"),
       T3("香蕉", "Bananas", "ចេក"),
       T3("小鳥", "Small birds", "បក្សីតូចៗ")], 0,
      T3("大熊貓的食物超過 9 成是竹子，一天要花很多小時吃，才能吃飽。例如：一隻熊貓一天可以吃掉好幾大捆竹子。",
         "Over 90% of a giant panda's food is bamboo, and it spends many hours a day eating to get enough. Example: one panda can eat several big bundles of bamboo in a day.",
         "អាហាររបស់ខ្លាឃ្មុំផេនដាជាង ៩០% គឺឫស្សី ហើយវាចំណាយពេលច្រើនម៉ោងក្នុងមួយថ្ងៃ ដើម្បីស៊ីឱ្យគ្រប់។ ឧទាហរណ៍៖ ផេនដាមួយក្បាលអាចស៊ីឫស្សីច្រើនបាច់ធំក្នុងមួយថ្ងៃ។")),
    /* 17 蝙蝠是瞎子 */
    tf(T3("蝙蝠都是瞎子，眼睛完全看不見。", "Bats are blind and cannot see at all.", "សត្វប្រចៀវទាំងអស់ខ្វាក់ មើលមិនឃើញសោះ។"), false,
      T3("錯。蝙蝠有眼睛也看得見；很多蝙蝠另外用「回聲定位」——發出聲音聽回音——在黑暗中找蟲子。例如：吃水果的大蝙蝠主要靠視力和嗅覺找果樹。",
         "False. Bats have eyes and can see. Many also use echolocation, sending out sounds and listening to the echoes, to find insects in the dark. Example: big fruit bats mainly use sight and smell to find fruit trees.",
         "ខុស។ ប្រចៀវមានភ្នែក ហើយមើលឃើញ។ ប្រចៀវជាច្រើនក៏ប្រើការបញ្ចេញសំឡេង ហើយស្តាប់សំឡេងខ្ទរត្រឡប់មកវិញ ដើម្បីរកសត្វល្អិតក្នុងទីងងឹត។ ឧទាហរណ៍៖ ប្រចៀវធំដែលស៊ីផ្លែឈើ ប្រើភ្នែក និងច្រមុះជាចម្បងដើម្បីរកដើមឈើហូបផ្លែ។")),
    /* 18 柬埔寨國獸 */
    mc(T3("柬埔寨的國家動物（國獸）是哪一種？", "What is the national animal of Cambodia?", "តើសត្វជាតិរបស់កម្ពុជាជាសត្វអ្វី?"),
      [T3("老虎", "Tiger", "ខ្លា"),
       T3("高棉牛（Kouprey）", "Kouprey (forest ox)", "គោព្រៃ"),
       T3("大象", "Elephant", "ដំរី"),
       T3("水牛", "Water buffalo", "ក្របី")], 1,
      T3("柬埔寨的國獸是高棉牛（Kouprey），一種野生的森林牛，已經幾十年沒有確定的目擊紀錄，可能已經滅絕。例如：不買賣野生動物的肉，就是幫忙保護還活著的森林動物，別讓牠們像高棉牛一樣消失。",
         "Cambodia's national animal is the kouprey, a wild forest ox. There have been no confirmed sightings for decades, and it may be extinct. Example: not buying or selling wild-animal meat helps protect the forest animals still alive, so they do not vanish like the kouprey.",
         "សត្វជាតិរបស់កម្ពុជាគឺគោព្រៃ ជាគោព្រៃរស់នៅក្នុងព្រៃ។ អស់ច្រើនទសវត្សរ៍មកហើយ មិនមានការឃើញដែលបញ្ជាក់ច្បាស់ទេ ហើយវាប្រហែលជាផុតពូជហើយ។ ឧទាហរណ៍៖ ការមិនទិញ មិនលក់សាច់សត្វព្រៃ ជួយការពារសត្វព្រៃដែលនៅរស់ កុំឱ្យវាបាត់បង់ដូចគោព្រៃ។")),
    /* 19 柬埔寨國鳥 */
    mc(T3("柬埔寨的國鳥是哪一種？", "What is the national bird of Cambodia?", "តើបក្សីជាតិរបស់កម្ពុជាជាបក្សីអ្វី?"),
      [T3("孔雀", "Peacock", "ក្ងោក"),
       T3("烏鴉", "Crow", "ក្អែក"),
       T3("巨䴉（大黑鹮）", "Giant ibis", "ត្រយ៉ងយក្ស"),
       T3("麻雀", "Sparrow", "ចាប")], 2,
      T3("柬埔寨的國鳥是巨䴉，是極度瀕危的大型水鳥，主要住在柬埔寨北部的森林和水塘邊。例如：保護森林和水塘，就是在保護我們的國鳥。",
         "Cambodia's national bird is the giant ibis, a critically endangered large waterbird living mainly in forests and pools in northern Cambodia. Example: protecting forests and pools is protecting our national bird.",
         "បក្សីជាតិរបស់កម្ពុជាគឺត្រយ៉ងយក្ស ជាបក្សីទឹកធំដែលជិតផុតពូជបំផុត រស់នៅភាគច្រើនក្នុងព្រៃ និងត្រពាំងនៅភាគខាងជើងកម្ពុជា។ ឧទាហរណ៍៖ ការការពារព្រៃ និងត្រពាំង គឺការការពារបក្សីជាតិរបស់យើង។")),
    /* 20 柬埔寨國花 */
    mc(T3("柬埔寨的國花是哪一種？", "What is the national flower of Cambodia?", "តើផ្កាជាតិរបស់កម្ពុជាជាផ្កាអ្វី?"),
      [T3("玫瑰", "Rose", "ផ្កាកុលាប"),
       T3("茉莉花", "Jasmine", "ផ្កាម្លិះ"),
       T3("雞蛋花", "Frangipani", "ផ្កាចំប៉ា"),
       T3("隆度花（Rumdul）", "Rumdul", "ផ្ការំដួល")], 3,
      T3("柬埔寨的國花是隆度花（Rumdul），淡黃色的小花，傍晚會散發香味。例如：有人把隆度樹種在家門口或花園，傍晚下班回家時就能聞到淡淡花香。",
         "Cambodia's national flower is the rumdul, a small pale-yellow flower that gives off a sweet smell in the evening. Example: some people plant a rumdul tree by the house or in the garden, so they can enjoy its soft smell when they come home from work in the evening.",
         "ផ្កាជាតិរបស់កម្ពុជាគឺផ្ការំដួល ជាផ្កាតូចពណ៌លឿងស្រាល ដែលមានក្លិនក្រអូបពេលល្ងាច។ ឧទាហរណ៍៖ អ្នកខ្លះដាំដើមរំដួលនៅមុខផ្ទះ ឬក្នុងសួន ដើម្បីធុំក្លិនក្រអូបស្រាលៗ ពេលត្រឡប់ពីធ្វើការវិញនៅពេលល្ងាច។")),
    /* 21 柬埔寨國樹 */
    mc(T3("柬埔寨的國樹是哪一種？", "What is the national tree of Cambodia?", "តើដើមឈើជាតិរបស់កម្ពុជាជាដើមអ្វី?"),
      [T3("糖棕（扇椰子）", "Sugar palm", "ដើមត្នោត"),
       T3("椰子樹", "Coconut tree", "ដើមដូង"),
       T3("芒果樹", "Mango tree", "ដើមស្វាយ"),
       T3("榕樹", "Banyan tree", "ដើមជ្រៃ")], 0,
      T3("柬埔寨的國樹是糖棕，高高瘦瘦、葉子像扇子，常長在稻田旁邊。例如：坐車經過鄉下，田邊一排排高高的樹，大多就是糖棕。",
         "Cambodia's national tree is the sugar palm. It is tall and thin with fan-shaped leaves and often grows beside rice fields. Example: when you drive through the countryside, the rows of tall trees beside the fields are mostly sugar palms.",
         "ដើមឈើជាតិរបស់កម្ពុជាគឺដើមត្នោត។ វាខ្ពស់ស្រឡូន ស្លឹករាងដូចផ្លិត ហើយតែងដុះក្បែរវាលស្រែ។ ឧទាហរណ៍៖ ពេលធ្វើដំណើរកាត់ជនបទ ដើមឈើខ្ពស់ៗជាជួរក្បែរស្រែ ភាគច្រើនជាដើមត្នោត។")),
    /* 22 棕糖 */
    mc(T3("柬埔寨的棕櫚糖（ស្ករត្នោត）是怎麼做出來的？", "How is Cambodian palm sugar made?", "តើស្ករត្នោតខ្មែរ ធ្វើឡើងយ៉ាងដូចម្តេច?"),
      [T3("把甘蔗曬乾磨粉", "By drying and grinding sugarcane", "ដោយហាលអំពៅឱ្យស្ងួត ហើយកិន"),
       T3("收集糖棕花序流出的汁液，再熬煮濃縮", "By collecting sap from the sugar palm's flower stalks and boiling it down", "ដោយប្រមូលទឹកត្នោតពីទងផ្កាដើមត្នោត ហើយដាំឱ្យខាប់"),
       T3("把椰子肉壓碎", "By crushing coconut meat", "ដោយកិនសាច់ដូង"),
       T3("從蜂巢裡取出", "By taking it from beehives", "ដោយយកពីសំបុកឃ្មុំ")], 1,
      T3("農民爬上糖棕樹，把花序切開接汁液，再用大鍋慢慢熬成棕櫚糖。例如：早上在路邊賣的新鮮「糖棕水」，就是同一種汁液。",
         "Farmers climb the sugar palm, cut the flower stalks to collect the sap, then slowly boil it in big pans to make palm sugar. Example: the fresh palm juice sold by the roadside in the morning is the same sap.",
         "កសិករឡើងដើមត្នោត កាត់ទងផ្កាដើម្បីទទួលទឹកត្នោត ហើយដាំក្នុងខ្ទះធំៗយឺតៗ ឱ្យក្លាយជាស្ករត្នោត។ ឧទាហរណ៍៖ ទឹកត្នោតស្រស់ដែលគេលក់តាមផ្លូវពេលព្រឹក គឺជាទឹកដូចគ្នានេះ។")),
    /* 23 湄公河海豚 */
    mc(T3("想在湄公河看伊洛瓦底江豚（淡水海豚），最有名的地方是柬埔寨哪一省？", "Which Cambodian province is most famous for seeing Irrawaddy dolphins in the Mekong?", "តើខេត្តណាមួយនៅកម្ពុជា ល្បីបំផុតសម្រាប់មើលផ្សោតទឹកសាបក្នុងទន្លេមេគង្គ?"),
      [T3("貢布省", "Kampot", "ខេត្តកំពត"),
       T3("暹粒省", "Siem Reap", "ខេត្តសៀមរាប"),
       T3("桔井省", "Kratie", "ខេត្តក្រចេះ"),
       T3("白馬省", "Kep", "ខេត្តកែប")], 2,
      T3("桔井省（和上游的上丁省）一段湄公河，是伊洛瓦底江豚最主要的家，牠們數量很少，受到嚴格保護。例如：在桔井可以坐小船安靜地看江豚浮出水面換氣。",
         "A stretch of the Mekong in Kratie (and upstream in Stung Treng) is the main home of the Irrawaddy dolphins. They are very few and strictly protected. Example: in Kratie you can take a small boat and quietly watch them come up to breathe.",
         "ផ្នែកមួយនៃទន្លេមេគង្គនៅខេត្តក្រចេះ (និងខាងលើនៅស្ទឹងត្រែង) ជាជម្រកសំខាន់របស់ផ្សោតទឹកសាប។ ពួកវាមានចំនួនតិចណាស់ ហើយត្រូវបានការពារយ៉ាងតឹងរ៉ឹង។ ឧទាហរណ៍៖ នៅក្រចេះ អ្នកអាចជិះទូកតូចមើលផ្សោតងើបមកដកដង្ហើមយ៉ាងស្ងៀមស្ងាត់។")),
    /* 24 巨型魟魚 */
    tf(T3("2022 年在柬埔寨湄公河抓到一條約 300 公斤的巨型魟魚，被認定是世界上最大的淡水魚紀錄。", "In 2022, a giant stingray of about 300 kg caught in the Mekong in Cambodia was confirmed as the world's largest freshwater fish on record.", "នៅឆ្នាំ ២០២២ ត្រីបបែលយក្សទម្ងន់ប្រហែល ៣០០ គីឡូក្រាម ដែលចាប់បាននៅទន្លេមេគង្គក្នុងប្រទេសកម្ពុជា ត្រូវបានបញ្ជាក់ថាជាត្រីទឹកសាបធំជាងគេលើលោក។"), true,
      T3("對。這條巨型魟魚在上丁省被漁民抓到，科學家量完後就把牠放回河裡。例如：湄公河是全世界魚類最多樣的大河之一，我們吃的很多淡水魚都來自這裡。",
         "True. Fishermen caught it in Stung Treng; scientists measured it and released it back into the river. Example: the Mekong is one of the richest rivers in the world for fish, and much of the freshwater fish we eat comes from it.",
         "ត្រូវ។ អ្នកនេសាទចាប់បានវានៅខេត្តស្ទឹងត្រែង អ្នកវិទ្យាសាស្ត្រវាស់វា ហើយលែងវាទៅក្នុងទន្លេវិញ។ ឧទាហរណ៍៖ ទន្លេមេគង្គជាទន្លេមួយដែលមានប្រភេទត្រីច្រើនបំផុតលើលោក ហើយត្រីទឹកសាបជាច្រើនដែលយើងញ៉ាំ មកពីទីនេះ។")),
    /* 25 蓮花 */
    mc(T3("蓮花通常生長在什麼地方？", "Where does the lotus usually grow?", "តើផ្កាឈូកជាធម្មតាដុះនៅកន្លែងណា?"),
      [T3("乾燥的沙漠", "Dry desert", "វាលខ្សាច់ស្ងួត"),
       T3("高山岩石上", "On high mountain rocks", "លើថ្មភ្នំខ្ពស់"),
       T3("大樹的樹枝上", "On big tree branches", "លើមែកឈើធំ"),
       T3("池塘或湖裡的泥巴中", "In the mud of ponds or lakes", "ក្នុងភក់នៃស្រះ ឬបឹង")], 3,
      T3("蓮花的根（蓮藕）長在水底泥巴裡，葉子和花伸出水面，蓮子、蓮藕和蓮莖都可以吃。例如：柬埔寨鄉下的蓮花池，常看到有人採蓮蓬來賣。",
         "The lotus root grows in the mud under water, while the leaves and flowers rise above the water. The seeds, root and stems can all be eaten. Example: at lotus ponds in the Cambodian countryside, people often pick lotus seed pods to sell.",
         "ឫសឈូក (ក្រអៅឈូក) ដុះក្នុងភក់ក្រោមទឹក ចំណែកស្លឹក និងផ្កាលូតផុតទឹក។ គ្រាប់ឈូក ក្រអៅ និងទងឈូក អាចបរិភោគបានទាំងអស់។ ឧទាហរណ៍៖ នៅស្រះឈូកតាមជនបទកម្ពុជា គេតែងឃើញអ្នកបេះផ្លែឈូកយកទៅលក់។")),
    /* 26 稻子是草 */
    mc(T3("稻子（水稻）在植物分類上屬於哪一類？", "In plant groups, what kind of plant is rice?", "តើដើមស្រូវ ក្នុងក្រុមរុក្ខជាតិ ជារុក្ខជាតិប្រភេទអ្វី?"),
      [T3("禾本科的草", "A grass", "ស្មៅ"),
       T3("樹木", "A tree", "ដើមឈើ"),
       T3("蕨類", "A fern", "រុក្ខជាតិប្រភេទផ្កាប់ (fern)"),
       T3("苔蘚", "A moss", "ស្លែ")], 0,
      T3("稻子和小麥、玉米、甘蔗、竹子一樣，都是「禾本科」的草。例如：剛插秧的稻田，遠看就像一大片綠色草地。",
         "Rice, like wheat, maize, sugarcane and bamboo, is a member of the grass family. Example: a newly planted rice field looks like a big green lawn from far away.",
         "ស្រូវ ដូចជាស្រូវសាលី ពោត អំពៅ និងឫស្សី សុទ្ធតែជារុក្ខជាតិក្នុងគ្រួសារស្មៅ។ ឧទាហរណ៍៖ វាលស្រែដែលទើបស្ទូងរួច មើលពីចម្ងាយដូចវាលស្មៅបៃតងធំមួយ។")),
    /* 27 吃稻子哪一部分 */
    mc(T3("我們吃的米飯，是稻子的哪一個部分？", "Which part of the rice plant is the rice we eat?", "តើបាយដែលយើងញ៉ាំ ជាផ្នែកណានៃដើមស្រូវ?"),
      [T3("根", "The root", "ឫស"),
       T3("種子（穀粒）", "The seed (grain)", "គ្រាប់ (គ្រាប់ស្រូវ)"),
       T3("葉子", "The leaf", "ស្លឹក"),
       T3("莖", "The stem", "ដើម")], 1,
      T3("米是稻穀去掉外殼後的種子，裡面存了很多澱粉，原本是給新苗長大的養分。例如：把稻穀種回田裡，它就會發芽長成新的稻子。",
         "Rice is the seed of the rice plant with its husk removed. It stores lots of starch, which is food meant for the new seedling. Example: if you plant unhusked rice grains in the field, they sprout into new rice plants.",
         "អង្ករគឺជាគ្រាប់ស្រូវដែលបកសំបករួច។ វាផ្ទុកម្សៅច្រើន ដែលជាអាហារសម្រាប់កូនស្រូវថ្មី។ ឧទាហរណ៍៖ បើយកគ្រាប់ស្រូវទៅព្រោះក្នុងស្រែ វានឹងដុះពន្លកក្លាយជាដើមស្រូវថ្មី។")),
    /* 28 榴槤 */
    mc(T3("「水果之王」榴槤最有名的特點是什麼？", "What is the durian, the 'king of fruits', most famous for?", "តើធុរេន ដែលហៅថា «ស្តេចផ្លែឈើ» ល្បីខាងអ្វីជាងគេ?"),
      [T3("沒有籽", "It has no seeds", "គ្មានគ្រាប់"),
       T3("果皮光滑", "Its skin is smooth", "សំបករលោង"),
       T3("味道非常濃烈，外殼有尖刺", "A very strong smell and a spiky shell", "ក្លិនខ្លាំងណាស់ និងសំបកមានបន្លា"),
       T3("顏色是藍色", "It is blue", "ពណ៌ខៀវ")], 2,
      T3("榴槤外殼長滿尖刺、氣味很濃，很多飯店和車上禁止帶入。柬埔寨貢布一帶出產榴槤。例如：員工宿舍或交通車上最好不要打開榴槤，以免味道影響別人。",
         "Durian has a shell full of sharp spikes and a very strong smell, so many hotels and vehicles ban it. Kampot in Cambodia is known for durian. Example: better not open a durian in the staff dormitory or on the worker bus, so the smell does not bother others.",
         "ធុរេនមានសំបកពេញដោយបន្លាស្រួច និងក្លិនខ្លាំងណាស់ ដូច្នេះសណ្ឋាគារ និងយានជំនិះជាច្រើនហាមយកចូល។ ខេត្តកំពតនៅកម្ពុជាល្បីខាងធុរេន។ ឧទាហរណ៍៖ មិនគួរបើកធុរេនក្នុងអន្តេវាសិកដ្ឋានបុគ្គលិក ឬលើឡានដឹកកម្មករទេ កុំឱ្យក្លិនរំខានអ្នកដទៃ។")),
    /* 29 葉綠素 */
    mc(T3("植物的葉子為什麼大多是綠色的？", "Why are most plant leaves green?", "ហេតុអ្វីស្លឹករុក្ខជាតិភាគច្រើនមានពណ៌បៃតង?"),
      [T3("因為吸了很多水", "Because they drink a lot of water", "ព្រោះវាស្រូបទឹកច្រើន"),
       T3("因為被太陽曬傷", "Because they are sunburnt", "ព្រោះត្រូវថ្ងៃដុត"),
       T3("因為泥土是綠色的", "Because the soil is green", "ព្រោះដីពណ៌បៃតង"),
       T3("因為葉子裡有葉綠素", "Because leaves contain chlorophyll", "ព្រោះក្នុងស្លឹកមានក្លរ៉ូភីល")], 3,
      T3("葉綠素是綠色的色素，負責吸收陽光，讓植物進行光合作用製造養分。例如：把盆栽一直放在沒有光的倉庫裡，葉子會慢慢變黃。",
         "Chlorophyll is a green pigment that absorbs sunlight so the plant can make food by photosynthesis. Example: if a pot plant is kept in a dark storeroom, its leaves slowly turn yellow.",
         "ក្លរ៉ូភីលជាសារធាតុពណ៌បៃតង ដែលស្រូបពន្លឺព្រះអាទិត្យ ដើម្បីឱ្យរុក្ខជាតិផលិតអាហារតាមរស្មីសំយោគ។ ឧទាហរណ៍៖ បើទុកកូនឈើក្នុងផើងនៅក្នុងឃ្លាំងងងឹតយូរ ស្លឹកវានឹងប្រែពណ៌លឿងបន្តិចម្តងៗ។")),
    /* 30 根的功能 */
    mc(T3("植物的根最主要的工作是什麼？", "What is the main job of a plant's roots?", "តើការងារចម្បងរបស់ឫសរុក្ខជាតិជាអ្វី?"),
      [T3("吸收水分和養分，並把植物固定在土裡", "Take in water and nutrients and hold the plant in the soil", "ស្រូបទឹក និងជីជាតិ ហើយទប់រុក្ខជាតិឱ្យនៅជាប់ក្នុងដី"),
       T3("開花結果", "Make flowers and fruit", "ចេញផ្កា និងផ្លែ"),
       T3("吸收陽光", "Catch sunlight", "ស្រូបពន្លឺព្រះអាទិត្យ"),
       T3("吸引蜜蜂", "Attract bees", "ទាក់ទាញឃ្មុំ")], 0,
      T3("根從土裡吸水和礦物質送到莖和葉，也像錨一樣抓住泥土，讓植物不倒。例如：工廠周圍種樹，根可以抓住土壤，下大雨時比較不會沖刷流失。",
         "Roots take water and minerals from the soil up to the stem and leaves, and hold the soil like an anchor so the plant does not fall over. Example: trees planted around the factory hold the soil so heavy rain washes less of it away.",
         "ឫសស្រូបទឹក និងសារធាតុរ៉ែពីដី បញ្ជូនទៅដើម និងស្លឹក ហើយក៏ចាប់ដីដូចយុថ្កា កុំឱ្យរុក្ខជាតិដួល។ ឧទាហរណ៍៖ ដើមឈើដែលដាំជុំវិញរោងចក្រ ចាប់ដីជាប់ ដូច្នេះពេលភ្លៀងធ្លាក់ខ្លាំង ដីមិនសូវហូរបាត់។")),
    /* 31 光合作用能量 */
    mc(T3("植物自己製造養分（光合作用）時，能量主要來自哪裡？", "When plants make their own food (photosynthesis), where does the energy mainly come from?", "ពេលរុក្ខជាតិផលិតអាហារខ្លួនឯង (រស្មីសំយោគ) តើថាមពលមកពីណាជាចម្បង?"),
      [T3("泥土裡的蟲", "Insects in the soil", "សត្វល្អិតក្នុងដី"),
       T3("太陽光", "Sunlight", "ពន្លឺព្រះអាទិត្យ"),
       T3("月光", "Moonlight", "ពន្លឺព្រះច័ន្ទ"),
       T3("風", "Wind", "ខ្យល់")], 1,
      T3("植物用陽光的能量，把水和二氧化碳變成糖分，同時放出氧氣。例如：工廠窗邊的盆栽會往有陽光的方向長，就是在「找光」。",
         "Plants use the energy of sunlight to turn water and carbon dioxide into sugar, and they give off oxygen. Example: a pot plant by the factory window grows towards the sunny side because it is 'looking for light'.",
         "រុក្ខជាតិប្រើថាមពលពន្លឺព្រះអាទិត្យ ប្តូរទឹក និងកាបូនឌីអុកស៊ីតទៅជាស្ករ ហើយបញ្ចេញអុកស៊ីសែន។ ឧទាហរណ៍៖ កូនឈើក្នុងផើងក្បែរបង្អួចរោងចក្រ លូតទៅរកខាងមានពន្លឺថ្ងៃ ព្រោះវាកំពុង «រកពន្លឺ»។")),
    /* 32 番茄是水果 */
    tf(T3("從植物學來看，番茄是一種果實（水果），因為它是花變成的、裡面有種子。", "In botany, a tomato is a fruit, because it grows from a flower and contains seeds.", "តាមរុក្ខសាស្ត្រ ប៉េងប៉ោះជាផ្លែឈើ ព្រោះវាកើតចេញពីផ្កា ហើយមានគ្រាប់នៅខាងក្នុង។"), true,
      T3("對。植物學上，由花發育、包著種子的部分就叫果實，所以番茄、辣椒、黃瓜都是果實，只是煮菜時當蔬菜用。例如：食堂的番茄炒蛋，其實是用「水果」做的。",
         "True. In botany, the part that grows from a flower and holds the seeds is a fruit, so tomatoes, chillies and cucumbers are fruits, even though we cook them as vegetables. Example: the tomato and egg dish in the canteen is really made with a 'fruit'.",
         "ត្រូវ។ តាមរុក្ខសាស្ត្រ ផ្នែកដែលកើតពីផ្កា ហើយផ្ទុកគ្រាប់ ហៅថាផ្លែ ដូច្នេះប៉េងប៉ោះ ម្ទេស និងត្រសក់ សុទ្ធតែជាផ្លែ ទោះយើងយកមកធ្វើម្ហូបដូចបន្លែក៏ដោយ។ ឧទាហរណ៍៖ ម្ហូបឆាប៉េងប៉ោះជាមួយពងមាន់នៅអាហារដ្ឋាន តាមពិតធ្វើពី «ផ្លែឈើ»។")),
    /* 33 年輪 */
    mc(T3("把樹砍斷後，怎麼看出這棵樹大約幾歲？", "When a tree is cut down, how can you tell roughly how old it is?", "ពេលកាប់ដើមឈើ តើធ្វើដូចម្តេចដឹងថាដើមឈើនោះមានអាយុប្រហែលប៉ុន្មាន?"),
      [T3("數葉子的數量", "Count the leaves", "រាប់ចំនួនស្លឹក"),
       T3("量樹皮的顏色", "Check the colour of the bark", "មើលពណ៌សំបកឈើ"),
       T3("數樹幹切面上的年輪", "Count the rings on the cut trunk", "រាប់រង្វង់ប្រចាំឆ្នាំលើមុខកាត់ដើមឈើ"),
       T3("看根有多長", "Measure how long the roots are", "វាស់ថាឫសវែងប៉ុណ្ណា")], 2,
      T3("在有明顯季節的地方，樹每年長出一圈新木材，形成一圈「年輪」，一圈大約一年。例如：家具木板上一條條彎彎的紋路，就是年輪的痕跡。",
         "Where seasons are clear, a tree adds one new layer of wood each year, making one ring, so one ring is about one year. Example: the curved lines you see on a wooden table top are traces of tree rings.",
         "នៅតំបន់ដែលមានរដូវច្បាស់ ដើមឈើបន្ថែមស្រទាប់ឈើថ្មីមួយជុំរៀងរាល់ឆ្នាំ បង្កើតបានរង្វង់មួយ ដូច្នេះរង្វង់មួយប្រហែលស្មើមួយឆ្នាំ។ ឧទាហរណ៍៖ ខ្សែកោងៗដែលឃើញលើផ្ទៃតុឈើ គឺជាស្នាមរង្វង់ប្រចាំឆ្នាំ។")),
    /* 34 花生 */
    mc(T3("花生（土豆）的果實長在哪裡？", "Where do peanuts grow on the plant?", "តើគ្រាប់សណ្តែកដីដុះនៅកន្លែងណានៃដើម?"),
      [T3("高高的樹枝上", "High on tree branches", "លើមែកឈើខ្ពស់ៗ"),
       T3("葉子上面", "On top of the leaves", "លើស្លឹក"),
       T3("花朵的正中間", "In the middle of the flowers", "ចំកណ្តាលផ្កា"),
       T3("泥土下面", "Under the ground", "ក្រោមដី")], 3,
      T3("花生開花授粉後，花下面會長出一根細柄鑽進土裡，豆莢就在土裡長大，所以叫「落花生」。例如：收花生時要把整株拔起來，豆莢掛在根部附近。",
         "After a peanut flower is pollinated, a thin stalk grows down into the soil, and the pod grows underground. Example: to harvest peanuts, farmers pull up the whole plant and the pods hang near the roots.",
         "ក្រោយផ្កាសណ្តែកដីបង្កកំណើតរួច ទងតូចមួយដុះចុះចូលក្នុងដី ហើយសំបកសណ្តែកលូតលាស់នៅក្រោមដី។ ឧទាហរណ៍៖ ពេលប្រមូលផល កសិករដកដើមទាំងមូល ហើយគ្រាប់សណ្តែកព្យួរនៅក្បែរឫស។")),
    /* 35 最大的花 */
    mc(T3("世界上最大的單朵花是哪一種？", "Which plant has the largest single flower in the world?", "តើរុក្ខជាតិណាមានផ្កាតែមួយធំជាងគេលើលោក?"),
      [T3("大王花（萊佛士花）", "Rafflesia", "ផ្ការ៉ាហ្វ្លេស៊ី (Rafflesia)"),
       T3("向日葵", "Sunflower", "ផ្កាឈូករ័ត្ន"),
       T3("蓮花", "Lotus", "ផ្កាឈូក"),
       T3("玫瑰", "Rose", "ផ្កាកុលាប")], 0,
      T3("大王花生長在東南亞雨林，花可以寬約 1 公尺，而且聞起來像腐肉，用來吸引蒼蠅幫忙授粉。例如：一朵大王花差不多跟一張圓凳的座面一樣大，甚至更大。",
         "Rafflesia grows in Southeast Asian rainforests. Its flower can be about 1 metre across and smells like rotting meat to attract flies that pollinate it. Example: one flower is about as big as a round stool seat, or even bigger.",
         "ផ្ការ៉ាហ្វ្លេស៊ីដុះក្នុងព្រៃត្រូពិចអាស៊ីអាគ្នេយ៍។ ផ្កាវាអាចធំប្រហែល ១ ម៉ែត្រ ហើយមានក្លិនដូចសាច់ស្អុយ ដើម្បីទាក់ទាញរុយឱ្យជួយលំអង។ ឧទាហរណ៍៖ ផ្កាមួយធំប្រហែលនឹងផ្ទៃកៅអីមូល ឬធំជាងនេះទៀត។")),
    /* 36 長得最快的植物 */
    mc(T3("哪一種植物以「長得最快」聞名，有些品種一天可以長高將近 1 公尺？", "Which plant is famous for growing the fastest, with some kinds growing almost 1 metre in a day?", "តើរុក្ខជាតិណាល្បីថាលូតលាស់លឿនជាងគេ ដោយប្រភេទខ្លះអាចដុះខ្ពស់ជិត ១ ម៉ែត្រក្នុងមួយថ្ងៃ?"),
      [T3("芒果樹", "Mango tree", "ដើមស្វាយ"),
       T3("竹子", "Bamboo", "ឫស្សី"),
       T3("仙人掌", "Cactus", "ដើមកាក់តឹស (cactus)"),
       T3("稻子", "Rice", "ស្រូវ")], 1,
      T3("有些竹子在生長季節一天可以長高約 90 公分，是金氏世界紀錄裡長得最快的植物。例如：竹筍冒出土後，幾週內就能長得比人還高。",
         "Some bamboo can grow about 90 cm in a single day in the growing season; Guinness World Records lists it as the fastest-growing plant. Example: a bamboo shoot can grow taller than a person within a few weeks of coming out of the ground.",
         "ឫស្សីខ្លះអាចដុះខ្ពស់ប្រហែល ៩០ សង់ទីម៉ែត្រក្នុងមួយថ្ងៃក្នុងរដូវលូតលាស់ ហើយកំណត់ត្រាពិភពលោក Guinness ចាត់ទុកវាជារុក្ខជាតិដុះលឿនជាងគេ។ ឧទាហរណ៍៖ ទំពាំងដែលទើបដុះចេញពីដី អាចខ្ពស់ជាងមនុស្សក្នុងរយៈពេលប៉ុន្មានសប្តាហ៍។")),
    /* 37 仙人掌的葉子 */
    tf(T3("仙人掌的葉子又寬又大，用來接住雨水。", "A cactus has big, wide leaves to catch rain.", "ដើមកាក់តឹស (cactus) មានស្លឹកធំ និងទូលាយ ដើម្បីទទួលទឹកភ្លៀង។"), false,
      T3("錯。仙人掌的葉子已經變成細細的刺，可以減少水分蒸發和防止動物吃；水分存在肥厚的綠色莖裡。例如：辦公室的小仙人掌很久澆一次水也不會死。",
         "False. A cactus's leaves have become thin spines, which lose less water and keep animals away; water is stored in its thick green stem. Example: a small office cactus survives even if you water it only once in a long while.",
         "ខុស។ ស្លឹកដើមកាក់តឹសបានប្រែក្លាយជាបន្លាតូចៗ ដែលជួយកាត់បន្ថយការបាត់បង់ទឹក និងការពារសត្វកុំឱ្យស៊ី ហើយទឹកត្រូវបានរក្សាទុកក្នុងដើមបៃតងក្រាស់។ ឧទាហរណ៍៖ ដើមកាក់តឹសតូចនៅការិយាល័យ ស្រោចទឹកយូរៗម្តង ក៏មិនងាប់ដែរ។")),
    /* 38 授粉 */
    mc(T3("蜜蜂在花朵間飛來飛去，對植物最大的幫助是什麼？", "When bees fly from flower to flower, what is the biggest help they give plants?", "ពេលឃ្មុំហោះពីផ្កាមួយទៅផ្កាមួយ តើជំនួយធំបំផុតដែលវាផ្តល់ដល់រុក្ខជាតិជាអ្វី?"),
      [T3("幫植物澆水", "Watering the plants", "ស្រោចទឹកឱ្យរុក្ខជាតិ"),
       T3("吃掉害蟲", "Eating harmful insects", "ស៊ីសត្វល្អិតចង្រៃ"),
       T3("傳播花粉，幫助植物結果", "Carrying pollen so the plants can make fruit", "នាំលំអងផ្កា ជួយឱ្យរុក្ខជាតិបង្កើតផ្លែ"),
       T3("讓葉子變綠", "Making the leaves green", "ធ្វើឱ្យស្លឹកបៃតង")], 2,
      T3("蜜蜂身上沾了花粉，飛到另一朵花時就幫忙「授粉」，花才能結出果實和種子。例如：芒果、龍眼、西瓜要結得好，都需要蜜蜂等昆蟲幫忙授粉。",
         "Pollen sticks to a bee's body, and when it visits another flower it pollinates it, so the flower can make fruit and seeds. Example: mangoes, longans and watermelons all need bees and other insects for a good crop.",
         "លំអងផ្កាជាប់លើខ្លួនឃ្មុំ ហើយពេលវាទៅផ្កាមួយទៀត វាជួយបង្កកំណើតផ្កា ទើបផ្កាអាចបង្កើតផ្លែ និងគ្រាប់។ ឧទាហរណ៍៖ ស្វាយ មៀន និងឪឡឹក ត្រូវការឃ្មុំ និងសត្វល្អិតផ្សេងទៀត ទើបបានផលល្អ។")),
    /* 39 捕蟲植物 */
    mc(T3("下面哪一種植物會用葉子夾住並「吃掉」小昆蟲？", "Which plant catches and 'eats' small insects with its leaves?", "តើរុក្ខជាតិណាចាប់ ហើយ «ស៊ី» សត្វល្អិតតូចៗដោយស្លឹករបស់វា?"),
      [T3("香蕉", "Banana", "ចេក"),
       T3("稻子", "Rice", "ស្រូវ"),
       T3("椰子樹", "Coconut tree", "ដើមដូង"),
       T3("捕蠅草", "Venus flytrap", "រុក្ខជាតិចាប់រុយ (Venus flytrap)")], 3,
      T3("捕蠅草的葉子像一個夾子，昆蟲碰到裡面的細毛就會快速合起來，再慢慢消化，補充土壤裡缺少的養分。例如：東南亞常見的豬籠草也是捕蟲植物，用瓶子形的葉子抓蟲。",
         "A Venus flytrap's leaf works like a trap: when an insect touches the tiny hairs inside, it snaps shut and slowly digests it to get nutrients missing from the soil. Example: pitcher plants, common in Southeast Asia, are also insect-eating plants that catch bugs in jar-shaped leaves.",
         "ស្លឹករុក្ខជាតិចាប់រុយដូចអន្ទាក់៖ ពេលសត្វល្អិតប៉ះរោមតូចៗខាងក្នុង វាបិទយ៉ាងលឿន ហើយរំលាយបន្តិចម្តងៗ ដើម្បីយកជីជាតិដែលដីខ្វះ។ ឧទាហរណ៍៖ ផ្កាឆ្នាំងបាយស្វា ដែលឃើញញឹកញាប់នៅអាស៊ីអាគ្នេយ៍ ក៏ជារុក្ខជាតិស៊ីសត្វល្អិតដែរ ដោយចាប់វាក្នុងស្លឹករាងដូចឆ្នាំង។")),
    /* 40 貓頭鷹轉頭 */
    mc(T3("貓頭鷹的頭大約可以向一邊轉多少度？", "About how far can an owl turn its head?", "តើសត្វទីទុយអាចបង្វិលក្បាលបានប្រហែលប៉ុន្មានដឺក្រេ?"),
      [T3("約 270 度", "About 270 degrees", "ប្រហែល ២៧០ ដឺក្រេ"),
       T3("約 45 度", "About 45 degrees", "ប្រហែល ៤៥ ដឺក្រេ"),
       T3("約 90 度", "About 90 degrees", "ប្រហែល ៩០ ដឺក្រេ"),
       T3("剛好 360 度轉一整圈", "Exactly 360 degrees, a full circle", "៣៦០ ដឺក្រេគត់ បង្វិលមួយជុំពេញ")], 0,
      T3("貓頭鷹的眼睛不能轉動，所以靠很靈活的脖子，頭可以轉約 270 度，但不能轉一整圈。例如：人轉頭大約只能轉 80～90 度，倒車時還要靠後照鏡。",
         "An owl's eyes cannot move in their sockets, so it has a very flexible neck and can turn its head about 270 degrees, but not a full circle. Example: a person can turn their head only about 80–90 degrees and needs mirrors when reversing a vehicle.",
         "ភ្នែកទីទុយមិនអាចបង្វិលបានទេ ដូច្នេះវាមានកដែលបត់បែនខ្លាំង អាចបង្វិលក្បាលបានប្រហែល ២៧០ ដឺក្រេ តែមិនបានមួយជុំពេញទេ។ ឧទាហរណ៍៖ មនុស្សបង្វិលក្បាលបានតែប្រហែល ៨០–៩០ ដឺក្រេ ហើយត្រូវការកញ្ចក់ពេលថយឡាន។")),
    /* 41 牛的胃 */
    mc(T3("牛的胃分成幾個部分（胃室）？", "How many compartments does a cow's stomach have?", "តើក្រពះគោមានប៉ុន្មានថត?"),
      ["1", "4", "2", "6"], 1,
      T3("牛是反芻動物，胃有 4 個部分，會把吃下的草吐回嘴裡再嚼一次，才能消化粗硬的草。例如：休息時牛嘴巴一直在動，就是在「反芻」。水牛也是一樣。",
         "Cows are ruminants: their stomach has 4 parts, and they bring swallowed grass back up to chew again so they can digest tough grass. Example: when a resting cow keeps moving its mouth, it is chewing the cud. Water buffalo do the same.",
         "គោជាសត្វទំពារអៀង៖ ក្រពះវាមាន ៤ ថត ហើយវាបញ្ចេញស្មៅដែលលេបរួចមកទំពារម្តងទៀត ដើម្បីរំលាយស្មៅរឹង។ ឧទាហរណ៍៖ ពេលគោសម្រាក ហើយមាត់វាកម្រើកជានិច្ច គឺវាកំពុងទំពារអៀង។ ក្របីក៏ដូចគ្នាដែរ។")),
    /* 42 螞蟻力氣 */
    tf(T3("螞蟻可以搬起比自己身體重很多倍的東西。", "Ants can carry things many times heavier than their own bodies.", "ស្រមោចអាចលើករបស់ធ្ងន់ជាងខ្លួនវាច្រើនដង។"), true,
      T3("對。螞蟻身體很小，肌肉相對很有力，常常能搬動比自己重好幾倍、甚至幾十倍的食物，還會分工合作一起搬。例如：食堂掉一粒飯，很快就有一排螞蟻合作把它搬走。",
         "True. Ants are tiny, but their muscles are strong for their size; they can often move food several times, even tens of times, their own weight, and they work together. Example: drop a grain of rice in the canteen and soon a line of ants carries it away together.",
         "ត្រូវ។ ស្រមោចតូចណាស់ ប៉ុន្តែសាច់ដុំវាខ្លាំងធៀបនឹងទំហំខ្លួន វាអាចលើកអាហារធ្ងន់ជាងខ្លួនច្រើនដង ឬរាប់សិបដង ហើយវាធ្វើការរួមគ្នា។ ឧទាហរណ៍៖ បើគ្រាប់បាយមួយធ្លាក់នៅអាហារដ្ឋាន មិនយូរប៉ុន្មានស្រមោចមួយជួរនឹងរួមគ្នាលើកវាយកទៅ។")),
    /* 43 倒著飛的鳥 */
    mc(T3("哪一種鳥可以在空中停住，甚至往後倒著飛？", "Which bird can hover in one place and even fly backwards?", "តើបក្សីណាអាចហោះនៅមួយកន្លែង ហើយថែមទាំងហោះថយក្រោយបាន?"),
      [T3("鴕鳥", "Ostrich", "សត្វអូទ្រុស"),
       T3("企鵝", "Penguin", "សត្វភេនឃ្វីន"),
       T3("蜂鳥", "Hummingbird", "បក្សីហាំមីងប៊ឺដ (Hummingbird)"),
       T3("雞", "Chicken", "មាន់")], 2,
      T3("蜂鳥的翅膀每秒可以拍動幾十次，所以能像直升機一樣停在花前吸花蜜，也能倒著飛。例如：牠拍翅膀太快，會發出像蜜蜂一樣的「嗡嗡」聲，所以叫蜂鳥。",
         "A hummingbird beats its wings dozens of times per second, so it can hover like a helicopter in front of a flower to drink nectar, and even fly backwards. Example: its wings beat so fast they hum like a bee, which is how it got its name.",
         "បក្សីហាំមីងប៊ឺដទះស្លាបរាប់សិបដងក្នុងមួយវិនាទី ដូច្នេះវាអាចហោះនៅមួយកន្លែងដូចឧទ្ធម្ភាគចក្រ នៅមុខផ្កាដើម្បីបឺតទឹកដម ហើយថែមទាំងហោះថយក្រោយបានទៀត។ ឧទាហរណ៍៖ ស្លាបវាទះលឿនណាស់ រហូតបញ្ចេញសំឡេងហ៊ឹមៗដូចឃ្មុំ ទើបគេហៅវាដូច្នេះ។")),
    /* 44 海星 */
    tf(T3("海星是一種魚。", "A starfish is a kind of fish.", "ផ្កាយសមុទ្រ (starfish) ជាប្រភេទត្រីមួយ។"), false,
      T3("錯。海星沒有骨頭、沒有鰓也沒有鰭，屬於「棘皮動物」，和海膽是親戚，所以科學家也叫牠「海之星」（sea star）。例如：名字裡有「魚」不一定是魚，就像鯨魚是哺乳動物一樣。",
         "False. A starfish has no backbone, gills or fins. It is an echinoderm, a relative of the sea urchin, so scientists prefer the name 'sea star'. Example: having 'fish' in the name does not make it a fish, just as a whale is a mammal.",
         "ខុស។ ផ្កាយសមុទ្រគ្មានឆ្អឹងខ្នង ស្រកី ឬព្រុយទេ។ វាជាសត្វប្រភេទស្បែកមានបន្លា ជាញាតិនឹងព្រួលសមុទ្រ ដូច្នេះអ្នកវិទ្យាសាស្ត្រចូលចិត្តហៅវាថា «sea star»។ ឧទាហរណ៍៖ ឈ្មោះមានពាក្យ «fish» មិនមែនមានន័យថាជាត្រីទេ ដូចត្រីបាឡែនជាថនិកសត្វដែរ។"))
  ]);
})();

/* brand 追加 (2026-11-28) */
(function () {
  const ADD = window.QUIZ_ADD; if (!ADD) return;
  const T3 = (zh, en, km) => [zh, en, km];
  const mc = (q, o, a, ex) => ({ t: 'mc', q, o, a, ex });
  const tf = (q, a, ex) => ({ t: 'tf', q, a: a ? 0 : 1, ex });
  ADD('brand', [
    mc(T3("運動品牌 Adidas（愛迪達）來自哪一個國家？", "The sports brand Adidas comes from which country?", "ម៉ាកកីឡា Adidas មកពីប្រទេសណា?"),
      [T3("德國", "Germany", "អាល្លឺម៉ង់"), T3("美國", "USA", "សហរដ្ឋអាមេរិក"), T3("義大利", "Italy", "អ៊ីតាលី"), T3("英國", "UK", "ចក្រភពអង់គ្លេស")], 0,
      T3("Adidas 1949 年由 Adi Dassler 在德國小鎮 Herzogenaurach 創立，名字來自他的名字 Adi + Dassler。例如：吊牌上寫「Made in Cambodia」，代表在柬埔寨生產，但品牌本身是德國的。",
         "Adi Dassler founded Adidas in 1949 in the small German town of Herzogenaurach; the name comes from Adi + Dassler. Example: a hangtag that says 'Made in Cambodia' means it was sewn here, but the brand itself is German.",
         "Adidas បង្កើតឡើងដោយលោក Adi Dassler ក្នុងឆ្នាំ ១៩៤៩ នៅក្រុងតូច Herzogenaurach ប្រទេសអាល្លឺម៉ង់ ឈ្មោះនេះមកពី Adi + Dassler។ ឧទាហរណ៍៖ ស្លាកសរសេរថា «Made in Cambodia» មានន័យថាដេរនៅកម្ពុជា ប៉ុន្តែម៉ាកនោះជារបស់អាល្លឺម៉ង់។")),
    mc(T3("Puma 的創辦人 Rudolf Dassler，是哪一個品牌創辦人的親哥哥？", "Puma's founder Rudolf Dassler was the older brother of the founder of which brand?", "ស្ថាបនិក Puma លោក Rudolf Dassler ជាបងប្រុសបង្កើតរបស់ស្ថាបនិកម៉ាកណា?"),
      ["Nike", "Adidas", "Reebok", "ASICS"], 1,
      T3("Dassler 兄弟原本一起做鞋，後來分開：弟弟 Adi 創立 Adidas，哥哥 Rudolf 在 1948 年創立 Puma，兩家公司都在同一個德國小鎮。例如：同一個小鎮出了兩個世界級品牌，說明好手藝可以走很遠。",
         "The Dassler brothers first made shoes together, then split: Adi founded Adidas and Rudolf founded Puma in 1948, both in the same German town. Example: one small town gave the world two big brands, which shows how far good craft can go.",
         "បងប្អូន Dassler ធ្លាប់ធ្វើស្បែកជើងជាមួយគ្នា ក្រោយមកបែកគ្នា៖ ប្អូន Adi បង្កើត Adidas ហើយបង Rudolf បង្កើត Puma ក្នុងឆ្នាំ ១៩៤៨ ទាំងពីរនៅក្រុងតូចតែមួយនៃប្រទេសអាល្លឺម៉ង់។ ឧទាហរណ៍៖ ក្រុងតូចមួយបង្កើតម៉ាកធំពីរ បង្ហាញថាជំនាញល្អអាចទៅបានឆ្ងាយ។")),
    mc(T3("Nike 的標誌形狀像一個「打勾」，它的名字叫什麼？", "Nike's logo looks like a tick mark. What is it called?", "និមិត្តសញ្ញា Nike មានរាងដូចសញ្ញាធីក។ តើវាហៅថាអ្វី?"),
      [T3("三條線", "Three Stripes", "បីឆ្នូត"), T3("跳躍的貓", "Leaping Cat", "ឆ្មាលោត"), T3("Swoosh（勾勾）", "Swoosh", "Swoosh (សញ្ញាធីក)"), T3("金色拱門", "Golden Arches", "ក្លោងទ្វារមាស")], 2,
      T3("Nike 的勾勾叫 Swoosh，1971 年由一位設計系學生 Carolyn Davidson 設計，代表速度和動感。三條線是 Adidas，跳躍的貓是 Puma。例如：印花或繡花時，Swoosh 的方向和比例都要照客戶的圖稿，不能自己改。",
         "Nike's tick is called the Swoosh. A design student, Carolyn Davidson, drew it in 1971 to show speed and movement. Three Stripes is Adidas; the leaping cat is Puma. Example: when printing or embroidering, the Swoosh's direction and size must follow the buyer's artwork exactly.",
         "សញ្ញាធីករបស់ Nike ហៅថា Swoosh គូរដោយនិស្សិតរចនា Carolyn Davidson ក្នុងឆ្នាំ ១៩៧១ ដើម្បីបង្ហាញល្បឿន និងចលនា។ បីឆ្នូតជារបស់ Adidas ឆ្មាលោតជារបស់ Puma។ ឧទាហរណ៍៖ ពេលបោះពុម្ព ឬប៉ាក់ ទិសដៅ និងទំហំ Swoosh ត្រូវតាមគំនូររបស់អតិថិជនឱ្យត្រឹមត្រូវ។")),
    tf(T3("Adidas 最有名的標誌是「三條線」。", "Adidas is best known for its 'Three Stripes' mark.", "Adidas ល្បីបំផុតដោយសញ្ញា «បីឆ្នូត»។"), true,
      T3("對。三條平行的線是 Adidas 的招牌設計，常出現在鞋子側邊和運動褲上。例如：做 Adidas 運動褲時，側邊三條線的寬度和間距都要量準，歪了就是不良品。",
         "True. Three parallel stripes are Adidas's signature design, often on the side of shoes and track pants. Example: when sewing Adidas track pants, the width and spacing of the side stripes must be measured exactly; crooked stripes are a defect.",
         "ត្រូវ។ ឆ្នូតស្របគ្នាបីជាការរចនាសម្គាល់របស់ Adidas ឃើញញឹកញាប់នៅចំហៀងស្បែកជើង និងខោកីឡា។ ឧទាហរណ៍៖ ពេលដេរខោកីឡា Adidas ទទឹង និងគម្លាតឆ្នូតចំហៀងត្រូវវាស់ឱ្យត្រូវ បើវៀចគឺជាផលិតផលខូច។")),
    mc(T3("Nike 這個名字來自哪裡？", "Where does the name Nike come from?", "ឈ្មោះ Nike មកពីណា?"),
      [T3("羅馬的戰神", "The Roman god of war", "ព្រះនៃសង្គ្រាមរ៉ូម៉ាំង"), T3("日本的一座山", "A mountain in Japan", "ភ្នំមួយនៅជប៉ុន"), T3("創辦人的狗", "The founder's dog", "ឆ្កែរបស់ស្ថាបនិក"), T3("希臘神話的勝利女神", "The Greek goddess of victory", "ទេពធីតានៃជ័យជម្នះក្នុងរឿងព្រេងក្រិក")], 3,
      T3("Nike（妮姬）是希臘神話中的勝利女神。公司 1964 年在美國以 Blue Ribbon Sports 起家，1971 年才改用 Nike 這個名字。例如：好名字讓人一聽就想到「贏」，很適合運動品牌。",
         "Nike is the goddess of victory in Greek myth. The company started in the USA in 1964 as Blue Ribbon Sports and took the name Nike in 1971. Example: a good name makes people think of 'winning' at once, perfect for a sports brand.",
         "Nike ជាទេពធីតានៃជ័យជម្នះក្នុងរឿងព្រេងក្រិក។ ក្រុមហ៊ុននេះចាប់ផ្តើមនៅសហរដ្ឋអាមេរិកក្នុងឆ្នាំ ១៩៦៤ ក្រោមឈ្មោះ Blue Ribbon Sports ហើយប្តូរមកឈ្មោះ Nike ក្នុងឆ្នាំ ១៩៧១។ ឧទាហរណ៍៖ ឈ្មោះល្អធ្វើឱ្យមនុស្សនឹកឃើញ «ការឈ្នះ» ភ្លាម សមនឹងម៉ាកកីឡា។")),
    tf(T3("Nike 和 Adidas 是同一家公司的兩個品牌。", "Nike and Adidas are two brands of the same company.", "Nike និង Adidas ជាម៉ាកពីររបស់ក្រុមហ៊ុនតែមួយ។"), false,
      T3("錯。Nike 是美國公司，Adidas 是德國公司，兩家是競爭對手。例如：兩個品牌的品質標準、包裝和吊牌規定都不同，換款時要看清楚是哪個客戶的作業指導書。",
         "False. Nike is an American company and Adidas is a German company; they are competitors. Example: their quality standards, packing and tag rules differ, so at a style change check which buyer's work instructions apply.",
         "ខុស។ Nike ជាក្រុមហ៊ុនអាមេរិក Adidas ជាក្រុមហ៊ុនអាល្លឺម៉ង់ ពួកគេជាគូប្រកួតប្រជែង។ ឧទាហរណ៍៖ ស្តង់ដារគុណភាព ការវេចខ្ចប់ និងច្បាប់ស្លាករបស់ម៉ាកទាំងពីរខុសគ្នា ពេលប្តូរម៉ូដត្រូវពិនិត្យថាជាការណែនាំការងាររបស់អតិថិជនណា។")),
    mc(T3("H&M 的「H」是 Hennes，瑞典文意思是「她的」。1947 年第一家店只賣什麼？", "The 'H' in H&M is Hennes, Swedish for 'hers'. What did the first shop in 1947 sell?", "អក្សរ «H» ក្នុង H&M គឺ Hennes ជាភាសាស៊ុយអែតមានន័យថា «របស់នាង»។ តើហាងដំបូងឆ្នាំ ១៩៤៧ លក់អ្វី?"),
      [T3("女裝", "Women's clothing", "សម្លៀកបំពាក់នារី"), T3("男士西裝", "Men's suits", "អាវធំបុរស"), T3("兒童玩具", "Children's toys", "ប្រដាប់ក្មេងលេង"), T3("運動器材", "Sports equipment", "សម្ភារៈកីឡា")], 0,
      T3("H&M 由 Erling Persson 1947 年在瑞典 Västerås 開店，店名 Hennes 只賣女裝；後來買下一家叫 Mauritz 的店才變成 H&M，開始賣男裝。例如：一個品牌可以從小店慢慢長大成全球品牌。",
         "Erling Persson opened the shop in Västerås, Sweden in 1947. Called Hennes, it sold only women's clothing; later it bought a shop called Mauritz, became H&M and added menswear. Example: a global brand can grow step by step from one small shop.",
         "លោក Erling Persson បើកហាងនៅ Västerås ប្រទេសស៊ុយអែត ក្នុងឆ្នាំ ១៩៤៧ ឈ្មោះ Hennes លក់តែសម្លៀកបំពាក់នារី។ ក្រោយមកទិញហាងឈ្មោះ Mauritz ក្លាយជា H&M ហើយចាប់ផ្តើមលក់សម្លៀកបំពាក់បុរស។ ឧទាហរណ៍៖ ម៉ាកពិភពលោកអាចរីកធំបន្តិចម្តងៗពីហាងតូចមួយ។")),
    mc(T3("服飾品牌 Gap 是在哪一個國家創立的？", "In which country was the clothing brand Gap founded?", "ម៉ាកសម្លៀកបំពាក់ Gap បង្កើតឡើងនៅប្រទេសណា?"),
      [T3("英國", "UK", "ចក្រភពអង់គ្លេស"), T3("美國", "USA", "សហរដ្ឋអាមេរិក"), T3("加拿大", "Canada", "កាណាដា"), T3("澳洲", "Australia", "អូស្ត្រាលី")], 1,
      T3("Gap 1969 年由 Don 和 Doris Fisher 夫婦在美國舊金山開第一家店，當時主要賣 Levi's 牛仔褲和唱片。例如：Gap 集團還有 Old Navy 和 Banana Republic 等品牌，工廠接單時要分清楚是哪個品牌。",
         "Don and Doris Fisher opened the first Gap store in San Francisco, USA in 1969; at first it mainly sold Levi's jeans and records. Example: the Gap group also owns brands such as Old Navy and Banana Republic, so a factory must know which brand each order is for.",
         "លោក Don និងលោកស្រី Doris Fisher បើកហាង Gap ដំបូងនៅ San Francisco សហរដ្ឋអាមេរិក ក្នុងឆ្នាំ ១៩៦៩ ពេលនោះលក់ខោខូវប៊យ Levi's និងថាសចម្រៀងជាចម្បង។ ឧទាហរណ៍៖ ក្រុម Gap មានម៉ាក Old Navy និង Banana Republic ផងដែរ រោងចក្រត្រូវដឹងច្បាស់ថាការបញ្ជាទិញនីមួយៗជារបស់ម៉ាកណា។")),
    mc(T3("Levi's（李維斯）最有名的產品是什麼？", "What is Levi's best-known product?", "ផលិតផលល្បីបំផុតរបស់ Levi's គឺអ្វី?"),
      [T3("運動鞋", "Sneakers", "ស្បែកជើងកីឡា"), T3("手錶", "Watches", "នាឡិកា"), T3("牛仔褲", "Jeans", "ខោខូវប៊យ"), T3("雨傘", "Umbrellas", "ឆ័ត្រ")], 2,
      T3("1873 年 Levi Strauss 和裁縫 Jacob Davis 在美國取得專利：用銅鉚釘加強口袋角，做出耐穿的工作褲，就是牛仔褲的起源。例如：牛仔褲口袋角最容易被拉破，所以要用鉚釘或回針加固。",
         "In 1873 Levi Strauss and tailor Jacob Davis got a US patent for using copper rivets to strengthen pocket corners on work pants; this was the start of blue jeans. Example: pocket corners tear most easily, so they are reinforced with rivets or bartacks.",
         "ក្នុងឆ្នាំ ១៨៧៣ លោក Levi Strauss និងជាងកាត់ដេរ Jacob Davis ទទួលបានប៉ាតង់នៅអាមេរិក សម្រាប់ប្រើប៊ូឡុងស្ពាន់ពង្រឹងជ្រុងហោប៉ៅខោធ្វើការ នេះជាប្រភពនៃខោខូវប៊យ។ ឧទាហរណ៍៖ ជ្រុងហោប៉ៅងាយរហែកជាងគេ ដូច្នេះត្រូវពង្រឹងដោយប៊ូឡុង ឬដេរត្រឡប់។")),
    tf(T3("牛仔褲口袋角上的小金屬釘（鉚釘），是用來讓口袋更堅固的。", "The small metal rivets at the corners of jeans pockets are there to make the pockets stronger.", "ប៊ូឡុងដែកតូចៗនៅជ្រុងហោប៉ៅខោខូវប៊យ គឺដើម្បីធ្វើឱ្យហោប៉ៅរឹងមាំជាងមុន។"), true,
      T3("對。鉚釘是 Levi's 1873 年專利的重點，讓工人放工具也不容易把口袋扯破。例如：打鉚釘位置偏了，布會被撕裂或刮手，品檢要特別看。",
         "True. Rivets were the key point of Levi's 1873 patent, so workers could carry tools without tearing the pockets. Example: if a rivet is set off position, the fabric may tear or scratch the hand, so QC checks it carefully.",
         "ត្រូវ។ ប៊ូឡុងជាចំណុចសំខាន់នៃប៉ាតង់ Levi's ឆ្នាំ ១៨៧៣ ធ្វើឱ្យកម្មករដាក់ឧបករណ៍ក្នុងហោប៉ៅដោយមិនងាយរហែក។ ឧទាហរណ៍៖ បើបុកប៊ូឡុងខុសទីតាំង ក្រណាត់អាចរហែក ឬឆូតដៃ QC ត្រូវពិនិត្យឱ្យបានល្អ។")),
    mc(T3("Under Armour 1996 年在美國起家時，第一個主打產品是什麼？", "When Under Armour started in the USA in 1996, what was its first main product?", "ពេល Under Armour ចាប់ផ្តើមនៅអាមេរិកឆ្នាំ ១៩៩៦ តើផលិតផលចម្បងដំបូងគឺអ្វី?"),
      [T3("皮鞋", "Leather shoes", "ស្បែកជើងស្បែក"), T3("羊毛毛衣", "Wool sweaters", "អាវរងាររោមចៀម"), T3("雨衣", "Raincoats", "អាវភ្លៀង"), T3("穿在球衣裡、能排汗的貼身衣", "Tight shirts worn under uniforms that move sweat away", "អាវតឹងពាក់ក្រោមឯកសណ្ឋាន ដែលបញ្ចេញញើសបាន")], 3,
      T3("創辦人 Kevin Plank 以前是美式足球員，討厭棉 T 恤吸滿汗變重，就做了合成布料、能快速排汗的貼身衣。例如：做排汗衣要用指定的布料和縫線，換錯布就失去排汗功能。",
         "Founder Kevin Plank was an American football player who hated how cotton T-shirts got heavy with sweat, so he made a tight synthetic shirt that moves sweat away fast. Example: sweat-wicking shirts need the specified fabric and thread; the wrong fabric loses that function.",
         "ស្ថាបនិក Kevin Plank ធ្លាប់ជាកីឡាករបាល់ទាត់អាមេរិក គាត់មិនចូលចិត្តអាវយឺតកប្បាសដែលស្រូបញើសហើយធ្ងន់ ទើបគាត់ធ្វើអាវតឹងពីក្រណាត់សំយោគ ដែលបញ្ចេញញើសលឿន។ ឧទាហរណ៍៖ អាវបញ្ចេញញើសត្រូវប្រើក្រណាត់ និងអំបោះតាមការកំណត់ បើខុសក្រណាត់នឹងបាត់មុខងារនេះ។")),
    mc(T3("以瑜伽褲聞名的 Lululemon 來自哪一個國家？", "Lululemon, famous for yoga pants, comes from which country?", "Lululemon ដែលល្បីខាងខោយូហ្គា មកពីប្រទេសណា?"),
      [T3("加拿大", "Canada", "កាណាដា"), T3("美國", "USA", "សហរដ្ឋអាមេរិក"), T3("澳洲", "Australia", "អូស្ត្រាលី"), T3("英國", "UK", "ចក្រភពអង់គ្លេស")], 0,
      T3("Lululemon 1998 年在加拿大溫哥華創立，從瑜伽服開始，現在也做跑步和日常運動服。例如：瑜伽褲要彈性好、不透光，車縫時線跡也要有彈性，不然一拉就斷線。",
         "Lululemon was founded in Vancouver, Canada in 1998. It began with yoga wear and now also makes running and everyday sportswear. Example: yoga pants must stretch well and not be see-through, and the stitches must stretch too or they will snap.",
         "Lululemon បង្កើតឡើងនៅទីក្រុង Vancouver ប្រទេសកាណាដា ក្នុងឆ្នាំ ១៩៩៨ ចាប់ផ្តើមពីសម្លៀកបំពាក់យូហ្គា ឥឡូវធ្វើសម្លៀកបំពាក់រត់ និងកីឡាប្រចាំថ្ងៃផងដែរ។ ឧទាហរណ៍៖ ខោយូហ្គាត្រូវយឺតល្អ មិនថ្លា ហើយស្នាមដេរក៏ត្រូវយឺតដែរ បើមិនដូច្នោះទេ ទាញបន្តិចអំបោះដាច់។")),
    mc(T3("日本運動品牌 ASICS 的名字來自一句拉丁文，意思是？", "The Japanese sports brand ASICS takes its name from a Latin phrase. What does it mean?", "ម៉ាកកីឡាជប៉ុន ASICS យកឈ្មោះពីឃ្លាឡាតាំងមួយ។ តើវាមានន័យថាអ្វី?"),
      [T3("跑得更快", "Run faster", "រត់ឱ្យលឿនជាងមុន"), T3("健全的身體裡有健全的心靈", "A healthy mind in a healthy body", "ចិត្តល្អក្នុងរាងកាយមានសុខភាពល្អ"), T3("永遠勝利", "Victory forever", "ឈ្នះជារៀងរហូត"), T3("日本製造", "Made in Japan", "ផលិតនៅជប៉ុន")], 1,
      T3("ASICS 是「Anima Sana In Corpore Sano」的縮寫。創辦人鬼塚喜八郎 1949 年在日本神戶開始做運動鞋。例如：工廠推動做操和休息，也是在照顧「身體健康、心情才會好」。",
         "ASICS stands for 'Anima Sana In Corpore Sano'. Founder Kihachiro Onitsuka started making sports shoes in Kobe, Japan in 1949. Example: when a factory encourages stretching and breaks, it follows the same idea: a healthy body helps a healthy mind.",
         "ASICS គឺអក្សរកាត់នៃ «Anima Sana In Corpore Sano»។ ស្ថាបនិក Kihachiro Onitsuka ចាប់ផ្តើមធ្វើស្បែកជើងកីឡានៅទីក្រុង Kobe ប្រទេសជប៉ុន ក្នុងឆ្នាំ ១៩៤៩។ ឧទាហរណ៍៖ ពេលរោងចក្រលើកទឹកចិត្តឱ្យហាត់ប្រាណ និងសម្រាក គឺគំនិតដូចគ្នា៖ រាងកាយមានសុខភាពល្អ ជួយឱ្យចិត្តល្អ។")),
    mc(T3("UNIQLO 的 HEATTECH 系列主要是什麼衣服？", "What kind of clothing is UNIQLO's HEATTECH line?", "តើ HEATTECH របស់ UNIQLO ជាសម្លៀកបំពាក់ប្រភេទអ្វី?"),
      [T3("防水雨衣", "Waterproof raincoats", "អាវភ្លៀងការពារទឹក"), T3("正式西裝", "Formal suits", "ឈុតផ្លូវការ"), T3("保暖的貼身內衣", "Warm innerwear worn next to the skin", "អាវក្នុងកក់ក្តៅ ពាក់ជាប់ស្បែក"), T3("游泳衣", "Swimwear", "សម្លៀកបំពាក់ហែលទឹក")], 2,
      T3("HEATTECH 是 UNIQLO 的保暖內衣，用特殊纖維幫助保留身體熱氣，又薄又輕，適合冬天穿在裡面。例如：同一件衣服的功能來自布料，所以布料用錯，就算做工再好也不合格。",
         "HEATTECH is UNIQLO's warm innerwear. Special fibres help keep body heat in while staying thin and light, for wearing under clothes in winter. Example: a garment's function comes from its fabric, so with the wrong fabric it fails even if the sewing is perfect.",
         "HEATTECH ជាអាវក្នុងកក់ក្តៅរបស់ UNIQLO ប្រើសរសៃពិសេសជួយរក្សាកម្តៅរាងកាយ ស្តើង និងស្រាល សមនឹងពាក់ខាងក្នុងនៅរដូវរងារ។ ឧទាហរណ៍៖ មុខងាររបស់សម្លៀកបំពាក់មកពីក្រណាត់ ដូច្នេះបើប្រើក្រណាត់ខុស ទោះដេរល្អយ៉ាងណាក៏មិនជាប់ដែរ។")),
    mc(T3("ZARA、H&M 常被叫做「快時尚」，意思是？", "ZARA and H&M are often called 'fast fashion'. What does that mean?", "ZARA និង H&M តែងត្រូវគេហៅថា «ម៉ូដលឿន»។ តើមានន័យថាអ្វី?"),
      [T3("衣服只能穿很快就壞", "Clothes that break very quickly", "សម្លៀកបំពាក់ដែលខូចលឿនណាស់"), T3("只賣跑步衣服", "Only selling running clothes", "លក់តែសម្លៀកបំពាក់រត់"), T3("店員走路很快", "Shop staff who walk fast", "បុគ្គលិកហាងដើរលឿន"), T3("很快把新款式送到店裡，價格親民", "Getting new styles into shops very quickly at affordable prices", "នាំម៉ូដថ្មីចូលហាងយ៉ាងលឿន ក្នុងតម្លៃសមរម្យ")], 3,
      T3("快時尚的重點是速度：從設計到上架只要幾週，款式多、量小、更新快。例如：快時尚訂單常是「小量多款、交期短」，生產線換款要快，產前準備要做好。",
         "Fast fashion is about speed: from design to shop shelf in a few weeks, with many styles, small quantities and quick updates. Example: fast-fashion orders are often many styles in small quantities with short lead times, so lines must change styles fast and prepare well.",
         "ម៉ូដលឿនសំខាន់គឺល្បឿន៖ ពីការរចនាដល់ដាក់លក់ក្នុងហាងត្រឹមប៉ុន្មានសប្តាហ៍ ម៉ូដច្រើន បរិមាណតិច ផ្លាស់ប្តូរលឿន។ ឧទាហរណ៍៖ ការបញ្ជាទិញម៉ូដលឿនតែងជា «ម៉ូដច្រើន បរិមាណតិច ពេលដឹកជញ្ជូនខ្លី» ខ្សែផលិតត្រូវប្តូរម៉ូដលឿន និងរៀបចំមុនផលិតឱ្យបានល្អ។")),
    mc(T3("很多衣服上的「YKK」，是哪一種配件的品牌？", "The letters 'YKK' seen on many garments are the brand of which trim?", "អក្សរ «YKK» ដែលឃើញលើសម្លៀកបំពាក់ច្រើន ជាម៉ាករបស់គ្រឿងបន្លាស់អ្វី?"),
      [T3("拉鍊", "Zippers", "រ៉ូត"), T3("鈕扣", "Buttons", "ឡេវ"), T3("縫線", "Sewing thread", "អំបោះដេរ"), T3("吊牌", "Hangtags", "ស្លាកព្យួរ")], 0,
      T3("YKK 是 1934 年在日本東京創立的拉鍊公司，名字是日文公司名「吉田工業株式會社」的縮寫，字通常印在拉頭上。例如：客戶指定 YKK 拉鍊，倉庫發料和車工上拉鍊前都要核對拉頭上的字和顏色號。",
         "YKK is a zipper company founded in Tokyo, Japan in 1934; the name is short for its Japanese company name, Yoshida Kogyo Kabushikikaisha, and is usually stamped on the puller. Example: when the buyer specifies YKK, the warehouse and the sewer check the puller marking and colour code before use.",
         "YKK ជាក្រុមហ៊ុនរ៉ូតបង្កើតនៅទីក្រុងតូក្យូ ប្រទេសជប៉ុន ក្នុងឆ្នាំ ១៩៣៤ ឈ្មោះនេះជាអក្សរកាត់នៃឈ្មោះក្រុមហ៊ុនជប៉ុន Yoshida Kogyo Kabushikikaisha ហើយជាធម្មតាបោះលើក្បាលរ៉ូត។ ឧទាហរណ៍៖ ពេលអតិថិជនកំណត់រ៉ូត YKK ឃ្លាំង និងកម្មករដេរត្រូវផ្ទៀងផ្ទាត់អក្សរលើក្បាលរ៉ូត និងលេខពណ៌មុនប្រើ។")),
    tf(T3("YKK 是德國的拉鍊品牌。", "YKK is a German zipper brand.", "YKK ជាម៉ាករ៉ូតអាល្លឺម៉ង់។"), false,
      T3("錯。YKK 是日本品牌，1934 年在東京創立，現在在世界很多國家都有工廠。例如：同一個拉鍊品牌在不同國家生產，品質標準一樣，就像我們的衣服在柬埔寨做，也要符合客戶的全球標準。",
         "False. YKK is a Japanese brand founded in Tokyo in 1934 and now has factories in many countries. Example: the same zipper brand made in different countries keeps one quality standard, just as our garments made in Cambodia must meet the buyer's global standard.",
         "ខុស។ YKK ជាម៉ាកជប៉ុន បង្កើតនៅតូក្យូក្នុងឆ្នាំ ១៩៣៤ ឥឡូវមានរោងចក្រក្នុងប្រទេសជាច្រើន។ ឧទាហរណ៍៖ ម៉ាករ៉ូតតែមួយផលិតក្នុងប្រទេសផ្សេងៗ ប៉ុន្តែស្តង់ដារគុណភាពដូចគ្នា ដូចសម្លៀកបំពាក់យើងធ្វើនៅកម្ពុជា ក៏ត្រូវតាមស្តង់ដារពិភពលោករបស់អតិថិជនដែរ។")),
    mc(T3("Velcro（魔鬼氈）的發明靈感來自什麼？", "What gave the idea for Velcro (hook-and-loop tape)?", "តើអ្វីផ្តល់គំនិតបង្កើត Velcro (កាសែតទំពក់និងរង្វង់)?"),
      [T3("蜘蛛網", "A spider's web", "សំណាញ់ពីងពាង"), T3("黏在狗毛上的帶刺種子", "Prickly seeds stuck in a dog's fur", "គ្រាប់មានបន្លាជាប់រោមឆ្កែ"), T3("魚的鱗片", "Fish scales", "ស្រកាត្រី"), T3("鳥的羽毛", "Bird feathers", "រោមបក្សី")], 1,
      T3("瑞士工程師 George de Mestral 帶狗散步後，發現帶刺的種子黏在狗毛上，用放大鏡看到小鉤子鉤住毛圈，就發明了「鉤面＋毛面」的魔鬼氈。例如：車魔鬼氈時鉤面和毛面要放對位置，放反了客戶穿起來會刮皮膚。",
         "Swiss engineer George de Mestral found prickly seeds stuck in his dog's fur after a walk. Under a magnifier he saw tiny hooks catching loops, and invented hook-and-loop tape. Example: when sewing Velcro, put the hook side and loop side in the right places; reversed, the hook side may scratch the wearer's skin.",
         "វិស្វករស្វីស George de Mestral ឃើញគ្រាប់មានបន្លាជាប់រោមឆ្កែក្រោយដើរលេង។ ពេលមើលតាមកែវពង្រីក គាត់ឃើញទំពក់តូចៗតោងរង្វង់រោម ហើយបង្កើតកាសែតទំពក់និងរង្វង់។ ឧទាហរណ៍៖ ពេលដេរ Velcro ត្រូវដាក់ផ្នែកទំពក់ និងផ្នែករោមឱ្យត្រូវកន្លែង បើដាក់ច្រាស ផ្នែកទំពក់អាចឆូតស្បែកអ្នកពាក់។")),
    mc(T3("戶外衣服上常見的 GORE-TEX 標誌，代表這件衣服有什麼特點？", "The GORE-TEX label often seen on outdoor clothing means the garment has what feature?", "ស្លាក GORE-TEX ដែលឃើញញឹកញាប់លើសម្លៀកបំពាក់ក្រៅផ្ទះ មានន័យថាសម្លៀកបំពាក់នោះមានលក្ខណៈអ្វី?"),
      [T3("可以防火", "It is fireproof", "ការពារភ្លើង"), T3("會發光", "It glows in the dark", "បញ្ចេញពន្លឺនៅទីងងឹត"), T3("防水又透氣", "Waterproof but breathable", "ការពារទឹក ហើយខ្យល់ចេញចូលបាន"), T3("可以自己變色", "It changes colour by itself", "ប្តូរពណ៌ដោយខ្លួនឯង")], 2,
      T3("GORE-TEX 是美國 W. L. Gore 公司的薄膜，1969 年發明：雨水進不來，但汗氣可以排出去。例如：防水衣的車縫針孔會漏水，所以要再貼壓膠條，壓膠溫度和速度都要照標準。",
         "GORE-TEX is a membrane from the American company W. L. Gore, invented in 1969: rain cannot get in, but sweat vapour can get out. Example: needle holes in a waterproof jacket leak, so seams are sealed with tape, and the taping temperature and speed must follow the standard.",
         "GORE-TEX ជាស្រទាប់ស្តើងរបស់ក្រុមហ៊ុនអាមេរិក W. L. Gore បង្កើតក្នុងឆ្នាំ ១៩៦៩៖ ទឹកភ្លៀងចូលមិនបាន ប៉ុន្តែចំហាយញើសអាចចេញបាន។ ឧទាហរណ៍៖ រន្ធម្ជុលលើអាវការពារទឹកអាចលេចទឹក ដូច្នេះត្រូវបិទកាសែតលើថ្នេរ ហើយសីតុណ្ហភាព និងល្បឿនបិទកាសែតត្រូវតាមស្តង់ដារ។")),
    mc(T3("布料成分上寫的 LYCRA®（萊卡），是一種什麼纖維？", "LYCRA® listed in a fabric's content is what kind of fibre?", "LYCRA® ដែលសរសេរក្នុងសមាសធាតុក្រណាត់ ជាសរសៃប្រភេទអ្វី?"),
      [T3("天然羊毛", "Natural wool", "រោមចៀមធម្មជាតិ"), T3("防火纖維", "Fire-resistant fibre", "សរសៃការពារភ្លើង"), T3("100% 棉", "100% cotton", "កប្បាស ១០០%"), T3("很有彈性的彈性纖維（氨綸）", "A very stretchy elastane (spandex) fibre", "សរសៃយឺតខ្លាំង (elastane/spandex)")], 3,
      T3("LYCRA 是彈性纖維的品牌名，1958 年由美國杜邦公司的化學家發明，可以拉長很多又彈回原狀。例如：含 LYCRA 的布料裁剪前常要「鬆布」靜置，不然裁好後會縮，尺寸就不準。",
         "LYCRA is a brand name for elastane, invented in 1958 by a chemist at the American company DuPont; it stretches a lot and springs back. Example: fabric with LYCRA often needs relaxing before cutting, or the cut panels shrink and the size is off.",
         "LYCRA ជាឈ្មោះម៉ាកនៃសរសៃយឺត បង្កើតក្នុងឆ្នាំ ១៩៥៨ ដោយអ្នកគីមីវិទ្យានៅក្រុមហ៊ុនអាមេរិក DuPont វាលាតបានវែង ហើយរួញមកវិញ។ ឧទាហរណ៍៖ ក្រណាត់មាន LYCRA ជាញឹកញាប់ត្រូវទុកឱ្យធូរ (relax) មុនកាត់ បើមិនដូច្នោះទេ បន្ទះកាត់រួច នឹងរួញ ហើយទំហំខុស។")),
    mc(T3("運動用品店 Decathlon（迪卡儂）來自哪一個國家？", "The sports store Decathlon comes from which country?", "ហាងសម្ភារៈកីឡា Decathlon មកពីប្រទេសណា?"),
      [T3("法國", "France", "បារាំង"), T3("德國", "Germany", "អាល្លឺម៉ង់"), T3("西班牙", "Spain", "អេស្ប៉ាញ"), T3("比利時", "Belgium", "បែលហ្ស៊ិក")], 0,
      T3("Decathlon 1976 年在法國北部里爾（Lille）附近開第一家店，賣很多自有品牌的運動用品。例如：自有品牌的意思是店家自己設計、交給工廠生產，再用自己的牌子賣。",
         "Decathlon opened its first store near Lille in northern France in 1976 and sells many of its own sports brands. Example: an own brand means the retailer designs the product, has factories make it, and sells it under its own name.",
         "Decathlon បើកហាងដំបូងនៅជិតទីក្រុង Lille ភាគខាងជើងប្រទេសបារាំង ក្នុងឆ្នាំ ១៩៧៦ ហើយលក់សម្ភារៈកីឡាម៉ាកផ្ទាល់ខ្លួនច្រើន។ ឧទាហរណ៍៖ ម៉ាកផ្ទាល់ខ្លួនមានន័យថា ហាងរចនាផលិតផលខ្លួនឯង ឱ្យរោងចក្រផលិត ហើយលក់ក្រោមឈ្មោះខ្លួន។")),
    mc(T3("New Balance 1906 年在美國波士頓起家時，最早做什麼？", "When New Balance started in Boston, USA in 1906, what did it first make?", "ពេល New Balance ចាប់ផ្តើមនៅ Boston សហរដ្ឋអាមេរិក ឆ្នាំ ១៩០៦ តើវាធ្វើអ្វីមុនគេ?"),
      [T3("自行車", "Bicycles", "កង់"), T3("鞋子的足弓支撐墊", "Arch supports for shoes", "ទ្រនាប់ទ្រក្រអៅជើងសម្រាប់ស្បែកជើង"), T3("襪子", "Socks", "ស្រោមជើង"), T3("收音機", "Radios", "វិទ្យុ")], 1,
      T3("New Balance 最早做足弓支撐墊，幫整天站著工作的人減輕腳痛，後來才做跑鞋。名字的意思就是讓腳得到「新的平衡」。例如：工廠站立作業的人，一雙支撐好的鞋也能減少疲勞。",
         "New Balance first made arch supports to ease foot pain for people who stood all day at work, and only later made running shoes; the name means giving feet a 'new balance'. Example: for standing jobs in a factory, well-supported shoes also reduce tiredness.",
         "New Balance ដំបូងធ្វើទ្រនាប់ទ្រក្រអៅជើង ដើម្បីបន្ថយការឈឺជើងសម្រាប់អ្នកឈរធ្វើការពេញមួយថ្ងៃ ក្រោយមកទើបធ្វើស្បែកជើងរត់ ឈ្មោះនេះមានន័យថាផ្តល់ «តុល្យភាពថ្មី» ដល់ជើង។ ឧទាហរណ៍៖ សម្រាប់ការងារឈរក្នុងរោងចក្រ ស្បែកជើងទ្រល្អក៏ជួយកាត់បន្ថយការហត់នឿយដែរ។")),
    tf(T3("帆布鞋品牌 Converse 現在屬於 Nike 公司。", "The canvas-shoe brand Converse is now owned by Nike.", "ម៉ាកស្បែកជើងក្រណាត់ Converse ឥឡូវជាកម្មសិទ្ធិរបស់ Nike។"), true,
      T3("對。Nike 在 2003 年買下 Converse，它最有名的是 Chuck Taylor All Star 帆布鞋。例如：一家大公司底下可以有好幾個品牌，訂單上的品牌名不一定等於集團名。",
         "True. Nike bought Converse in 2003; its best-known shoe is the Chuck Taylor All Star canvas sneaker. Example: one big company can own several brands, so the brand on an order is not always the group's name.",
         "ត្រូវ។ Nike បានទិញ Converse ក្នុងឆ្នាំ ២០០៣ ស្បែកជើងល្បីបំផុតរបស់វាគឺ Chuck Taylor All Star ធ្វើពីក្រណាត់។ ឧទាហរណ៍៖ ក្រុមហ៊ុនធំមួយអាចមានម៉ាកច្រើន ដូច្នេះឈ្មោះម៉ាកលើការបញ្ជាទិញ មិនមែនតែងតែជាឈ្មោះក្រុមហ៊ុនមេទេ។")),
    mc(T3("Toyota（豐田）集團最早是靠什麼機器起家的？", "Toyota's group of companies first started with what kind of machine?", "ក្រុមហ៊ុន Toyota ដំបូងចាប់ផ្តើមពីម៉ាស៊ីនប្រភេទអ្វី?"),
      [T3("機車", "Motorcycles", "ម៉ូតូ"), T3("船", "Ships", "កប៉ាល់"), T3("自動織布機", "Automatic weaving looms", "ម៉ាស៊ីនត្បាញស្វ័យប្រវត្តិ"), T3("收音機", "Radios", "វិទ្យុ")], 2,
      T3("豐田佐吉發明的自動織布機，紗線一斷就自動停機，這就是精實的「自働化」（Jidoka）。後來織機公司的汽車部門在 1937 年獨立成 Toyota 汽車。例如：車縫機斷線就停下來處理，不要繼續車，就是同樣的道理。",
         "Sakichi Toyoda invented an automatic loom that stopped by itself when a thread broke; this is the lean idea of Jidoka. The loom company's car department became Toyota Motor in 1937. Example: when your sewing thread breaks, stop and fix it instead of sewing on; it is the same idea.",
         "លោក Sakichi Toyoda បង្កើតម៉ាស៊ីនត្បាញស្វ័យប្រវត្តិ ដែលឈប់ដោយខ្លួនឯងពេលអំបោះដាច់ នេះជាគំនិត Jidoka ក្នុងផលិតកម្មស្លីម។ ផ្នែករថយន្តរបស់ក្រុមហ៊ុនម៉ាស៊ីនត្បាញ បានក្លាយជា Toyota Motor ក្នុងឆ្នាំ ១៩៣៧។ ឧទាហរណ៍៖ ពេលអំបោះដេរដាច់ ត្រូវឈប់ជួសជុល កុំដេរបន្ត គឺគំនិតដូចគ្នា។")),
    tf(T3("Lexus（凌志）是 Toyota 推出的豪華汽車品牌。", "Lexus is a luxury car brand launched by Toyota.", "Lexus ជាម៉ាករថយន្តប្រណីតដែល Toyota បានបង្កើត។"), true,
      T3("對。Toyota 在 1989 年推出 Lexus，專門做高級車。例如：一家公司可以用不同品牌賣給不同客人，就像服裝集團有平價和高價兩條品牌線。",
         "True. Toyota launched Lexus in 1989 for premium cars. Example: one company can sell to different customers through different brands, like a clothing group with a value line and a premium line.",
         "ត្រូវ។ Toyota បានបង្កើត Lexus ក្នុងឆ្នាំ ១៩៨៩ សម្រាប់រថយន្តលំដាប់ខ្ពស់។ ឧទាហរណ៍៖ ក្រុមហ៊ុនមួយអាចលក់ឱ្យអតិថិជនផ្សេងគ្នាតាមម៉ាកផ្សេងគ្នា ដូចក្រុមសម្លៀកបំពាក់ដែលមានម៉ាកតម្លៃថោក និងម៉ាកតម្លៃខ្ពស់។")),
    mc(T3("Honda（本田）是誰創立的？", "Who founded Honda?", "តើនរណាជាអ្នកបង្កើត Honda?"),
      [T3("豐田喜一郎", "Kiichiro Toyoda", "Kiichiro Toyoda"), T3("盛田昭夫", "Akio Morita", "Akio Morita"), T3("松下幸之助", "Konosuke Matsushita", "Konosuke Matsushita"), T3("本田宗一郎", "Soichiro Honda", "Soichiro Honda")], 3,
      T3("本田宗一郎 1948 年在日本創立 Honda，從機車開始，現在也做汽車。在柬埔寨路上很常看到 Honda 機車。例如：品牌常用創辦人的姓氏命名，像 Honda、Toyota（豐田）都是。",
         "Soichiro Honda founded Honda in Japan in 1948. It began with motorcycles and now also makes cars; Honda motorbikes are everywhere on Cambodian roads. Example: brands are often named after the founder's family name, like Honda and Toyota (from Toyoda).",
         "លោក Soichiro Honda បង្កើត Honda នៅប្រទេសជប៉ុន ក្នុងឆ្នាំ ១៩៤៨ ចាប់ផ្តើមពីម៉ូតូ ឥឡូវធ្វើរថយន្តផងដែរ។ ម៉ូតូ Honda ឃើញច្រើនណាស់លើផ្លូវនៅកម្ពុជា។ ឧទាហរណ៍៖ ម៉ាកតែងដាក់ឈ្មោះតាមនាមត្រកូលស្ថាបនិក ដូចជា Honda និង Toyota (មកពី Toyoda)។")),
    mc(T3("Mercedes-Benz（賓士）標誌的「三叉星」，三個角代表什麼？", "What do the three points of the Mercedes-Benz star stand for?", "ចុងទាំងបីនៃផ្កាយ Mercedes-Benz តំណាងឱ្យអ្វី?"),
      [T3("陸地、海上、天空", "Land, sea and air", "ដី សមុទ្រ និងអាកាស"), T3("三位創辦人", "Three founders", "ស្ថាបនិកបីនាក់"), T3("三個工廠", "Three factories", "រោងចក្របី"), T3("紅、白、藍三色", "Red, white and blue", "ពណ៌ក្រហម ស ខៀវ")], 0,
      T3("德國的 Mercedes-Benz 三叉星代表引擎要用在陸地、海上和天空。例如：一個簡單的標誌可以說出公司的大目標，我們工廠的標語也一樣，要讓每個人一看就懂。",
         "The three-pointed star of Germany's Mercedes-Benz stands for engines on land, at sea and in the air. Example: a simple logo can tell a company's big goal; our factory's slogans should also be clear at a glance.",
         "ផ្កាយបីជ្រុងរបស់ Mercedes-Benz ប្រទេសអាល្លឺម៉ង់ តំណាងឱ្យម៉ាស៊ីនប្រើលើដី លើសមុទ្រ និងលើអាកាស។ ឧទាហរណ៍៖ និមិត្តសញ្ញាសាមញ្ញមួយអាចប្រាប់គោលដៅធំរបស់ក្រុមហ៊ុន ពាក្យស្លោករបស់រោងចក្រយើងក៏ដូច្នោះដែរ ត្រូវឱ្យមើលម្តងយល់ភ្លាម។")),
    mc(T3("汽車品牌 BMW 是什麼的縮寫？", "What does the car brand name BMW stand for?", "ម៉ាករថយន្ត BMW ជាអក្សរកាត់នៃអ្វី?"),
      [T3("英國汽車工廠", "British Motor Works", "រោងចក្រម៉ូទ័រអង់គ្លេស"), T3("巴伐利亞發動機製造廠", "Bavarian Motor Works", "រោងចក្រម៉ាស៊ីនបាវ៉ារៀ"), T3("最好的機器世界", "Best Machine World", "ពិភពម៉ាស៊ីនល្អបំផុត"), T3("柏林汽車工坊", "Berlin Motor Workshop", "រោងជាងម៉ូទ័របែរឡាំង")], 1,
      T3("BMW 是德文 Bayerische Motoren Werke（巴伐利亞發動機製造廠）的縮寫，總部在德國慕尼黑，最早做飛機引擎。例如：很多縮寫背後都有完整名字，看懂縮寫，訂單上的字就不會搞錯。",
         "BMW is short for the German Bayerische Motoren Werke (Bavarian Motor Works), based in Munich, Germany; it first made aircraft engines. Example: many abbreviations hide a full name; knowing them helps you read order documents correctly.",
         "BMW ជាអក្សរកាត់នៃពាក្យអាល្លឺម៉ង់ Bayerische Motoren Werke (រោងចក្រម៉ាស៊ីនបាវ៉ារៀ) មានទីស្នាក់ការនៅ Munich ប្រទេសអាល្លឺម៉ង់ ដំបូងធ្វើម៉ាស៊ីនយន្តហោះ។ ឧទាហរណ៍៖ អក្សរកាត់ជាច្រើនមានឈ្មោះពេញនៅពីក្រោយ បើយល់វា នឹងអានឯកសារបញ្ជាទិញបានត្រឹមត្រូវ។")),
    tf(T3("Hyundai（現代）是日本的汽車品牌。", "Hyundai is a Japanese car brand.", "Hyundai ជាម៉ាករថយន្តជប៉ុន។"), false,
      T3("錯。Hyundai 是南韓品牌，和 Kia 一樣都來自韓國；日本品牌是 Toyota、Honda 等。例如：分清品牌的國家，有助於看懂不同客戶的語言和文件習慣。",
         "False. Hyundai is a South Korean brand, like Kia; Japanese brands include Toyota and Honda. Example: knowing each brand's country helps you understand different buyers' languages and paperwork habits.",
         "ខុស។ Hyundai ជាម៉ាកកូរ៉េខាងត្បូង ដូច Kia ដែរ ម៉ាកជប៉ុនគឺ Toyota, Honda ជាដើម។ ឧទាហរណ៍៖ ការដឹងថាម៉ាកនីមួយៗមកពីប្រទេសណា ជួយឱ្យយល់ភាសា និងទម្លាប់ឯកសាររបស់អតិថិជនផ្សេងៗ។")),
    mc(T3("1913 年 Ford（福特）汽車發明了什麼，大大加快了生產速度？", "In 1913, what did Ford introduce that greatly sped up production?", "ក្នុងឆ្នាំ ១៩១៣ Ford បានដាក់ឱ្យប្រើអ្វី ដែលធ្វើឱ្យការផលិតលឿនខ្លាំង?"),
      [T3("電動車", "The electric car", "រថយន្តអគ្គិសនី"), T3("安全帶", "The seat belt", "ខ្សែក្រវាត់សុវត្ថិភាព"), T3("移動式組裝生產線", "The moving assembly line", "ខ្សែដំឡើងដែលរំកិល"), T3("汽車收音機", "The car radio", "វិទ្យុរថយន្ត")], 2,
      T3("Henry Ford 在美國工廠讓車身在輸送線上移動，工人站在固定位置做同一個工序，組裝一台 Model T 從 12 小時以上縮短到大約 1.5 小時。例如：成衣廠的流水線也是一樣，每人負責一個工序，平衡好才不會堆貨。",
         "Henry Ford had car bodies move along a line while each worker stayed at one station doing one task; building a Model T fell from over 12 hours to about 1.5 hours. Example: a garment sewing line works the same way, one operation per person, and it must be balanced to avoid piles of WIP.",
         "លោក Henry Ford ធ្វើឱ្យតួរថយន្តរំកិលតាមខ្សែ ហើយកម្មករម្នាក់ៗឈរនៅកន្លែងមួយធ្វើការងារមួយ ការដំឡើង Model T មួយគ្រឿងថយពីជាង ១២ ម៉ោង មកប្រហែល ១,៥ ម៉ោង។ ឧទាហរណ៍៖ ខ្សែដេរក្នុងរោងចក្រកាត់ដេរក៏ដូចគ្នា ម្នាក់ធ្វើមួយដំណាក់កាល ហើយត្រូវមានតុល្យភាព ដើម្បីកុំឱ្យទំនិញគរ។")),
    mc(T3("德國汽車品牌 Volkswagen（福斯）的名字是什麼意思？", "What does the German car brand name Volkswagen mean?", "ឈ្មោះម៉ាករថយន្តអាល្លឺម៉ង់ Volkswagen មានន័យថាអ្វី?"),
      [T3("快速的車", "Fast car", "រថយន្តលឿន"), T3("國王的車", "King's car", "រថយន្តស្តេច"), T3("黃金的車", "Golden car", "រថយន្តមាស"), T3("人民的車", "People's car", "រថយន្តប្រជាជន")], 3,
      T3("Volkswagen 在德文中就是「人民的車」，意思是讓一般家庭也買得起的車。例如：好的品牌名字直接說出它要服務誰。",
         "In German, Volkswagen means 'people's car': a car ordinary families can afford. Example: a good brand name says directly who it serves.",
         "ក្នុងភាសាអាល្លឺម៉ង់ Volkswagen មានន័យថា «រថយន្តប្រជាជន» គឺរថយន្តដែលគ្រួសារធម្មតាអាចទិញបាន។ ឧទាហរណ៍៖ ឈ្មោះម៉ាកល្អប្រាប់ត្រង់ៗថាវាបម្រើនរណា។")),
    mc(T3("日本 Sony（索尼）在 1979 年推出、讓人可以邊走邊聽音樂的產品叫什麼？", "What Sony product from 1979 let people listen to music while walking?", "តើផលិតផល Sony ឆ្នាំ ១៩៧៩ ដែលអាចឱ្យមនុស្សស្តាប់តន្ត្រីទាំងដើរ ហៅថាអ្វី?"),
      [T3("Walkman 隨身聽", "Walkman", "Walkman"), T3("PlayStation 遊戲機", "PlayStation", "PlayStation"), T3("智慧型手機", "Smartphone", "ស្មាតហ្វូន"), T3("彩色電視", "Colour TV", "ទូរទស្សន៍ពណ៌")], 0,
      T3("Sony 1946 年在日本東京由井深大和盛田昭夫創立，1979 年的 Walkman 是可以帶著走的卡帶播放機，改變了人們聽音樂的方式。例如：把大東西做小、做輕，本身就是一種創新，工廠裡把工具改小改輕也是。",
         "Masaru Ibuka and Akio Morita founded Sony in Tokyo, Japan in 1946. The 1979 Walkman was a portable cassette player that changed how people listen to music. Example: making something smaller and lighter is itself innovation, like making a factory tool smaller and easier to hold.",
         "លោក Masaru Ibuka និងលោក Akio Morita បង្កើត Sony នៅតូក្យូ ប្រទេសជប៉ុន ក្នុងឆ្នាំ ១៩៤៦។ Walkman ឆ្នាំ ១៩៧៩ ជាម៉ាស៊ីនចាក់កាសែតយួរដៃ ដែលផ្លាស់ប្តូររបៀបស្តាប់តន្ត្រីរបស់មនុស្ស។ ឧទាហរណ៍៖ ការធ្វើរបស់ធំឱ្យតូច និងស្រាល ក៏ជាការច្នៃប្រឌិតដែរ ដូចការកែឧបករណ៍ក្នុងរោងចក្រឱ្យតូច ងាយកាន់។")),
    mc(T3("日本 Panasonic（國際牌）的創辦人是誰？", "Who founded Japan's Panasonic?", "តើនរណាជាអ្នកបង្កើត Panasonic របស់ជប៉ុន?"),
      [T3("本田宗一郎", "Soichiro Honda", "Soichiro Honda"), T3("松下幸之助", "Konosuke Matsushita", "Konosuke Matsushita"), T3("豐田佐吉", "Sakichi Toyoda", "Sakichi Toyoda"), T3("井深大", "Masaru Ibuka", "Masaru Ibuka")], 1,
      T3("松下幸之助 1918 年在日本大阪從做電燈插座開始創業，後來成為 Panasonic。他很重視「先培養人，再做產品」。例如：新人訓練做得好，品質和效率自然跟著好。",
         "Konosuke Matsushita started the business in Osaka, Japan in 1918 by making electric plugs and sockets; it became Panasonic. He stressed 'develop people before making products'. Example: good training for new workers brings better quality and efficiency.",
         "លោក Konosuke Matsushita ចាប់ផ្តើមអាជីវកម្មនៅ Osaka ប្រទេសជប៉ុន ក្នុងឆ្នាំ ១៩១៨ ដោយធ្វើដុយ និងព្រីភ្លើង ក្រោយមកក្លាយជា Panasonic។ គាត់សង្កត់ធ្ងន់ថា «អភិវឌ្ឍមនុស្សមុនធ្វើផលិតផល»។ ឧទាហរណ៍៖ បើបណ្តុះបណ្តាលបុគ្គលិកថ្មីបានល្អ គុណភាព និងប្រសិទ្ធភាពក៏ល្អតាម។")),
    mc(T3("電腦品牌 Acer（宏碁）來自哪裡？", "Where does the computer brand Acer come from?", "ម៉ាកកុំព្យូទ័រ Acer មកពីណា?"),
      [T3("南韓", "South Korea", "កូរ៉េខាងត្បូង"), T3("日本", "Japan", "ជប៉ុន"), T3("台灣", "Taiwan", "តៃវ៉ាន់"), T3("新加坡", "Singapore", "សិង្ហបុរី")], 2,
      T3("Acer 1976 年由施振榮和夥伴在台灣創立，做筆電、桌機和螢幕。例如：工廠辦公室用的電腦，很多就是台灣品牌，例如 Acer 和 ASUS。",
         "Stan Shih and partners founded Acer in Taiwan in 1976; it makes laptops, desktops and monitors. Example: many computers in factory offices are Taiwanese brands such as Acer and ASUS.",
         "លោក Stan Shih និងដៃគូបានបង្កើត Acer នៅតៃវ៉ាន់ ក្នុងឆ្នាំ ១៩៧៦ ផលិតកុំព្យូទ័រយួរដៃ កុំព្យូទ័រលើតុ និងអេក្រង់។ ឧទាហរណ៍៖ កុំព្យូទ័រជាច្រើនក្នុងការិយាល័យរោងចក្រ ជាម៉ាកតៃវ៉ាន់ ដូចជា Acer និង ASUS។")),
    mc(T3("台灣電腦品牌 ASUS（華碩）的名字來自哪一個字？", "The name of Taiwan's computer brand ASUS comes from which word?", "ឈ្មោះម៉ាកកុំព្យូទ័រតៃវ៉ាន់ ASUS មកពីពាក្យណា?"),
      [T3("Asia（亞洲）", "Asia", "Asia (អាស៊ី)"), T3("Australia（澳洲）", "Australia", "Australia (អូស្ត្រាលី)"), T3("USA（美國）", "USA", "USA (អាមេរិក)"), T3("Pegasus（希臘神話的飛馬）", "Pegasus, the winged horse of Greek myth", "Pegasus (សេះមានស្លាបក្នុងរឿងព្រេងក្រិក)")], 3,
      T3("ASUS 1989 年在台北創立，名字取自 Pegasus 的後四個字母，代表飛馬的智慧和創意。例如：品牌名字背後的故事，可以幫員工和客人記住它。",
         "ASUS was founded in Taipei in 1989; its name comes from the last letters of Pegasus, standing for the winged horse's wisdom and creativity. Example: a story behind a brand name helps staff and customers remember it.",
         "ASUS បង្កើតឡើងនៅ Taipei ក្នុងឆ្នាំ ១៩៨៩ ឈ្មោះនេះយកពីអក្សរចុងក្រោយនៃ Pegasus តំណាងប្រាជ្ញា និងការច្នៃប្រឌិតរបស់សេះមានស្លាប។ ឧទាហរណ៍៖ រឿងនៅពីក្រោយឈ្មោះម៉ាក ជួយឱ្យបុគ្គលិក និងអតិថិជនចាំវាបាន។")),
    mc(T3("台灣品牌 Giant（捷安特）主要生產什麼？", "What does the Taiwanese brand Giant mainly make?", "តើម៉ាកតៃវ៉ាន់ Giant ផលិតអ្វីជាចម្បង?"),
      [T3("自行車", "Bicycles", "កង់"), T3("手機", "Mobile phones", "ទូរស័ព្ទដៃ"), T3("運動鞋", "Sports shoes", "ស្បែកជើងកីឡា"), T3("飲料", "Drinks", "ភេសជ្ជៈ")], 0,
      T3("Giant 1972 年由劉金標在台灣台中創立，一開始幫外國品牌代工做自行車，後來建立自己的品牌。例如：成衣廠也常幫品牌代工（OEM），把品質和交期做好，就是我們的競爭力。",
         "King Liu founded Giant in Taichung, Taiwan in 1972. It began by making bicycles for foreign brands, then built its own brand. Example: garment factories also make goods for brands (OEM); good quality and on-time delivery are our strength.",
         "លោក King Liu បង្កើត Giant នៅ Taichung ប្រទេសតៃវ៉ាន់ ក្នុងឆ្នាំ ១៩៧២ ដំបូងផលិតកង់ឱ្យម៉ាកបរទេស ក្រោយមកបង្កើតម៉ាកផ្ទាល់ខ្លួន។ ឧទាហរណ៍៖ រោងចក្រកាត់ដេរក៏តែងផលិតឱ្យម៉ាក (OEM) ដែរ គុណភាពល្អ និងដឹកជញ្ជូនទាន់ពេល គឺជាកម្លាំងរបស់យើង។")),
    mc(T3("Apple（蘋果）公司的標誌長什麼樣子？", "What does the Apple company logo look like?", "និមិត្តសញ្ញាក្រុមហ៊ុន Apple មានរាងដូចម្តេច?"),
      [T3("一顆完整的橘子", "A whole orange", "ក្រូចមួយផ្លែពេញ"), T3("被咬了一口的蘋果", "An apple with a bite taken out", "ផ្លែប៉ោមដែលគេខាំមួយមាត់"), T3("一片綠葉", "A green leaf", "ស្លឹកឈើពណ៌បៃតង"), T3("一顆紅色星星", "A red star", "ផ្កាយក្រហមមួយ")], 1,
      T3("Apple 1976 年在美國由 Steve Jobs、Steve Wozniak 等人創立，標誌是被咬一口的蘋果，簡單好認。例如：好的標誌不管印大印小都看得清楚，我們的吊牌印刷也要清楚、不糊。",
         "Steve Jobs, Steve Wozniak and a partner founded Apple in the USA in 1976. Its logo, an apple with a bite out, is simple and easy to recognise. Example: a good logo is clear at any size; our tag printing must also be sharp, never blurred.",
         "Apple បង្កើតឡើងនៅសហរដ្ឋអាមេរិក ក្នុងឆ្នាំ ១៩៧៦ ដោយ Steve Jobs, Steve Wozniak និងដៃគូ។ និមិត្តសញ្ញាផ្លែប៉ោមខាំមួយមាត់ សាមញ្ញ ងាយស្គាល់។ ឧទាហរណ៍៖ និមិត្តសញ្ញាល្អ ឃើញច្បាស់ទោះបោះពុម្ពធំ ឬតូច ការបោះពុម្ពស្លាករបស់យើងក៏ត្រូវច្បាស់ មិនព្រិលដែរ។")),
    mc(T3("Google 這個名字來自數學的 googol，googol 是指？", "The name Google comes from the maths word 'googol'. What is a googol?", "ឈ្មោះ Google មកពីពាក្យគណិតវិទ្យា «googol»។ តើ googol ជាអ្វី?"),
      [T3("1 後面 10 個 0", "1 followed by 10 zeros", "លេខ ១ តាមដោយលេខ ០ ចំនួន ១០"), T3("一百萬", "One million", "មួយលាន"), T3("1 後面 100 個 0", "1 followed by 100 zeros", "លេខ ១ តាមដោយលេខ ០ ចំនួន ១០០"), T3("圓周率 π", "The number pi (π)", "លេខ pi (π)")], 2,
      T3("googol 是 1 後面加 100 個 0，Google 1998 年在美國創立時用它表示「要整理世界上非常大量的資訊」。例如：資料很多時更要分類整理，像倉庫料號清楚，找料才快。",
         "A googol is 1 followed by 100 zeros. Google, founded in the USA in 1998, used it to show its aim to organise a huge amount of the world's information. Example: the more data you have, the more you need to sort it, like clear item codes in a warehouse make materials quick to find.",
         "googol គឺលេខ ១ តាមដោយលេខ ០ ចំនួន ១០០។ Google ដែលបង្កើតនៅសហរដ្ឋអាមេរិកក្នុងឆ្នាំ ១៩៩៨ ប្រើពាក្យនេះបង្ហាញគោលដៅរៀបចំព័ត៌មានដ៏ច្រើនលើសលប់របស់ពិភពលោក។ ឧទាហរណ៍៖ ទិន្នន័យកាន់តែច្រើន កាន់តែត្រូវចាត់ថ្នាក់ ដូចលេខកូដសម្ភារៈច្បាស់ក្នុងឃ្លាំង ធ្វើឱ្យរកឃើញលឿន។")),
    mc(T3("Coca-Cola（可口可樂）是 1886 年由哪一種職業的人在美國發明的？", "Coca-Cola was invented in the USA in 1886 by a person with which job?", "Coca-Cola ត្រូវបានបង្កើតនៅសហរដ្ឋអាមេរិក ក្នុងឆ្នាំ ១៨៨៦ ដោយមនុស្សមានមុខរបរអ្វី?"),
      [T3("廚師", "A chef", "ចុងភៅ"), T3("農夫", "A farmer", "កសិករ"), T3("老師", "A teacher", "គ្រូបង្រៀន"), T3("藥劑師", "A pharmacist", "ឱសថការី")], 3,
      T3("藥劑師 John Pemberton 在美國亞特蘭大調出這種飲料，最早在藥房裡一杯一杯賣。例如：一個小小的配方，靠穩定的品質和好的品牌，可以賣到全世界。",
         "Pharmacist John Pemberton created the drink in Atlanta, USA, and it was first sold by the glass in a pharmacy. Example: one small recipe, with steady quality and a strong brand, can sell all over the world.",
         "ឱសថការី John Pemberton បានលាយភេសជ្ជៈនេះនៅទីក្រុង Atlanta សហរដ្ឋអាមេរិក ហើយដំបូងលក់ជាកែវៗក្នុងឱសថស្ថាន។ ឧទាហរណ៍៖ រូបមន្តតូចមួយ បើមានគុណភាពថេរ និងម៉ាកល្អ អាចលក់បានទូទាំងពិភពលោក។")),
    mc(T3("Starbucks（星巴克）綠色圓形標誌上畫的是什麼？", "What is shown on Starbucks's round green logo?", "តើនៅលើនិមិត្តសញ្ញាពណ៌បៃតងរាងមូលរបស់ Starbucks មានរូបអ្វី?"),
      [T3("雙尾美人魚（海妖 Siren）", "A twin-tailed mermaid (siren)", "នាងមច្ឆាកន្ទុយពីរ (Siren)"), T3("一顆咖啡豆", "A coffee bean", "គ្រាប់កាហ្វេមួយ"), T3("一顆星星", "A star", "ផ្កាយមួយ"), T3("一艘帆船", "A sailing ship", "កប៉ាល់ក្តោង")], 0,
      T3("Starbucks 1971 年在美國西雅圖開第一家店，標誌是傳說中的雙尾海妖，和海港城市、海上運來的咖啡有關。例如：看標誌就要能認出品牌，所以客戶的標誌顏色和形狀都不能印錯。",
         "Starbucks opened its first store in Seattle, USA in 1971. Its logo is a twin-tailed siren from sea legends, linked to the port city and coffee carried by sea. Example: people recognise a brand by its logo, so a buyer's logo colour and shape must never be printed wrong.",
         "Starbucks បើកហាងដំបូងនៅ Seattle សហរដ្ឋអាមេរិក ក្នុងឆ្នាំ ១៩៧១។ និមិត្តសញ្ញារបស់វាជា Siren កន្ទុយពីរក្នុងរឿងព្រេងសមុទ្រ ទាក់ទងនឹងទីក្រុងកំពង់ផែ និងកាហ្វេដែលដឹកតាមសមុទ្រ។ ឧទាហរណ៍៖ មនុស្សស្គាល់ម៉ាកតាមនិមិត្តសញ្ញា ដូច្នេះពណ៌ និងរាងនិមិត្តសញ្ញារបស់អតិថិជន មិនត្រូវបោះពុម្ពខុសឡើយ។")),
    mc(T3("食品公司 Nestlé（雀巢）來自哪一個國家？", "The food company Nestlé comes from which country?", "ក្រុមហ៊ុនម្ហូបអាហារ Nestlé មកពីប្រទេសណា?"),
      [T3("荷蘭", "Netherlands", "ហូឡង់"), T3("瑞士", "Switzerland", "ស្វីស"), T3("法國", "France", "បារាំង"), T3("美國", "USA", "សហរដ្ឋអាមេរិក")], 1,
      T3("Henri Nestlé 1866 年在瑞士創業，最早做給嬰兒吃的穀物奶粉。標誌是鳥巢裡的鳥，因為 Nestlé 在他家鄉方言中是「小鳥巢」的意思。例如：Nescafé 和 Milo 都是雀巢的品牌。",
         "Henri Nestlé started the business in Switzerland in 1866, first making infant cereal. The logo shows birds in a nest because 'Nestlé' means 'little nest' in his home dialect. Example: Nescafé and Milo are both Nestlé brands.",
         "លោក Henri Nestlé ចាប់ផ្តើមអាជីវកម្មនៅប្រទេសស្វីស ក្នុងឆ្នាំ ១៨៦៦ ដំបូងធ្វើម្សៅធញ្ញជាតិសម្រាប់ទារក។ និមិត្តសញ្ញាមានរូបសត្វស្លាបក្នុងសំបុក ព្រោះ «Nestlé» មានន័យថា «សំបុកតូច» ក្នុងគ្រាមភាសាស្រុកកំណើតគាត់។ ឧទាហរណ៍៖ Nescafé និង Milo សុទ្ធតែជាម៉ាករបស់ Nestlé។")),
    mc(T3("積木品牌 LEGO（樂高）的名字是什麼意思？", "What does the toy-brick brand name LEGO mean?", "ឈ្មោះម៉ាកប្លុកលេង LEGO មានន័យថាអ្វី?"),
      [T3("堆得很高", "Build it high", "តម្រៀបឱ្យខ្ពស់"), T3("小小的磚", "Little brick", "ឥដ្ឋតូច"), T3("好好玩（Play well）", "Play well", "លេងឱ្យល្អ (Play well)"), T3("快樂家庭", "Happy family", "គ្រួសារសប្បាយ")], 2,
      T3("LEGO 來自丹麥文「leg godt」，意思是「好好玩」，1932 年由 Ole Kirk Christiansen 在丹麥 Billund 創立。例如：LEGO 積木每塊尺寸都很精準才能卡得剛好，就像衣片裁剪精準，車縫才對得齊。",
         "LEGO comes from the Danish 'leg godt', meaning 'play well'. Ole Kirk Christiansen founded it in Billund, Denmark in 1932. Example: every LEGO brick is made to exact size so it clicks together, just as precise cutting makes garment panels line up when sewing.",
         "LEGO មកពីពាក្យដាណឺម៉ាក «leg godt» មានន័យថា «លេងឱ្យល្អ» បង្កើតឡើងដោយលោក Ole Kirk Christiansen នៅ Billund ប្រទេសដាណឺម៉ាក ក្នុងឆ្នាំ ១៩៣២។ ឧទាហរណ៍៖ ប្លុក LEGO នីមួយៗមានទំហំត្រឹមត្រូវ ទើបតោងគ្នាបានល្អ ដូចការកាត់បន្ទះក្រណាត់ឱ្យត្រឹមត្រូវ ទើបដេរតម្រឹមគ្នាបាន។")),
    tf(T3("Red Bull（紅牛）能量飲料的靈感來自泰國的一種能量飲料。", "The Red Bull energy drink was inspired by an energy drink from Thailand.", "ភេសជ្ជៈថាមពល Red Bull បានទទួលគំនិតពីភេសជ្ជៈថាមពលមួយរបស់ប្រទេសថៃ។"), true,
      T3("對。奧地利商人和泰國 Krating Daeng（紅牛）的老闆合作，1987 年在奧地利推出 Red Bull。例如：能量飲料含咖啡因，不能代替睡眠；上夜班前也不要一次喝太多。",
         "True. An Austrian businessman partnered with the owner of Thailand's Krating Daeng and launched Red Bull in Austria in 1987. Example: energy drinks contain caffeine and cannot replace sleep; do not drink too many before a night shift.",
         "ត្រូវ។ អ្នកជំនួញអូទ្រីសម្នាក់ សហការជាមួយម្ចាស់ Krating Daeng របស់ថៃ ហើយដាក់លក់ Red Bull នៅអូទ្រីស ក្នុងឆ្នាំ ១៩៨៧។ ឧទាហរណ៍៖ ភេសជ្ជៈថាមពលមានជាតិកាហ្វេអ៊ីន មិនអាចជំនួសការគេងបានទេ កុំផឹកច្រើនពេកមុនវេនយប់។")),
    tf(T3("品牌名稱旁邊的「®」符號，表示這個商標已經正式註冊。", "The '®' symbol next to a brand name means the trademark is officially registered.", "សញ្ញា «®» នៅក្បែរឈ្មោះម៉ាក មានន័យថាពាណិជ្ជសញ្ញានោះបានចុះបញ្ជីជាផ្លូវការហើយ។"), true,
      T3("對。® 是 Registered（已註冊）的意思；™ 只表示公司主張這是它的商標，不一定已註冊。例如：吊牌、洗標上的 ® 或 ™ 要照客戶圖稿印，不能漏掉或印錯。",
         "True. ® means Registered; ™ only shows a company claims the mark, which may not be registered yet. Example: the ® or ™ on hangtags and care labels must follow the buyer's artwork, never missing or wrong.",
         "ត្រូវ។ ® មានន័យថា Registered (បានចុះបញ្ជី) ចំណែក ™ បង្ហាញតែថាក្រុមហ៊ុនអះអាងថាជាពាណិជ្ជសញ្ញារបស់ខ្លួន ប្រហែលមិនទាន់ចុះបញ្ជី។ ឧទាហរណ៍៖ សញ្ញា ® ឬ ™ លើស្លាកព្យួរ និងស្លាកណែនាំការបោកគក់ ត្រូវបោះពុម្ពតាមគំនូររបស់អតិថិជន មិនត្រូវខ្វះ ឬខុសឡើយ។")),
  ]);
})();

/* home 追加 (2026-11-28) */
(function () {
  const ADD = window.QUIZ_ADD; if (!ADD) return;
  const T3 = (zh, en, km) => [zh, en, km];
  const mc = (q, o, a, ex) => ({ t: 'mc', q, o, a, ex });
  const tf = (q, a, ex) => ({ t: 'tf', q, a: a ? 0 : 1, ex });
  ADD('home', [
    /* 1 洗衣盆 30 */
    mc(T3("衣服洗標上畫一個水盆，裡面寫「30」，意思是什麼？", "A care label shows a washtub with '30' inside. What does it mean?", "ស្លាកថែទាំសម្លៀកបំពាក់មានរូបអាងទឹក ហើយមានលេខ '៣០' នៅខាងក្នុង។ តើមានន័យដូចម្តេច?"),
      [T3("可以機洗，水溫最高 30°C", "Can be washed, water no hotter than 30°C", "អាចបោកបាន ទឹកក្តៅមិនលើស ៣០°C"),
       T3("要洗 30 分鐘", "Wash for 30 minutes", "ត្រូវបោក ៣០ នាទី"),
       T3("最多只能洗 30 次", "Can be washed only 30 times", "បោកបានតែ ៣០ ដងប៉ុណ្ណោះ"),
       T3("要放 30 克洗衣粉", "Use 30 g of washing powder", "ដាក់ម្សៅសាប៊ូ ៣០ ក្រាម")], 0,
      T3("依國際洗標標準 ISO 3758，水盆代表水洗，裡面的數字是最高水溫（°C）。水太熱會縮水或褪色。例如我們做的 T 恤標 30，客人用冷水或溫水洗就不會縮。",
         "Under the ISO 3758 care-label standard, the washtub means washing and the number is the maximum water temperature in °C. Hotter water can shrink or fade the garment. Example: a T-shirt we sew labelled 30 will not shrink if the customer washes it in cool or warm water.",
         "តាមស្តង់ដារស្លាកថែទាំ ISO 3758 រូបអាងទឹកមានន័យថាបោកទឹក ហើយលេខខាងក្នុងជាសីតុណ្ហភាពទឹកខ្ពស់បំផុត (°C)។ ទឹកក្តៅពេកអាចធ្វើឱ្យរួញ ឬស្លេកពណ៌។ ឧទាហរណ៍៖ អាវយឺតដែលយើងដេរមានស្លាក ៣០ បើអតិថិជនបោកទឹកត្រជាក់ ឬទឹកឧណ្ហៗ នឹងមិនរួញទេ។")),
    /* 2 三角形打叉 */
    mc(T3("洗標上一個三角形被打了叉（✕），意思是？", "On a care label, a triangle crossed out (✕) means what?", "លើស្លាកថែទាំ រូបត្រីកោណដែលមានគូសខ្វែង (✕) មានន័យថាអ្វី?"),
      [T3("不可以熨燙", "Do not iron", "កុំអ៊ុត"),
       T3("不可以使用漂白劑", "Do not bleach", "កុំប្រើទឹកក្លរ (សារធាតុធ្វើឱ្យស)"),
       T3("不可以曬太陽", "Do not dry in the sun", "កុំហាលថ្ងៃ"),
       T3("不可以摺疊", "Do not fold", "កុំបត់")], 1,
      T3("三角形是漂白的符號：空白三角形＝可用任何漂白劑；三角形打叉＝不可漂白。熨燙的符號是熨斗。例如深色牛仔褲標「不可漂白」，用了漂白水會留下白斑。",
         "The triangle is the bleaching symbol: an empty triangle = any bleach allowed; a crossed triangle = do not bleach. Ironing uses an iron symbol. Example: dark jeans labelled 'do not bleach' get white spots if bleach is used.",
         "ត្រីកោណជានិមិត្តសញ្ញាធ្វើឱ្យស៖ ត្រីកោណទទេ = ប្រើសារធាតុធ្វើឱ្យសប្រភេទណាក៏បាន ត្រីកោណគូសខ្វែង = ហាមប្រើ។ ការអ៊ុតប្រើរូបឆ្នាំងអ៊ុត។ ឧទាហរណ៍៖ ខោខូវប៊យពណ៌ចាស់ដែលមានស្លាក 'ហាមប្រើទឹកក្លរ' នឹងមានស្នាមសបើប្រើវា។")),
    /* 3 熨斗一點 */
    mc(T3("洗標上的熨斗符號裡只有「一個點」，表示什麼？", "The iron symbol on a care label has only ONE dot. What does it mean?", "និមិត្តសញ្ញាឆ្នាំងអ៊ុតលើស្លាកមាន 'ចំណុចតែមួយ'។ តើមានន័យថាអ្វី?"),
      [T3("可以用最高溫熨燙", "Iron at the highest temperature", "អ៊ុតកម្តៅខ្ពស់បំផុត"),
       T3("只能燙一次", "Iron only once", "អ៊ុតបានតែម្តង"),
       T3("低溫熨燙（約 110°C 以下）", "Iron on low heat (about 110°C max)", "អ៊ុតកម្តៅទាប (ប្រហែលមិនលើស ១១០°C)"),
       T3("要用蒸氣燙", "Must use steam", "ត្រូវអ៊ុតចំហាយ")], 2,
      T3("熨斗點數越多溫度越高：一點約 110°C（尼龍、壓克力等），兩點約 150°C（聚酯、絲、羊毛），三點約 200°C（棉、麻）。例如整燙聚酯混紡衣服用一點溫度，熨斗太熱會燙出亮面或燒熔。",
         "More dots = hotter: one dot about 110°C (nylon, acrylic), two dots about 150°C (polyester, silk, wool), three dots about 200°C (cotton, linen). Example: when pressing a synthetic garment marked one dot, a hot iron leaves shiny marks or melts it.",
         "ចំណុចកាន់តែច្រើន កម្តៅកាន់តែខ្ពស់៖ មួយចំណុចប្រហែល ១១០°C (នីឡុង អាគ្រីលីក) ពីរចំណុចប្រហែល ១៥០°C (ប៉ូលីអេស្ទែរ សូត្រ រោមចៀម) បីចំណុចប្រហែល ២០០°C (កប្បាស ក្រណាត់ល្បាយ)។ ឧទាហរណ៍៖ ពេលអ៊ុតសម្លៀកបំពាក់សំយោគដែលមានមួយចំណុច ឆ្នាំងក្តៅពេកនឹងធ្វើឱ្យភ្លឺរលោង ឬរលាយ។")),
    /* 4 方框加圓 */
    mc(T3("洗標上「正方形裡面有一個圓圈」是什麼意思？", "On a care label, what does 'a circle inside a square' mean?", "លើស្លាកថែទាំ 'រង្វង់នៅក្នុងការ៉េ' មានន័យថាអ្វី?"),
      [T3("要手洗", "Hand wash", "បោកដោយដៃ"),
       T3("要乾洗", "Dry clean", "បោកស្ងួត"),
       T3("可以用水洗", "Can be washed in water", "អាចបោកទឹកបាន"),
       T3("可以用烘衣機烘乾", "Can be tumble dried in a dryer", "អាចសម្ងួតក្នុងម៉ាស៊ីនសម្ងួតបាន")], 3,
      T3("正方形代表乾燥，裡面加圓圈就是烘衣機烘乾；圓圈裡的點越多溫度越高，打叉就是不能烘。只有圓圈（沒有方框）才是專業乾洗。例如針織衫標「烘乾打叉」，烘了容易縮水。",
         "The square means drying; a circle inside it means tumble drying. More dots inside = higher heat, and a cross = do not tumble dry. A circle alone (no square) means professional cleaning. Example: a knit top marked 'no tumble dry' easily shrinks in a dryer.",
         "ការ៉េមានន័យថាសម្ងួត មានរង្វង់ខាងក្នុងគឺសម្ងួតក្នុងម៉ាស៊ីន។ ចំណុចកាន់តែច្រើន កម្តៅកាន់តែខ្ពស់ ហើយគូសខ្វែងគឺហាមសម្ងួតក្នុងម៉ាស៊ីន។ រង្វង់តែឯង (គ្មានការ៉េ) គឺសម្អាតដោយអ្នកជំនាញ។ ឧទាហរណ៍៖ អាវត្បាញដែលមានស្លាក 'ហាមសម្ងួតម៉ាស៊ីន' ងាយរួញបើសម្ងួតក្នុងម៉ាស៊ីន។")),
    /* 5 圓圈 P/F */
    tf(T3("洗標上一個圓圈裡寫著字母 P 或 F，表示這件衣服要交給專業乾洗店處理。", "A circle with the letter P or F on a care label means the garment should go to a professional dry cleaner.", "រង្វង់ដែលមានអក្សរ P ឬ F លើស្លាក មានន័យថាសម្លៀកបំពាក់នេះគួរយកទៅហាងបោកស្ងួតជំនាញ។"), true,
      T3("對。圓圈是專業清洗符號，字母告訴乾洗店用哪種溶劑（P、F 是乾洗，W 是專業濕洗）。例如西裝外套常標 P，在家用洗衣機洗可能變形。",
         "True. The circle is the professional-care symbol; the letter tells the cleaner which solvent to use (P and F = dry cleaning, W = professional wet cleaning). Example: suit jackets are often marked P and can lose their shape in a home washing machine.",
         "ត្រូវ។ រង្វង់ជានិមិត្តសញ្ញាសម្អាតដោយអ្នកជំនាញ អក្សរប្រាប់ហាងថាត្រូវប្រើសារធាតុរំលាយប្រភេទណា (P និង F = បោកស្ងួត W = បោកទឹកដោយអ្នកជំនាញ)។ ឧទាហរណ៍៖ អាវក្រៅឈុតច្រើនតែមានស្លាក P ហើយបើបោកម៉ាស៊ីននៅផ្ទះអាចខូចរាង។")),
    /* 6 手洗 */
    mc(T3("洗標的水盆裡畫了一隻手，意思是？", "The washtub on a care label has a hand drawn in it. What does it mean?", "អាងទឹកលើស្លាកមានរូបដៃនៅក្នុង។ តើមានន័យថាអ្វី?"),
      [T3("不可以洗", "Do not wash", "កុំបោក"),
       T3("只能手洗，輕輕搓", "Hand wash only, gently", "បោកដោយដៃប៉ុណ្ណោះ ដោយថ្នមៗ"),
       T3("洗完要用手擰乾", "Wring dry by hand after washing", "បោកហើយត្រូវរមួលដោយដៃ"),
       T3("要戴手套洗", "Wear gloves to wash", "ត្រូវពាក់ស្រោមដៃពេលបោក")], 1,
      T3("水盆加一隻手＝只能手洗，水溫一般不超過 40°C，不要大力搓或用力擰。例如有亮片或蕾絲的衣服常標手洗，機洗會讓裝飾脫落。",
         "A tub with a hand = hand wash only, usually no hotter than 40°C, without hard rubbing or wringing. Example: garments with sequins or lace are often marked hand wash because a machine can tear off the trim.",
         "អាងទឹកមានដៃ = បោកដោយដៃប៉ុណ្ណោះ ជាធម្មតាទឹកមិនលើស ៤០°C កុំដុសខ្លាំង ឬរមួលខ្លាំង។ ឧទាហរណ៍៖ សម្លៀកបំពាក់មានគ្រឿងលម្អភ្លឺៗ ឬឡាស ច្រើនមានស្លាកបោកដៃ ព្រោះម៉ាស៊ីនអាចធ្វើឱ្យគ្រឿងលម្អរបូត។")),
    /* 7 三角形兩條斜線 */
    mc(T3("洗標上三角形裡有兩條斜線，表示？", "A triangle with two diagonal lines inside on a care label means?", "ត្រីកោណដែលមានបន្ទាត់ទ្រេតពីរខាងក្នុងលើស្លាក មានន័យថា?"),
      [T3("可以用任何漂白劑", "Any bleach can be used", "ប្រើសារធាតុធ្វើឱ្យសប្រភេទណាក៏បាន"),
       T3("要漂白兩次", "Bleach twice", "ធ្វើឱ្យសពីរដង"),
       T3("只能用非氯（含氧）漂白劑", "Only non-chlorine (oxygen) bleach", "ប្រើបានតែសារធាតុធ្វើឱ្យសគ្មានក្លរ (ប្រភេទអុកស៊ីសែន)"),
       T3("要分兩桶洗", "Wash in two separate tubs", "បោកក្នុងធុងពីរផ្សេងគ្នា")], 2,
      T3("兩條斜線＝只能用氧系（非氯）漂白劑，一般的含氯漂白水會讓彩色衣服褪色或纖維變脆。例如彩色制服要去黃漬，用含氧的彩漂粉，不要用含氯漂白水。",
         "Two diagonal lines = only oxygen-based (non-chlorine) bleach; ordinary chlorine bleach can fade coloured clothes or weaken the fibres. Example: to remove yellow marks on a coloured uniform, use an oxygen colour-safe bleach, not chlorine bleach.",
         "បន្ទាត់ទ្រេតពីរ = ប្រើបានតែសារធាតុធ្វើឱ្យសប្រភេទអុកស៊ីសែន (គ្មានក្លរ)។ ទឹកក្លរធម្មតាអាចធ្វើឱ្យសម្លៀកបំពាក់ពណ៌ស្លេក ឬសរសៃផុយ។ ឧទាហរណ៍៖ ដើម្បីលុបស្នាមលឿងលើឯកសណ្ឋានពណ៌ ប្រើម្សៅធ្វើឱ្យសប្រភេទអុកស៊ីសែន មិនមែនទឹកក្លរទេ។")),
    /* 8 血漬 */
    mc(T3("棉質衣服沾到新鮮的血，第一步應該怎麼處理？", "A cotton shirt gets fresh blood on it. What is the first step?", "អាវកប្បាសប្រឡាក់ឈាមថ្មីៗ។ តើជំហានដំបូងគួរធ្វើអ្វី?"),
      [T3("用熱水沖", "Rinse with hot water", "លាងដោយទឹកក្តៅ"),
       T3("直接用熨斗燙乾", "Iron it dry at once", "អ៊ុតឱ្យស្ងួតភ្លាម"),
       T3("放著等明天再洗", "Leave it and wash tomorrow", "ទុកចាំបោកថ្ងៃស្អែក"),
       T3("馬上用冷水從背面沖洗", "Rinse at once with cold water from the back of the stain", "លាងភ្លាមដោយទឹកត្រជាក់ពីខាងក្រោយស្នាម")], 3,
      T3("血含蛋白質，遇熱會凝固、黏在纖維上更難洗。先用冷水從背面沖，再用肥皂搓。例如被針扎到血滴在白布上，馬上用冷水處理，多半可以洗乾淨。",
         "Blood contains protein, which sets into the fibres when heated. Rinse with cold water from the back first, then rub with soap. Example: if a needle prick drips blood on white fabric, treating it with cold water at once usually removes it.",
         "ឈាមមានប្រូតេអ៊ីន ដែលកកជាប់សរសៃក្រណាត់ពេលត្រូវកម្តៅ។ ត្រូវលាងទឹកត្រជាក់ពីខាងក្រោយសិន រួចដុសសាប៊ូ។ ឧទាហរណ៍៖ បើម្ជុលចាក់ដៃ ហើយឈាមស្រក់លើក្រណាត់ស លាងទឹកត្រជាក់ភ្លាម ភាគច្រើនអាចជម្រះបាន។")),
    /* 9 油漬 */
    mc(T3("衣服沾到炒菜的油，最簡單有效的處理方法是？", "Cooking oil gets on your clothes. What is the simplest effective treatment?", "សម្លៀកបំពាក់ប្រឡាក់ប្រេងឆា។ តើវិធីសាមញ្ញ និងមានប្រសិទ្ធភាពបំផុតគឺអ្វី?"),
      [T3("在油漬上抹洗碗精，搓一搓再照常洗", "Rub dish soap into the stain, then wash as usual", "លាបទឹកលាងចាន លើស្នាម ដុសបន្តិច រួចបោកធម្មតា"),
       T3("只用清水沖", "Rinse with plain water only", "លាងតែទឹកសុទ្ធ"),
       T3("撒鹽後曬太陽", "Put salt on it and dry in the sun", "ដាក់អំបិល ហើយហាលថ្ងៃ"),
       T3("用打火機烤乾", "Dry it with a lighter flame", "អាំងដោយដែកកេះ")], 0,
      T3("洗碗精是專門分解油脂的界面活性劑，水本身沖不掉油。要在洗之前先處理，烘乾或燙過後油漬會更難去除。例如宿舍做飯濺到油，先抹一點洗碗精放 5 分鐘再洗。",
         "Dish soap is a surfactant made to break up grease; water alone cannot remove oil. Treat it before washing, because drying or ironing sets the stain. Example: if oil splashes while cooking in the dorm, rub in a little dish soap, wait 5 minutes, then wash.",
         "ទឹកលាងចានជាសារធាតុដែលបំបែកខ្លាញ់ ទឹកតែឯងមិនអាចលុបប្រេងបានទេ។ ត្រូវព្យាបាលមុនបោក ព្រោះសម្ងួត ឬអ៊ុតហើយ ស្នាមកាន់តែពិបាកលុប។ ឧទាហរណ៍៖ បើប្រេងខ្ទាតពេលធ្វើម្ហូបនៅអន្តេវាសិកដ្ឋាន លាបទឹកលាងចានបន្តិច ទុក ៥ នាទី រួចបោក។")),
    /* 10 漂白水混酸 */
    tf(T3("把漂白水和馬桶清潔劑（酸性）混在一起，可以做出更強的清潔劑。", "Mixing bleach with toilet cleaner (acid) makes a stronger cleaner.", "លាយទឹកក្លរជាមួយទឹកលាងបង្គន់ (អាស៊ីត) នឹងបានទឹកសម្អាតខ្លាំងជាង។"), false,
      T3("錯！漂白水和酸性清潔劑混合會產生有毒的氯氣，和氨水混合也會產生有毒氣體，會傷害肺部。一次只用一種，用完沖乾淨並保持通風。例如清潔廁所時，先用漂白水，沖乾淨後才換別的清潔劑。",
         "False! Bleach mixed with acid cleaners releases toxic chlorine gas, and with ammonia it also makes toxic gas that harms the lungs. Use one product at a time, rinse well and keep air flowing. Example: when cleaning a toilet, use bleach, rinse it away, and only then use another cleaner.",
         "ខុស! ទឹកក្លរលាយជាមួយទឹកសម្អាតអាស៊ីត បញ្ចេញឧស្ម័នក្លរពុល ហើយលាយជាមួយអាម៉ូញាក់ក៏បង្កើតឧស្ម័នពុលដែរ ដែលធ្វើឱ្យខូចសួត។ ប្រើតែមួយមុខម្តង លាងឱ្យស្អាត ហើយឱ្យខ្យល់ចេញចូល។ ឧទាហរណ៍៖ ពេលសម្អាតបង្គន់ ប្រើទឹកក្លរ លាងចេញឱ្យស្អាត ទើបប្រើទឹកសម្អាតផ្សេង។")),
    /* 11 深淺分洗 */
    mc(T3("為什麼新的深色衣服最好和白色衣服分開洗？", "Why should new dark clothes be washed apart from white clothes?", "ហេតុអ្វីសម្លៀកបំពាក់ពណ៌ចាស់ថ្មីគួរបោកដាច់ពីសម្លៀកបំពាក់ស?"),
      [T3("深色衣服比較重", "Dark clothes are heavier", "សម្លៀកបំពាក់ពណ៌ចាស់ធ្ងន់ជាង"),
       T3("深色衣服可能掉色，把白衣服染色", "Dark clothes may bleed dye and stain white ones", "សម្លៀកបំពាក់ពណ៌ចាស់អាចជ្រាបពណ៌ ហើយប្រឡាក់អាវស"),
       T3("洗衣粉會不夠用", "There will not be enough washing powder", "ម្សៅសាប៊ូនឹងមិនគ្រប់"),
       T3("白衣服會讓深色衣服變白", "White clothes will make dark clothes white", "អាវសនឹងធ្វើឱ្យអាវពណ៌ចាស់ក្លាយជាស")], 1,
      T3("新的深色或鮮豔衣服前幾次洗常會掉色（染料滲出），白衣服會被染成灰或粉紅。例如工廠做色牢度測試，就是檢查布料洗後會不會掉色沾到別的布。",
         "New dark or bright clothes often release dye in the first few washes, turning whites grey or pink. Example: the colour-fastness test in our factory checks whether a fabric bleeds onto other fabric after washing.",
         "សម្លៀកបំពាក់ពណ៌ចាស់ ឬពណ៌ឆ្អៅថ្មីៗ ច្រើនជ្រាបពណ៌ក្នុងការបោកពីរបីដងដំបូង ធ្វើឱ្យអាវសក្លាយជាពណ៌ប្រផេះ ឬផ្កាឈូក។ ឧទាហរណ៍៖ តេស្តភាពជាប់ពណ៌នៅរោងចក្រ ពិនិត្យថាក្រណាត់ជ្រាបពណ៌ទៅក្រណាត់ផ្សេងក្រោយបោកឬអត់។")),
    /* 12 延長線 */
    mc(T3("下面哪一種用延長線的方式最危險？", "Which way of using a power strip is the most dangerous?", "តើការប្រើឆ្នាំងភ្លើងបន្ត (ព្រីបន្ត) បែបណាគ្រោះថ្នាក់បំផុត?"),
      [T3("插一個手機充電器", "Plugging in one phone charger", "ដោតឆ្នាំងសាកទូរស័ព្ទមួយ"),
       T3("放在乾燥、看得到的地方", "Keeping it in a dry place you can see", "ដាក់នៅកន្លែងស្ងួត និងមើលឃើញ"),
       T3("同時插電鍋、熱水壺和熨斗", "Running a rice cooker, kettle and iron on it at the same time", "ដោតឆ្នាំងបាយ កំសៀវទឹក និងឆ្នាំងអ៊ុតក្នុងពេលតែមួយ"),
       T3("不用時把開關關掉", "Switching it off when not in use", "បិទកុងតាក់ពេលមិនប្រើ")], 2,
      T3("電鍋、熱水壺、熨斗都是高耗電的發熱電器，一起插會超過延長線負荷，電線發熱甚至起火。高耗電電器要直接插牆上插座，一次用一個。例如宿舍房間一插座插滿電器，是常見的火災原因。",
         "Rice cookers, kettles and irons are high-power heating appliances; together they overload the strip, so the wires heat up and can catch fire. Plug high-power appliances straight into the wall, one at a time. Example: a dorm socket full of appliances is a common cause of house fires.",
         "ឆ្នាំងបាយ កំសៀវ និងឆ្នាំងអ៊ុត ជាឧបករណ៍កម្តៅប្រើភ្លើងខ្លាំង។ ដោតជាមួយគ្នា នឹងលើសកម្លាំងព្រីបន្ត ខ្សែភ្លើងក្តៅ ហើយអាចឆេះ។ ឧបករណ៍ប្រើភ្លើងខ្លាំង គួរដោតផ្ទាល់នឹងព្រីជញ្ជាំង ម្តងមួយ។ ឧទាហរណ៍៖ ព្រីមួយនៅបន្ទប់ស្នាក់នៅដែលដោតឧបករណ៍ពេញ ជាមូលហេតុទូទៅនៃអគ្គិភ័យ។")),
    /* 13 觸電 */
    mc(T3("家人觸電了，還黏在電器上，你第一步應該做什麼？", "A family member gets an electric shock and is still stuck to the appliance. What is your first step?", "សមាជិកគ្រួសារត្រូវឆក់ភ្លើង ហើយនៅជាប់នឹងឧបករណ៍។ តើជំហានដំបូងរបស់អ្នកគឺអ្វី?"),
      [T3("馬上用手把他拉開", "Pull him away with your hands at once", "ទាញគាត់ចេញដោយដៃភ្លាម"),
       T3("往他身上潑水", "Throw water on him", "ចាក់ទឹកលើខ្លួនគាត់"),
       T3("先打電話給朋友問怎麼辦", "Phone a friend to ask what to do", "ទូរស័ព្ទសួរមិត្តភក្តិថាត្រូវធ្វើអ្វី"),
       T3("先關掉電源（總開關或拔插頭），不能關時用乾木棍把電線推開", "First cut the power (main switch or plug); if you cannot, push the wire away with a dry wooden stick", "បិទភ្លើងសិន (កុងតាក់មេ ឬដកឌុយ) បើបិទមិនបាន ប្រើដំបងឈើស្ងួតរុញខ្សែភ្លើងចេញ")], 3,
      T3("直接碰觸電的人，電會流到你身上，變成兩個人受傷；水會導電更危險。先斷電，再檢查呼吸並叫救護車。例如在宿舍有人被電扇電到，先拉下電箱總開關再去救。",
         "If you touch the person, the current flows into you too and two people are hurt; water conducts electricity and is worse. Cut the power first, then check breathing and call an ambulance. Example: if someone is shocked by a fan in the dorm, switch off the main breaker before helping.",
         "បើប៉ះអ្នកត្រូវឆក់ ចរន្តនឹងហូរមកខ្លួនអ្នកដែរ ហើយមនុស្សពីរនាក់រងរបួស។ ទឹកចម្លងចរន្ត កាន់តែគ្រោះថ្នាក់។ ត្រូវផ្តាច់ភ្លើងសិន រួចពិនិត្យការដកដង្ហើម និងហៅឡានពេទ្យ។ ឧទាហរណ៍៖ បើមានគេត្រូវកង្ហារឆក់នៅអន្តេវាសិកដ្ឋាន ទាញកុងតាក់មេនៅប្រអប់ភ្លើងមុនសិន ទើបជួយ។")),
    /* 14 拔插頭 */
    tf(T3("拔插頭時，直接拉電線比較快，也不會有問題。", "When unplugging, pulling on the cord is quicker and causes no problems.", "ពេលដកឌុយ ទាញខ្សែភ្លើងផ្ទាល់គឺលឿនជាង ហើយគ្មានបញ្ហាទេ។"), false,
      T3("錯。拉電線會讓裡面的銅線斷裂或外皮破損，之後可能漏電、發熱起火。要用手握住插頭本體拔出。例如熨斗線常被拉扯，接頭處容易破，要定期檢查。",
         "False. Pulling the cord can break the copper wires inside or damage the cover, which can later cause leakage, heat or fire. Hold the plug itself and pull it out. Example: iron cords are often yanked and crack near the plug, so check them regularly.",
         "ខុស។ ការទាញខ្សែអាចធ្វើឱ្យខ្សែស្ពាន់ខាងក្នុងដាច់ ឬស្រោមរហែក ហើយក្រោយមកអាចលេចចរន្ត ក្តៅ ឬឆេះ។ ត្រូវកាន់ក្បាលឌុយ ហើយទាញចេញ។ ឧទាហរណ៍៖ ខ្សែឆ្នាំងអ៊ុតច្រើនត្រូវគេទាញ ហើយងាយបែកនៅជិតឌុយ ត្រូវពិនិត្យជាប្រចាំ។")),
    /* 15 漏電斷路器 */
    mc(T3("電箱裡的「漏電斷路器」（RCD／ELCB）主要用途是什麼？", "What is the main job of the 'earth-leakage breaker' (RCD / ELCB) in the electrical box?", "តើ 'ឌីសុងទ័រការពារលេចចរន្ត' (RCD / ELCB) ក្នុងប្រអប់ភ្លើង មានតួនាទីចម្បងអ្វី?"),
      [T3("發現電流漏到地或人身上時，迅速自動斷電", "Cut the power automatically and quickly when current leaks to earth or through a person", "ផ្តាច់ភ្លើងដោយស្វ័យប្រវត្តិ និងលឿន ពេលចរន្តលេចទៅដី ឬឆ្លងកាត់មនុស្ស"),
       T3("讓電燈更亮", "Make the lights brighter", "ធ្វើឱ្យអំពូលភ្លឺជាង"),
       T3("降低電費", "Lower the electricity bill", "បន្ថយថ្លៃភ្លើង"),
       T3("讓電壓變高", "Raise the voltage", "បង្កើនវ៉ុល")], 0,
      T3("漏電斷路器偵測到電流外漏（例如人碰到漏電的洗衣機），會在極短時間內跳脫，降低觸電死亡風險。可按上面的測試鈕定期試跳。例如浴室熱水器漏電，有漏電斷路器就會立刻斷電。",
         "An earth-leakage breaker detects current escaping (for example a person touching a leaking washing machine) and trips in a fraction of a second, lowering the risk of death by shock. Press its test button regularly. Example: if a bathroom water heater leaks current, the breaker cuts the power at once.",
         "ឌីសុងទ័រការពារលេចចរន្ត ចាប់ដឹងពេលចរន្តលេចចេញ (ឧ. មនុស្សប៉ះម៉ាស៊ីនបោកខោអាវលេចភ្លើង) ហើយផ្តាច់ក្នុងរយៈពេលខ្លីបំផុត ដើម្បីកាត់បន្ថយហានិភ័យស្លាប់ដោយឆក់។ គួរចុចប៊ូតុងតេស្តរបស់វាជាប្រចាំ។ ឧទាហរណ៍៖ បើម៉ាស៊ីនកម្តៅទឹកក្នុងបន្ទប់ទឹកលេចភ្លើង ឌីសុងទ័រនេះនឹងផ្តាច់ភ្លើងភ្លាម។")),
    /* 16 瓦斯味 */
    mc(T3("回家聞到很濃的瓦斯味，下面哪個做法正確？", "You come home and smell strong cooking gas. Which action is correct?", "អ្នកមកដល់ផ្ទះ ហើយធុំក្លិនហ្គាសខ្លាំង។ តើការធ្វើណាត្រឹមត្រូវ?"),
      [T3("開燈看清楚哪裡漏", "Turn on the light to see where it leaks", "បើកភ្លើងដើម្បីមើលកន្លែងលេច"),
       T3("關緊瓦斯桶開關，打開門窗，不碰任何電器開關和火", "Close the cylinder valve, open doors and windows, and touch no switches or flames", "បិទក្បាលធុងហ្គាសឱ្យជិត បើកទ្វារ និងបង្អួច ហើយកុំប៉ះកុងតាក់ ឬភ្លើង"),
       T3("點火試試爐子還能不能用", "Light the stove to test it", "បញ្ឆេះចង្ក្រានសាកមើល"),
       T3("打開電風扇把瓦斯吹走", "Switch on the electric fan to blow the gas away", "បើកកង្ហារអគ្គិសនីដើម្បីផ្លុំហ្គាសចេញ")], 1,
      T3("開關電器會產生小火花，可能點燃瓦斯造成爆炸。正確是：關閥門、開窗通風、人離開，到外面再打電話找瓦斯行。例如宿舍廚房有瓦斯味，不要開燈也不要在裡面用手機。",
         "Switching appliances on or off makes small sparks that can ignite the gas and cause an explosion. Close the valve, open windows, get out, and phone the gas dealer from outside. Example: if the dorm kitchen smells of gas, do not switch on the light or use your phone inside.",
         "ការបើកបិទឧបករណ៍អគ្គិសនីបង្កើតផ្កាភ្លើងតូចៗ ដែលអាចឆេះហ្គាស និងផ្ទុះ។ ត្រូវបិទក្បាលធុង បើកបង្អួច ចេញទៅក្រៅ ហើយទូរស័ព្ទហៅហាងហ្គាសពីខាងក្រៅ។ ឧទាហរណ៍៖ បើផ្ទះបាយអន្តេវាសិកដ្ឋានមានក្លិនហ្គាស កុំបើកភ្លើង ហើយកុំប្រើទូរស័ព្ទនៅខាងក្នុង។")),
    /* 17 肥皂水測漏 */
    mc(T3("想檢查瓦斯管或接頭有沒有漏氣，最安全的方法是？", "What is the safest way to check whether a gas hose or connection is leaking?", "តើវិធីសុវត្ថិភាពបំផុតដើម្បីពិនិត្យថាទុយោ ឬតំណហ្គាសលេចឬអត់គឺអ្វី?"),
      [T3("用打火機靠近看會不會有火", "Hold a lighter near it to see if it flames", "យកដែកកេះទៅជិតមើលថាឆេះឬអត់"),
       T3("用鼻子貼近一直聞", "Keep sniffing with your nose close to it", "យកច្រមុះទៅជិតធុំរហូត"),
       T3("在接頭塗肥皂水，看有沒有冒泡", "Brush soapy water on the joints and watch for bubbles", "លាបទឹកសាប៊ូលើតំណ ហើយមើលថាមានពពុះឬអត់"),
       T3("用力拉扯管子試試", "Pull the hose hard to test it", "ទាញទុយោខ្លាំងៗសាកមើល")], 2,
      T3("漏氣的地方會把肥皂水吹出泡泡，安全又簡單。絕對不能用火測試。橡膠管會老化龜裂，要定期更換。例如每次換新瓦斯桶後，用肥皂水塗一下接頭檢查。",
         "A leak blows bubbles in the soapy water — safe and simple. Never test with a flame. Rubber hoses age and crack, so replace them regularly. Example: each time you fit a new cylinder, brush soapy water on the joint to check.",
         "កន្លែងលេចនឹងផ្លុំទឹកសាប៊ូជាពពុះ ដែលសុវត្ថិភាព និងងាយស្រួល។ ហាមដាច់ខាតមិនឱ្យតេស្តដោយភ្លើង។ ទុយោកៅស៊ូចាស់ទៅនឹងប្រេះ ត្រូវប្តូរជាប្រចាំ។ ឧទាហរណ៍៖ រាល់ពេលដាក់ធុងហ្គាសថ្មី លាបទឹកសាប៊ូលើតំណដើម្បីពិនិត្យ។")),
    /* 18 LPG 比空氣重 */
    tf(T3("家用瓦斯（液化石油氣 LPG）比空氣重，漏出來會積在地面低處。", "Household cooking gas (LPG) is heavier than air, so a leak collects near the floor.", "ហ្គាសចម្អិនអាហារ (LPG) ធ្ងន់ជាងខ្យល់ ដូច្នេះពេលលេចវាប្រមូលផ្តុំនៅជិតឥដ្ឋ។"), true,
      T3("對。LPG（丙烷、丁烷）比空氣重，會沉在地面、水溝或櫃子底下，所以瓦斯桶不要放在地下室或密閉矮櫃裡。瓦斯本身無味，業者加了臭味劑方便發現。例如通風時要打開低處的門，讓瓦斯流出去。",
         "True. LPG (propane, butane) is heavier than air and settles on the floor, in drains or at the bottom of cupboards, so do not keep cylinders in basements or closed low cabinets. The gas has no smell itself; a smell is added so leaks can be noticed. Example: when airing out, open the door at floor level so the gas can flow out.",
         "ត្រូវ។ LPG (ប្រូប៉ាន ប៊ុយតាន) ធ្ងន់ជាងខ្យល់ ហើយលិចនៅលើឥដ្ឋ ក្នុងលូ ឬបាតទូ ដូច្នេះកុំដាក់ធុងហ្គាសក្នុងបន្ទប់ក្រោមដី ឬទូទាបបិទជិត។ ហ្គាសខ្លួនវាគ្មានក្លិន គេបន្ថែមក្លិនដើម្បីងាយដឹងពេលលេច។ ឧទាហរណ៍៖ ពេលបញ្ចេញខ្យល់ បើកទ្វារដែលនៅទាប ដើម្បីឱ្យហ្គាសហូរចេញ។")),
    /* 19 瓦斯桶擺放 */
    mc(T3("家裡的瓦斯桶應該怎麼擺放？", "How should a gas cylinder be kept at home?", "តើធុងហ្គាសនៅផ្ទះគួរដាក់យ៉ាងដូចម្តេច?"),
      [T3("躺平放，比較穩", "Lying on its side, it is more stable", "ដាក់ផ្តេក ព្រោះនឹងជាង"),
       T3("放在爐子正下方最方便", "Right under the stove, most convenient", "ដាក់ក្រោមចង្ក្រានផ្ទាល់ ងាយស្រួលបំផុត"),
       T3("放在床底下省空間", "Under the bed to save space", "ដាក់ក្រោមគ្រែ ដើម្បីសន្សំកន្លែង"),
       T3("直立放在通風處，遠離火源和陽光直射", "Upright, in a ventilated place, away from flames and direct sun", "ឈរត្រង់ នៅកន្លែងខ្យល់ចេញចូល ឆ្ងាយពីភ្លើង និងពន្លឺថ្ងៃផ្ទាល់")], 3,
      T3("瓦斯桶要直立，躺著可能讓液態瓦斯流進管子造成大火；高溫會讓桶內壓力升高。例如宿舍的瓦斯桶放在廚房通風的角落，和爐火保持距離，不放臥室。",
         "Cylinders must stand upright; on their side, liquid gas can flow into the hose and cause a big flame. Heat raises the pressure inside. Example: in the dorm, keep the cylinder in a ventilated kitchen corner, away from the flame, never in a bedroom.",
         "ធុងហ្គាសត្រូវឈរត្រង់។ បើដាក់ផ្តេក ហ្គាសរាវអាចហូរចូលទុយោ ហើយបង្កភ្លើងធំ។ កម្តៅធ្វើឱ្យសម្ពាធក្នុងធុងកើនឡើង។ ឧទាហរណ៍៖ នៅអន្តេវាសិកដ្ឋាន ដាក់ធុងហ្គាសនៅជ្រុងផ្ទះបាយដែលមានខ្យល់ចេញចូល ឆ្ងាយពីភ្លើង មិនដាក់ក្នុងបន្ទប់គេងទេ។")),
    /* 20 炭爐一氧化碳 */
    mc(T3("在門窗緊閉的房間裡燒炭爐取暖或煮東西，最大的危險是什麼？", "What is the biggest danger of using a charcoal stove in a closed room?", "តើគ្រោះថ្នាក់ធំបំផុតនៃការប្រើចង្ក្រានធ្យូងក្នុងបន្ទប់បិទជិតគឺអ្វី?"),
      [T3("一氧化碳中毒，它沒有顏色也沒有味道", "Carbon monoxide poisoning — it has no colour and no smell", "ការពុលកាបូនម៉ូណូអុកស៊ីត ដែលគ្មានពណ៌ និងគ្មានក្លិន"),
       T3("房間會變得太亮", "The room becomes too bright", "បន្ទប់ភ្លឺពេក"),
       T3("食物會煮得太快", "Food cooks too fast", "ម្ហូបឆ្អិនលឿនពេក"),
       T3("炭會很快變濕", "The charcoal gets wet quickly", "ធ្យូងឆាប់សើម")], 0,
      T3("炭燃燒不完全會產生一氧化碳，吸入會頭痛、想吐、昏睡，嚴重會死亡，而且聞不到。炭爐、發電機只能在室外或非常通風的地方用。例如停電時把發電機放在屋裡，是很危險的錯誤。",
         "Charcoal that burns without enough air makes carbon monoxide, which causes headache, nausea, sleepiness and even death, and you cannot smell it. Use charcoal stoves and generators only outdoors or in very well-ventilated places. Example: running a generator inside the house during a power cut is a deadly mistake.",
         "ធ្យូងឆេះមិនពេញលេញ បង្កើតកាបូនម៉ូណូអុកស៊ីត ដែលធ្វើឱ្យឈឺក្បាល ចង់ក្អួត ងងុយ និងអាចស្លាប់ ហើយធុំក្លិនមិនឃើញ។ ចង្ក្រានធ្យូង និងម៉ាស៊ីនភ្លើង ប្រើបានតែខាងក្រៅ ឬកន្លែងខ្យល់ចេញចូលល្អណាស់។ ឧទាហរណ៍៖ ដាក់ម៉ាស៊ីនភ្លើងក្នុងផ្ទះពេលដាច់ភ្លើង ជាកំហុសដែលអាចស្លាប់។")),
    /* 21 砧板 */
    mc(T3("切完生肉的砧板和刀，接下來要切水果，應該怎麼做？", "After cutting raw meat on a board, you want to cut fruit. What should you do?", "ក្រោយកាត់សាច់ឆៅលើក្តារ អ្នកចង់កាត់ផ្លែឈើ។ តើគួរធ្វើអ្វី?"),
      [T3("用水沖一下就好", "Just rinse with water", "គ្រាន់តែលាងទឹកបន្តិច"),
       T3("換一塊乾淨的砧板，或用洗碗精和熱水把砧板和刀洗乾淨", "Use a clean board, or wash the board and knife with dish soap and hot water", "ប្រើក្តារស្អាតមួយទៀត ឬលាងក្តារ និងកាំបិតដោយទឹកលាងចាន និងទឹកក្តៅ"),
       T3("用毛巾擦一擦", "Wipe it with a towel", "ជូតដោយកន្សែង"),
       T3("直接切，水果皮會擋細菌", "Cut straight away; the peel blocks germs", "កាត់ភ្លាម ព្រោះសំបកផ្លែឈើការពារមេរោគ")], 1,
      T3("生肉上的細菌（如沙門氏菌）會沾到砧板，再傳到不再加熱的食物上，這叫交叉污染。最好生熟分開兩塊砧板。例如工廠食堂常用不同顏色的砧板區分生肉和熟食。",
         "Germs on raw meat (such as Salmonella) stay on the board and spread to food that will not be cooked again — this is cross-contamination. Best: separate boards for raw and ready-to-eat food. Example: canteens often use different coloured boards for raw meat and cooked food.",
         "មេរោគលើសាច់ឆៅ (ដូចជាសាល់ម៉ូណែឡា) ជាប់លើក្តារ ហើយឆ្លងទៅអាហារដែលមិនចម្អិនទៀត នេះហៅថាការចម្លងមេរោគឆ្លង។ ល្អបំផុត ប្រើក្តារដាច់ដោយឡែកសម្រាប់ឆៅ និងឆ្អិន។ ឧទាហរណ៍៖ អាហារដ្ឋានច្រើនប្រើក្តារពណ៌ខុសគ្នា ដើម្បីបែងចែកសាច់ឆៅ និងម្ហូបឆ្អិន។")),
    /* 22 洗手 20 秒 */
    mc(T3("用肥皂洗手，至少要搓多久才夠？", "When washing hands with soap, how long should you scrub at least?", "ពេលលាងដៃដោយសាប៊ូ តើត្រូវដុសយ៉ាងហោចណាស់ប៉ុន្មាន?"),
      [T3("3 秒", "3 seconds", "៣ វិនាទី"),
       T3("5 秒", "5 seconds", "៥ វិនាទី"),
       T3("20 秒", "20 seconds", "២០ វិនាទី"),
       T3("5 分鐘", "5 minutes", "៥ នាទី")], 2,
      T3("世界衛生組織和美國疾管局建議搓手至少 20 秒，手心、手背、指縫、指甲都要洗到，大約是唱兩次生日快樂歌的時間。例如煮飯前、上完廁所、吃飯前都要洗手。",
         "WHO and the US CDC advise scrubbing for at least 20 seconds, covering palms, backs, between fingers and nails — about two rounds of 'Happy Birthday'. Example: wash before cooking, after the toilet and before eating.",
         "អង្គការសុខភាពពិភពលោក និងមជ្ឈមណ្ឌលគ្រប់គ្រងជំងឺអាមេរិក ណែនាំឱ្យដុសយ៉ាងហោច ២០ វិនាទី ទាំងបាតដៃ ខ្នងដៃ ចន្លោះម្រាមដៃ និងក្រចក ប្រហែលច្រៀង 'សុខសប្បាយថ្ងៃកំណើត' ពីរដង។ ឧទាហរណ៍៖ លាងដៃមុនធ្វើម្ហូប ក្រោយចូលបង្គន់ និងមុនញ៉ាំបាយ។")),
    /* 23 熱天剩菜 */
    mc(T3("天氣很熱（超過 32°C）時，煮好的剩菜放在室溫下，最多多久內要放進冰箱？", "In hot weather (above 32°C), cooked leftovers at room temperature should go into the fridge within how long?", "ពេលអាកាសធាតុក្តៅ (លើស ៣២°C) ម្ហូបសល់ដែលទុកនៅសីតុណ្ហភាពបន្ទប់ ត្រូវដាក់ក្នុងទូទឹកកកក្នុងរយៈពេលប៉ុន្មាន?"),
      [T3("1 小時", "1 hour", "១ ម៉ោង"),
       T3("6 小時", "6 hours", "៦ ម៉ោង"),
       T3("12 小時", "12 hours", "១២ ម៉ោង"),
       T3("隔天再放", "The next day", "ថ្ងៃបន្ទាប់")], 0,
      T3("美國農業部的「兩小時規則」：熟食在室溫下不要超過 2 小時，氣溫超過 32°C（90°F）時只能放 1 小時，細菌繁殖很快。柬埔寨常常很熱，所以要更快冷藏。例如晚餐吃剩的菜，飯後馬上分裝放冰箱。",
         "The USDA '2-hour rule': do not leave cooked food at room temperature more than 2 hours, and only 1 hour when it is above 32°C (90°F), because bacteria grow fast. Cambodia is often this hot, so chill food sooner. Example: put dinner leftovers into containers and into the fridge right after the meal.",
         "'ច្បាប់ ២ ម៉ោង' របស់ក្រសួងកសិកម្មអាមេរិក៖ កុំទុកម្ហូបឆ្អិននៅសីតុណ្ហភាពបន្ទប់លើស ២ ម៉ោង ហើយបើក្តៅលើស ៣២°C (៩០°F) ទុកបានតែ ១ ម៉ោង ព្រោះបាក់តេរីកើនលឿន។ កម្ពុជាច្រើនតែក្តៅបែបនេះ ដូច្នេះត្រូវដាក់ទូទឹកកកឱ្យលឿន។ ឧទាហរណ៍៖ ម្ហូបសល់ពីអាហារពេលល្ងាច ចែកដាក់ប្រអប់ ហើយដាក់ទូទឹកកកភ្លាមក្រោយញ៉ាំ។")),
    /* 24 解凍 */
    mc(T3("冷凍的雞肉要解凍，哪一種方法最安全？", "What is the safest way to thaw frozen chicken?", "តើវិធីសុវត្ថិភាពបំផុតដើម្បីរំលាយសាច់មាន់កក គឺអ្វី?"),
      [T3("放在桌上過一夜", "Leave it on the table overnight", "ទុកលើតុមួយយប់"),
       T3("拿到太陽下曬", "Put it out in the sun", "យកទៅហាលថ្ងៃ"),
       T3("提前放到冰箱冷藏室慢慢解凍", "Move it to the fridge in advance and let it thaw slowly", "យកទៅដាក់ក្នុងទូទឹកកកផ្នែកត្រជាក់ជាមុន ហើយឱ្យរលាយយឺតៗ"),
       T3("泡在熱水裡", "Soak it in hot water", "ត្រាំក្នុងទឹកក្តៅ")], 2,
      T3("在室溫或熱水裡解凍，外層會先變溫，細菌在外面繁殖，裡面還是冰的。冰箱冷藏解凍最安全；趕時間可以密封後泡冷水（勤換水）或用微波爐，解凍後馬上煮。例如明天要煮的雞肉，今晚先從冷凍移到冷藏。",
         "Thawing at room temperature or in hot water warms the outside first, so bacteria grow there while the inside is still frozen. Thawing in the fridge is safest; if in a hurry, seal it and soak in cold water (change it often) or use a microwave, then cook at once. Example: move tomorrow's chicken from the freezer to the fridge tonight.",
         "ការរំលាយនៅសីតុណ្ហភាពបន្ទប់ ឬក្នុងទឹកក្តៅ ធ្វើឱ្យខាងក្រៅក្តៅមុន បាក់តេរីកើននៅខាងក្រៅ ខណៈខាងក្នុងនៅកក។ រំលាយក្នុងទូទឹកកកសុវត្ថិភាពបំផុត។ បើប្រញាប់ វេចឱ្យជិតហើយត្រាំទឹកត្រជាក់ (ប្តូរទឹកញឹកញាប់) ឬប្រើមីក្រូវ៉េវ រួចចម្អិនភ្លាម។ ឧទាហរណ៍៖ សាច់មាន់សម្រាប់ចម្អិនថ្ងៃស្អែក យកពីទូកកមកដាក់ផ្នែកត្រជាក់តាំងពីយប់នេះ។")),
    /* 25 發霉花生 */
    mc(T3("花生或玉米發霉了，應該怎麼處理？", "Your peanuts or maize have gone mouldy. What should you do?", "សណ្តែកដី ឬពោតរបស់អ្នកដុះផ្សិត។ តើគួរធ្វើអ្វី?"),
      [T3("洗一洗再炒熟就能吃", "Wash and roast them, then eat", "លាងហើយលីងឱ្យឆ្អិន រួចញ៉ាំ"),
       T3("挑掉發霉的，其他照吃", "Pick out the mouldy ones and eat the rest", "រើសចោលតែគ្រាប់ដុះផ្សិត ហើយញ៉ាំគ្រាប់ផ្សេង"),
       T3("曬乾後就安全了", "Dry them in the sun and they are safe", "ហាលឱ្យស្ងួត ហើយនឹងមានសុវត្ថិភាព"),
       T3("整批丟掉，不要吃也不要拿去餵牲畜", "Throw the whole batch away; do not eat it or feed it to animals", "បោះចោលទាំងអស់ កុំញ៉ាំ ហើយកុំឱ្យសត្វចិញ្ចឹមស៊ី")], 3,
      T3("花生、玉米發霉可能產生黃麴毒素，會傷肝甚至致癌，煮熟、曬乾都破壞不了。看起來沒發霉的也可能已有毒素。預防：放在乾燥、密封的容器。例如雨季買的花生要盡快吃完，不要放太久。",
         "Mouldy peanuts and maize can contain aflatoxin, which damages the liver and can cause cancer; cooking or sun-drying does not destroy it, and nuts that look fine may already contain it. Prevent it by keeping them dry and sealed. Example: eat peanuts bought in the rainy season soon rather than storing them long.",
         "សណ្តែកដី និងពោតដុះផ្សិត អាចមានជាតិពុលអាហ្វ្លាតុកស៊ីន ដែលធ្វើឱ្យខូចថ្លើម និងអាចបង្កមហារីក។ ការចម្អិន ឬហាលថ្ងៃមិនអាចបំផ្លាញវាបានទេ ហើយគ្រាប់ដែលមើលទៅល្អក៏អាចមានជាតិពុលរួចហើយ។ ការពារដោយទុកឱ្យស្ងួត និងបិទជិត។ ឧទាហរណ៍៖ សណ្តែកដីទិញនៅរដូវភ្លៀង គួរញ៉ាំឱ្យឆាប់អស់ កុំទុកយូរ។")),
    /* 26 米的保存 */
    mc(T3("白米怎麼存放比較不容易長米蟲？", "How should rice be stored so that weevils are less likely?", "តើគួរទុកអង្ករយ៉ាងណា ដើម្បីកុំឱ្យងាយកើតដង្កូវអង្ករ?"),
      [T3("放在密封容器裡，擺在陰涼乾燥處", "In a sealed container in a cool, dry place", "ដាក់ក្នុងធុងបិទជិត នៅកន្លែងត្រជាក់ និងស្ងួត"),
       T3("袋子打開放在廚房地上", "In an open bag on the kitchen floor", "ទុកក្នុងបាវបើកចំហ នៅលើឥដ្ឋផ្ទះបាយ"),
       T3("放在瓦斯爐旁邊", "Next to the gas stove", "ដាក់ជិតចង្ក្រានហ្គាស"),
       T3("放在潮濕的浴室", "In the damp bathroom", "ដាក់ក្នុងបន្ទប់ទឹកសើម")], 0,
      T3("米蟲和黴菌喜歡溫暖潮濕，也會從開口的袋子鑽進去。密封、陰涼、乾燥，加上先買先吃，就能減少浪費。例如把 25 公斤的米分裝到有蓋的桶子，放在離地的架子上。",
         "Weevils and mould love warm, damp places and get into open bags. Sealed, cool, dry storage plus 'first bought, first eaten' cuts waste. Example: split a 25 kg rice sack into lidded buckets and keep them on a shelf off the floor.",
         "ដង្កូវអង្ករ និងផ្សិតចូលចិត្តកន្លែងក្តៅ និងសើម ហើយចូលតាមបាវដែលបើកចំហ។ ទុកបិទជិត ត្រជាក់ ស្ងួត ហើយ 'ទិញមុន ញ៉ាំមុន' នឹងកាត់បន្ថយការខ្ជះខ្ជាយ។ ឧទាហរណ៍៖ ចែកអង្ករ ២៥ គីឡូដាក់ធុងមានគម្រប ហើយដាក់លើធ្នើខ្ពស់ពីឥដ្ឋ។")),
    /* 27 冰箱生肉放底層 */
    mc(T3("冰箱冷藏室裡，生肉最好放在哪一層？", "In the fridge, which shelf is best for raw meat?", "ក្នុងទូទឹកកក តើសាច់ឆៅគួរដាក់នៅធ្នើណាល្អបំផុត?"),
      [T3("最上層", "The top shelf", "ធ្នើខាងលើបំផុត"),
       T3("最下層，裝在有蓋的盒子裡", "The bottom shelf, in a covered container", "ធ្នើខាងក្រោមបំផុត ដាក់ក្នុងប្រអប់មានគម្រប"),
       T3("和蛋糕放在一起", "Together with the cake", "ដាក់ជាមួយនំខេក"),
       T3("冰箱門的架子上", "On the door rack", "នៅលើធ្នើទ្វារទូ")], 1,
      T3("生肉的血水可能滴下來，放最下層並加蓋，就不會滴到已煮好或直接吃的食物上。熟食、剩菜放上層。例如宿舍共用冰箱，大家都把生肉放最底層的盒子裡。",
         "Juices from raw meat can drip; on the bottom shelf in a covered box they cannot drip onto cooked or ready-to-eat food. Keep cooked food and leftovers higher up. Example: in a shared dorm fridge, everyone keeps raw meat in a box on the bottom shelf.",
         "ទឹកឈាមពីសាច់ឆៅអាចស្រក់ចុះ។ ដាក់ធ្នើក្រោមបំផុតក្នុងប្រអប់មានគម្រប នឹងមិនស្រក់លើម្ហូបឆ្អិន ឬអាហារញ៉ាំផ្ទាល់។ ម្ហូបឆ្អិន និងម្ហូបសល់ដាក់ខាងលើ។ ឧទាហរណ៍៖ ទូទឹកកករួមនៅអន្តេវាសិកដ្ឋាន អ្នកទាំងអស់គ្នាដាក់សាច់ឆៅក្នុងប្រអប់នៅធ្នើក្រោមបំផុត។")),
    /* 28 冷氣溫度 */
    mc(T3("想讓冷氣省電又舒服，溫度大約設定在幾度比較好？", "To save power but stay comfortable, about what temperature should the air conditioner be set to?", "ដើម្បីសន្សំភ្លើង ហើយនៅតែស្រួល តើគួរកំណត់ម៉ាស៊ីនត្រជាក់ប្រហែលប៉ុន្មានដឺក្រេ?"),
      [T3("16°C", "16°C", "១៦°C"),
       T3("18°C", "18°C", "១៨°C"),
       T3("20°C", "20°C", "២០°C"),
       T3("25–26°C，搭配電風扇", "25–26°C, together with a fan", "២៥–២៦°C រួមជាមួយកង្ហារ")], 3,
      T3("室內外溫差越大，冷氣越耗電。設 25–26°C 再開電風扇幫空氣流動，體感就很涼快。也要關好門窗、定期清洗濾網。例如辦公室冷氣從 20°C 調到 25°C，電費明顯下降。",
         "The bigger the gap between indoor and outdoor temperature, the more power the AC uses. Set 25–26°C and run a fan to move the air — it feels cool. Also close doors and windows and clean the filter regularly. Example: raising an office AC from 20°C to 25°C cuts the bill noticeably.",
         "គម្លាតសីតុណ្ហភាពក្នុង និងក្រៅកាន់តែធំ ម៉ាស៊ីនត្រជាក់កាន់តែស៊ីភ្លើង។ កំណត់ ២៥–២៦°C ហើយបើកកង្ហារឱ្យខ្យល់ចរាចរ នឹងមានអារម្មណ៍ត្រជាក់។ បិទទ្វារបង្អួចឱ្យជិត ហើយលាងតម្រងជាប្រចាំ។ ឧទាហរណ៍៖ ការិយាល័យដំឡើងម៉ាស៊ីនត្រជាក់ពី ២០°C ទៅ ២៥°C ថ្លៃភ្លើងថយចុះច្បាស់។")),
    /* 29 待機耗電 */
    tf(T3("電視、充電器在待機（沒在用但插著）時，還是會用一點電。", "TVs and chargers still use a little electricity on standby (plugged in but not in use).", "ទូរទស្សន៍ និងឆ្នាំងសាក នៅតែស៊ីភ្លើងបន្តិច ពេលស្ថិតក្នុងស្ថានភាពរង់ចាំ (ដោតប៉ុន្តែមិនប្រើ)។"), true,
      T3("對。很多電器只要插著就有「待機電力」，一年累積起來不少。用有開關的延長線，不用時一次關掉。例如睡前把電視和音響的延長線開關關掉，手機充飽就拔掉充電器。",
         "True. Many appliances draw 'standby power' whenever plugged in, and it adds up over a year. Use a power strip with a switch and turn it off when not in use. Example: switch off the TV and speaker strip before bed and unplug the charger once the phone is full.",
         "ត្រូវ។ ឧបករណ៍ជាច្រើនស៊ី 'ភ្លើងរង់ចាំ' ពេលណាដោតជាប់ ហើយបូកសរុបមួយឆ្នាំគឺច្រើន។ ប្រើព្រីបន្តមានកុងតាក់ ហើយបិទពេលមិនប្រើ។ ឧទាហរណ៍៖ បិទកុងតាក់ព្រីទូរទស្សន៍ និងឧបករណ៍បំពងសំឡេងមុនគេង ហើយដកឆ្នាំងសាកពេលទូរស័ព្ទពេញ។")),
    /* 30 刷牙關水 */
    mc(T3("下面哪一個是省水的好習慣？", "Which of these is a good habit for saving water?", "តើមួយណាខាងក្រោមជាទម្លាប់ល្អសម្រាប់សន្សំទឹក?"),
      [T3("刷牙時讓水龍頭一直開著", "Leave the tap running while brushing teeth", "បើកក្បាលរ៉ូប៊ីណេចោលពេលដុសធ្មេញ"),
       T3("水龍頭滴水不用管", "Ignore a dripping tap", "មិនខ្វល់ក្បាលរ៉ូប៊ីណេស្រក់"),
       T3("刷牙時用杯子裝水，並盡快修好漏水的水龍頭", "Use a cup when brushing teeth and fix leaking taps quickly", "ប្រើកែវដាក់ទឹកពេលដុសធ្មេញ ហើយជួសជុលក្បាលរ៉ូប៊ីណេលេចឱ្យឆាប់"),
       T3("衣服少少幾件也開洗衣機洗", "Run the washing machine for just a few clothes", "បើកម៉ាស៊ីនបោកខោអាវ ទោះមានតែពីរបីដុំ")], 2,
      T3("刷牙開著水龍頭每分鐘會流掉好幾公升水；一直滴水的水龍頭一天也會浪費很多水。洗衣機最好裝滿適量再洗。例如宿舍浴室發現水龍頭滴水，馬上報修。",
         "A running tap wastes several litres a minute while you brush, and a dripping tap wastes a lot every day. Run the washing machine with a full (not overfull) load. Example: if a dorm bathroom tap drips, report it for repair right away.",
         "ក្បាលរ៉ូប៊ីណេបើកចោលពេលដុសធ្មេញ ខ្ជះខ្ជាយទឹកច្រើនលីត្រក្នុងមួយនាទី ហើយក្បាលរ៉ូប៊ីណេស្រក់ក៏ខ្ជះខ្ជាយទឹកច្រើនរាល់ថ្ងៃ។ បោកខោអាវដោយម៉ាស៊ីន គួរដាក់ពេញល្មម។ ឧទាហរណ៍៖ បើឃើញក្បាលរ៉ូប៊ីណេស្រក់ក្នុងបន្ទប់ទឹកអន្តេវាសិកដ្ឋាន រាយការណ៍ឱ្យជួសជុលភ្លាម។")),
    /* 31 夾板 */
    mc(T3("家具用的「夾板」（合板）是怎麼做成的？", "How is plywood used in furniture made?", "តើក្តារបន្ទះ (ផ្លាយវូដ) ដែលប្រើក្នុងគ្រឿងសង្ហារិម ធ្វើយ៉ាងដូចម្តេច?"),
      [T3("把很多層薄木片用膠黏起來，相鄰兩層木紋交叉", "Many thin wood sheets glued together, with the grain of each layer crossing the next", "បន្ទះឈើស្តើងៗច្រើនស្រទាប់ បិទកាវជាប់គ្នា ដោយសាច់ឈើស្រទាប់ជាប់គ្នាឆ្លងកាត់គ្នា"),
       T3("把木屑和紙漿壓在一起", "Sawdust and paper pulp pressed together", "កម្ទេចឈើ និងសាច់ក្រដាសសង្កត់ជាមួយគ្នា"),
       T3("整棵樹直接鋸成一塊板", "A whole tree sawn into one board", "ដើមឈើទាំងមូលអារជាបន្ទះតែមួយ"),
       T3("用塑膠倒模做成", "Made by moulding plastic", "ចាក់ពុម្ពប្លាស្ទិក")], 0,
      T3("夾板是把薄木片一層層交叉黏合（通常是單數層），所以比較不容易裂開或變形，又比實木便宜。例如衣櫃背板和抽屜底常用夾板。木屑壓成的是塑合板（粒片板）。",
         "Plywood is thin wood veneers glued in layers with crossing grain (usually an odd number), so it resists splitting and warping and costs less than solid wood. Example: wardrobe backs and drawer bottoms are often plywood. Board made from pressed wood chips is particleboard.",
         "ផ្លាយវូដ គឺបន្ទះឈើស្តើងបិទកាវជាស្រទាប់ៗ ដោយសាច់ឈើឆ្លងកាត់គ្នា (ជាធម្មតាចំនួនស្រទាប់សេស) ដូច្នេះមិនសូវប្រេះ ឬកោង ហើយថោកជាងឈើសុទ្ធ។ ឧទាហរណ៍៖ ផ្ទៃក្រោយទូខោអាវ និងបាតថតច្រើនប្រើផ្លាយវូដ។ ក្តារធ្វើពីកម្ទេចឈើសង្កត់ហៅថាក្តារបំណែក។")),
    /* 32 藤 */
    mc(T3("做藤椅、藤籃用的「藤」，是從什麼植物來的？", "The rattan used for chairs and baskets comes from what kind of plant?", "តើផ្តៅដែលប្រើធ្វើកៅអី និងកន្ត្រក មកពីរុក្ខជាតិប្រភេទណា?"),
      [T3("竹子", "Bamboo", "ឫស្សី"),
       T3("攀爬生長的棕櫚類植物", "Climbing palms", "រុក្ខជាតិប្រភេទដូងដែលដុះវារឡើង"),
       T3("香蕉樹", "Banana plants", "ដើមចេក"),
       T3("椰子樹的樹幹", "Coconut tree trunks", "គល់ដើមដូង")], 1,
      T3("藤是攀爬型棕櫚的莖，主要產在東南亞熱帶雨林（柬埔寨也有）。它實心、有彈性、可彎曲，和中空有節的竹子不同。藤家具怕長期潮濕和暴曬，要放在通風處。例如藤椅發霉，可用軟刷和肥皂水清洗後陰乾。",
         "Rattan is the stem of climbing palms, found mainly in Southeast Asian rainforests (including Cambodia). It is solid and bends easily, unlike bamboo, which is hollow with joints. Rattan furniture dislikes constant damp and strong sun; keep it in an airy place. Example: if a rattan chair gets mould, scrub with a soft brush and soapy water and dry it in the shade.",
         "ផ្តៅ គឺដើមរបស់រុក្ខជាតិប្រភេទដូងដែលវារឡើង មានច្រើននៅព្រៃត្រូពិចអាស៊ីអាគ្នេយ៍ (ក្នុងនោះមានកម្ពុជា)។ វាសាច់ពេញ ហើយបត់បែនបាន ខុសពីឫស្សីដែលប្រហោង និងមានថ្នាំង។ គ្រឿងសង្ហារិមផ្តៅមិនចូលចិត្តសើមយូរ និងថ្ងៃខ្លាំង គួរដាក់កន្លែងខ្យល់ចេញចូល។ ឧទាហរណ៍៖ បើកៅអីផ្តៅដុះផ្សិត ដុសដោយច្រាសទន់ និងទឹកសាប៊ូ រួចហាលម្លប់។")),
    /* 33 實木保養 */
    mc(T3("實木桌子要怎麼保養，比較不會裂開或留下白圈？", "How do you care for a solid-wood table so it does not crack or get white rings?", "តើត្រូវថែទាំតុឈើសុទ្ធយ៉ាងណា ដើម្បីកុំឱ្យប្រេះ ឬមានស្នាមរង្វង់ស?"),
      [T3("每天用大量水沖洗", "Wash it with lots of water every day", "លាងទឹកច្រើនរាល់ថ្ងៃ"),
       T3("放在太陽直射的窗邊", "Keep it by a window in direct sun", "ដាក់ជិតបង្អួចដែលត្រូវថ្ងៃផ្ទាល់"),
       T3("熱鍋直接放在桌面", "Put hot pots straight on the top", "ដាក់ឆ្នាំងក្តៅលើតុផ្ទាល់"),
       T3("避開陽光直射，熱鍋和水杯下墊杯墊或隔熱墊", "Keep it out of direct sun and use coasters or mats under hot pots and cups", "ចៀសពីពន្លឺថ្ងៃផ្ទាល់ ហើយប្រើទ្រនាប់កែវ ឬទ្រនាប់កម្តៅពីក្រោមឆ្នាំងក្តៅ និងកែវ")], 3,
      T3("木頭會隨溫度濕度伸縮，暴曬會變乾裂開，熱氣和水氣會在表面留下白圈。用擰乾的布擦、馬上擦乾水漬即可。例如會議室實木桌放杯墊，桌面可以用很多年。",
         "Wood swells and shrinks with heat and humidity; strong sun dries and cracks it, and heat or moisture leaves white rings. Wipe with a wrung-out cloth and dry spills at once. Example: with coasters on the meeting-room table, a solid-wood top lasts many years.",
         "ឈើរីក និងរួមតាមកម្តៅ និងសំណើម។ ថ្ងៃខ្លាំងធ្វើឱ្យស្ងួតប្រេះ ហើយកម្តៅ ឬចំហាយទឹកបន្សល់ស្នាមរង្វង់ស។ ជូតដោយក្រណាត់រមួលស្ងួត ហើយជូតទឹកដែលកំពប់ភ្លាម។ ឧទាហរណ៍៖ ដាក់ទ្រនាប់កែវលើតុឈើក្នុងបន្ទប់ប្រជុំ ផ្ទៃតុអាចប្រើបានច្រើនឆ្នាំ។")),
    /* 34 櫃子固定 */
    mc(T3("家裡有高的衣櫃或書架，怎樣可以防止它倒下來壓到小孩？", "How can you stop a tall wardrobe or bookshelf from tipping over onto a child?", "តើធ្វើដូចម្តេចដើម្បីកុំឱ្យទូខោអាវ ឬធ្នើសៀវភៅខ្ពស់ដួលសង្កត់កូនក្មេង?"),
      [T3("用防倒五金固定在牆上，重的東西放下層", "Fix it to the wall with an anti-tip bracket and put heavy things on the lower shelves", "ចាប់វាភ្ជាប់នឹងជញ្ជាំងដោយដែកការពារដួល ហើយដាក់របស់ធ្ងន់នៅធ្នើខាងក្រោម"),
       T3("重的東西都放最上層", "Put all heavy things on the top shelf", "ដាក់របស់ធ្ងន់ទាំងអស់នៅធ្នើខាងលើ"),
       T3("把抽屜全部打開比較穩", "Open all the drawers to make it steadier", "ទាញថតចេញទាំងអស់ ដើម្បីឱ្យនឹងជាង"),
       T3("讓小孩爬上去拿東西", "Let children climb it to get things", "ឱ្យកូនក្មេងឡើងយករបស់")], 0,
      T3("家具傾倒是兒童受傷的重要原因。用固定片或繩把櫃子鎖在牆上，重心放低，抽屜不要同時拉開。例如宿舍的高鐵櫃，維修組用螺絲把上方固定在牆上。",
         "Furniture tip-overs are a major cause of injuries to children. Anchor the unit to the wall with a bracket or strap, keep the weight low, and do not open several drawers at once. Example: maintenance screws the top of tall steel lockers in the dorm to the wall.",
         "ការដួលនៃគ្រឿងសង្ហារិម ជាមូលហេតុសំខាន់នៃរបួសកុមារ។ ចាប់ទូភ្ជាប់នឹងជញ្ជាំងដោយដែកភ្ជាប់ ឬខ្សែ ដាក់ទម្ងន់នៅខាងក្រោម ហើយកុំទាញថតច្រើនក្នុងពេលតែមួយ។ ឧទាហរណ៍៖ ក្រុមជួសជុលចាក់វីសភ្ជាប់ផ្នែកខាងលើនៃទូដែកខ្ពស់នៅអន្តេវាសិកដ្ឋាន ទៅនឹងជញ្ជាំង។")),
    /* 35 十字起子 */
    mc(T3("螺絲頭上是「＋」十字形凹槽，要用哪一種起子？", "A screw head has a cross-shaped (+) slot. Which screwdriver should you use?", "ក្បាលវីសមានរន្ធរាងឈើឆ្កាង (+)។ តើគួរប្រើទួណឺវីសប្រភេទណា?"),
      [T3("一字起子", "Flat-head (slotted) screwdriver", "ទួណឺវីសមុខសំប៉ែត (មុខមួយ)"),
       T3("十字起子（Phillips）", "Phillips (cross-head) screwdriver", "ទួណឺវីសមុខឈើឆ្កាង (Phillips)"),
       T3("六角扳手", "Hex key", "សោកោណប្រាំមួយ"),
       T3("老虎鉗", "Pliers", "ដង្កាប់")], 1,
      T3("十字螺絲用十字起子，大小要合（常見 PH1、PH2）。用錯或太小會讓螺絲頭「滑牙」磨壞。用力時要往下壓再轉。例如換縫紉機皮帶護蓋上的十字螺絲，用 PH2 的起子最合適。",
         "Cross-head screws need a Phillips screwdriver of the right size (commonly PH1, PH2). The wrong type or a size too small strips the screw head. Press down firmly while turning. Example: a PH2 driver suits the cross screws on a sewing-machine belt cover.",
         "វីសមុខឈើឆ្កាងត្រូវប្រើទួណឺវីស Phillips ទំហំត្រូវគ្នា (ទូទៅ PH1, PH2)។ ប្រើខុសប្រភេទ ឬតូចពេក ធ្វើឱ្យក្បាលវីសរលួចខូច។ ពេលមួល ត្រូវសង្កត់ចុះឱ្យណែន។ ឧទាហរណ៍៖ វីសឈើឆ្កាងលើគម្របខ្សែក្រវាត់ម៉ាស៊ីនដេរ ប្រើទួណឺវីស PH2 សមល្អ។")),
    /* 36 捲尺鉤頭 */
    tf(T3("捲尺最前端的金屬鉤頭會前後滑動一點點，表示這把捲尺壞了。", "The metal hook at the end of a tape measure slides back and forth a little — this means the tape is broken.", "ទំពក់ដែកនៅចុងម៉ែត្ររុំ អាចរុញទៅមុខថយក្រោយបន្តិច មានន័យថាម៉ែត្រនោះខូច។"), false,
      T3("錯。鉤頭故意設計成可滑動，滑動的距離剛好等於鉤片的厚度：鉤住物體外緣拉量時它往外滑，頂著牆量內側時它往內推，兩種量法都準確。例如量布寬時鉤住布邊，量窗框內側時頂著框，讀數都對。",
         "False. The hook is meant to slide, by exactly its own thickness: it moves out when hooked on an edge and pushes in when pressed against a wall, so both outside and inside measurements are accurate. Example: hook it on the fabric edge to measure width, or press it into a window frame — both readings are correct.",
         "ខុស។ ទំពក់ត្រូវបានរចនាឱ្យរុញបាន ចម្ងាយស្មើនឹងកម្រាស់ទំពក់ខ្លួនឯង៖ ពេលពាក់គែមវត្ថុហើយទាញ វារុញចេញ ពេលទល់នឹងជញ្ជាំង វារុញចូល ដូច្នេះវាស់ខាងក្រៅ និងខាងក្នុងបានត្រឹមត្រូវ។ ឧទាហរណ៍៖ ពាក់គែមក្រណាត់ដើម្បីវាស់ទទឹង ឬទល់ក្នុងស៊ុមបង្អួច លេខដែលអានបានត្រូវទាំងពីរ។")),
    /* 37 六角扳手 */
    mc(T3("組裝平板包裝家具時，常附一支 L 形的小金屬工具，它叫什麼？", "Flat-pack furniture often comes with a small L-shaped metal tool. What is it called?", "គ្រឿងសង្ហារិមវេចខ្ចប់រាបស្មើ ច្រើនភ្ជាប់មកជាមួយឧបករណ៍ដែកតូចរាង L។ តើវាហៅថាអ្វី?"),
      [T3("一字起子", "Flat-head screwdriver", "ទួណឺវីសមុខសំប៉ែត"),
       T3("扳手（活動扳手）", "Adjustable wrench", "ដង្កាប់មួលអាចកែទំហំ"),
       T3("六角扳手（內六角）", "Hex key (Allen key)", "សោកោណប្រាំមួយ (Allen key)"),
       T3("鑽頭", "Drill bit", "ក្បាលស្វាន")], 2,
      T3("六角扳手用來轉頭上有六角形凹洞的螺絲，便宜、輕巧。長的一端插進螺絲、握短邊可以轉得快，反過來握長邊可以多出力鎖緊。例如組裝鐵架床時，用附的六角扳手鎖緊螺絲。",
         "A hex (Allen) key turns screws with a six-sided hole in the head; it is cheap and light. Put the long end in the screw to turn fast, or the short end in and hold the long arm to tighten harder. Example: use the supplied hex key to tighten the bolts on a metal bunk bed.",
         "សោកោណប្រាំមួយ ប្រើមួលវីសដែលមានរន្ធប្រាំមួយជ្រុងនៅក្បាល ថោក និងស្រាល។ ដាក់ចុងវែងចូលវីសដើម្បីមួលលឿន ឬដាក់ចុងខ្លីចូល ហើយកាន់ដៃវែង ដើម្បីមួលឱ្យណែនជាង។ ឧទាហរណ៍៖ ប្រើសោកោណប្រាំមួយដែលភ្ជាប់មក ដើម្បីមួលប៊ូឡុងគ្រែដែកជាន់ឱ្យណែន។")),
    /* 38 埃及斑蚊孳生處 */
    mc(T3("會傳登革熱的斑蚊（埃及斑蚊）最喜歡在哪裡產卵？", "Where does the Aedes mosquito, which spreads dengue, most like to lay its eggs?", "តើមូសខ្លា (Aedes) ដែលចម្លងគ្រុនឈាម ចូលចិត្តពងនៅឯណាបំផុត?"),
      [T3("流動很快的河水", "Fast-flowing rivers", "ទឹកទន្លេហូរខ្លាំង"),
       T3("乾燥的沙地", "Dry sand", "ដីខ្សាច់ស្ងួត"),
       T3("家裡和附近容器裡的積水，如水缸、花盆底盤、舊輪胎", "Standing water in containers in and around the home, such as water jars, plant saucers and old tyres", "ទឹកដក់ក្នុងភាជន៍នៅក្នុង និងជុំវិញផ្ទះ ដូចជាពាង ចានទ្រាប់ផើងផ្កា និងកង់ចាស់"),
       T3("冷凍庫裡", "Inside the freezer", "ក្នុងទូកក")], 2,
      T3("斑蚊喜歡在住家附近比較乾淨的積水產卵，一個瓶蓋的水就夠。所以要倒掉積水、水缸加蓋、清掉廢輪胎和空罐。例如工廠和宿舍每週巡一次，把屋頂排水溝和空桶的積水清掉。",
         "Aedes lays eggs in fairly clean standing water near homes — a bottle cap of water is enough. Empty standing water, cover water jars and remove old tyres and cans. Example: the factory and dorm do a weekly walk-round to clear water from roof gutters and empty buckets.",
         "មូសខ្លាចូលចិត្តពងក្នុងទឹកដក់ដែលស្អាតល្មមនៅជិតផ្ទះ ទឹកប៉ុនគម្របដបក៏គ្រប់គ្រាន់។ ត្រូវចាក់ទឹកដក់ចោល គ្របពាងទឹក ហើយបោសសម្អាតកង់ចាស់ និងកំប៉ុងទទេ។ ឧទាហរណ៍៖ រោងចក្រ និងអន្តេវាសិកដ្ឋាន ដើរពិនិត្យរៀងរាល់សប្តាហ៍ ដើម្បីចាក់ទឹកដក់ពីលូដំបូល និងធុងទទេ។")),
    /* 39 每週清容器 */
    mc(T3("家裡的水缸、花瓶、寵物水盆，至少多久要倒掉並刷洗一次，才能阻止蚊子長大？", "To stop mosquitoes developing, how often at least should water jars, vases and pet bowls be emptied and scrubbed?", "ដើម្បីបញ្ឈប់មូសកុំឱ្យធំឡើង តើពាងទឹក ថូផ្កា និងចានទឹកសត្វចិញ្ចឹម ត្រូវចាក់ចោល និងដុសលាងយ៉ាងហោចប៉ុន្មានដងម្តង?"),
      [T3("每三個月", "Every three months", "រៀងរាល់បីខែ"),
       T3("每年一次", "Once a year", "ម្តងក្នុងមួយឆ្នាំ"),
       T3("只有雨季結束時", "Only at the end of the rainy season", "តែពេលចប់រដូវភ្លៀង"),
       T3("每週至少一次", "At least once a week", "យ៉ាងហោចម្តងក្នុងមួយសប្តាហ៍")], 3,
      T3("蚊子從卵到成蚊大約只要一週左右，所以每週倒水並刷洗容器內壁（卵會黏在壁上），就能打斷生長。大水缸不能倒的要加蓋，或放衛生單位發的殺幼蟲劑。例如每週六大掃除時順便刷洗水缸。",
         "A mosquito goes from egg to adult in about a week, so emptying and scrubbing containers weekly (eggs stick to the sides) breaks the cycle. Big jars that cannot be emptied should be covered or treated with larvicide from the health service. Example: scrub the water jar during the weekly Saturday clean-up.",
         "មូសពីពងដល់ពេញវ័យ ចំណាយពេលប្រហែលតែមួយសប្តាហ៍ ដូច្នេះចាក់ទឹក និងដុសជញ្ជាំងភាជន៍រៀងរាល់សប្តាហ៍ (ពងជាប់នឹងជញ្ជាំង) នឹងកាត់វដ្តវាបាន។ ពាងធំដែលចាក់ចោលមិនបាន ត្រូវគ្រប ឬដាក់ថ្នាំសម្លាប់ដង្កូវមូសពីមន្ទីរសុខាភិបាល។ ឧទាហរណ៍៖ ដុសលាងពាងទឹកពេលសម្អាតធំរៀងរាល់ថ្ងៃសៅរ៍។")),
    /* 40 斑蚊白天咬人 */
    tf(T3("傳登革熱的斑蚊只在半夜咬人，所以白天不用防蚊。", "The Aedes mosquito that spreads dengue bites only at midnight, so there is no need to protect yourself in the daytime.", "មូសខ្លាដែលចម្លងគ្រុនឈាម ខាំតែពេលកណ្តាលអធ្រាត្រ ដូច្នេះពេលថ្ងៃមិនចាំបាច់ការពារទេ។"), false,
      T3("錯。斑蚊主要在白天咬人，特別是清晨和傍晚。白天也要穿長袖、擦防蚊液；小孩白天睡午覺也要用蚊帳。例如在家帶小孩午睡，掛上蚊帳並清掉屋內積水。",
         "False. Aedes mosquitoes bite mainly in the daytime, especially early morning and late afternoon. Wear long sleeves and repellent by day too, and use a net when children nap. Example: when a child naps at home in the afternoon, hang a mosquito net and clear standing water indoors.",
         "ខុស។ មូសខ្លាខាំភាគច្រើនពេលថ្ងៃ ជាពិសេសពេលព្រឹកព្រលឹម និងពេលល្ងាច។ ពេលថ្ងៃក៏ត្រូវពាក់អាវដៃវែង និងលាបថ្នាំការពារមូស ហើយកូនក្មេងដេកថ្ងៃត្រង់ត្រូវប្រើមុង។ ឧទាហរណ៍៖ ពេលកូនដេកថ្ងៃត្រង់នៅផ្ទះ ចងមុង ហើយចាក់ទឹកដក់ក្នុងផ្ទះចោល។")),
    /* 41 急救箱 */
    mc(T3("家裡的急救箱，下面哪一個做法最正確？", "Which is the best practice for a home first-aid kit?", "តើការអនុវត្តណាត្រឹមត្រូវបំផុតសម្រាប់ប្រអប់សង្គ្រោះបឋមនៅផ្ទះ?"),
      [T3("放在孩子拿不到但大人容易找到的地方，定期檢查有效期限並補充", "Keep it where children cannot reach but adults can find it easily, and check expiry dates and restock regularly", "ដាក់នៅកន្លែងដែលក្មេងចាប់មិនដល់ ប៉ុន្តែមនុស្សធំងាយរក ហើយពិនិត្យថ្ងៃផុតកំណត់ និងបំពេញជាប្រចាំ"),
       T3("藥過期也沒關係，照樣用", "Expired medicine is fine to use", "ថ្នាំផុតកំណត់ក៏គ្មានបញ្ហា ប្រើបានដដែល"),
       T3("鎖起來，鑰匙收在別的城市親戚家", "Lock it and leave the key with a relative in another town", "ចាក់សោទុក ហើយផ្ញើកូនសោនៅផ្ទះសាច់ញាតិនៅក្រុងផ្សេង"),
       T3("放在潮濕的浴室裡", "Keep it in the damp bathroom", "ដាក់ក្នុងបន្ទប់ទឹកសើម")], 0,
      T3("急救箱要在需要時馬上拿得到，裡面放紗布、繃帶、OK 繃、消毒用品、手套、剪刀、體溫計等。藥品怕潮濕和高溫，過期要丟掉。例如每半年檢查一次，用完什麼就寫下來補齊。",
         "A first-aid kit must be at hand at once when needed: gauze, bandages, plasters, antiseptic, gloves, scissors, a thermometer and so on. Medicines dislike damp and heat; throw away expired ones. Example: check it every six months and note anything used so it can be refilled.",
         "ប្រអប់សង្គ្រោះបឋមត្រូវតែយកបានភ្លាមពេលត្រូវការ៖ មារលី បង់រុំ បង់បិទរបួស ថ្នាំសម្លាប់មេរោគ ស្រោមដៃ កន្ត្រៃ ទែម៉ូម៉ែត្រ ជាដើម។ ថ្នាំមិនចូលចិត្តសំណើម និងកម្តៅ ថ្នាំផុតកំណត់ត្រូវបោះចោល។ ឧទាហរណ៍៖ ពិនិត្យរៀងរាល់ប្រាំមួយខែម្តង ហើយកត់របស់ដែលប្រើអស់ ដើម្បីបំពេញ។")),
    /* 42 流鼻血 */
    mc(T3("小孩流鼻血，正確的處理方法是？", "A child has a nosebleed. What is the correct first aid?", "កូនក្មេងហូរឈាមច្រមុះ។ តើការសង្គ្រោះត្រឹមត្រូវគឺអ្វី?"),
      [T3("頭往後仰，讓血流回去", "Tilt the head back so the blood flows back", "ងើយក្បាលទៅក្រោយ ឱ្យឈាមហូរចូលវិញ"),
       T3("平躺在地上", "Lie flat on the floor", "ដេកផ្ងារលើឥដ្ឋ"),
       T3("坐好、身體稍微往前傾，捏住鼻子軟的部分約 10 分鐘", "Sit, lean slightly forward and pinch the soft part of the nose for about 10 minutes", "អង្គុយ ឱនខ្លួនទៅមុខបន្តិច ហើយច្បិចផ្នែកទន់នៃច្រមុះប្រហែល ១០ នាទី"),
       T3("用力擤鼻涕", "Blow the nose hard", "ញីសច្រមុះខ្លាំងៗ")], 2,
      T3("頭往後仰會讓血流進喉嚨，可能嗆到或想吐。往前傾、捏住鼻翼軟處持續壓 10 分鐘，用嘴呼吸。超過 20–30 分鐘止不住或受傷造成的要就醫。例如車間有人天熱流鼻血，請他坐下往前傾捏鼻子。",
         "Tilting the head back sends blood down the throat, causing choking or vomiting. Lean forward, pinch the soft part of the nose for 10 minutes and breathe through the mouth. If it does not stop after 20–30 minutes, or follows an injury, see a doctor. Example: if someone on the line has a nosebleed on a hot day, have them sit, lean forward and pinch the nose.",
         "ការងើយក្បាលធ្វើឱ្យឈាមហូរចូលបំពង់ក ហើយអាចឈ្លក់ ឬក្អួត។ ត្រូវឱនទៅមុខ ច្បិចផ្នែកទន់នៃច្រមុះ ១០ នាទី ហើយដកដង្ហើមតាមមាត់។ បើលើស ២០–៣០ នាទីមិនឈប់ ឬបណ្តាលពីរបួស ត្រូវទៅពេទ្យ។ ឧទាហរណ៍៖ បើមានគេហូរឈាមច្រមុះនៅខ្សែផលិតពេលក្តៅ ឱ្យគាត់អង្គុយ ឱនទៅមុខ ហើយច្បិចច្រមុះ។")),
    /* 43 小房間收納 */
    mc(T3("宿舍房間很小，下面哪一個收納方法最好？", "The dorm room is very small. Which storage idea is best?", "បន្ទប់អន្តេវាសិកដ្ឋានតូចណាស់។ តើវិធីរៀបចំរបស់មួយណាល្អបំផុត?"),
      [T3("東西都堆在門口", "Pile everything by the door", "គរបស់ទាំងអស់នៅមាត់ទ្វារ"),
       T3("把電線和插座藏在衣服堆下面", "Hide cables and sockets under piles of clothes", "លាក់ខ្សែភ្លើង និងព្រីនៅក្រោមគំនរខោអាវ"),
       T3("多買大型家具把房間塞滿", "Buy more big furniture to fill the room", "ទិញគ្រឿងសង្ហារិមធំៗបន្ថែមឱ្យពេញបន្ទប់"),
       T3("往上利用牆面（層架、掛鉤）和床底收納箱，走道和門口保持暢通", "Use the walls (shelves, hooks) and boxes under the bed, keeping the walkway and door clear", "ប្រើជញ្ជាំង (ធ្នើ ទំពក់) និងប្រអប់ក្រោមគ្រែ ហើយទុកផ្លូវដើរ និងមាត់ទ្វារឱ្យទំនេរ")], 3,
      T3("小空間要「往上、往下」找空間，並保持出入口暢通，萬一失火才逃得出去。插座附近不要堆衣物，以免過熱起火。例如用掛鉤掛毛巾和包包、用有蓋的箱子放床底，就像工廠 5S 的「整頓」。",
         "In a small space, use height and the space under things, and keep the exit clear so you can escape in a fire. Do not pile clothes near sockets, which can overheat. Example: hang towels and bags on hooks and keep lidded boxes under the bed — just like 'Set in order' in 5S at the factory.",
         "នៅកន្លែងតូច ត្រូវប្រើកម្ពស់ និងកន្លែងខាងក្រោម ហើយទុកច្រកចេញចូលឱ្យទំនេរ ដើម្បីអាចរត់ចេញបានពេលអគ្គិភ័យ។ កុំគរខោអាវជិតព្រីភ្លើង ព្រោះអាចក្តៅហួស ហើយឆេះ។ ឧទាហរណ៍៖ ព្យួរកន្សែង និងកាបូបលើទំពក់ ហើយដាក់ប្រអប់មានគម្របក្រោមគ្រែ ដូច 'រៀបចំឱ្យមានសណ្តាប់ធ្នាប់' ក្នុង 5S នៅរោងចក្រ។")),
    /* 44 對流通風 */
    tf(T3("打開房間兩邊相對的窗戶（對流通風），比只開一扇窗更能讓空氣流通、減少濕氣和黴菌。", "Opening windows on two opposite sides of a room (cross-ventilation) moves air better than opening just one, reducing damp and mould.", "ការបើកបង្អួចពីរខាងទល់មុខគ្នានៃបន្ទប់ (ខ្យល់ឆ្លងកាត់) ធ្វើឱ្យខ្យល់ចេញចូលល្អជាងបើកតែមួយ ហើយកាត់បន្ថយសំណើម និងផ្សិត។"), true,
      T3("對。空氣需要「一進一出」才會流動，兩邊開窗形成對流，能把濕氣、煮飯油煙和異味帶走。只開一扇窗空氣多半不動。例如雨季在室內晾衣服時，打開兩邊窗戶或開風扇，衣服乾得快也不容易長霉。",
         "True. Air needs a way in and a way out to flow; windows on both sides create a through-draught that carries away damp, cooking fumes and smells. With one window open the air mostly stays still. Example: when drying clothes indoors in the rainy season, open windows on both sides or run a fan — clothes dry faster and do not get mouldy.",
         "ត្រូវ។ ខ្យល់ត្រូវការច្រកចូល និងច្រកចេញ ទើបហូរបាន។ បើកបង្អួចសងខាងបង្កើតខ្យល់ឆ្លងកាត់ ដែលនាំសំណើម ផ្សែងធ្វើម្ហូប និងក្លិនចេញ។ បើកតែបង្អួចមួយ ខ្យល់ភាគច្រើននៅស្ងៀម។ ឧទាហរណ៍៖ ពេលហាលខោអាវក្នុងផ្ទះរដូវភ្លៀង បើកបង្អួចសងខាង ឬបើកកង្ហារ ខោអាវឆាប់ស្ងួត ហើយមិនងាយដុះផ្សិត។"))
  ]);
})();

/* food 追加 (2026-11-28) */
(function () {
  const ADD = window.QUIZ_ADD; if (!ADD) return;
  const T3 = (zh, en, km) => [zh, en, km];
  const mc = (q, o, a, ex) => ({ t: 'mc', q, o, a, ex });
  const tf = (q, a, ex) => ({ t: 'tf', q, a: a ? 0 : 1, ex });
  ADD('food', [
    /* 1 Nom banh chok */
    mc(T3("柬埔寨早餐「Nom banh chok」（高棉米線）是什麼？", "What is the Cambodian breakfast 'nom banh chok' (Khmer noodles)?", "តើអាហារពេលព្រឹក 'នំបញ្ចុក' ជាអ្វី?"),
      [T3("炸香蕉配椰糖", "Fried banana with palm sugar", "ចេកចៀនជាមួយស្ករត្នោត"),
       T3("新鮮米線淋上魚肉綠咖哩湯，配生菜", "Fresh rice noodles topped with a green fish curry and fresh vegetables", "នំបញ្ចុកស្រស់ ចាក់សម្លប្រហើរត្រីពណ៌បៃតង ញ៉ាំជាមួយបន្លែស្រស់"),
       T3("烤雞配薯條", "Roast chicken with chips", "មាន់អាំងជាមួយដំឡូងបំពង"),
       T3("牛肉炒飯", "Beef fried rice", "បាយឆាសាច់គោ")], 1,
      T3("Nom banh chok 是新鮮米線，淋上用魚肉、香茅、薑黃等做的綠色咖哩湯，再加豆芽、香草、黃瓜等生菜。例如：很多同事上班前會在工廠門口的小攤吃一碗當早餐。",
         "Nom banh chok is fresh rice noodles with a green curry made from fish, lemongrass and turmeric, served with bean sprouts, herbs and cucumber. Example: many workers eat a bowl at a stall by the factory gate before their shift.",
         "នំបញ្ចុកគឺជាសរសៃនំស្រស់ ចាក់សម្លប្រហើរធ្វើពីត្រី ស្លឹកគ្រៃ និងរមៀត ញ៉ាំជាមួយសណ្តែកបណ្តុះ ជីរ និងត្រសក់។ ឧទាហរណ៍៖ បុគ្គលិកជាច្រើនញ៉ាំមួយចាននៅតូបមុខរោងចក្រ មុនចូលវេន។")),
    /* 2 Lok lak */
    mc(T3("柬埔寨菜「Lok lak」通常會配哪一種沾醬？", "Cambodian 'lok lak' is usually served with which dipping sauce?", "តើម្ហូប 'ឡុកឡាក់' ជាធម្មតាញ៉ាំជាមួយទឹកជ្រលក់អ្វី?"),
      [T3("番茄醬加美乃滋", "Ketchup and mayonnaise", "ទឹកប៉េងប៉ោះ និងម៉ាយ៉ូណេស"),
       T3("花生醬", "Peanut sauce", "ទឹកសណ្តែកដី"),
       T3("萊姆汁加黑胡椒和鹽", "Lime juice with black pepper and salt", "ទឹកក្រូចឆ្មាលាយម្រេច និងអំបិល"),
       T3("甜辣醬", "Sweet chilli sauce", "ទឹកម្ទេសផ្អែម")], 2,
      T3("Lok lak 是醃過的牛肉丁大火快炒，配生菜、番茄、洋蔥和白飯，沾「萊姆汁＋黑胡椒＋鹽」的沾醬（tuk meric）。它和越南的「搖晃牛肉」（bò lúc lắc）是親戚。例如：員工聚餐常點這道菜。",
         "Lok lak is marinated beef cubes stir-fried over high heat, served with lettuce, tomato, onion and rice, and dipped in lime juice with black pepper and salt (tuk meric). It is related to Vietnam's 'shaking beef' (bò lúc lắc). Example: it is a popular dish at staff dinners.",
         "ឡុកឡាក់ គឺសាច់គោហាន់ជាដុំតូចៗ ប្រឡាក់គ្រឿង ឆាភ្លើងខ្លាំង ញ៉ាំជាមួយសាឡាត់ ប៉េងប៉ោះ ខ្ទឹមបារាំង និងបាយ ហើយជ្រលក់ទឹកម្រេច (ក្រូចឆ្មា ម្រេច អំបិល)។ វាជាប់ទាក់ទងនឹងម្ហូបវៀតណាម bò lúc lắc។ ឧទាហរណ៍៖ ពេលជប់លៀងបុគ្គលិក គេចូលចិត្តកុម្ម៉ង់ម្ហូបនេះ។")),
    /* 3 Kuy teav */
    mc(T3("柬埔寨的「粿條」（Kuy teav）是什麼樣的食物？", "What kind of food is Cambodian 'kuy teav'?", "តើ 'គុយទាវ' ជាអាហារប្រភេទអ្វី?"),
      [T3("甜點", "A dessert", "បង្អែម"),
       T3("烤魚", "Grilled fish", "ត្រីអាំង"),
       T3("椰子飲料", "A coconut drink", "ភេសជ្ជៈដូង"),
       T3("米粉湯，常用豬骨熬湯", "A rice-noodle soup, often with pork-bone broth", "ស៊ុបគុយទាវសរសៃអង្ករ ច្រើនតែស្ងោរពីឆ្អឹងជ្រូក")], 3,
      T3("Kuy teav 是米粉湯，湯頭多用豬骨慢熬，加豬肉、肉丸或海鮮，桌上自己加萊姆、辣椒、蒜油調味，是柬埔寨很受歡迎的早餐。例如：夜班下班後吃一碗熱湯粉，暖胃又好消化。",
         "Kuy teav is a rice-noodle soup, usually with a slow-cooked pork-bone broth, topped with pork, meatballs or seafood; you add lime, chilli and garlic oil at the table. It is a favourite Cambodian breakfast. Example: after a night shift, a hot bowl is warm and easy to digest.",
         "គុយទាវ គឺជាស៊ុបសរសៃអង្ករ ទឹកស៊ុបច្រើនតែស្ងោរយូរពីឆ្អឹងជ្រូក ដាក់សាច់ជ្រូក ប្រហិត ឬគ្រឿងសមុទ្រ ហើយបន្ថែមក្រូចឆ្មា ម្ទេស ខ្ទឹមចៀនខ្លួនឯង។ វាជាអាហារពេលព្រឹកដ៏ពេញនិយមនៅកម្ពុជា។ ឧទាហរណ៍៖ ក្រោយវេនយប់ ស៊ុបក្តៅមួយចានធ្វើឱ្យកក់ក្តៅ និងងាយរំលាយ។")),
    /* 4 Bai sach chrouk */
    mc(T3("柬埔寨早餐「Bai sach chrouk」的主要內容是？", "What is the Cambodian breakfast 'bai sach chrouk'?", "តើអាហារពេលព្រឹក 'បាយសាច់ជ្រូក' មានអ្វីខ្លះ?"),
      [T3("烤豬肉配白飯和醃菜", "Grilled pork on rice with pickled vegetables", "សាច់ជ្រូកអាំងលើបាយ ជាមួយជ្រក់"),
       T3("雞肉麵包", "Chicken sandwich", "នំប៉័ងសាច់មាន់"),
       T3("蔬菜沙拉", "Vegetable salad", "សាឡាត់បន្លែ"),
       T3("海鮮粥", "Seafood porridge", "បបរគ្រឿងសមុទ្រ")], 0,
      T3("Bai sach chrouk 就是「豬肉飯」：豬肉先用椰奶、大蒜等醃，再用炭火慢烤，放在白飯上，配醃黃瓜和紅蘿蔔，常附一碗清湯。例如：早上路邊攤最常見的平價早餐之一。",
         "Bai sach chrouk means 'pork rice': pork marinated in coconut milk and garlic, grilled slowly over charcoal and served on rice with pickled cucumber and carrot, often with a small bowl of broth. Example: it is one of the most common cheap breakfasts at roadside stalls.",
         "បាយសាច់ជ្រូក គឺសាច់ជ្រូកប្រឡាក់ខ្ទិះដូង និងខ្ទឹមស អាំងលើភ្លើងធ្យូងយឺតៗ ដាក់លើបាយ ជាមួយជ្រក់ត្រសក់ និងការ៉ុត ច្រើនមានស៊ុបមួយចានតូចផង។ ឧទាហរណ៍៖ វាជាអាហារពេលព្រឹកតម្លៃថោកដែលឃើញច្រើនបំផុតនៅតូបតាមផ្លូវ។")),
    /* 5 Num pang */
    mc(T3("柬埔寨的法國麵包夾餡「Num pang」，麵包的做法主要受哪個國家影響？", "Cambodia's baguette sandwich 'num pang' was mainly influenced by which country's bread?", "នំប៉័ងខ្មែរ 'នំប៉័ងពាក់កណ្តាល' ទទួលឥទ្ធិពលពីនំប៉័ងរបស់ប្រទេសណា?"),
      [T3("日本", "Japan", "ជប៉ុន"),
       T3("印度", "India", "ឥណ្ឌា"),
       T3("美國", "USA", "សហរដ្ឋអាមេរិក"),
       T3("法國", "France", "បារាំង")], 3,
      T3("法國殖民時期把長棍麵包（baguette）帶到柬埔寨、越南、寮國。柬埔寨人在裡面夾肉醬、火腿、醃菜和辣椒，變成自己的 num pang。例如：越南的 bánh mì 也是同樣的來源。",
         "During the French colonial period the baguette came to Cambodia, Vietnam and Laos. Cambodians fill it with pâté, ham, pickles and chilli, making their own num pang. Example: Vietnam's bánh mì has the same origin.",
         "ក្នុងសម័យអាណានិគមបារាំង នំប៉័ងបារាំង (baguette) ត្រូវបាននាំមកកម្ពុជា វៀតណាម និងឡាវ។ ខ្មែរបានដាក់ប៉ាតេ សាច់ក្រក ជ្រក់ និងម្ទេស ក្លាយជានំប៉័ងខ្មែរ។ ឧទាហរណ៍៖ bánh mì របស់វៀតណាមក៏មានដើមកំណើតដូចគ្នា។")),
    /* 6 Kampot pepper */
    tf(T3("貢布胡椒（Kampot pepper）是柬埔寨受「地理標示」保護的有名特產。", "Kampot pepper is a famous Cambodian product protected as a geographical indication (GI).", "ម្រេចកំពត គឺជាផលិតផលល្បីរបស់កម្ពុជា ដែលការពារដោយសញ្ញាភូមិសាស្ត្រ។"), true,
      T3("對。只有在貢布、白馬一帶按規定種植的胡椒，才能叫「貢布胡椒」，歐盟也承認它的地理標示。有黑、紅、白幾種。例如：就像只有法國香檳區的氣泡酒才能叫香檳。",
         "True. Only pepper grown by the rules in the Kampot and Kep area can be called 'Kampot pepper', and the EU also recognises its GI. It comes in black, red and white. Example: just as only sparkling wine from France's Champagne region can be called champagne.",
         "ត្រូវ។ មានតែម្រេចដែលដាំតាមលក្ខខណ្ឌនៅតំបន់កំពត និងកែប ទើបអាចហៅថា 'ម្រេចកំពត' ហើយសហភាពអឺរ៉ុបក៏ទទួលស្គាល់សញ្ញាភូមិសាស្ត្រនេះដែរ។ មានម្រេចខ្មៅ ក្រហម និងស។ ឧទាហរណ៍៖ ដូចជាមានតែស្រាពពុះពីតំបន់ Champagne នៃប្រទេសបារាំង ទើបហៅថា champagne។")),
    /* 7 Bubble tea */
    mc(T3("珍珠奶茶最早是在哪裡發明的？", "Where was bubble tea (pearl milk tea) first created?", "តើតែគុជ (bubble tea) ត្រូវបានបង្កើតដំបូងនៅទីណា?"),
      [T3("日本", "Japan", "ជប៉ុន"),
       T3("泰國", "Thailand", "ថៃ"),
       T3("台灣", "Taiwan", "តៃវ៉ាន់"),
       T3("美國", "USA", "សហរដ្ឋអាមេរិក")], 2,
      T3("珍珠奶茶 1980 年代在台灣出現，把粉圓加進奶茶裡，後來紅遍全世界。例如：現在金邊街上到處都有手搖飲料店，但它的家鄉是台灣。",
         "Bubble tea appeared in Taiwan in the 1980s by adding tapioca balls to milk tea, and later spread around the world. Example: there are tea shops all over Phnom Penh now, but its home is Taiwan.",
         "តែគុជកើតមាននៅតៃវ៉ាន់ក្នុងទសវត្សរ៍ ១៩៨០ ដោយដាក់គុជម្សៅទៅក្នុងតែទឹកដោះគោ ហើយក្រោយមកល្បីពាសពេញពិភពលោក។ ឧទាហរណ៍៖ ឥឡូវនេះមានហាងតែនៅគ្រប់ផ្លូវក្នុងភ្នំពេញ ប៉ុន្តែស្រុកកំណើតរបស់វាគឺតៃវ៉ាន់។")),
    /* 8 Tapioca */
    tf(T3("珍珠奶茶裡的「珍珠」主要是用木薯澱粉做的。", "The 'pearls' in bubble tea are mainly made from cassava (tapioca) starch.", "'គុជ' ក្នុងតែគុជ ធ្វើពីម្សៅដំឡូងមីជាចម្បង។"), true,
      T3("對。珍珠（粉圓）用木薯澱粉加水揉成小球再煮，所以 Q 彈；加黑糖就變成深色。它主要是澱粉，熱量不低，要適量。例如：柬埔寨也種很多木薯，是重要的農產品。",
         "True. The pearls are tapioca (cassava) starch rolled into small balls and boiled, which makes them chewy; brown sugar gives the dark colour. They are mostly starch and not low in energy, so enjoy in moderation. Example: Cambodia also grows a lot of cassava as a major crop.",
         "ត្រូវ។ គុជធ្វើពីម្សៅដំឡូងមីលាយទឹក ក្លាសជាគ្រាប់តូចៗ ហើយស្ងោរ ទើបវាស្វិតល្អ។ ស្ករត្នោតធ្វើឱ្យវាមានពណ៌ខ្មៅ។ វាភាគច្រើនជាម្សៅ ហើយមានថាមពលច្រើន ដូច្នេះគួរញ៉ាំល្មម។ ឧទាហរណ៍៖ កម្ពុជាក៏ដាំដំឡូងមីច្រើន ជាដំណាំសំខាន់មួយ។")),
    /* 9 Peking duck */
    mc(T3("「北京烤鴨」最有名的吃法是？", "What is the classic way to eat Peking duck?", "តើរបៀបញ៉ាំទាអាំងប៉េកាំងបែបប្រពៃណីគឺបែបណា?"),
      [T3("脆皮鴨肉片包進薄餅，加蔥和甜麵醬", "Slices of crispy-skinned duck wrapped in thin pancakes with spring onion and sweet bean sauce", "ចំណិតទាស្បែកស្រួយ រុំក្នុងនំបាញ់ឆែវស្តើង ជាមួយស្លឹកខ្ទឹម និងទឹកសៀងផ្អែម"),
       T3("鴨肉煮成咖哩配飯", "Duck curry with rice", "ការីទាជាមួយបាយ"),
       T3("生鴨肉沾醬油", "Raw duck dipped in soy sauce", "សាច់ទាឆៅជ្រលក់ទឹកស៊ីអ៊ីវ"),
       T3("鴨肉打成果汁", "Duck blended into a juice", "សាច់ទាកិនធ្វើជាទឹកផ្លែឈើ")], 0,
      T3("北京烤鴨來自中國北京，把鴨子烤到皮又薄又脆，由師傅片成薄片，用薄餅包著蔥絲、黃瓜和甜麵醬吃。例如：就像一份「捲餅」，每一口都有肉、菜和醬。",
         "Peking duck comes from Beijing, China. The duck is roasted until the skin is thin and crispy, sliced by the chef, and wrapped in thin pancakes with spring onion, cucumber and sweet bean sauce. Example: like a small wrap with meat, vegetables and sauce in every bite.",
         "ទាអាំងប៉េកាំងមកពីទីក្រុងប៉េកាំង ប្រទេសចិន។ គេអាំងទារហូតស្បែកស្តើង និងស្រួយ ចុងភៅចិតជាចំណិតស្តើង ហើយរុំក្នុងនំបាញ់ឆែវស្តើងជាមួយស្លឹកខ្ទឹម ត្រសក់ និងទឹកសៀងផ្អែម។ ឧទាហរណ៍៖ ដូចនំរុំតូចមួយ ដែលគ្រប់មាត់មានសាច់ បន្លែ និងទឹកជ្រលក់។")),
    /* 10 Mapo tofu */
    mc(T3("麻婆豆腐是中國哪一個地方的菜，吃起來又麻又辣？", "Mapo tofu, which is both numbing and spicy, comes from which region of China?", "តើម្ហូបតៅហ៊ូម៉ាប៉ូ ដែលហឹរ និងស្ពឹកអណ្តាត មកពីតំបន់ណានៃប្រទេសចិន?"),
      [T3("廣東", "Guangdong (Canton)", "កាតាំង"),
       T3("上海", "Shanghai", "សៀងហៃ"),
       T3("北京", "Beijing", "ប៉េកាំង"),
       T3("四川", "Sichuan", "ស៊ីឈួន")], 3,
      T3("麻婆豆腐是四川（成都）名菜。「麻」來自花椒，會讓舌頭有刺刺麻麻的感覺；「辣」來自辣椒和豆瓣醬。廣東菜比較清淡。例如：吃不了辣的同事，點菜時可以請店家少放辣。",
         "Mapo tofu is a famous dish from Sichuan (Chengdu). The numbing feeling comes from Sichuan peppercorns; the heat comes from chilli and chilli-bean paste. Cantonese food is milder. Example: a co-worker who can't eat spicy food can ask for less chilli when ordering.",
         "តៅហ៊ូម៉ាប៉ូ ជាម្ហូបល្បីរបស់ខេត្តស៊ីឈួន (ឆេងទូ)។ អារម្មណ៍ស្ពឹកអណ្តាតមកពីម្រេចស៊ីឈួន ឯភាពហឹរមកពីម្ទេស និងសៀងម្ទេស។ ម្ហូបកាតាំងមិនសូវហឹរទេ។ ឧទាហរណ៍៖ មិត្តរួមការងារដែលញ៉ាំហឹរមិនបាន អាចសុំឱ្យដាក់ម្ទេសតិចពេលកុម្ម៉ង់។")),
    /* 11 Pad thai */
    mc(T3("泰國名菜「Pad Thai」（泰式炒河粉）的主食材是？", "What is the main base of the Thai dish 'pad thai'?", "តើគ្រឿងចម្បងនៃម្ហូបថៃ 'ផាត់ថៃ' គឺអ្វី?"),
      [T3("馬鈴薯", "Potatoes", "ដំឡូងបារាំង"),
       T3("炒米粉（河粉），加蛋、豆芽、花生", "Stir-fried rice noodles with egg, bean sprouts and peanuts", "គុយទាវឆា ជាមួយស៊ុត សណ្តែកបណ្តុះ និងសណ្តែកដី"),
       T3("白麵包", "White bread", "នំប៉័ងស"),
       T3("玉米片", "Corn flakes", "ពោតចំណិតស្ងួត")], 1,
      T3("Pad Thai 是把米粉和蛋、豆腐、蝦、豆芽一起炒，用羅望子、魚露、糖調出酸甜鹹，再撒花生碎、擠萊姆。例如：它是曼谷街頭最常見的炒麵之一。",
         "Pad thai is rice noodles stir-fried with egg, tofu, shrimp and bean sprouts, seasoned sweet-sour-salty with tamarind, fish sauce and sugar, then topped with crushed peanuts and lime. Example: it is one of the most common street noodles in Bangkok.",
         "ផាត់ថៃ គឺគុយទាវឆាជាមួយស៊ុត តៅហ៊ូ បង្គា និងសណ្តែកបណ្តុះ ប្រឡាក់អំពិល ទឹកត្រី និងស្ករ ឱ្យមានរសជាតិជូរ ផ្អែម ប្រៃ រួចរោយសណ្តែកដីបុក និងច្របាច់ក្រូចឆ្មា។ ឧទាហរណ៍៖ វាជាមីឆាដែលឃើញច្រើនបំផុតនៅតាមផ្លូវក្នុងទីក្រុងបាងកក។")),
    /* 12 Tom yum */
    mc(T3("2024 年被列入聯合國教科文組織「人類非物質文化遺產」的泰國湯是？", "Which Thai soup was added to UNESCO's Intangible Cultural Heritage list in 2024?", "តើស៊ុបថៃមួយណា ត្រូវបានចុះក្នុងបញ្ជីបេតិកភណ្ឌវប្បធម៌អរូបីរបស់យូណេស្កូ ក្នុងឆ្នាំ ២០២៤?"),
      [T3("越南河粉", "Pho", "ផើ"),
       T3("味噌湯", "Miso soup", "ស៊ុបមីសូ"),
       T3("冬蔭功（酸辣蝦湯）", "Tom yum kung (spicy and sour shrimp soup)", "ត្មយំគុង (ស៊ុបបង្គាជូរហឹរ)"),
       T3("羅宋湯", "Borscht", "ស៊ុបបរស្ត")], 2,
      T3("冬蔭功用香茅、南薑、檸檬葉、辣椒、萊姆和蝦煮成，又酸又辣又香。2024 年 12 月列入 UNESCO 人類非物質文化遺產。例如：柬埔寨也有類似的酸湯「samlor machu」。",
         "Tom yum kung is cooked with lemongrass, galangal, kaffir lime leaves, chilli, lime and shrimp: sour, spicy and fragrant. It was added to UNESCO's Intangible Cultural Heritage list in December 2024. Example: Cambodia has a similar sour soup, samlor machu.",
         "ត្មយំគុង ស្ងោរជាមួយស្លឹកគ្រៃ រំដេង ស្លឹកក្រូចសើច ម្ទេស ក្រូចឆ្មា និងបង្គា មានរសជាតិជូរ ហឹរ និងក្រអូប។ វាត្រូវបានចុះក្នុងបញ្ជីបេតិកភណ្ឌវប្បធម៌អរូបីយូណេស្កូ នៅខែធ្នូ ឆ្នាំ ២០២៤។ ឧទាហរណ៍៖ កម្ពុជាក៏មានសម្លម្ជូរស្រដៀងគ្នាដែរ។")),
    /* 13 Som tam */
    mc(T3("泰國和寮國很常見的「Som tam」是用什麼做的沙拉？", "'Som tam', common in Thailand and Laos, is a salad made mainly from what?", "តើ 'បុកល្ហុង' (som tam) ដែលពេញនិយមនៅថៃ និងឡាវ ធ្វើពីអ្វីជាចម្បង?"),
      [T3("青木瓜絲", "Shredded green papaya", "ល្ហុងខ្ចីចិតជាសរសៃ"),
       T3("生菜和起司", "Lettuce and cheese", "សាឡាត់ និងឈីស"),
       T3("馬鈴薯泥", "Mashed potato", "ដំឡូងបារាំងកិន"),
       T3("蘋果和葡萄", "Apples and grapes", "ប៉ោម និងទំពាំងបាយជូរ")], 0,
      T3("Som tam 是把青木瓜刨成絲，在臼裡和辣椒、大蒜、萊姆、魚露、番茄一起搗。柬埔寨也有很像的「bok lahong」。例如：在臼裡「搗」就是它的名字由來（tam ＝搗）。",
         "Som tam is green papaya shredded and pounded in a mortar with chilli, garlic, lime, fish sauce and tomato. Cambodia has a very similar dish, bok lahong. Example: 'tam' means to pound, which is how the dish is made.",
         "Som tam គឺល្ហុងខ្ចីចិតជាសរសៃ បុកក្នុងត្បាល់ជាមួយម្ទេស ខ្ទឹមស ក្រូចឆ្មា ទឹកត្រី និងប៉េងប៉ោះ។ កម្ពុជាក៏មាន 'បុកល្ហុង' ស្រដៀងគ្នាណាស់។ ឧទាហរណ៍៖ ពាក្យ 'tam' មានន័យថា បុក ដែលជារបៀបធ្វើម្ហូបនេះ។")),
    /* 14 Pho */
    mc(T3("越南河粉（Phở）的麵條是用什麼做的？", "What are the noodles in Vietnamese phở made from?", "តើសរសៃនៃ ផើ (phở) វៀតណាម ធ្វើពីអ្វី?"),
      [T3("小麥", "Wheat", "ស្រូវសាលី"),
       T3("綠豆", "Mung beans", "សណ្តែកបាយ"),
       T3("蕎麥", "Buckwheat", "ស្រូវ buckwheat"),
       T3("米", "Rice", "អង្ករ")], 3,
      T3("Phở 用的是扁扁的米製河粉，配牛肉或雞肉清湯，湯裡有八角、肉桂、烤洋蔥和薑的香味，再加九層塔、豆芽、萊姆。例如：它和柬埔寨的 kuy teav 一樣都是米粉湯。",
         "Phở uses flat rice noodles in a clear beef or chicken broth flavoured with star anise, cinnamon, charred onion and ginger, topped with Thai basil, bean sprouts and lime. Example: like Cambodian kuy teav, it is a rice-noodle soup.",
         "ផើ ប្រើសរសៃអង្ករសំប៉ែត ក្នុងស៊ុបថ្លាសាច់គោ ឬសាច់មាន់ ដែលមានក្លិនផ្កាចន្ទន៍ សំបកឈើទេព្វ ខ្ទឹមបារាំងដុត និងខ្ញី ហើយដាក់ជីរនាងវង សណ្តែកបណ្តុះ និងក្រូចឆ្មា។ ឧទាហរណ៍៖ ដូចគុយទាវខ្មែរដែរ វាជាស៊ុបសរសៃអង្ករ។")),
    /* 15 Banh mi */
    mc(T3("越南的「Bánh mì」是指什麼？", "What is Vietnamese 'bánh mì'?", "តើ 'Bánh mì' របស់វៀតណាមជាអ្វី?"),
      [T3("一種米線湯", "A rice-noodle soup", "ស៊ុបនំបញ្ចុកមួយប្រភេទ"),
       T3("夾肉和醃菜的法國麵包", "A baguette sandwich with meat and pickles", "នំប៉័ងបារាំងញាត់សាច់ និងជ្រក់"),
       T3("春捲", "A spring roll", "ណែមចៀន"),
       T3("椰子咖啡", "Coconut coffee", "កាហ្វេដូង")], 1,
      T3("Bánh mì 在越南話是「麵包」，通常指夾了肉醬、肉片、醃紅白蘿蔔、香菜和辣椒的法國麵包，和柬埔寨的 num pang 很像。例如：上班趕時間時，一個麵包就是方便的早餐。",
         "Bánh mì means 'bread' in Vietnamese and usually refers to a baguette filled with pâté, meat, pickled carrot and radish, coriander and chilli, very like Cambodia's num pang. Example: when you are in a hurry before work, one sandwich makes an easy breakfast.",
         "Bánh mì មានន័យថា 'នំប៉័ង' ជាភាសាវៀតណាម ជាធម្មតាសំដៅលើនំប៉័ងបារាំងញាត់ប៉ាតេ សាច់ ជ្រក់ការ៉ុត និងឆៃថាវ វ៉ាន់ស៊ុយ និងម្ទេស ស្រដៀងនឹងនំប៉័ងខ្មែរខ្លាំងណាស់។ ឧទាហរណ៍៖ ពេលប្រញាប់មុនចូលធ្វើការ នំប៉័ងមួយគឺជាអាហារពេលព្រឹកងាយស្រួល។")),
    /* 16 Sushi */
    mc(T3("日本壽司最重要、一定會有的部分是？", "What is the key part that every Japanese sushi has?", "តើផ្នែកសំខាន់ដែលស៊ូស៊ីជប៉ុនគ្រប់ប្រភេទត្រូវមានគឺអ្វី?"),
      [T3("生魚片", "Raw fish", "ត្រីឆៅ"),
       T3("海苔", "Seaweed", "សារាយ"),
       T3("用醋調味的米飯", "Rice seasoned with vinegar", "បាយប្រឡាក់ទឹកខ្មេះ"),
       T3("芥末", "Wasabi", "វ៉ាសាប៊ិ")], 2,
      T3("「壽司」的關鍵是醋飯（加醋、糖、鹽調味的米飯）。上面可以放生魚、煮過的蝦、蛋或蔬菜，不一定是生魚，也不一定有海苔。例如：玉子燒壽司上面就是煎蛋。",
         "The key to sushi is the vinegared rice (rice seasoned with vinegar, sugar and salt). The topping can be raw fish, cooked shrimp, egg or vegetables, so raw fish and seaweed are not required. Example: tamago sushi is topped with sweet omelette.",
         "គន្លឹះនៃស៊ូស៊ីគឺបាយប្រឡាក់ទឹកខ្មេះ (បាយលាយទឹកខ្មេះ ស្ករ និងអំបិល)។ ពីលើអាចដាក់ត្រីឆៅ បង្គាឆ្អិន ស៊ុត ឬបន្លែ ដូច្នេះមិនចាំបាច់មានត្រីឆៅ ឬសារាយទេ។ ឧទាហរណ៍៖ ស៊ូស៊ី tamago ដាក់ស៊ុតចៀនផ្អែមពីលើ។")),
    /* 17 Miso */
    mc(T3("日本料理常用的「味噌」主要是用什麼發酵做成的？", "Japanese 'miso' paste is mainly made by fermenting what?", "តើ 'មីសូ' របស់ជប៉ុន ធ្វើពីការផ្អាប់អ្វីជាចម្បង?"),
      [T3("黃豆", "Soybeans", "សណ្តែកសៀង"),
       T3("魚", "Fish", "ត្រី"),
       T3("牛奶", "Milk", "ទឹកដោះគោ"),
       T3("香蕉", "Bananas", "ចេក")], 0,
      T3("味噌是黃豆加鹽和麴菌（常加米或麥）發酵幾個月做成的醬，可以煮味噌湯、醃魚肉。醬油也是黃豆發酵的產品。例如：柬埔寨的普合是發酵魚，味噌則是發酵豆。",
         "Miso is soybeans fermented for months with salt and koji mould (often with rice or barley). It is used for miso soup and marinades. Soy sauce is also a fermented soybean product. Example: Cambodian prahok is fermented fish; miso is fermented beans.",
         "មីសូ គឺសណ្តែកសៀងផ្អាប់ច្រើនខែជាមួយអំបិល និងផ្សិត koji (ច្រើនតែបន្ថែមអង្ករ ឬស្រូវ barley)។ គេប្រើធ្វើស៊ុបមីសូ និងប្រឡាក់សាច់ត្រី។ ទឹកស៊ីអ៊ីវក៏ជាផលិតផលពីសណ្តែកសៀងផ្អាប់ដែរ។ ឧទាហរណ៍៖ ប្រហុកខ្មែរជាត្រីផ្អាប់ ឯមីសូជាសណ្តែកផ្អាប់។")),
    /* 18 Bibimbap */
    mc(T3("韓國料理「Bibimbap」（拌飯）的名字是什麼意思？", "What does the name of the Korean dish 'bibimbap' mean?", "តើឈ្មោះម្ហូបកូរ៉េ 'ប៊ីប៊ិមបាប់' មានន័យដូចម្តេច?"),
      [T3("烤肉", "Grilled meat", "សាច់អាំង"),
       T3("冷麵", "Cold noodles", "មីត្រជាក់"),
       T3("炸雞", "Fried chicken", "មាន់បំពង"),
       T3("拌在一起的飯", "Mixed rice", "បាយលាយចូលគ្នា")], 3,
      T3("Bibim 是「拌」，bap 是「飯」。白飯上放各種炒蔬菜、肉、煎蛋和辣椒醬（gochujang），吃之前全部拌勻。例如：一碗裡有飯、菜、蛋、肉，是營養很均衡的一餐。",
         "'Bibim' means mixing and 'bap' means rice. Rice is topped with sautéed vegetables, meat, a fried egg and chilli paste (gochujang), then everything is mixed before eating. Example: one bowl has rice, vegetables, egg and meat — a well-balanced meal.",
         "'Bibim' មានន័យថា លាយ ហើយ 'bap' មានន័យថា បាយ។ គេដាក់បន្លែឆា សាច់ ស៊ុតចៀន និងទឹកម្ទេសកូរ៉េ (gochujang) លើបាយ រួចលាយទាំងអស់មុនញ៉ាំ។ ឧទាហរណ៍៖ មួយចានមានបាយ បន្លែ ស៊ុត និងសាច់ ជាអាហារមានតុល្យភាពល្អ។")),
    /* 19 Paella */
    mc(T3("用大平底鍋煮的海鮮燉飯「Paella」來自哪個國家？", "'Paella', a rice dish cooked in a wide flat pan, comes from which country?", "តើ 'ប៉ាអេយ៉ា' ដែលជាបាយចម្អិនក្នុងខ្ទះធំរាបស្មើ មកពីប្រទេសណា?"),
      [T3("墨西哥", "Mexico", "ម៉ិកស៊ិក"),
       T3("西班牙", "Spain", "អេស្ប៉ាញ"),
       T3("希臘", "Greece", "ក្រិក"),
       T3("德國", "Germany", "អាល្លឺម៉ង់")], 1,
      T3("Paella 來自西班牙東部的瓦倫西亞，用番紅花讓米飯變成金黃色，加海鮮、雞肉或兔肉、豆子。鍋底微焦的飯（socarrat）最受歡迎。例如：就像柬埔寨人喜歡鍋巴一樣。",
         "Paella comes from Valencia in eastern Spain. Saffron turns the rice golden, and it is cooked with seafood, chicken or rabbit and beans. The slightly crispy rice at the bottom (socarrat) is a favourite. Example: just like many people love the crispy rice at the bottom of the pot.",
         "ប៉ាអេយ៉ា មកពីទីក្រុងវ៉ាឡង់ស៊ា ភាគខាងកើតអេស្ប៉ាញ។ គេប្រើ saffron ធ្វើឱ្យបាយមានពណ៌លឿងមាស ហើយចម្អិនជាមួយគ្រឿងសមុទ្រ សាច់មាន់ ឬសាច់ទន្សាយ និងសណ្តែក។ បាយក្រៀមស្រួយនៅបាតខ្ទះ (socarrat) ពេញនិយមបំផុត។ ឧទាហរណ៍៖ ដូចមនុស្សជាច្រើនចូលចិត្តបាយក្តាំងបាតឆ្នាំងដែរ។")),
    /* 20 Saffron */
    mc(T3("世界上最貴的香料之一「番紅花」（Saffron）來自植物的哪個部分？", "Saffron, one of the world's most expensive spices, comes from which part of the plant?", "តើ saffron ដែលជាគ្រឿងទេសថ្លៃបំផុតមួយលើលោក មកពីផ្នែកណានៃរុក្ខជាតិ?"),
      [T3("樹皮", "Bark", "សំបកឈើ"),
       T3("根", "Root", "ឫស"),
       T3("種子", "Seed", "គ្រាប់"),
       T3("花朵裡的柱頭（細絲）", "The stigmas (thin threads) inside the flower", "កេសរញី (សរសៃស្តើង) ក្នុងផ្កា")], 3,
      T3("番紅花是番紅花（一種番紅花屬植物）花裡的紅色柱頭，每朵只有 3 根，要用手一根一根摘，幾十萬朵花才得到約 1 公斤，所以很貴。例如：就像手工細活，越費工的東西越值錢。",
         "Saffron is the red stigmas of the saffron crocus flower. Each flower has only 3, picked by hand, and well over a hundred thousand flowers are needed for about 1 kg, so it is very expensive. Example: like careful handwork, the more labour something needs, the more it costs.",
         "Saffron គឺកេសរញីពណ៌ក្រហមនៃផ្កា crocus។ ផ្កានីមួយៗមានតែ ៣ សរសៃ ហើយត្រូវបេះដោយដៃម្តងមួយៗ។ ត្រូវការផ្កាជាងមួយសែនផ្កា ដើម្បីបានប្រហែល ១ គីឡូក្រាម ទើបវាថ្លៃណាស់។ ឧទាហរណ៍៖ ដូចការងារដៃល្អិតល្អន់ អ្វីដែលចំណាយកម្លាំងច្រើន តម្លៃក៏ខ្ពស់។")),
    /* 21 Cinnamon */
    mc(T3("肉桂（Cinnamon）是從樹的哪個部分取得的？", "Cinnamon comes from which part of the tree?", "តើសំបកឈើទេព្វ (cinnamon) បានមកពីផ្នែកណានៃដើមឈើ?"),
      [T3("葉子", "Leaves", "ស្លឹក"),
       T3("樹皮", "Bark", "សំបកឈើ"),
       T3("果實", "Fruit", "ផ្លែ"),
       T3("花", "Flowers", "ផ្កា")], 1,
      T3("肉桂是肉桂樹的內層樹皮，曬乾後會自己捲成一捲一捲的「肉桂棒」，也可以磨成粉。越南河粉的湯和很多甜點都會用。例如：柬埔寨的紅燒豬肉（khor）也常加肉桂和八角。",
         "Cinnamon is the inner bark of the cinnamon tree; when dried it curls into sticks and can also be ground into powder. It is used in phở broth and many desserts. Example: Cambodian caramelised pork (khor) often includes cinnamon and star anise.",
         "សំបកឈើទេព្វ គឺសំបកខាងក្នុងនៃដើមឈើទេព្វ ពេលហាលស្ងួតវារមូរជាដំបង ហើយអាចកិនជាម្សៅបាន។ គេប្រើក្នុងស៊ុបផើ និងបង្អែមជាច្រើន។ ឧទាហរណ៍៖ ខសាច់ជ្រូករបស់ខ្មែរ ច្រើនតែដាក់សំបកឈើទេព្វ និងផ្កាចន្ទន៍។")),
    /* 22 Turmeric */
    mc(T3("哪一種香料會讓咖哩和柬埔寨香料醬（kroeung）變成黃色？", "Which spice gives curry and yellow Cambodian kroeung their yellow colour?", "តើគ្រឿងទេសមួយណាធ្វើឱ្យការី និងគ្រឿងលឿងខ្មែរ មានពណ៌លឿង?"),
      [T3("黑胡椒", "Black pepper", "ម្រេចខ្មៅ"),
       T3("大蒜", "Garlic", "ខ្ទឹមស"),
       T3("薑黃", "Turmeric", "រមៀត"),
       T3("香茅", "Lemongrass", "ស្លឹកគ្រៃ")], 2,
      T3("薑黃是薑科植物的根莖，裡面的「薑黃素」是鮮黃色的，所以咖哩和黃色 kroeung 會變黃。小心：薑黃很會染色。例如：手碰過薑黃後要洗乾淨再碰布料，以免在白色衣服上留下黃斑。",
         "Turmeric is the root of a plant in the ginger family; its curcumin is bright yellow, which colours curry and yellow kroeung. Careful: it stains easily. Example: wash your hands well after touching turmeric before handling fabric, so you don't leave yellow marks on white garments.",
         "រមៀត ជាមើមនៃរុក្ខជាតិក្នុងគ្រួសារខ្ញី។ សារធាតុ curcumin ក្នុងវាមានពណ៌លឿងភ្លឺ ធ្វើឱ្យការី និងគ្រឿងលឿងមានពណ៌លឿង។ ប្រយ័ត្ន៖ វាងាយប្រឡាក់ណាស់។ ឧទាហរណ៍៖ ក្រោយប៉ះរមៀត ត្រូវលាងដៃឱ្យស្អាតមុនប៉ះក្រណាត់ ដើម្បីកុំឱ្យប្រឡាក់ស្នាមលឿងលើសម្លៀកបំពាក់ពណ៌ស។")),
    /* 23 Chilli origin */
    tf(T3("辣椒最早原產於美洲，後來才傳到亞洲。", "Chilli peppers originally came from the Americas and only later reached Asia.", "ម្ទេសមានដើមកំណើតពីទ្វីបអាមេរិក ហើយក្រោយមកទើបចូលមកដល់អាស៊ី។"), true,
      T3("對。辣椒原產於中南美洲，1500 年代以後才由歐洲商船（例如葡萄牙人）帶到亞洲。現在泰國、四川、韓國的菜都離不開辣椒。例如：番茄、玉米、馬鈴薯也一樣來自美洲。",
         "True. Chillies are native to Central and South America and were brought to Asia by European traders (such as the Portuguese) from the 1500s. Now Thai, Sichuan and Korean food can't do without them. Example: tomatoes, corn and potatoes also came from the Americas.",
         "ត្រូវ។ ម្ទេសមានដើមកំណើតនៅអាមេរិកកណ្តាល និងខាងត្បូង ហើយត្រូវបានពាណិជ្ជករអឺរ៉ុប (ដូចជាព័រទុយហ្គាល់) នាំមកអាស៊ីចាប់ពីសតវត្សទី ១៦។ ឥឡូវម្ហូបថៃ ស៊ីឈួន និងកូរ៉េ មិនអាចខ្វះម្ទេសបានទេ។ ឧទាហរណ៍៖ ប៉េងប៉ោះ ពោត និងដំឡូងបារាំង ក៏មកពីអាមេរិកដែរ។")),
    /* 24 Protein role */
    mc(T3("蛋白質對身體最主要的作用是？", "What is the main job of protein in the body?", "តើតួនាទីចម្បងរបស់ប្រូតេអ៊ីនក្នុងរាងកាយគឺអ្វី?"),
      [T3("只讓食物變甜", "Only to make food sweet", "គ្រាន់តែធ្វើឱ្យអាហារផ្អែម"),
       T3("建造和修補肌肉、皮膚等身體組織", "To build and repair muscles, skin and other body tissues", "កសាង និងជួសជុលសាច់ដុំ ស្បែក និងជាលិការាងកាយផ្សេងៗ"),
       T3("讓牙齒變白", "To whiten teeth", "ធ្វើឱ្យធ្មេញស"),
       T3("讓頭髮變黑", "To darken hair", "ធ្វើឱ្យសក់ខ្មៅ")], 1,
      T3("蛋白質是身體的「建材」，用來長肌肉、修補傷口、做抗體和酵素。好的來源有魚、肉、蛋、牛奶、豆腐和豆類。例如：做搬運等體力活的員工，每餐都要有一份魚、肉、蛋或豆。",
         "Protein is the body's building material, used to grow muscle, repair wounds and make antibodies and enzymes. Good sources are fish, meat, eggs, milk, tofu and beans. Example: workers doing physical jobs like carrying loads should have fish, meat, egg or beans at every meal.",
         "ប្រូតេអ៊ីន ជា 'សម្ភារៈសំណង់' របស់រាងកាយ ប្រើសម្រាប់លូតលាស់សាច់ដុំ ជួសជុលរបួស និងផលិតអង្គបដិប្រាណ និងអង់ស៊ីម។ ប្រភពល្អមាន ត្រី សាច់ ស៊ុត ទឹកដោះគោ តៅហ៊ូ និងសណ្តែក។ ឧទាហរណ៍៖ បុគ្គលិកធ្វើការងារប្រើកម្លាំងដូចជាលីសែង គួរមានត្រី សាច់ ស៊ុត ឬសណ្តែកគ្រប់ពេលបាយ។")),
    /* 25 Protein source */
    mc(T3("下面哪一組食物蛋白質最多？", "Which group of foods is richest in protein?", "តើក្រុមអាហារណាខាងក្រោមមានប្រូតេអ៊ីនច្រើនជាងគេ?"),
      [T3("黃瓜、生菜", "Cucumber and lettuce", "ត្រសក់ និងសាឡាត់"),
       T3("糖果、汽水", "Sweets and soft drinks", "ស្ករគ្រាប់ និងភេសជ្ជៈកាបូន"),
       T3("魚、雞蛋、豆腐", "Fish, eggs and tofu", "ត្រី ស៊ុត និងតៅហ៊ូ"),
       T3("白飯、米粉", "White rice and rice noodles", "បាយស និងគុយទាវ")], 2,
      T3("魚、蛋、豆腐都是好的蛋白質來源，而且不貴；黃瓜生菜多是水和纖維，飯和米粉主要是澱粉，糖果汽水主要是糖。例如：便當裡加一顆滷蛋，就能多一份蛋白質。",
         "Fish, eggs and tofu are good, affordable sources of protein. Cucumber and lettuce are mostly water and fibre, rice and noodles are mainly starch, and sweets and soft drinks are mainly sugar. Example: adding one boiled egg to your lunch box gives an extra portion of protein.",
         "ត្រី ស៊ុត និងតៅហ៊ូ ជាប្រភពប្រូតេអ៊ីនល្អ និងមិនថ្លៃ។ ត្រសក់ និងសាឡាត់ភាគច្រើនជាទឹក និងជាតិសរសៃ បាយ និងគុយទាវភាគច្រើនជាម្សៅ ឯស្ករគ្រាប់ និងភេសជ្ជៈកាបូនភាគច្រើនជាស្ករ។ ឧទាហរណ៍៖ បន្ថែមស៊ុតស្ងោរមួយគ្រាប់ក្នុងប្រអប់បាយ នឹងបានប្រូតេអ៊ីនបន្ថែម។")),
    /* 26 Vitamin A */
    mc(T3("紅蘿蔔、南瓜、番薯等橘色蔬菜富含的維生素 A，主要幫助什麼？", "Vitamin A, found in orange vegetables like carrot, pumpkin and sweet potato, mainly helps with what?", "វីតាមីន A ដែលមានក្នុងបន្លែពណ៌ទឹកក្រូច ដូចជាការ៉ុត ល្ពៅ និងដំឡូងជ្វា ជួយអ្វីជាចម្បង?"),
      [T3("眼睛（特別是在暗處看東西）和抵抗力", "Eyesight (especially seeing in dim light) and immunity", "ភ្នែក (ជាពិសេសការមើលឃើញនៅកន្លែងងងឹត) និងភាពស៊ាំ"),
       T3("讓骨頭變長", "Making bones longer", "ធ្វើឱ្យឆ្អឹងវែង"),
       T3("增加血糖", "Raising blood sugar", "បង្កើនជាតិស្ករក្នុងឈាម"),
       T3("讓人想睡覺", "Making you sleepy", "ធ្វើឱ្យងងុយគេង")], 0,
      T3("橘色蔬菜裡的 β-胡蘿蔔素會在體內變成維生素 A，幫助眼睛適應暗光、保護皮膚和抵抗力。缺乏時可能出現「夜盲」。例如：深綠色葉菜（像空心菜）也含很多。",
         "The beta-carotene in orange vegetables becomes vitamin A in the body, helping eyes adjust to dim light and supporting skin and immunity. A lack can cause night blindness. Example: dark green leafy vegetables such as morning glory also contain plenty.",
         "បេតាការ៉ូទីនក្នុងបន្លែពណ៌ទឹកក្រូច ប្រែជាវីតាមីន A ក្នុងរាងកាយ ជួយឱ្យភ្នែកសម្របនឹងពន្លឺខ្សោយ ការពារស្បែក និងភាពស៊ាំ។ បើខ្វះអាចកើតជំងឺ 'ខ្វាក់មាន់'។ ឧទាហរណ៍៖ បន្លែស្លឹកបៃតងចាស់ ដូចជាត្រកួន ក៏មានច្រើនដែរ។")),
    /* 27 Iron */
    mc(T3("身體缺乏哪一種礦物質，容易貧血、頭暈、容易累？", "Lack of which mineral often causes anaemia, dizziness and tiredness?", "តើការខ្វះសារធាតុរ៉ែមួយណា ងាយបណ្តាលឱ្យខ្វះឈាម វិលមុខ និងងាយហត់?"),
      [T3("鈉", "Sodium", "សូដ្យូម"),
       T3("鋅", "Zinc", "ស័ង្កសី"),
       T3("碘", "Iodine", "អ៊ីយ៉ូត"),
       T3("鐵", "Iron", "ជាតិដែក")], 3,
      T3("鐵是製造紅血球的重要原料，缺鐵會貧血，讓人頭暈、臉色蒼白、容易累。紅肉、豬肝、蛋、深綠色蔬菜和豆類都有鐵；飯後吃點含維生素 C 的水果（如芭樂、柳橙）能幫助吸收。例如：常頭暈的女性員工可以請醫務室檢查是否貧血。",
         "Iron is needed to make red blood cells; a lack causes anaemia, with dizziness, paleness and tiredness. Red meat, liver, eggs, dark green vegetables and beans contain iron, and fruit with vitamin C (like guava or orange) helps absorb it. Example: a female worker who often feels dizzy can ask the clinic to check for anaemia.",
         "ជាតិដែកចាំបាច់សម្រាប់ផលិតកោសិកាឈាមក្រហម។ បើខ្វះនឹងខ្វះឈាម វិលមុខ ស្លេកស្លាំង និងងាយហត់។ សាច់ក្រហម ថ្លើម ស៊ុត បន្លែបៃតងចាស់ និងសណ្តែក មានជាតិដែក ហើយផ្លែឈើមានវីតាមីន C (ដូចជាត្របែក ក្រូច) ជួយស្រូបវា។ ឧទាហរណ៍៖ បុគ្គលិកស្រីដែលវិលមុខញឹកញាប់ អាចសុំឱ្យបន្ទប់ពេទ្យពិនិត្យថាខ្វះឈាមឬអត់។")),
    /* 28 Calcium */
    mc(T3("讓骨頭和牙齒堅固，最需要哪一種營養素？", "Which nutrient is most needed for strong bones and teeth?", "តើសារធាតុចិញ្ចឹមមួយណាចាំបាច់បំផុតសម្រាប់ឆ្អឹង និងធ្មេញរឹងមាំ?"),
      [T3("糖", "Sugar", "ស្ករ"),
       T3("鈣", "Calcium", "កាល់ស្យូម"),
       T3("咖啡因", "Caffeine", "កាហ្វេអ៊ីន"),
       T3("油脂", "Oil", "ប្រេង")], 1,
      T3("骨頭和牙齒主要由鈣組成。牛奶、優格、豆腐、深綠色蔬菜，以及連骨頭一起吃的小魚乾都含很多鈣。例如：柬埔寨常吃的炸小魚，連骨頭一起吃就是很好的鈣來源。",
         "Bones and teeth are mainly made of calcium. Milk, yoghurt, tofu, dark green vegetables and small fish eaten with their bones are rich in it. Example: small fried fish eaten whole, bones and all, are a great calcium source in Cambodian meals.",
         "ឆ្អឹង និងធ្មេញ ភាគច្រើនផ្សំឡើងពីកាល់ស្យូម។ ទឹកដោះគោ យ៉ាអួ តៅហ៊ូ បន្លែបៃតងចាស់ និងត្រីតូចៗដែលញ៉ាំទាំងឆ្អឹង មានកាល់ស្យូមច្រើន។ ឧទាហរណ៍៖ ត្រីតូចៗចៀន ញ៉ាំទាំងឆ្អឹង គឺជាប្រភពកាល់ស្យូមល្អក្នុងអាហារខ្មែរ។")),
    /* 29 Vitamin D */
    tf(T3("皮膚曬到陽光時，身體可以自己製造維生素 D。", "When skin is exposed to sunlight, the body can make its own vitamin D.", "ពេលស្បែកត្រូវពន្លឺព្រះអាទិត្យ រាងកាយអាចផលិតវីតាមីន D ដោយខ្លួនឯង។"), true,
      T3("對。陽光中的紫外線（UVB）能讓皮膚製造維生素 D，幫助身體吸收鈣、讓骨頭健康。但不要曬太久，以免曬傷。例如：整天在廠房裡工作的人，午休時到戶外走走、曬一下太陽也不錯。",
         "True. UVB rays in sunlight let the skin make vitamin D, which helps the body absorb calcium for healthy bones. Don't stay out too long and get sunburnt. Example: people who work indoors all day can take a short walk outside during lunch break.",
         "ត្រូវ។ កាំរស្មី UVB ក្នុងពន្លឺព្រះអាទិត្យ ធ្វើឱ្យស្បែកផលិតវីតាមីន D ដែលជួយរាងកាយស្រូបកាល់ស្យូម ដើម្បីឆ្អឹងរឹងមាំ។ ប៉ុន្តែកុំហាលថ្ងៃយូរពេក ក្រែងរលាកស្បែក។ ឧទាហរណ៍៖ អ្នកធ្វើការក្នុងរោងចក្រពេញមួយថ្ងៃ អាចដើរលេងខាងក្រៅបន្តិចពេលសម្រាកថ្ងៃត្រង់។")),
    /* 30 Fibre */
    mc(T3("膳食纖維主要幫助身體什麼？", "What does dietary fibre mainly help the body with?", "តើជាតិសរសៃក្នុងអាហារ ជួយរាងកាយអ្វីជាចម្បង?"),
      [T3("讓皮膚變白", "Making skin whiter", "ធ្វើឱ្យស្បែកស"),
       T3("增加肌肉", "Building muscle", "បង្កើនសាច់ដុំ"),
       T3("幫助消化、預防便秘", "Helping digestion and preventing constipation", "ជួយរំលាយអាហារ និងការពារការទល់លាមក"),
       T3("讓人長高", "Making you taller", "ធ្វើឱ្យកាន់តែខ្ពស់")], 2,
      T3("纖維在蔬菜、水果、豆類和糙米等全穀物裡，能幫腸道蠕動、預防便秘，也讓人比較有飽足感。例如：午餐除了飯和肉，多夾一份青菜，再配一根香蕉或一片木瓜。",
         "Fibre is in vegetables, fruit, beans and whole grains like brown rice. It keeps the gut moving, prevents constipation and helps you feel full. Example: at lunch, add a portion of greens to your rice and meat, plus a banana or slice of papaya.",
         "ជាតិសរសៃមាននៅក្នុងបន្លែ ផ្លែឈើ សណ្តែក និងគ្រាប់ធញ្ញជាតិពេញ ដូចជាអង្ករសំរូប។ វាជួយឱ្យពោះវៀនដំណើរការ ការពារការទល់លាមក និងធ្វើឱ្យឆ្អែតយូរ។ ឧទាហរណ៍៖ ពេលបាយថ្ងៃត្រង់ បន្ថែមបន្លែមួយចាន ជាមួយចេកមួយផ្លែ ឬល្ហុងមួយចំណិត។")),
    /* 31 Salt WHO */
    mc(T3("世界衛生組織（WHO）建議成人每天吃的鹽不超過多少？", "The WHO recommends adults eat no more than how much salt per day?", "តើអង្គការសុខភាពពិភពលោក (WHO) ណែនាំឱ្យមនុស្សពេញវ័យញ៉ាំអំបិលមិនលើសប៉ុន្មានក្នុងមួយថ្ងៃ?"),
      [T3("5 克（約 1 茶匙）", "5 g (about 1 teaspoon)", "៥ ក្រាម (ប្រហែល ១ ស្លាបព្រាកាហ្វេ)"),
       T3("15 克（約 3 茶匙）", "15 g (about 3 teaspoons)", "១៥ ក្រាម (ប្រហែល ៣ ស្លាបព្រាកាហ្វេ)"),
       T3("30 克（約 2 湯匙）", "30 g (about 2 tablespoons)", "៣០ ក្រាម (ប្រហែល ២ ស្លាបព្រាបាយ)"),
       T3("沒有限制", "There is no limit", "គ្មានកំណត់ទេ")], 0,
      T3("WHO 建議成人每天鹽少於 5 克，大約 1 茶匙。吃太鹹會讓血壓升高，增加心臟病和中風的風險。魚露、醬油、普合、泡麵調味包都含很多鹽。例如：泡麵的調味包只放一半，就能少吃不少鹽。",
         "The WHO recommends adults eat less than 5 g of salt a day, about one teaspoon. Too much salt raises blood pressure and the risk of heart disease and stroke. Fish sauce, soy sauce, prahok and instant-noodle seasoning are very salty. Example: using only half the seasoning packet in instant noodles cuts a lot of salt.",
         "WHO ណែនាំឱ្យមនុស្សពេញវ័យញ៉ាំអំបិលតិចជាង ៥ ក្រាមក្នុងមួយថ្ងៃ ប្រហែល ១ ស្លាបព្រាកាហ្វេ។ ញ៉ាំប្រៃពេកធ្វើឱ្យឡើងសម្ពាធឈាម និងបង្កើនហានិភ័យជំងឺបេះដូង និងដាច់សរសៃឈាមខួរក្បាល។ ទឹកត្រី ទឹកស៊ីអ៊ីវ ប្រហុក និងកញ្ចប់គ្រឿងមីកញ្ចប់ មានអំបិលច្រើន។ ឧទាហរណ៍៖ ដាក់គ្រឿងមីកញ្ចប់តែពាក់កណ្តាល នឹងកាត់បន្ថយអំបិលបានច្រើន។")),
    /* 32 Fruit and veg WHO */
    mc(T3("WHO 建議每人每天至少吃多少蔬菜和水果？", "At least how much fruit and vegetables does the WHO recommend eating each day?", "តើ WHO ណែនាំឱ្យញ៉ាំបន្លែ និងផ្លែឈើយ៉ាងហោចណាស់ប៉ុន្មានក្នុងមួយថ្ងៃ?"),
      [T3("50 克", "50 g", "៥០ ក្រាម"),
       T3("100 克", "100 g", "១០០ ក្រាម"),
       T3("200 克", "200 g", "២០០ ក្រាម"),
       T3("400 克（約 5 份）", "400 g (about 5 portions)", "៤០០ ក្រាម (ប្រហែល ៥ ចំណែក)")], 3,
      T3("WHO 建議每天至少 400 克蔬果（不算馬鈴薯、木薯等澱粉類根莖），大約 5 份，一份約一個拳頭大。例如：早餐一根香蕉、午餐和晚餐各一大份青菜，再加一份水果，就差不多了。",
         "The WHO recommends at least 400 g of fruit and vegetables a day (not counting starchy roots like potato and cassava), about 5 portions of roughly a fist-size each. Example: a banana at breakfast, a big serving of greens at lunch and dinner, plus one more fruit gets you close.",
         "WHO ណែនាំឱ្យញ៉ាំបន្លែ និងផ្លែឈើយ៉ាងហោចណាស់ ៤០០ ក្រាមក្នុងមួយថ្ងៃ (មិនរាប់ដំឡូងបារាំង ដំឡូងមី ដែលជាមើមម្សៅ) ប្រហែល ៥ ចំណែក មួយចំណែកប្រហែលប៉ុនកណ្តាប់ដៃ។ ឧទាហរណ៍៖ ចេកមួយផ្លែពេលព្រឹក បន្លែមួយចានធំពេលថ្ងៃត្រង់ និងពេលល្ងាច បូកផ្លែឈើមួយទៀត គឺជិតគ្រប់ហើយ។")),
    /* 33 Sugar WHO */
    tf(T3("WHO 建議「游離糖」（加進食物飲料的糖）應少於每天總熱量的 10%。", "The WHO recommends that free sugars (sugars added to food and drinks) be less than 10% of daily energy intake.", "WHO ណែនាំថា ស្ករសេរី (ស្ករដែលបន្ថែមក្នុងអាហារ និងភេសជ្ជៈ) គួរតិចជាង ១០% នៃថាមពលសរុបប្រចាំថ្ងៃ។"), true,
      T3("對。WHO 建議游離糖少於總熱量 10%，能降到 5% 更好。一瓶含糖汽水或一大杯全糖奶茶，就可能接近一天的上限。例如：買手搖飲時選「半糖」或「微糖」，喝水代替汽水。",
         "True. The WHO recommends free sugars below 10% of total energy, and below 5% is even better. One bottle of sugary soda or a large full-sugar milk tea can come close to a whole day's limit. Example: choose 'half sugar' or 'less sugar' when buying tea drinks, and drink water instead of soda.",
         "ត្រូវ។ WHO ណែនាំឱ្យស្ករសេរីតិចជាង ១០% នៃថាមពលសរុប ហើយបើតិចជាង ៥% កាន់តែល្អ។ ភេសជ្ជៈកាបូនផ្អែមមួយដប ឬតែទឹកដោះគោស្ករពេញមួយកែវធំ អាចជិតដល់កម្រិតមួយថ្ងៃហើយ។ ឧទាហរណ៍៖ ពេលទិញតែ ជ្រើស 'ស្ករពាក់កណ្តាល' ឬ 'ស្ករតិច' ហើយផឹកទឹកជំនួសភេសជ្ជៈកាបូន។")),
    /* 34 Water */
    tf(T3("在很熱的廠房工作時，等到非常口渴才喝水就可以了。", "When working in a hot workshop, it is fine to wait until you are very thirsty before drinking water.", "ពេលធ្វើការក្នុងរោងចក្រក្តៅខ្លាំង រង់ចាំដល់ស្រេកទឹកខ្លាំងទើបផឹកទឹក ក៏មិនអីដែរ។"), false,
      T3("錯。覺得很渴時，身體通常已經開始缺水了。熱環境下要少量多次喝水，美國 OSHA 建議大約每 15–20 分鐘喝一杯（約 250 毫升）。尿液顏色深黃，代表喝太少。例如：把水壺放在車台旁，每做完一捆就喝幾口。",
         "False. By the time you feel very thirsty, your body is usually already short of water. In heat, drink small amounts often; US OSHA advises about one cup (about 250 ml) every 15–20 minutes. Dark yellow urine means you are not drinking enough. Example: keep a water bottle by your machine and take a few sips after each bundle.",
         "ខុស។ ពេលស្រេកទឹកខ្លាំង រាងកាយច្រើនតែចាប់ផ្តើមខ្វះទឹករួចហើយ។ នៅកន្លែងក្តៅ ត្រូវផឹកម្តងបន្តិចៗ តែញឹកញាប់។ OSHA របស់សហរដ្ឋអាមេរិកណែនាំឱ្យផឹកប្រហែលមួយកែវ (ប្រហែល ២៥០ មីលីលីត្រ) រៀងរាល់ ១៥–២០ នាទី។ ទឹកនោមពណ៌លឿងចាស់ មានន័យថាផឹកតិចពេក។ ឧទាហរណ៍៖ ដាក់ដបទឹកក្បែរម៉ាស៊ីន ហើយផឹកពីរបីក្អឹកក្រោយដេររួចមួយបាច់។")),
    /* 35 Handwashing */
    mc(T3("用肥皂洗手時，至少要搓洗多久才夠？", "When washing hands with soap, how long should you scrub at least?", "ពេលលាងដៃជាមួយសាប៊ូ តើគួរដុសយ៉ាងហោចណាស់រយៈពេលប៉ុន្មាន?"),
      [T3("2 秒", "2 seconds", "២ វិនាទី"),
       T3("20 秒", "20 seconds", "២០ វិនាទី"),
       T3("5 分鐘", "5 minutes", "៥ នាទី"),
       T3("不用搓，沖水就好", "No scrubbing, just rinse", "មិនបាច់ដុស គ្រាន់តែលាងទឹក")], 1,
      T3("衛生單位建議用肥皂搓至少 20 秒（約唱兩次生日快樂歌），手心、手背、指縫、指甲都要搓到，再用清水沖乾淨、擦乾。例如：上完廁所、吃飯前、處理生肉後，都要這樣洗手。",
         "Health agencies advise scrubbing with soap for at least 20 seconds (about singing 'Happy Birthday' twice), covering palms, backs, between fingers and nails, then rinsing and drying. Example: wash like this after the toilet, before eating and after handling raw meat.",
         "ស្ថាប័នសុខាភិបាលណែនាំឱ្យដុសដៃជាមួយសាប៊ូយ៉ាងហោចណាស់ ២០ វិនាទី (ប្រហែលច្រៀងបទ Happy Birthday ពីរដង) ឱ្យដល់បាតដៃ ខ្នងដៃ ចន្លោះម្រាមដៃ និងក្រចក រួចលាងទឹកស្អាត ហើយជូតឱ្យស្ងួត។ ឧទាហរណ៍៖ ត្រូវលាងដៃបែបនេះក្រោយចេញពីបង្គន់ មុនញ៉ាំបាយ និងក្រោយប៉ះសាច់ឆៅ។")),
    /* 36 Cook meat */
    mc(T3("WHO 建議煮雞肉、豬肉等肉類時，中心溫度至少要到幾度？", "The WHO advises cooking meat such as chicken and pork until the centre reaches at least what temperature?", "WHO ណែនាំឱ្យចម្អិនសាច់ ដូចជាសាច់មាន់ និងសាច់ជ្រូក រហូតដល់កណ្តាលសាច់មានសីតុណ្ហភាពយ៉ាងហោចណាស់ប៉ុន្មាន?"),
      ["30°C", "50°C", "70°C", "100°C"], 2,
      T3("WHO「食品安全五要點」建議食物要徹底煮熟，中心至少 70°C，才能殺死大部分有害細菌。沒有溫度計時：雞肉切開肉汁要清澈、不能是粉紅色。例如：烤肉時外面焦了裡面還紅，就要再烤久一點。",
         "The WHO 'Five Keys to Safer Food' say cook food thoroughly, to at least 70 °C in the centre, to kill most harmful germs. Without a thermometer, chicken juices should run clear, not pink. Example: if grilled meat is burnt outside but still red inside, cook it longer.",
         "'គន្លឹះទាំងប្រាំសម្រាប់អាហារសុវត្ថិភាព' របស់ WHO ណែនាំឱ្យចម្អិនអាហារឱ្យឆ្អិនល្អ យ៉ាងហោចណាស់ ៧០°C នៅកណ្តាល ដើម្បីសម្លាប់មេរោគភាគច្រើន។ បើគ្មានទែម៉ូម៉ែត្រ ទឹកសាច់មាន់ត្រូវតែថ្លា មិនមែនពណ៌ផ្កាឈូកទេ។ ឧទាហរណ៍៖ បើសាច់អាំងខ្លោចខាងក្រៅ តែខាងក្នុងនៅក្រហម ត្រូវអាំងបន្ថែមទៀត។")),
    /* 37 Leftovers 2h */
    mc(T3("煮好的飯菜放在室溫下，最多多久內就應該放進冰箱？", "Cooked food left at room temperature should go into the fridge within at most how long?", "អាហារឆ្អិនដែលទុកនៅសីតុណ្ហភាពបន្ទប់ គួរដាក់ក្នុងទូទឹកកកក្នុងរយៈពេលយូរបំផុតប៉ុន្មាន?"),
      [T3("12 小時", "12 hours", "១២ ម៉ោង"),
       T3("隔天早上", "The next morning", "ព្រឹកថ្ងៃបន្ទាប់"),
       T3("24 小時", "24 hours", "២៤ ម៉ោង"),
       T3("2 小時", "2 hours", "២ ម៉ោង")], 3,
      T3("WHO 建議煮熟的食物不要在室溫放超過 2 小時，天氣熱時更要快。剩菜要盡快冷藏，吃之前再徹底加熱。例如：中午吃不完的便當，不要放在車台旁到下班才吃。",
         "The WHO advises not leaving cooked food at room temperature for more than 2 hours, and even less in hot weather. Refrigerate leftovers quickly and reheat them thoroughly before eating. Example: don't leave an unfinished lunch box by your machine until the end of the shift.",
         "WHO ណែនាំថា មិនត្រូវទុកអាហារឆ្អិននៅសីតុណ្ហភាពបន្ទប់លើសពី ២ ម៉ោងទេ ហើយពេលអាកាសធាតុក្តៅ ត្រូវឆាប់ជាងនេះ។ ម្ហូបសល់ត្រូវដាក់ទូទឹកកកឱ្យឆាប់ ហើយកម្តៅឱ្យក្តៅល្អមុនញ៉ាំ។ ឧទាហរណ៍៖ កុំទុកប្រអប់បាយថ្ងៃត្រង់ដែលញ៉ាំមិនអស់ ក្បែរម៉ាស៊ីនរហូតដល់ចេញពីការងារ។")),
    /* 38 Best before */
    tf(T3("食品過了「最佳賞味期」（Best before），就一定有毒、不能吃。", "Once food passes its 'best before' date, it is always poisonous and unsafe to eat.", "ពេលអាហារហួសកាលបរិច្ឆេទ 'ល្អបំផុតមុន' (Best before) វាប្រាកដជាមានជាតិពុល ហើយមិនអាចញ៉ាំបានទេ។"), false,
      T3("錯。「最佳賞味期」（Best before）是講品質，過了可能沒那麼香脆，但保存好通常還能吃；「有效期限／使用期限」（Use by / Expiry）才是講安全，過了就不要吃。例如：餅乾過了 best before 可能變軟；牛奶、生肉過了 use by 就要丟掉。",
         "False. 'Best before' is about quality: after it, food may be less fresh or crispy but is usually still safe if stored well. 'Use by' or 'expiry' is about safety: do not eat after that date. Example: biscuits past best before may go soft; milk or raw meat past use by should be thrown away.",
         "ខុស។ 'Best before' និយាយពីគុណភាព៖ ក្រោយថ្ងៃនោះ អាហារអាចមិនសូវស្រស់ ឬស្រួយ ប៉ុន្តែបើរក្សាទុកល្អ ជាធម្មតានៅញ៉ាំបាន។ 'Use by' ឬ 'ផុតកំណត់' និយាយពីសុវត្ថិភាព៖ ក្រោយថ្ងៃនោះមិនត្រូវញ៉ាំទេ។ ឧទាហរណ៍៖ នំបញ្ចុកស្ងួតហួស best before អាចទន់ ចំណែកទឹកដោះគោ ឬសាច់ឆៅហួស use by ត្រូវបោះចោល។")),
    /* 39 Raw vs cooked */
    mc(T3("切生肉和切煮好的食物，最安全的做法是？", "What is the safest way to cut raw meat and cooked food?", "តើវិធីសុវត្ថិភាពបំផុតក្នុងការកាត់សាច់ឆៅ និងអាហារឆ្អិនគឺបែបណា?"),
      [T3("用不同的砧板和刀，或用完徹底洗乾淨", "Use separate boards and knives, or wash them thoroughly between uses", "ប្រើក្តារ និងកាំបិតផ្សេងគ្នា ឬលាងឱ្យស្អាតល្អរវាងការប្រើ"),
       T3("同一塊砧板，用布擦一下就好", "Use the same board and just wipe it with a cloth", "ប្រើក្តារតែមួយ ហើយគ្រាន់តែជូតនឹងក្រណាត់"),
       T3("先切生肉，再直接切熟食", "Cut raw meat first, then cooked food straight away", "កាត់សាច់ឆៅមុន រួចកាត់អាហារឆ្អិនភ្លាម"),
       T3("把熟食放在生肉上面一起切", "Stack cooked food on raw meat and cut together", "ដាក់អាហារឆ្អិនលើសាច់ឆៅ ហើយកាត់ជាមួយគ្នា")], 0,
      T3("生肉上的細菌會沾到砧板和刀，再傳到不再加熱的熟食上，這叫「交叉污染」。WHO 五要點之一就是「生熟分開」。例如：員工餐廳常用紅色砧板切生肉、綠色切蔬菜、白色切熟食。",
         "Germs from raw meat get onto the board and knife and then onto cooked food that won't be heated again; this is called cross-contamination. One of the WHO Five Keys is 'separate raw and cooked'. Example: canteens often use a red board for raw meat, green for vegetables and white for cooked food.",
         "មេរោគពីសាច់ឆៅប្រឡាក់លើក្តារ និងកាំបិត ហើយឆ្លងទៅអាហារឆ្អិនដែលនឹងមិនកម្តៅម្តងទៀត។ នេះហៅថា 'ការចម្លងមេរោគឆ្លង'។ គន្លឹះមួយក្នុងចំណោមគន្លឹះទាំងប្រាំរបស់ WHO គឺ 'ញែកឆៅ និងឆ្អិនដាច់ពីគ្នា'។ ឧទាហរណ៍៖ អាហារដ្ឋានច្រើនប្រើក្តារក្រហមសម្រាប់សាច់ឆៅ បៃតងសម្រាប់បន្លែ និងសសម្រាប់អាហារឆ្អិន។")),
    /* 40 Coffee origin */
    mc(T3("咖啡（阿拉比卡咖啡）最早源自哪個國家？", "Coffee (the Arabica plant) originally comes from which country?", "តើកាហ្វេ (ដើមអារ៉ាប៊ីកា) មានដើមកំណើតពីប្រទេសណា?"),
      [T3("巴西", "Brazil", "ប្រេស៊ីល"),
       T3("哥倫比亞", "Colombia", "កូឡុំប៊ី"),
       T3("衣索比亞", "Ethiopia", "អេត្យូពី"),
       T3("義大利", "Italy", "អ៊ីតាលី")], 2,
      T3("阿拉比卡咖啡樹原生於非洲衣索比亞的高原森林，後來傳到葉門，再傳遍全世界。巴西是現在最大產國，義大利以濃縮咖啡出名，但都不是發源地。例如：越南現在是世界第二大咖啡產國，主要種羅布斯塔。",
         "The Arabica coffee plant is native to the highland forests of Ethiopia in Africa; it spread to Yemen and then the world. Brazil is now the largest producer and Italy is famous for espresso, but neither is the origin. Example: Vietnam is now the world's second-largest producer, mainly of Robusta.",
         "ដើមកាហ្វេអារ៉ាប៊ីកា មានដើមកំណើតក្នុងព្រៃខ្ពង់រាបនៃប្រទេសអេត្យូពី ទ្វីបអាហ្វ្រិក រួចរីករាលដាលទៅយេម៉ែន ហើយទៅទូទាំងពិភពលោក។ ប្រេស៊ីលបច្ចុប្បន្នជាអ្នកផលិតធំបំផុត ហើយអ៊ីតាលីល្បីខាងកាហ្វេ espresso ប៉ុន្តែទាំងពីរមិនមែនជាស្រុកកំណើតទេ។ ឧទាហរណ៍៖ វៀតណាមឥឡូវជាអ្នកផលិតធំទីពីរលើលោក ភាគច្រើនជាកាហ្វេរ៉ូបូស្តា។")),
    /* 41 Tea origin */
    mc(T3("茶樹最早源自哪裡？", "Where does the tea plant originally come from?", "តើដើមតែមានដើមកំណើតពីទីណា?"),
      [T3("英國", "England", "អង់គ្លេស"),
       T3("中國西南部（雲南一帶）", "Southwest China (around Yunnan)", "ភាគនិរតីប្រទេសចិន (តំបន់យូណាន)"),
       T3("肯亞", "Kenya", "កេនយ៉ា"),
       T3("阿根廷", "Argentina", "អាហ្សង់ទីន")], 1,
      T3("茶樹原生於中國西南部（雲南及鄰近地區），中國人喝茶已有幾千年歷史，後來才傳到日本、印度、英國等地。英國人很愛喝茶，但茶葉原本要從亞洲進口。例如：台灣的烏龍茶、日本的綠茶都是同一種茶樹做的。",
         "The tea plant is native to southwest China (Yunnan and nearby areas). People in China have drunk tea for thousands of years; it later spread to Japan, India, Britain and beyond. The British love tea, but it originally had to be imported from Asia. Example: Taiwanese oolong and Japanese green tea come from the same tea plant.",
         "ដើមតែមានដើមកំណើតនៅភាគនិរតីប្រទេសចិន (យូណាន និងតំបន់ជិតខាង)។ ជនជាតិចិនផឹកតែរាប់ពាន់ឆ្នាំមកហើយ ក្រោយមកទើបរាលដាលទៅជប៉ុន ឥណ្ឌា អង់គ្លេស ជាដើម។ អង់គ្លេសចូលចិត្តផឹកតែណាស់ ប៉ុន្តែដើមឡើយត្រូវនាំចូលពីអាស៊ី។ ឧទាហរណ៍៖ តែអ៊ូឡុងតៃវ៉ាន់ និងតែបៃតងជប៉ុន ធ្វើពីដើមតែប្រភេទតែមួយ។")),
    /* 42 Cacao origin */
    mc(T3("做巧克力的可可樹，最早源自哪一個洲？", "The cacao tree used to make chocolate originally comes from which continent?", "តើដើមកាកាវ ដែលប្រើធ្វើសូកូឡា មានដើមកំណើតពីទ្វីបណា?"),
      [T3("美洲（中南美洲）", "The Americas (Central and South America)", "ទ្វីបអាមេរិក (អាមេរិកកណ្តាល និងខាងត្បូង)"),
       T3("歐洲（瑞士、比利時）", "Europe (Switzerland, Belgium)", "អឺរ៉ុប (ស្វីស បែលហ្ស៊ិក)"),
       T3("非洲（象牙海岸）", "Africa (Côte d'Ivoire)", "អាហ្វ្រិក (កូតឌីវ័រ)"),
       T3("澳洲", "Australia", "អូស្ត្រាលី")], 0,
      T3("可可樹原生於南美洲亞馬遜地區，中美洲的馬雅和阿茲特克人很早就把可可做成苦的飲料。現在最大產國是非洲的象牙海岸，瑞士、比利時則以巧克力工藝出名，但都不是發源地。例如：就像「在哪裡生產最多」和「從哪裡來」是兩回事。",
         "The cacao tree is native to the Amazon region of South America, and the Maya and Aztecs of Central America made it into a bitter drink long ago. Today Côte d'Ivoire in Africa is the largest producer and Switzerland and Belgium are famous for chocolate-making, but none of them is the origin. Example: 'where most is produced' and 'where it came from' are two different things.",
         "ដើមកាកាវមានដើមកំណើតក្នុងតំបន់អាម៉ាហ្សូននៃអាមេរិកខាងត្បូង ហើយជនជាតិម៉ាយ៉ា និងអាស្តិកនៃអាមេរិកកណ្តាល បានធ្វើវាជាភេសជ្ជៈល្វីងតាំងពីយូរណាស់មកហើយ។ សព្វថ្ងៃ កូតឌីវ័រនៅអាហ្វ្រិកជាអ្នកផលិតធំបំផុត ហើយស្វីស និងបែលហ្ស៊ិកល្បីខាងធ្វើសូកូឡា ប៉ុន្តែគ្មានប្រទេសណាជាស្រុកកំណើតទេ។ ឧទាហរណ៍៖ 'កន្លែងផលិតច្រើនបំផុត' និង 'កន្លែងដើមកំណើត' គឺជារឿងពីរផ្សេងគ្នា។")),
    /* 43 Rice origin */
    mc(T3("亞洲稻米（我們平常吃的米）一般認為最早是在哪裡被人類栽種的？", "Asian rice (the rice we usually eat) is generally believed to have been first farmed where?", "តើស្រូវអាស៊ី (អង្ករដែលយើងញ៉ាំជាធម្មតា) ត្រូវបានគេជឿថាដាំដំបូងនៅទីណា?"),
      [T3("埃及尼羅河", "Egypt's Nile valley", "ជ្រលងទន្លេនីល អេហ្ស៊ីប"),
       T3("義大利", "Italy", "អ៊ីតាលី"),
       T3("巴西", "Brazil", "ប្រេស៊ីល"),
       T3("中國長江流域", "China's Yangtze River valley", "ជ្រលងទន្លេយ៉ាងសេ ប្រទេសចិន")], 3,
      T3("考古研究顯示，亞洲稻米大約在 9,000 年前左右，於中國長江流域被人類馴化栽種，之後傳到東南亞、南亞。柬埔寨也種稻幾千年了，吳哥時期的水利系統就幫助種稻。例如：員工餐廳每天吃的白飯，背後有幾千年的歷史。",
         "Archaeology shows Asian rice was domesticated around 9,000 years ago in China's Yangtze River valley, then spread to Southeast and South Asia. Cambodia has grown rice for thousands of years; Angkor's water systems helped rice farming. Example: the rice in the canteen every day has thousands of years of history behind it.",
         "ការស្រាវជ្រាវបុរាណវិទ្យាបង្ហាញថា ស្រូវអាស៊ីត្រូវបានមនុស្សដាំដំបូងប្រហែល ៩ ០០០ ឆ្នាំមុន នៅជ្រលងទន្លេយ៉ាងសេ ប្រទេសចិន រួចរាលដាលទៅអាស៊ីអាគ្នេយ៍ និងអាស៊ីខាងត្បូង។ កម្ពុជាដាំស្រូវរាប់ពាន់ឆ្នាំមកហើយ ហើយប្រព័ន្ធធារាសាស្ត្រសម័យអង្គរបានជួយដល់ការដាំស្រូវ។ ឧទាហរណ៍៖ បាយដែលញ៉ាំនៅអាហារដ្ឋានរៀងរាល់ថ្ងៃ មានប្រវត្តិរាប់ពាន់ឆ្នាំនៅពីក្រោយ។"))
  ]);
})();

/* logic 追加 (2026-11-28) */
(function () {
  const ADD = window.QUIZ_ADD; if (!ADD) return;
  const T3 = (zh, en, km) => [zh, en, km];
  const mc = (q, o, a, ex) => ({ t: 'mc', q, o, a, ex });
  const tf = (q, a, ex) => ({ t: 'tf', q, a: a ? 0 : 1, ex });
  ADD('logic', [
    /* 1 數列 ×2 */
    mc(T3("找規律：5、10、20、40、？", "Find the pattern: 5, 10, 20, 40, ?", "រកលំនាំ៖ ៥, ១០, ២០, ៤០, ?"),
      ["60", "80", "45", "70"], 1,
      T3("每個數都是前一個的 2 倍：40 × 2 = 80。60 是誤以為每次加 20。例如每週訂單加倍：5、10、20、40 箱，下週就是 80 箱。",
         "Each number is double the one before: 40 × 2 = 80. 60 is the mistake of adding 20 each time. Example: if orders double every week – 5, 10, 20, 40 boxes – next week is 80 boxes.",
         "លេខនីមួយៗជាពីរដងនៃលេខមុន៖ ៤០ × ២ = ៨០។ ៦០ គឺជាកំហុសដែលគិតថាបូក ២០ រាល់ដង។ ឧទាហរណ៍៖ បើការបញ្ជាទិញកើនទ្វេដងរៀងរាល់សប្តាហ៍ ៥, ១០, ២០, ៤០ ប្រអប់ សប្តាហ៍ក្រោយគឺ ៨០ ប្រអប់។")),
    /* 2 數列 差數遞增 */
    mc(T3("找規律：2、5、10、17、26、？", "Find the pattern: 2, 5, 10, 17, 26, ?", "រកលំនាំ៖ ២, ៥, ១០, ១៧, ២៦, ?"),
      ["35", "36", "37", "39"], 2,
      T3("相差是 3、5、7、9，下一次加 11：26 + 11 = 37。35 是又加了 9 的錯誤。例如每天多學 2 個新動作，增加的量會越來越多。",
         "The gaps are 3, 5, 7, 9, so next add 11: 26 + 11 = 37. 35 is the mistake of adding 9 again. Example: when each day's increase grows by 2, the gaps get bigger and bigger.",
         "គម្លាតគឺ ៣, ៥, ៧, ៩ ដូច្នេះបន្ទាប់បូក ១១៖ ២៦ + ១១ = ៣៧។ ៣៥ គឺជាកំហុសដែលបូក ៩ ម្តងទៀត។ ឧទាហរណ៍៖ ពេលការកើនឡើងរាល់ថ្ងៃកើន ២ ទៀត គម្លាតកាន់តែធំឡើង។")),
    /* 3 數列 遞減 */
    mc(T3("找規律：100、90、81、73、？", "Find the pattern: 100, 90, 81, 73, ?", "រកលំនាំ៖ ១០០, ៩០, ៨១, ៧៣, ?"),
      ["66", "65", "63", "68"], 0,
      T3("每次減少的數是 10、9、8，下一次減 7：73 − 7 = 66。65 是又減了 8。例如布料庫存每天用掉的量一天比一天少 1 卷。",
         "The amounts taken away are 10, 9, 8, so next take away 7: 73 − 7 = 66. 65 is the mistake of taking away 8 again. Example: fabric stock where each day you use 1 roll less than the day before.",
         "ចំនួនដែលដកចេញគឺ ១០, ៩, ៨ ដូច្នេះបន្ទាប់ដក ៧៖ ៧៣ − ៧ = ៦៦។ ៦៥ គឺជាកំហុសដែលដក ៨ ម្តងទៀត។ ឧទាហរណ៍៖ ស្តុកក្រណាត់ដែលរាល់ថ្ងៃប្រើតិចជាងថ្ងៃមុន ១ ដុំ។")),
    /* 4 平方數 */
    mc(T3("找規律：1、4、9、16、25、？", "Find the pattern: 1, 4, 9, 16, 25, ?", "រកលំនាំ៖ ១, ៤, ៩, ១៦, ២៥, ?"),
      ["30", "34", "49", "36"], 3,
      T3("這些是 1×1、2×2、3×3、4×4、5×5，下一個是 6×6 = 36。例如方形的箱子排成 6 排、每排 6 箱，共 36 箱。",
         "These are 1×1, 2×2, 3×3, 4×4, 5×5, so next is 6×6 = 36. Example: boxes stacked in a square of 6 rows with 6 boxes each make 36 boxes.",
         "ទាំងនេះគឺ ១×១, ២×២, ៣×៣, ៤×៤, ៥×៥ ដូច្នេះបន្ទាប់គឺ ៦×៦ = ៣៦។ ឧទាហរណ៍៖ ប្រអប់រៀបជាការ៉េ ៦ ជួរ ជួរនីមួយៗ ៦ ប្រអប់ មាន ៣៦ ប្រអប់។")),
    /* 5 數列 ×3 */
    mc(T3("找規律：2、6、18、54、？", "Find the pattern: 2, 6, 18, 54, ?", "រកលំនាំ៖ ២, ៦, ១៨, ៥៤, ?"),
      ["108", "72", "162", "216"], 2,
      T3("每個數都是前一個的 3 倍：54 × 3 = 162。108 是誤乘 2，72 是誤加 18。例如 1 箱有 3 包、1 包有 3 盒，數量每層都乘 3。",
         "Each number is 3 times the one before: 54 × 3 = 162. 108 wrongly multiplies by 2; 72 wrongly adds 18. Example: 1 carton holds 3 packs and 1 pack holds 3 boxes, so each level multiplies by 3.",
         "លេខនីមួយៗជា ៣ ដងនៃលេខមុន៖ ៥៤ × ៣ = ១៦២។ ១០៨ គឺគុណ ២ ខុស ៧២ គឺបូក ១៨ ខុស។ ឧទាហរណ៍៖ ១ កេសមាន ៣ កញ្ចប់ ១ កញ្ចប់មាន ៣ ប្រអប់ ដូច្នេះកម្រិតនីមួយៗគុណ ៣។")),
    /* 6 每小時件數 → 時數 */
    mc(T3("一位車縫工每小時做 45 件，要做 360 件需要幾小時？", "A sewer makes 45 pieces per hour. How many hours to make 360 pieces?", "ជាងដេរម្នាក់ធ្វើបាន ៤៥ ដុំក្នុងមួយម៉ោង។ ត្រូវការប៉ុន្មានម៉ោងដើម្បីធ្វើ ៣៦០ ដុំ?"),
      ["6", "7", "8", "9"], 2,
      T3("360 ÷ 45 = 8 小時。可以反過來檢查：45 × 8 = 360。例如主管排工時，用目標件數除以每小時件數，就知道要排幾小時。",
         "360 ÷ 45 = 8 hours. Check it backwards: 45 × 8 = 360. Example: a supervisor divides the target by the pieces per hour to know how many hours to plan.",
         "៣៦០ ÷ ៤៥ = ៨ ម៉ោង។ ពិនិត្យត្រឡប់វិញ៖ ៤៥ × ៨ = ៣៦០។ ឧទាហរណ៍៖ ប្រធានក្រុមយកគោលដៅចែកនឹងចំនួនដុំក្នុងមួយម៉ោង ដើម្បីដឹងថាត្រូវរៀបចំប៉ុន្មានម៉ោង។")),
    /* 7 找零 美元 */
    mc(T3("午餐 $2.75，飲料 $0.50，你付 $5，應該找回多少？", "Lunch costs $2.75 and a drink $0.50. You pay with $5. How much change should you get?", "អាហារថ្ងៃត្រង់តម្លៃ $២,៧៥ ភេសជ្ជៈ $០,៥០។ អ្នកបង់ $៥។ តើត្រូវអាប់លុយប៉ុន្មាន?"),
      ["$1.75", "$2.25", "$1.25", "$2.75"], 0,
      T3("先加總：2.75 + 0.50 = $3.25；再找零：5 − 3.25 = $1.75。$2.25 是忘了算飲料。例如在食堂買東西，先算總價再算找零，才不會少拿錢。",
         "First add: 2.75 + 0.50 = $3.25. Then the change: 5 − 3.25 = $1.75. $2.25 forgets the drink. Example: at the canteen, add up the total first, then work out the change so you are not short.",
         "បូកជាមុន៖ ២,៧៥ + ០,៥០ = $៣,២៥។ បន្ទាប់មកលុយអាប់៖ ៥ − ៣,២៥ = $១,៧៥។ $២,២៥ គឺភ្លេចគិតភេសជ្ជៈ។ ឧទាហរណ៍៖ ពេលទិញនៅអាហារដ្ឋាន ត្រូវបូកតម្លៃសរុបមុន ទើបគិតលុយអាប់ ដើម្បីកុំឱ្យខ្វះ។")),
    /* 8 找零 瑞爾 */
    mc(T3("買 3 瓶水，每瓶 1,500 瑞爾，付 10,000 瑞爾，應找回多少？", "You buy 3 bottles of water at 1,500 riel each and pay 10,000 riel. How much change?", "ទិញទឹក ៣ ដប ដបមួយ ១ ៥០០ រៀល ហើយបង់ ១០ ០០០ រៀល។ តើត្រូវអាប់ប៉ុន្មាន?"),
      [T3("4,500 瑞爾", "4,500 riel", "៤ ៥០០ រៀល"), T3("6,500 瑞爾", "6,500 riel", "៦ ៥០០ រៀល"), T3("8,500 瑞爾", "8,500 riel", "៨ ៥០០ រៀល"), T3("5,500 瑞爾", "5,500 riel", "៥ ៥០០ រៀល")], 3,
      T3("3 × 1,500 = 4,500 瑞爾；10,000 − 4,500 = 5,500 瑞爾。4,500 是總價不是找零，8,500 是只算 1 瓶。例如幫同事買水，記得乘上瓶數。",
         "3 × 1,500 = 4,500 riel; 10,000 − 4,500 = 5,500 riel. 4,500 is the cost, not the change; 8,500 counts only 1 bottle. Example: when buying water for teammates, remember to multiply by the number of bottles.",
         "៣ × ១ ៥០០ = ៤ ៥០០ រៀល។ ១០ ០០០ − ៤ ៥០០ = ៥ ៥០០ រៀល។ ៤ ៥០០ គឺតម្លៃ មិនមែនលុយអាប់ទេ ៨ ៥០០ គឺគិតតែ ១ ដប។ ឧទាហរណ៍៖ ពេលទិញទឹកឱ្យមិត្តរួមការងារ ត្រូវគុណនឹងចំនួនដប។")),
    /* 9 折扣 */
    mc(T3("一件襯衫 $15，便宜 30%（打 7 折），現在要付多少？", "A shirt costs $15 and is 30% off. How much do you pay now?", "អាវមួយតម្លៃ $១៥ បញ្ចុះ ៣០%។ តើឥឡូវត្រូវបង់ប៉ុន្មាន?"),
      ["$10.50", "$12.00", "$4.50", "$13.50"], 0,
      T3("便宜 30% 就是付 70%：15 × 0.7 = $10.50。$4.50 只是省下的錢，$13.50 是只便宜 10%。例如先算省多少（15 × 0.3 = 4.50），再用原價減掉也可以。",
         "30% off means you pay 70%: 15 × 0.7 = $10.50. $4.50 is only the saving; $13.50 is just 10% off. Example: you can also find the saving first (15 × 0.3 = 4.50) and take it away from the price.",
         "បញ្ចុះ ៣០% មានន័យថាបង់ ៧០%៖ ១៥ × ០,៧ = $១០,៥០។ $៤,៥០ គ្រាន់តែជាលុយដែលសន្សំបាន $១៣,៥០ គឺបញ្ចុះតែ ១០%។ ឧទាហរណ៍៖ អាចគណនាលុយសន្សំមុន (១៥ × ០,៣ = ៤,៥០) រួចដកចេញពីតម្លៃដើមក៏បាន។")),
    /* 10 達成率 */
    mc(T3("產線目標 800 件，實際做了 680 件，達成率是多少？", "The line target is 800 pieces and it made 680. What percent of the target was reached?", "គោលដៅខ្សែផលិតកម្មគឺ ៨០០ ដុំ ហើយធ្វើបាន ៦៨០ ដុំ។ តើសម្រេចបានប៉ុន្មានភាគរយ?"),
      ["80%", "85%", "15%", "90%"], 1,
      T3("達成率 = 實際 ÷ 目標 × 100% = 680 ÷ 800 × 100% = 85%。15% 是還差的部分。例如早會報告時說「今天達成 85%，還差 120 件」。",
         "Achievement = actual ÷ target × 100% = 680 ÷ 800 × 100% = 85%. 15% is the part still missing. Example: at the morning meeting say 'we reached 85% yesterday, 120 pieces short'.",
         "អត្រាសម្រេច = ជាក់ស្តែង ÷ គោលដៅ × ១០០% = ៦៨០ ÷ ៨០០ × ១០០% = ៨៥%។ ១៥% គឺផ្នែកដែលនៅខ្វះ។ ឧទាហរណ៍៖ ក្នុងកិច្ចប្រជុំព្រឹក និយាយថា «ម្សិលមិញសម្រេចបាន ៨៥% ខ្វះ ១២០ ដុំ»។")),
    /* 11 不良率 */
    mc(T3("QC 檢查了 400 件，發現 12 件不良，不良率是多少？", "QC checked 400 pieces and found 12 defects. What is the defect rate?", "QC ពិនិត្យ ៤០០ ដុំ ហើយរកឃើញ ១២ ដុំខូច។ តើអត្រាខូចគឺប៉ុន្មាន?"),
      ["1.2%", "12%", "0.3%", "3%"], 3,
      T3("不良率 = 不良數 ÷ 檢查數 × 100% = 12 ÷ 400 × 100% = 3%。12% 是把件數直接當百分比。例如每檢查 100 件就有 3 件要返工。",
         "Defect rate = defects ÷ pieces checked × 100% = 12 ÷ 400 × 100% = 3%. 12% wrongly uses the count as a percent. Example: for every 100 pieces checked, 3 need rework.",
         "អត្រាខូច = ចំនួនខូច ÷ ចំនួនពិនិត្យ × ១០០% = ១២ ÷ ៤០០ × ១០០% = ៣%។ ១២% គឺយកចំនួនដុំធ្វើជាភាគរយខុស។ ឧទាហរណ៍៖ រាល់ការពិនិត្យ ១០០ ដុំ មាន ៣ ដុំត្រូវកែឡើងវិញ។")),
    /* 12 平均數 */
    mc(T3("5 位員工每小時分別做 120、135、110、125、140 件，平均每人每小時做幾件？", "5 workers make 120, 135, 110, 125 and 140 pieces per hour. What is the average per worker?", "កម្មករ ៥ នាក់ធ្វើបាន ១២០, ១៣៥, ១១០, ១២៥ និង ១៤០ ដុំក្នុងមួយម៉ោង។ តើជាមធ្យមម្នាក់ធ្វើបានប៉ុន្មាន?"),
      ["125", "126", "130", "630"], 1,
      T3("先加總：120 + 135 + 110 + 125 + 140 = 630；再除以人數：630 ÷ 5 = 126。125 是排在中間的數，不是平均；630 是總數。例如算組別平均產量，一定要除以人數。",
         "First add: 120 + 135 + 110 + 125 + 140 = 630. Then divide by the number of workers: 630 ÷ 5 = 126. 125 is the middle value, not the average; 630 is the total. Example: to get a team's average output, always divide by the number of people.",
         "បូកជាមុន៖ ១២០ + ១៣៥ + ១១០ + ១២៥ + ១៤០ = ៦៣០។ បន្ទាប់ចែកនឹងចំនួនមនុស្ស៖ ៦៣០ ÷ ៥ = ១២៦។ ១២៥ គឺលេខនៅកណ្តាល មិនមែនមធ្យមទេ ៦៣០ គឺចំនួនសរុប។ ឧទាហរណ៍៖ ដើម្បីរកផលិតផលមធ្យមរបស់ក្រុម ត្រូវចែកនឹងចំនួនមនុស្សជានិច្ច។")),
    /* 13 平均數 加一天 */
    mc(T3("前 4 天平均每天做 500 件，第 5 天做了 600 件。這 5 天平均每天做幾件？", "For the first 4 days the average was 500 pieces a day. On day 5 the line made 600. What is the average for the 5 days?", "ក្នុង ៤ ថ្ងៃដំបូង មធ្យមធ្វើបាន ៥០០ ដុំក្នុងមួយថ្ងៃ។ ថ្ងៃទី ៥ ធ្វើបាន ៦០០ ដុំ។ តើមធ្យមសម្រាប់ ៥ ថ្ងៃគឺប៉ុន្មាន?"),
      ["550", "520", "500", "540"], 1,
      T3("前 4 天共 4 × 500 = 2,000 件，加第 5 天：2,000 + 600 = 2,600；2,600 ÷ 5 = 520。550 是把 500 和 600 直接平均的錯誤。例如週報算平均，要用總件數除以總天數。",
         "The first 4 days total 4 × 500 = 2,000. Add day 5: 2,000 + 600 = 2,600. 2,600 ÷ 5 = 520. 550 is the mistake of averaging just 500 and 600. Example: for a weekly report, divide the total pieces by the total days.",
         "៤ ថ្ងៃដំបូងសរុប ៤ × ៥០០ = ២ ០០០ ដុំ។ បូកថ្ងៃទី ៥៖ ២ ០០០ + ៦០០ = ២ ៦០០។ ២ ៦០០ ÷ ៥ = ៥២០។ ៥៥០ គឺជាកំហុសដែលយកតែ ៥០០ និង ៦០០ មករកមធ្យម។ ឧទាហរណ៍៖ ក្នុងរបាយការណ៍ប្រចាំសប្តាហ៍ ត្រូវយកចំនួនដុំសរុបចែកនឹងចំនួនថ្ងៃសរុប។")),
    /* 14 比例 稀釋 */
    mc(T3("清潔劑要用「1 份清潔劑配 4 份水」。如果用 2 公升清潔劑，要加多少水？", "A cleaner must be mixed '1 part cleaner to 4 parts water'. If you use 2 litres of cleaner, how much water do you add?", "ទឹកសម្អាតត្រូវលាយ «ទឹកសម្អាត ១ ចំណែក ទឹក ៤ ចំណែក»។ បើប្រើទឹកសម្អាត ២ លីត្រ តើត្រូវបន្ថែមទឹកប៉ុន្មាន?"),
      [T3("6 公升", "6 litres", "៦ លីត្រ"), T3("4 公升", "4 litres", "៤ លីត្រ"), T3("8 公升", "8 litres", "៨ លីត្រ"), T3("10 公升", "10 litres", "១០ លីត្រ")], 2,
      T3("清潔劑多了 2 倍，水也要 2 倍：4 × 2 = 8 公升。10 公升是混好後的總量。例如照比例調配，太濃浪費又傷手，太稀洗不乾淨。",
         "The cleaner is doubled, so the water is doubled too: 4 × 2 = 8 litres. 10 litres is the total after mixing. Example: mix by the ratio – too strong wastes cleaner and hurts hands, too weak does not clean.",
         "ទឹកសម្អាតកើនពីរដង ដូច្នេះទឹកក៏ត្រូវពីរដងដែរ៖ ៤ × ២ = ៨ លីត្រ។ ១០ លីត្រ គឺបរិមាណសរុបក្រោយលាយ។ ឧទាហរណ៍៖ លាយតាមសមាមាត្រ ខាប់ពេកខ្ជះខ្ជាយ និងធ្វើឱ្យឈឺដៃ រាវពេកសម្អាតមិនស្អាត។")),
    /* 15 單位換算 */
    mc(T3("一塊布長 2.5 公尺，等於幾公分？（1 公尺 = 100 公分）", "A piece of fabric is 2.5 metres long. How many centimetres is that? (1 m = 100 cm)", "ក្រណាត់មួយផ្ទាំងវែង ២,៥ ម៉ែត្រ។ តើស្មើនឹងប៉ុន្មានសង់ទីម៉ែត្រ? (១ ម = ១០០ សម)"),
      ["25", "2,500", "205", "250"], 3,
      T3("2.5 × 100 = 250 公分。25 是乘 10，2,500 是乘 1,000。例如裁剪台上量布，公尺換公分就是乘 100。",
         "2.5 × 100 = 250 cm. 25 multiplies by 10 and 2,500 by 1,000. Example: when measuring fabric on the cutting table, metres to centimetres means multiply by 100.",
         "២,៥ × ១០០ = ២៥០ សម។ ២៥ គឺគុណ ១០ ហើយ ២ ៥០០ គឺគុណ ១ ០០០។ ឧទាហរណ៍៖ ពេលវាស់ក្រណាត់នៅតុកាត់ ប្តូរពីម៉ែត្រទៅសង់ទីម៉ែត្រ គឺគុណ ១០០។")),
    /* 16 上班時數 */
    mc(T3("早上 7:00 上班，下午 4:00 下班，中間休息吃飯 1 小時，實際工作幾小時？", "Work starts at 7:00 am and ends at 4:00 pm, with a 1-hour lunch break. How many hours are actually worked?", "ចូលធ្វើការម៉ោង ៧:០០ ព្រឹក ចេញម៉ោង ៤:០០ រសៀល ហើយសម្រាកបាយ ១ ម៉ោង។ តើធ្វើការពិតប្រាកដប៉ុន្មានម៉ោង?"),
      ["9", "7", "10", "8"], 3,
      T3("7:00 到 16:00 是 9 小時，扣掉 1 小時午休，就是 8 小時。9 是忘了扣休息。例如算加班前，先確認正常工時是 8 小時。",
         "7:00 to 16:00 is 9 hours; take away the 1-hour lunch and you get 8 hours. 9 forgets the break. Example: before counting overtime, first confirm the normal hours are 8.",
         "ពីម៉ោង ៧:០០ ដល់ ១៦:០០ គឺ ៩ ម៉ោង ដកការសម្រាកបាយ ១ ម៉ោង នៅសល់ ៨ ម៉ោង។ ៩ គឺភ្លេចដកពេលសម្រាក។ ឧទាហរណ៍៖ មុនគិតម៉ោងបន្ថែម ត្រូវបញ្ជាក់ថាម៉ោងធម្មតាគឺ ៨ ម៉ោង។")),
    /* 17 時鐘加時間 */
    mc(T3("機器在 10:30 開始運轉，連續跑了 3 小時 45 分鐘，幾點停？", "A machine starts at 10:30 and runs for 3 hours 45 minutes. What time does it stop?", "ម៉ាស៊ីនចាប់ផ្តើមដំណើរការម៉ោង ១០:៣០ ហើយដំណើរការ ៣ ម៉ោង ៤៥ នាទី។ តើវាឈប់ម៉ោងប៉ុន្មាន?"),
      ["13:15", "14:15", "14:45", "15:15"], 1,
      T3("10:30 加 3 小時是 13:30，再加 45 分鐘：13:30 + 30 分 = 14:00，再加 15 分 = 14:15。例如分鐘超過 60 要進位成 1 小時。",
         "10:30 plus 3 hours is 13:30. Add 45 minutes: 13:30 + 30 min = 14:00, then + 15 min = 14:15. Example: when the minutes pass 60, carry them over as 1 hour.",
         "១០:៣០ បូក ៣ ម៉ោង គឺ ១៣:៣០។ បូក ៤៥ នាទី៖ ១៣:៣០ + ៣០ នាទី = ១៤:០០ រួចបូក ១៥ នាទី = ១៤:១៥។ ឧទាហរណ៍៖ ពេលនាទីលើស ៦០ ត្រូវប្តូរទៅជា ១ ម៉ោង។")),
    /* 18 日曆 */
    mc(T3("某個月的 1 號是星期一，那麼 15 號是星期幾？", "The 1st of a month is a Monday. What day is the 15th?", "ថ្ងៃទី ១ នៃខែមួយជាថ្ងៃច័ន្ទ។ តើថ្ងៃទី ១៥ ជាថ្ងៃអ្វី?"),
      [T3("星期一", "Monday", "ថ្ងៃច័ន្ទ"), T3("星期二", "Tuesday", "ថ្ងៃអង្គារ"), T3("星期日", "Sunday", "ថ្ងៃអាទិត្យ"), T3("星期三", "Wednesday", "ថ្ងៃពុធ")], 0,
      T3("15 號比 1 號晚 14 天，14 天剛好是 2 個星期，所以還是星期一。星期二是把 15 天當成相差的錯誤。例如 1 號星期一發薪，8 號、15 號、22 號也都是星期一。",
         "The 15th is 14 days after the 1st, and 14 days is exactly 2 weeks, so it is Monday again. Tuesday is the mistake of counting 15 days between them. Example: if the 1st is a Monday, so are the 8th, 15th and 22nd.",
         "ថ្ងៃទី ១៥ នៅក្រោយថ្ងៃទី ១ ចំនួន ១៤ ថ្ងៃ ហើយ ១៤ ថ្ងៃគឺ ២ សប្តាហ៍គត់ ដូច្នេះនៅតែជាថ្ងៃច័ន្ទ។ ថ្ងៃអង្គារគឺជាកំហុសដែលរាប់គម្លាត ១៥ ថ្ងៃ។ ឧទាហរណ៍៖ បើថ្ងៃទី ១ ជាថ្ងៃច័ន្ទ ថ្ងៃទី ៨, ១៥ និង ២២ ក៏ជាថ្ងៃច័ន្ទដែរ។")),
    /* 19 大月 */
    mc(T3("下面哪一個月份有 31 天？", "Which of these months has 31 days?", "តើខែណាមួយខាងក្រោមមាន ៣១ ថ្ងៃ?"),
      [T3("四月", "April", "ខែមេសា"), T3("六月", "June", "ខែមិថុនា"), T3("九月", "September", "ខែកញ្ញា"), T3("八月", "August", "ខែសីហា")], 3,
      T3("四月、六月、九月、十一月都是 30 天；八月有 31 天（七月和八月連續兩個月都是 31 天）。例如算月薪的日數或交期時，要先確認那個月有幾天。",
         "April, June, September and November have 30 days; August has 31 (July and August both have 31). Example: when counting days for pay or a delivery date, first check how many days that month has.",
         "ខែមេសា មិថុនា កញ្ញា និងវិច្ឆិកា មាន ៣០ ថ្ងៃ ខែសីហាមាន ៣១ ថ្ងៃ (ខែកក្កដា និងសីហា សុទ្ធតែមាន ៣១ ថ្ងៃ)។ ឧទាហរណ៍៖ ពេលរាប់ថ្ងៃសម្រាប់ប្រាក់ខែ ឬកាលបរិច្ឆេទដឹកជញ្ជូន ត្រូវពិនិត្យថាខែនោះមានប៉ុន្មានថ្ងៃ។")),
    /* 20 骰子 偶數 */
    mc(T3("擲一顆普通骰子（1 到 6），擲出雙數的機會是多少？", "You roll one normal die (1 to 6). What is the chance of an even number?", "បោះគ្រាប់ឡុកឡាក់ធម្មតាមួយ (១ ដល់ ៦)។ តើឱកាសចេញលេខគូគឺប៉ុន្មាន?"),
      ["1/6", "1/3", "1/2", "2/3"], 2,
      T3("雙數有 2、4、6 三個，總共 6 個可能：3/6 = 1/2。1/6 是只算一個數字。例如一半的面是雙數，一半是單數。",
         "The even numbers are 2, 4 and 6 – three out of six: 3/6 = 1/2. 1/6 counts only one number. Example: half the faces are even and half are odd.",
         "លេខគូមាន ២, ៤, ៦ គឺ ៣ ក្នុងចំណោម ៦៖ ៣/៦ = ១/២។ ១/៦ គឺរាប់តែលេខមួយ។ ឧទាហរណ៍៖ ផ្ទៃពាក់កណ្តាលជាលេខគូ ពាក់កណ្តាលទៀតជាលេខសេស។")),
    /* 21 兩枚硬幣 */
    mc(T3("同時丟 2 枚硬幣，兩枚都是正面的機會是多少？", "You toss 2 coins at the same time. What is the chance that both land heads?", "បោះកាក់ ២ ព្រមគ្នា។ តើឱកាសដែលទាំងពីរចេញផ្នែកមុខ (heads) គឺប៉ុន្មាន?"),
      ["1/2", "1/3", "3/4", "1/4"], 3,
      T3("可能的結果有 4 種：正正、正反、反正、反反，只有 1 種是兩個正面，所以是 1/4（也就是 1/2 × 1/2）。1/3 是漏算了「正反」和「反正」是不同的兩種。例如抽籤兩次都抽中的機會，比抽一次小很多。",
         "There are 4 outcomes: HH, HT, TH, TT. Only 1 is two heads, so it is 1/4 (that is 1/2 × 1/2). 1/3 forgets that HT and TH are two different outcomes. Example: winning a draw twice in a row is much less likely than winning once.",
         "លទ្ធផលមាន ៤ យ៉ាង៖ មុខ-មុខ មុខ-ខ្នង ខ្នង-មុខ ខ្នង-ខ្នង។ មានតែ ១ ប៉ុណ្ណោះដែលជាមុខទាំងពីរ ដូច្នេះគឺ ១/៤ (ពោលគឺ ១/២ × ១/២)។ ១/៣ គឺភ្លេចថា មុខ-ខ្នង និង ខ្នង-មុខ ជាលទ្ធផលពីរផ្សេងគ្នា។ ឧទាហរណ៍៖ ឱកាសឈ្នះការចាប់ឆ្នោតពីរដងជាប់គ្នា តិចជាងឈ្នះម្តងច្រើន។")),
    /* 22 抽取機率 */
    mc(T3("袋子裡有 3 顆紅鈕扣和 7 顆藍鈕扣，不看就拿 1 顆，拿到紅色的機會是多少？", "A bag has 3 red buttons and 7 blue buttons. You take 1 without looking. What is the chance it is red?", "ថង់មួយមានឡេវក្រហម ៣ និងឡេវខៀវ ៧។ អ្នកយក ១ ដោយមិនមើល។ តើឱកាសដែលបានពណ៌ក្រហមគឺប៉ុន្មាន?"),
      ["3/10", "3/7", "7/10", "1/3"], 0,
      T3("紅色 3 顆，總共 3 + 7 = 10 顆，所以是 3/10。3/7 是錯把紅色和藍色相比，而不是和全部相比。例如抽檢時，不良品佔全部的比例越高，越容易抽到。",
         "There are 3 red out of 3 + 7 = 10 buttons, so the chance is 3/10. 3/7 wrongly compares red with blue instead of with all buttons. Example: in sample checking, the bigger the share of defects in the whole lot, the more likely you pick one.",
         "មានឡេវក្រហម ៣ ក្នុងចំណោម ៣ + ៧ = ១០ ដូច្នេះឱកាសគឺ ៣/១០។ ៣/៧ គឺប្រៀបធៀបក្រហមនឹងខៀវខុស ជំនួសឱ្យប្រៀបធៀបនឹងទាំងអស់។ ឧទាហរណ៍៖ ក្នុងការពិនិត្យគំរូ បើចំណែកផលិតផលខូចក្នុងឡូតិ៍ទាំងមូលកាន់តែធំ ឱកាសចាប់បានវាកាន់តែច្រើន។")),
    /* 23 三段論 全稱 */
    mc(T3("「所有車縫工都受過安全訓練。所有受過安全訓練的人都拿到了證書。」由此可知？", "'All sewers have had safety training. Everyone who has had safety training has a certificate.' So…?", "«ជាងដេរទាំងអស់បានទទួលការបណ្តុះបណ្តាលសុវត្ថិភាព។ អ្នកដែលបានទទួលការបណ្តុះបណ្តាលសុវត្ថិភាពទាំងអស់មានវិញ្ញាបនបត្រ។» ដូច្នេះ...?"),
      [T3("所有拿到證書的人都是車縫工", "Everyone with a certificate is a sewer", "អ្នកមានវិញ្ញាបនបត្រទាំងអស់ជាជាងដេរ"),
       T3("所有車縫工都拿到了證書", "All sewers have a certificate", "ជាងដេរទាំងអស់មានវិញ្ញាបនបត្រ"),
       T3("有些車縫工沒有證書", "Some sewers have no certificate", "ជាងដេរខ្លះគ្មានវិញ្ញាបនបត្រ"),
       T3("什麼都推不出來", "Nothing can be concluded", "មិនអាចសន្និដ្ឋានអ្វីបានទេ")], 1,
      T3("車縫工 → 受過訓練 → 有證書，所以所有車縫工都有證書。但反過來不成立：有證書的人也可能是熨燙工或 QC。例如所有新員工都上過消防課，不代表上過消防課的都是新員工。",
         "Sewer → trained → certificate, so all sewers have a certificate. The reverse does not follow: a certificate holder could be an ironer or a QC. Example: all new staff took fire training, but not everyone who took fire training is new.",
         "ជាងដេរ → បានបណ្តុះបណ្តាល → មានវិញ្ញាបនបត្រ ដូច្នេះជាងដេរទាំងអស់មានវិញ្ញាបនបត្រ។ ប៉ុន្តែផ្ទុយមកវិញមិនពិតទេ៖ អ្នកមានវិញ្ញាបនបត្រអាចជាជាងអ៊ុត ឬ QC។ ឧទាហរណ៍៖ បុគ្គលិកថ្មីទាំងអស់បានរៀនពីការពន្លត់អគ្គិភ័យ ប៉ុន្តែមិនមែនអ្នកដែលបានរៀនទាំងអស់ជាបុគ្គលិកថ្មីទេ។")),
    /* 24 三段論 無法確定 */
    mc(T3("「所有的貓都是動物。小白是動物。」下面哪一句是對的？", "'All cats are animals. Snowy is an animal.' Which statement is correct?", "«ឆ្មាទាំងអស់ជាសត្វ។ ស្នូវីជាសត្វ។» តើប្រយោគណាត្រឹមត្រូវ?"),
      [T3("小白一定是貓", "Snowy must be a cat", "ស្នូវីប្រាកដជាឆ្មា"),
       T3("小白一定不是貓", "Snowy cannot be a cat", "ស្នូវីប្រាកដជាមិនមែនឆ្មា"),
       T3("不能確定小白是不是貓", "We cannot be sure whether Snowy is a cat", "មិនអាចប្រាកដថាស្នូវីជាឆ្មា ឬមិនមែនទេ"),
       T3("所有動物都是貓", "All animals are cats", "សត្វទាំងអស់ជាឆ្មា")], 2,
      T3("貓只是動物的一部分，小白是動物，可能是貓，也可能是狗或雞，所以不能確定。例如「所有布料都在倉庫」，不代表倉庫裡的東西都是布料。",
         "Cats are only some of the animals. Snowy is an animal – it could be a cat, a dog or a chicken – so we cannot be sure. Example: 'all fabric is in the warehouse' does not mean everything in the warehouse is fabric.",
         "ឆ្មាគ្រាន់តែជាផ្នែកមួយនៃសត្វ។ ស្នូវីជាសត្វ អាចជាឆ្មា ឆ្កែ ឬមាន់ ដូច្នេះមិនអាចប្រាកដបានទេ។ ឧទាហរណ៍៖ «ក្រណាត់ទាំងអស់នៅក្នុងឃ្លាំង» មិនមានន័យថាអ្វីៗទាំងអស់ក្នុងឃ្លាំងជាក្រណាត់ទេ។")),
    /* 25 三段論 否定 */
    mc(T3("「沒有一位 QC 員是新手。Sophea 是新手。」由此可知？", "'No QC inspector is a beginner. Sophea is a beginner.' So…?", "«គ្មានអ្នកត្រួតពិនិត្យ QC ណាម្នាក់ជាអ្នកថ្មីទេ។ សុភាជាអ្នកថ្មី។» ដូច្នេះ...?"),
      [T3("Sophea 不是 QC 員", "Sophea is not a QC inspector", "សុភាមិនមែនជាអ្នកត្រួតពិនិត្យ QC ទេ"),
       T3("Sophea 是 QC 員", "Sophea is a QC inspector", "សុភាជាអ្នកត្រួតពិនិត្យ QC"),
       T3("所有新手都是 QC 員", "All beginners are QC inspectors", "អ្នកថ្មីទាំងអស់ជាអ្នកត្រួតពិនិត្យ QC"),
       T3("Sophea 明天會變成 QC 員", "Sophea will become a QC inspector tomorrow", "សុភានឹងក្លាយជាអ្នកត្រួតពិនិត្យ QC នៅថ្ងៃស្អែក")], 0,
      T3("QC 員裡面一個新手都沒有；Sophea 是新手，所以她不可能是 QC 員。例如「沒有人可以帶手機進裁剪區」，你帶著手機，就不能進去。",
         "There are no beginners among QC inspectors. Sophea is a beginner, so she cannot be a QC inspector. Example: 'no one may bring a phone into the cutting area' – if you have your phone, you cannot go in.",
         "ក្នុងចំណោមអ្នកត្រួតពិនិត្យ QC គ្មានអ្នកថ្មីម្នាក់ទេ។ សុភាជាអ្នកថ្មី ដូច្នេះនាងមិនអាចជាអ្នកត្រួតពិនិត្យ QC បានទេ។ ឧទាហរណ៍៖ «គ្មាននរណាអាចយកទូរស័ព្ទចូលផ្នែកកាត់» បើអ្នកកាន់ទូរស័ព្ទ អ្នកមិនអាចចូលបានទេ។")),
    /* 26 排序 身高 */
    mc(T3("Dara 比 Sok 高；Vanna 比 Sok 矮；Lina 比 Dara 高。誰最高？", "Dara is taller than Sok. Vanna is shorter than Sok. Lina is taller than Dara. Who is the tallest?", "ដារ៉ាខ្ពស់ជាងសុខ។ វណ្ណាទាបជាងសុខ។ លីណាខ្ពស់ជាងដារ៉ា។ តើអ្នកណាខ្ពស់ជាងគេ?"),
      ["Dara", "Lina", "Sok", "Vanna"], 1,
      T3("由高到矮排：Lina > Dara > Sok > Vanna，所以 Lina 最高。Dara 只比 Sok 高，但比 Lina 矮。例如排隊照相時，把每兩人的比較一個一個排好就清楚了。",
         "From tallest to shortest: Lina > Dara > Sok > Vanna, so Lina is the tallest. Dara is taller than Sok but shorter than Lina. Example: when lining up for a photo, place each pair one by one and the order becomes clear.",
         "តម្រៀបពីខ្ពស់ទៅទាប៖ លីណា > ដារ៉ា > សុខ > វណ្ណា ដូច្នេះលីណាខ្ពស់ជាងគេ។ ដារ៉ាខ្ពស់ជាងសុខ ប៉ុន្តែទាបជាងលីណា។ ឧទាហរណ៍៖ ពេលតម្រង់ជួរថតរូប ដាក់ការប្រៀបធៀបម្តងមួយគូៗ នោះលំដាប់នឹងច្បាស់។")),
    /* 27 排序 到貨 */
    mc(T3("4 輛貨車到工廠：黃車最先到，綠車最後到，紅車緊接在黃車後面到。第 3 個到的是哪一輛？", "4 trucks arrive at the factory. The yellow truck arrives first, the green one last, and the red one right after the yellow. Which truck arrives third?", "ឡានដឹកទំនិញ ៤ គ្រឿងមកដល់រោងចក្រ។ ឡានលឿងមកដល់មុនគេ ឡានបៃតងមកក្រោយគេ ហើយឡានក្រហមមកដល់ភ្លាមៗបន្ទាប់ពីឡានលឿង។ តើឡានណាមកដល់ទីបី?"),
      [T3("黃車", "Yellow", "ឡានលឿង"), T3("紅車", "Red", "ឡានក្រហម"), T3("藍車", "Blue", "ឡានខៀវ"), T3("綠車", "Green", "ឡានបៃតង")], 2,
      T3("順序是：黃（1）→ 紅（2）→ ？（3）→ 綠（4）。只剩藍車沒排，所以第 3 個是藍車。例如排卸貨順序時，先填確定的位置，剩下的空格就是答案。",
         "The order is Yellow (1) → Red (2) → ? (3) → Green (4). Only the blue truck is left, so blue is third. Example: when planning unloading, fill in the fixed places first; the empty slot gives the answer.",
         "លំដាប់គឺ លឿង (១) → ក្រហម (២) → ? (៣) → បៃតង (៤)។ នៅសល់តែឡានខៀវ ដូច្នេះឡានខៀវមកទីបី។ ឧទាហរណ៍៖ ពេលរៀបលំដាប់ទម្លាក់ទំនិញ បំពេញកន្លែងដែលប្រាកដមុន កន្លែងទំនេរដែលនៅសល់គឺចម្លើយ។")),
    /* 28 排序 樓層 */
    mc(T3("工廠大樓有 4 層。包裝在 1 樓；裁剪在包裝的正上方一層；車縫在最高層。辦公室在幾樓？", "The factory building has 4 floors. Packing is on floor 1. Cutting is on the floor directly above packing. Sewing is on the top floor. Which floor is the office on?", "អគាររោងចក្រមាន ៤ ជាន់។ ផ្នែកវេចខ្ចប់នៅជាន់ទី ១។ ផ្នែកកាត់នៅជាន់ខាងលើវេចខ្ចប់ភ្លាម។ ផ្នែកដេរនៅជាន់ខាងលើគេ។ តើការិយាល័យនៅជាន់ទីប៉ុន្មាន?"),
      [T3("3 樓", "Floor 3", "ជាន់ទី ៣"), T3("2 樓", "Floor 2", "ជាន់ទី ២"), T3("4 樓", "Floor 4", "ជាន់ទី ៤"), T3("1 樓", "Floor 1", "ជាន់ទី ១")], 0,
      T3("包裝 1 樓、裁剪 2 樓、車縫最高的 4 樓，只剩 3 樓給辦公室。例如看平面圖找路，先排除已經確定的地方。",
         "Packing is floor 1, cutting floor 2 and sewing the top, floor 4, so only floor 3 is left for the office. Example: when reading a floor plan, first cross out the places you already know.",
         "វេចខ្ចប់ជាន់ទី ១ កាត់ជាន់ទី ២ ដេរជាន់ខាងលើគេគឺជាន់ទី ៤ ដូច្នេះនៅសល់តែជាន់ទី ៣ សម្រាប់ការិយាល័យ។ ឧទាហរណ៍៖ ពេលមើលប្លង់អគារ ត្រូវលុបកន្លែងដែលដឹងរួចហើយចេញមុន។")),
    /* 29 找不同 數字 */
    mc(T3("哪一個數字和其他的不一樣？12、18、25、30", "Which number is the odd one out? 12, 18, 25, 30", "តើលេខណាខុសពីគេ? ១២, ១៨, ២៥, ៣០"),
      ["12", "18", "25", "30"], 2,
      T3("12、18、30 都是雙數，也都能被 6 整除；25 是單數，不能被 6 整除。例如每箱裝 6 件，12、18、30 件都能剛好裝完，25 件會剩 1 件。",
         "12, 18 and 30 are even and can all be divided by 6; 25 is odd and cannot. Example: with 6 pieces per box, 12, 18 or 30 pieces fill the boxes exactly, but 25 leaves 1 piece over.",
         "១២, ១៨ និង ៣០ សុទ្ធតែជាលេខគូ ហើយអាចចែកដាច់នឹង ៦ ឯ ២៥ ជាលេខសេស ហើយចែកមិនដាច់។ ឧទាហរណ៍៖ មួយប្រអប់ដាក់ ៦ ដុំ ១២, ១៨ ឬ ៣០ ដុំ ដាក់ពេញប្រអប់គត់ ប៉ុន្តែ ២៥ ដុំនៅសល់ ១ ដុំ។")),
    /* 30 找不同 類別 */
    mc(T3("哪一個和其他的不同類？", "Which one does not belong with the others?", "តើមួយណាមិនមែនក្រុមជាមួយផ្សេងទៀត?"),
      [T3("剪刀", "Scissors", "កន្ត្រៃ"), T3("襯衫", "Shirt", "អាវ"), T3("褲子", "Trousers", "ខោ"), T3("外套", "Jacket", "អាវធំ")], 0,
      T3("襯衫、褲子、外套都是衣服（成品），剪刀是工具。例如整理倉位時，成品和工具要分開放，用同一條規則分類。",
         "Shirt, trousers and jacket are all garments (finished goods); scissors are a tool. Example: when sorting the store, keep finished goods and tools apart, using one rule to group them.",
         "អាវ ខោ និងអាវធំ សុទ្ធតែជាសម្លៀកបំពាក់ (ផលិតផលសម្រេច) ឯកន្ត្រៃជាឧបករណ៍។ ឧទាហរណ៍៖ ពេលរៀបចំឃ្លាំង ត្រូវទុកផលិតផលសម្រេច និងឧបករណ៍ដាច់ពីគ្នា ដោយប្រើច្បាប់តែមួយដើម្បីបែងចែក។")),
    /* 31 簡單方程式 */
    mc(T3("解方程式：x + 15 = 40，x 是多少？", "Solve: x + 15 = 40. What is x?", "ដោះស្រាយ៖ x + ១៥ = ៤០។ តើ x ស្មើប៉ុន្មាន?"),
      ["55", "25", "35", "15"], 1,
      T3("兩邊都減 15：x = 40 − 15 = 25。55 是錯把 15 加上去。例如已經做了 15 件，目標 40 件，還要做 25 件。",
         "Take 15 from both sides: x = 40 − 15 = 25. 55 wrongly adds the 15. Example: you have made 15 pieces and the target is 40, so 25 more are needed.",
         "ដក ១៥ ពីសងខាង៖ x = ៤០ − ១៥ = ២៥។ ៥៥ គឺបូក ១៥ ខុស។ ឧទាហរណ៍៖ អ្នកបានធ្វើ ១៥ ដុំហើយ គោលដៅ ៤០ ដុំ ដូច្នេះត្រូវធ្វើ ២៥ ដុំទៀត។")),
    /* 32 文字方程式 */
    mc(T3("一個數乘以 2，再加 5，等於 25。這個數是多少？", "A number is multiplied by 2, then 5 is added, and the result is 25. What is the number?", "លេខមួយគុណនឹង ២ រួចបូក ៥ ទទួលបាន ២៥។ តើលេខនោះគឺប៉ុន្មាន?"),
      ["15", "12.5", "20", "10"], 3,
      T3("倒著算：25 − 5 = 20，20 ÷ 2 = 10。檢查：10 × 2 + 5 = 25。15 是錯把 5 加上去再除 2。例如工資是「件數 × 2 再加 5 元獎金」，拿到 25 元就是做了 10 件。",
         "Work backwards: 25 − 5 = 20, 20 ÷ 2 = 10. Check: 10 × 2 + 5 = 25. 15 wrongly adds the 5 before dividing. Example: if pay is 'pieces × 2 plus a 5 bonus', getting 25 means 10 pieces were made.",
         "គណនាត្រឡប់ក្រោយ៖ ២៥ − ៥ = ២០, ២០ ÷ ២ = ១០។ ពិនិត្យ៖ ១០ × ២ + ៥ = ២៥។ ១៥ គឺបូក ៥ ខុសមុនពេលចែក។ ឧទាហរណ៍៖ បើប្រាក់ឈ្នួលគឺ «ចំនួនដុំ × ២ បូកប្រាក់រង្វាន់ ៥» ទទួលបាន ២៥ មានន័យថាធ្វើបាន ១០ ដុំ។")),
    /* 33 計件 */
    mc(T3("假設每做 1 件給 $0.05，今天做了 1,200 件，可以拿多少？", "Suppose you earn $0.05 for each piece. Today you made 1,200 pieces. How much do you earn?", "ឧបមាថាអ្នកទទួលបាន $០,០៥ សម្រាប់មួយដុំ។ ថ្ងៃនេះអ្នកធ្វើបាន ១ ២០០ ដុំ។ តើអ្នកទទួលបានប៉ុន្មាន?"),
      ["$6", "$600", "$60", "$24"], 2,
      T3("1,200 × 0.05 = $60。$6 和 $600 是小數點放錯位置。例如可以先想 100 件 = $5，1,200 件就是 12 × 5 = $60。",
         "1,200 × 0.05 = $60. $6 and $600 put the decimal point in the wrong place. Example: think 100 pieces = $5, so 1,200 pieces = 12 × 5 = $60.",
         "១ ២០០ × ០,០៥ = $៦០។ $៦ និង $៦០០ គឺដាក់ក្បៀសខុសកន្លែង។ ឧទាហរណ៍៖ គិតថា ១០០ ដុំ = $៥ ដូច្នេះ ១ ២០០ ដុំ = ១២ × ៥ = $៦០។")),
    /* 34 加班 1.5 倍 */
    mc(T3("假設平時每小時工資 $1.00，加班費是平時的 1.5 倍。加班 2 小時可以拿多少加班費？", "Suppose normal pay is $1.00 per hour and overtime is paid at 1.5 times. How much is 2 hours of overtime?", "ឧបមាថាប្រាក់ឈ្នួលធម្មតា $១,០០ ក្នុងមួយម៉ោង ហើយម៉ោងបន្ថែមបង់ ១,៥ ដង។ តើម៉ោងបន្ថែម ២ ម៉ោងបានប៉ុន្មាន?"),
      ["$2.00", "$3.00", "$1.50", "$3.50"], 1,
      T3("每小時加班費 1.00 × 1.5 = $1.50，2 小時：1.50 × 2 = $3.00。$1.50 是只算 1 小時，$2.00 是忘了乘 1.5。例如核對薪資單時，先算每小時加班費，再乘以加班時數。",
         "Overtime per hour is 1.00 × 1.5 = $1.50; for 2 hours: 1.50 × 2 = $3.00. $1.50 counts only 1 hour; $2.00 forgets the 1.5 times. Example: when checking your payslip, find the overtime rate per hour first, then multiply by the overtime hours.",
         "ម៉ោងបន្ថែមមួយម៉ោង ១,០០ × ១,៥ = $១,៥០ សម្រាប់ ២ ម៉ោង៖ ១,៥០ × ២ = $៣,០០។ $១,៥០ គឺគិតតែ ១ ម៉ោង $២,០០ គឺភ្លេចគុណ ១,៥។ ឧទាហរណ៍៖ ពេលពិនិត្យប័ណ្ណបើកប្រាក់ ត្រូវរកអត្រាម៉ោងបន្ថែមក្នុងមួយម៉ោងមុន រួចគុណនឹងចំនួនម៉ោងបន្ថែម។")),
    /* 35 TF 閏年 */
    tf(T3("2028 年是閏年，那年的二月有 29 天。", "2028 is a leap year, so February that year has 29 days.", "ឆ្នាំ ២០២៨ ជាឆ្នាំបូក ដូច្នេះខែកុម្ភៈឆ្នាំនោះមាន ២៩ ថ្ងៃ។"), true,
      T3("對。能被 4 整除的年份通常是閏年（2028 ÷ 4 = 507），整百年要能被 400 整除才算。例如 2028 年二月的月薪天數要算 29 天。",
         "True. Years divisible by 4 are usually leap years (2028 ÷ 4 = 507); century years count only if divisible by 400. Example: in February 2028, count 29 days for the month.",
         "ត្រូវ។ ឆ្នាំដែលចែកដាច់នឹង ៤ ជាធម្មតាជាឆ្នាំបូក (២០២៨ ÷ ៤ = ៥០៧) ឆ្នាំគត់សតវត្សត្រូវចែកដាច់នឹង ៤០០ ទើបរាប់។ ឧទាហរណ៍៖ នៅខែកុម្ភៈ ២០២៨ ត្រូវរាប់ ២៩ ថ្ងៃសម្រាប់ខែនោះ។")),
    /* 36 TF 賭徒謬誤 */
    tf(T3("硬幣已經連續 3 次是正面，所以第 4 次一定比較容易出現反面。", "A coin has landed heads 3 times in a row, so the 4th toss is more likely to be tails.", "កាក់ចេញផ្នែកមុខ ៣ ដងជាប់គ្នា ដូច្នេះលើកទី ៤ ងាយនឹងចេញផ្នែកខ្នងជាង។"), false,
      T3("錯。硬幣沒有記憶，每次正面、反面的機會都是 1/2。例如抽檢時，前面幾件都合格，不代表下一件一定會不良，每件都要照樣檢查。",
         "False. A coin has no memory; each toss is still 1/2 heads and 1/2 tails. Example: in inspection, if the last few pieces passed, that does not mean the next one will fail – check each piece the same way.",
         "ខុស។ កាក់គ្មានការចងចាំទេ រាល់ការបោះ ឱកាសមុខ និងខ្នងនៅតែ ១/២។ ឧទាហរណ៍៖ ក្នុងការត្រួតពិនិត្យ បើដុំមុនៗល្អ មិនមានន័យថាដុំបន្ទាប់ប្រាកដជាខូចទេ ត្រូវពិនិត្យដុំនីមួយៗដូចគ្នា។")),
    /* 37 TF 有些 */
    tf(T3("「有些工人是司機。所有司機都有駕照。」所以，有些工人有駕照。", "'Some workers are drivers. All drivers have a driving licence.' So some workers have a driving licence.", "«កម្មករខ្លះជាអ្នកបើកបរ។ អ្នកបើកបរទាំងអស់មានប័ណ្ណបើកបរ។» ដូច្នេះ កម្មករខ្លះមានប័ណ្ណបើកបរ។"), true,
      T3("對。那些當司機的工人，因為是司機，所以一定有駕照。例如廠裡開堆高機的那幾位工人，都必須有操作證。",
         "True. The workers who are drivers must have a licence because all drivers do. Example: the few workers who drive the forklift must all hold an operating licence.",
         "ត្រូវ។ កម្មករដែលជាអ្នកបើកបរ ត្រូវតែមានប័ណ្ណ ព្រោះអ្នកបើកបរទាំងអស់មាន។ ឧទាហរណ៍៖ កម្មករពីរបីនាក់ដែលបើកឡានលើកទំនិញ (forklift) ត្រូវតែមានប័ណ្ណបើកបរ។")),
    /* 38 TF 肯定後件 */
    tf(T3("「如果下雨，地面就會濕。」現在地面濕了，所以一定下過雨。", "'If it rains, the ground gets wet.' The ground is wet now, so it must have rained.", "«បើភ្លៀង ដីនឹងសើម។» ឥឡូវដីសើម ដូច្នេះប្រាកដជាបានភ្លៀង។"), false,
      T3("錯。地面濕也可能是剛拖地或水管漏水，不一定是下雨。例如機器下面有油，不一定是機器漏油，也可能是有人打翻了油壺，要先查清楚原因。",
         "False. The ground could be wet because someone mopped or a pipe leaked, not only from rain. Example: oil under a machine may not be a machine leak – someone may have spilled an oil can – so check the real cause first.",
         "ខុស។ ដីអាចសើមដោយសារគេទើបជូតឥដ្ឋ ឬបំពង់ទឹកលេច មិនមែនតែភ្លៀងទេ។ ឧទាហរណ៍៖ ប្រេងនៅក្រោមម៉ាស៊ីន ប្រហែលមិនមែនម៉ាស៊ីនលេចប្រេងទេ អាចជាមាននរណាម្នាក់កំពប់ប្រេង ដូច្នេះត្រូវពិនិត្យរកមូលហេតុពិតមុន។")),
    /* 39 TF 0.5 = 50% = 1/2 */
    tf(T3("0.5、50% 和 1/2 是一樣大的。", "0.5, 50% and 1/2 are all the same amount.", "០,៥, ៥០% និង ១/២ គឺស្មើគ្នា។"), true,
      T3("對。1/2 = 1 ÷ 2 = 0.5，0.5 × 100% = 50%，三種寫法同一個數。例如「完成一半」可以說完成了 50%。",
         "True. 1/2 = 1 ÷ 2 = 0.5, and 0.5 × 100% = 50% – three ways to write the same number. Example: 'half done' can also be said as '50% done'.",
         "ត្រូវ។ ១/២ = ១ ÷ ២ = ០,៥ ហើយ ០,៥ × ១០០% = ៥០% គឺជាវិធីសរសេរបីយ៉ាងនៃលេខតែមួយ។ ឧទាហរណ៍៖ «ធ្វើបានពាក់កណ្តាល» អាចនិយាយថា «ធ្វើបាន ៥០%»។")),
    /* 40 TF 連續折扣 */
    tf(T3("一件東西先便宜 20%，再便宜 20%，等於一共便宜 40%。", "If something is 20% off and then another 20% off, that is the same as 40% off in total.", "បើរបស់មួយបញ្ចុះ ២០% ហើយបញ្ចុះ ២០% ទៀត នោះស្មើនឹងបញ្ចុះ ៤០% សរុប។"), false,
      T3("錯。第二次是從已經打折的價錢再減：0.8 × 0.8 = 0.64，只付 64%，等於便宜 36%。例如 $100 → $80 → $64，不是 $60。",
         "False. The second discount comes off the already reduced price: 0.8 × 0.8 = 0.64, so you pay 64%, which is 36% off. Example: $100 → $80 → $64, not $60.",
         "ខុស។ ការបញ្ចុះលើកទីពីរ គឺដកពីតម្លៃដែលបានបញ្ចុះរួច៖ ០,៨ × ០,៨ = ០,៦៤ ដូច្នេះបង់ ៦៤% ពោលគឺបញ្ចុះ ៣៦%។ ឧទាហរណ៍៖ $១០០ → $៨០ → $៦៤ មិនមែន $៦០ ទេ។")),
    /* 41 TF 漲 10% 再跌 10% */
    tf(T3("價錢先漲 10%，再降 10%，就會回到原來的價錢。", "If a price goes up 10% and then down 10%, it returns to the original price.", "បើតម្លៃឡើង ១០% រួចចុះ ១០% វានឹងត្រឡប់ទៅតម្លៃដើមវិញ។"), false,
      T3("錯。$100 漲 10% 是 $110，再降 10% 是減 $11，變成 $99，比原價少 $1。例如產量先增加 10% 再減少 10%，最後會比原來少一點。",
         "False. $100 up 10% is $110; down 10% then takes off $11, giving $99 – $1 less than before. Example: if output rises 10% and then falls 10%, it ends a little below where it started.",
         "ខុស។ $១០០ ឡើង ១០% ជា $១១០ រួចចុះ ១០% គឺដក $១១ នៅសល់ $៩៩ តិចជាងតម្លៃដើម $១។ ឧទាហរណ៍៖ បើផលិតកម្មកើន ១០% រួចថយ ១០% ចុងក្រោយនឹងតិចជាងដើមបន្តិច។")),
    /* 42 TF 365 天 */
    tf(T3("一般的一年（365 天）是 52 個星期又多 1 天。", "A normal year (365 days) is 52 weeks plus 1 extra day.", "មួយឆ្នាំធម្មតា (៣៦៥ ថ្ងៃ) គឺ ៥២ សប្តាហ៍ និងលើស ១ ថ្ងៃ។"), true,
      T3("對。52 × 7 = 364，365 − 364 = 1。所以明年同一天的星期會往後移 1 天。例如今年 1 月 1 日是星期一，下一年（非閏年）的 1 月 1 日就是星期二。",
         "True. 52 × 7 = 364, and 365 − 364 = 1. So the same date moves 1 weekday later next year. Example: if 1 January is a Monday this year, then after a normal year 1 January is a Tuesday.",
         "ត្រូវ។ ៥២ × ៧ = ៣៦៤ ហើយ ៣៦៥ − ៣៦៤ = ១។ ដូច្នេះកាលបរិច្ឆេទដដែលឆ្នាំក្រោយ នឹងរំកិលថ្ងៃក្នុងសប្តាហ៍ទៅក្រោយ ១ ថ្ងៃ។ ឧទាហរណ៍៖ បើថ្ងៃទី ១ មករា ឆ្នាំនេះជាថ្ងៃច័ន្ទ ក្រោយមួយឆ្នាំធម្មតា ថ្ងៃទី ១ មករាជាថ្ងៃអង្គារ។"))
  ]);
})();

/* visual 追加 (2026-11-28) — 圖形推理：數列規律、找不同、數圖形、鏡像、正方體展開圖、剪影、旋轉、九宮格、迷宮（全部 inline SVG） */
(function () {
  const ADD = window.QUIZ_ADD; if (!ADD) return;
  const T3 = (zh, en, km) => [zh, en, km];
  const im = (tag, svg, q, o, a, ex) => ({ t: 'img', tag, svg, q, o, a, ex });
  const S = (body, w, h) => '<svg viewBox="0 0 ' + (w || 240) + ' ' + (h || 150) + '" xmlns="http://www.w3.org/2000/svg" style="max-width:320px;width:100%;background:#fff;border-radius:10px">' + body + '</svg>';

  /* ── 繪圖小工具 ── */
  const K = '#1e293b', RD = '#dc2626', BL = '#2563eb', GN = '#16a34a', YL = '#f59e0b', LG = '#94a3b8', LB = '#bfdbfe', LY = '#fde68a';
  const AB = ['A', 'B', 'C', 'D'];
  const f1 = n => Math.round(n * 10) / 10;
  const tx = (x, y, t, s, c) => '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + (s || 22) + '" font-weight="800" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" fill="' + (c || K) + '">' + t + '</text>';
  const bx = (x, y, w, h, c, dash) => '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="6" fill="#fff" stroke="' + (c || LG) + '" stroke-width="' + (c ? 3 : 2) + '"' + (dash ? ' stroke-dasharray="6 4"' : '') + '/>';
  const st = (c, w) => 'stroke="' + (c || K) + '" stroke-width="' + (w || 4) + '" stroke-linejoin="round" stroke-linecap="round"';
  const ln = (x1, y1, x2, y2, c, w) => '<line x1="' + f1(x1) + '" y1="' + f1(y1) + '" x2="' + f1(x2) + '" y2="' + f1(y2) + '" ' + st(c, w) + '/>';
  const rc = (x, y, w, h, f, sc, sw) => '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" fill="' + (f || 'none') + '"' + (sc ? ' stroke="' + sc + '" stroke-width="' + (sw || 3) + '"' : '') + '/>';
  const cir = (cx, cy, r, f, sc) => '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + f1(r) + '" fill="' + (f || 'none') + '" ' + st(sc) + '/>';
  const dot = (cx, cy, r, f) => '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + f1(r) + '" fill="' + (f || K) + '"/>';
  const pts = a => a.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ');
  const pg = (a, f, sc) => '<polygon points="' + pts(a) + '" fill="' + (f || 'none') + '" ' + st(sc) + '/>';
  const ngon = (cx, cy, r, n, f, rot) => pg([...Array(n)].map((_, i) => { const t = ((rot || 0) + i * 360 / n) * Math.PI / 180; return [cx + r * Math.sin(t), cy - r * Math.cos(t)]; }), f);
  const sqr = (cx, cy, r, f) => pg([[cx - r, cy - r], [cx + r, cy - r], [cx + r, cy + r], [cx - r, cy + r]], f);
  const tri = (cx, cy, r, f) => ngon(cx, cy + r * 0.18, r * 1.15, 3, f);
  /* 形狀：c 圓、s 方、t 三角、p 五邊、h 六邊、o 八邊、d 菱形、r 長方形 */
  const shp = (k, f) => (cx, cy, cs) => {
    const r = cs * 0.3; f = f || LB;
    return k === 'c' ? cir(cx, cy, r, f) : k === 's' ? sqr(cx, cy, r * 0.92, f) : k === 't' ? tri(cx, cy, r, f) :
      k === 'p' ? ngon(cx, cy, r * 1.08, 5, f) : k === 'h' ? ngon(cx, cy, r * 1.08, 6, f) : k === 'o' ? ngon(cx, cy, r * 1.08, 8, f, 22.5) :
      k === 'd' ? ngon(cx, cy, r * 1.2, 4, f) : pg([[cx - r * 1.3, cy - r * 0.65], [cx + r * 1.3, cy - r * 0.65], [cx + r * 1.3, cy + r * 0.65], [cx - r * 1.3, cy + r * 0.65]], f);
  };
  /* 箭頭：deg = 0 朝上，順時針為正 */
  const arw = (cx, cy, r, deg, c) => '<g transform="rotate(' + deg + ' ' + f1(cx) + ' ' + f1(cy) + ')">' + ln(cx, cy + r, cx, cy - r * 0.3, c || K, 6) + pg([[cx, cy - r], [cx - r * 0.62, cy - r * 0.18], [cx + r * 0.62, cy - r * 0.18]], c || K, c || K) + '</g>';
  const AR = deg => (cx, cy, cs) => arw(cx, cy, cs * 0.36, deg);
  /* 點點：n 個，排成整齊的列 */
  const dots = (cx, cy, n, r, c, cols) => {
    cols = cols || (n <= 3 ? n : n === 4 ? 2 : 3); const rows = Math.ceil(n / cols), g = r * 2.7; let s = '';
    for (let i = 0; i < n; i++) { const row = Math.floor(i / cols), inRow = Math.min(cols, n - row * cols), col = i % cols; s += dot(cx + (col - (inRow - 1) / 2) * g, cy + (row - (rows - 1) / 2) * g, r, c); }
    return s;
  };
  const DT = (n, c, r) => (cx, cy, cs) => dots(cx, cy, n, r || cs * 0.075, c);
  /* 一排格子：figs 是 (cx,cy,cs)=>svg 或 '?'；lab=true 時下面標 A B C D */
  const strip = (figs, y, cs, lab) => {
    const n = figs.length, g = (300 - n * cs) / (n + 1);
    return figs.map((f, i) => {
      const x = g + i * (cs + g), cx = x + cs / 2, cy = y + cs / 2;
      return (f === '?' ? bx(x, y, cs, cs, RD, 1) + tx(cx, cy + cs * 0.2, '?', cs * 0.55, RD) : bx(x, y, cs, cs) + f(cx, cy, cs)) + (lab ? tx(cx, y + cs + 22, AB[i], 20) : '');
    }).join('');
  };
  const SO = (seq, opt) => { const sc = seq.length > 4 ? 40 : 62, y2 = sc + 34; return S(strip(seq, 10, sc) + ln(10, sc + 22, 290, sc + 22, '#e2e8f0', 2) + strip(opt, y2, 62, true), 300, y2 + 62 + 32); };
  const ROW = figs => S(strip(figs, 10, 62, true), 300, 104);
  const SEQ = seq => { const sc = seq.length > 4 ? 40 : 62; return S(strip(seq, 10, sc), 300, sc + 20); };
  /* 九宮格（左）＋ 2×2 選項（右）；沒有選項時只畫九宮格 */
  const G33 = (grid, opts) => {
    let s = ''; const c = 52;
    grid.forEach((f, i) => { const x = 8 + (i % 3) * c, y = 8 + Math.floor(i / 3) * c; s += f === '?' ? bx(x + 2, y + 2, c - 4, c - 4, RD, 1) + tx(x + c / 2, y + c / 2 + 10, '?', 30, RD) : bx(x + 2, y + 2, c - 4, c - 4) + f(x + c / 2, y + c / 2, c - 4); });
    if (!opts) return S(s, 172, 172);
    opts.forEach((f, i) => { const x = 176 + (i % 2) * 62, y = 8 + Math.floor(i / 2) * 82; s += bx(x, y, 56, 56) + f(x + 28, y + 28, 56) + tx(x + 28, y + 76, AB[i], 18); });
    return S(s, 300, 172);
  };
  /* 方塊組成的形狀（list = [[欄,列],...]） */
  const blocks = (list, cx, cy, u, f) => {
    const xs = list.map(p => p[0]), ys = list.map(p => p[1]);
    const ox = cx - (Math.min(...xs) + Math.max(...xs) + 1) / 2 * u, oy = cy - (Math.min(...ys) + Math.max(...ys) + 1) / 2 * u;
    return list.map(p => rc(ox + p[0] * u, oy + p[1] * u, u, u, f || LY, K, 2.5)).join('');
  };
  const M2L = m => { const l = []; m.forEach((row, r) => row.forEach((v, c) => { if (v) l.push([c, r]); })); return l; };
  const rot = m => m[0].map((_, c) => m.map(row => row[c]).reverse()); /* 順時針 90° */
  const hf = m => m.map(r => [...r].reverse()); /* 左右翻 */
  const vf = m => [...m].reverse(); /* 上下翻 */
  const BK = m => (cx, cy, cs) => blocks(M2L(m), cx, cy, cs * 0.22);
  /* 3×3 方格圖案（有格線） */
  const PAT = m => (cx, cy, cs) => {
    const n = m.length, u = cs * 0.24, x0 = cx - n * u / 2, y0 = cy - n * u / 2; let s = '';
    m.forEach((row, r) => row.forEach((v, c) => { s += rc(x0 + c * u, y0 + r * u, u, u, v ? BL : '#fff', LG, 1.5); }));
    return s + rc(x0, y0, n * u, n * u, 'none', K, 2.5);
  };
  /* 2×2 大選項框（展開圖、剪影用） */
  const OPT4 = (figs, top, topH) => {
    let s = top || ''; const y0 = top ? topH : 8;
    figs.forEach((f, i) => { const x = 8 + (i % 2) * 146, y = y0 + Math.floor(i / 2) * 104; s += bx(x, y, 138, 96) + tx(x + 16, y + 24, AB[i], 20) + f(x + 74, y + 52); });
    return S(s, 300, y0 + 208);
  };
  const NET = list => (cx, cy) => blocks(list, cx, cy, 17, LY);

  /* ── 特定圖形 ── */
  const quad = q => (cx, cy, cs) => {
    const r = cs * 0.34, sh = [[-1, -1], [0, -1], [0, 0], [-1, 0]]; /* 0 左上、1 右上、2 右下、3 左下 */
    return q.map(k => rc(cx + sh[k][0] * r, cy + sh[k][1] * r, r, r, BL)).join('') + sqr(cx, cy, r) + ln(cx, cy - r, cx, cy + r, K, 3) + ln(cx - r, cy, cx + r, cy, K, 3);
  };
  const bars = k => (cx, cy, cs) => {
    const r = cs * 0.34, w = r / 2; let s = '';
    for (let i = 0; i < k; i++) s += rc(cx - r + i * w, cy - r, w, 2 * r, YL);
    for (let i = 1; i < 4; i++) s += ln(cx - r + i * w, cy - r, cx - r + i * w, cy + r, K, 2.5);
    return s + sqr(cx, cy, r);
  };
  const nest = (o, i) => (cx, cy, cs) => {
    const R = cs * 0.36, r = cs * 0.16;
    const big = o === 'c' ? cir(cx, cy, R, '#fff') : o === 's' ? sqr(cx, cy, R * 0.92, '#fff') : tri(cx, cy - 2, R * 0.95, '#fff');
    const sm = i === 'c' ? cir(cx, cy + (o === 't' ? 4 : 0), r, LB) : i === 's' ? sqr(cx, cy + (o === 't' ? 4 : 0), r * 0.9, LB) : tri(cx, cy + (o === 't' ? 4 : 0), r, LB);
    return big + sm;
  };
  const flag = (right, top) => (cx, cy, cs) => {
    const h = cs * 0.34, px = cx + (right ? -cs * 0.2 : cs * 0.2), d = right ? 1 : -1, fy = top ? cy - h : cy + h * 0.2;
    return ln(px, cy - h, px, cy + h, K, 5) + pg([[px, fy], [px + d * cs * 0.4, fy + h * 0.4], [px, fy + h * 0.8]], RD, RD);
  };
  const gear = (cx, cy, r, f) => {
    let s = ''; for (let i = 0; i < 10; i++) s += '<rect x="' + f1(cx - 6) + '" y="' + f1(cy - r - 9) + '" width="12" height="16" fill="' + f + '" stroke="' + K + '" stroke-width="2.5" transform="rotate(' + i * 36 + ' ' + f1(cx) + ' ' + f1(cy) + ')"/>';
    return s + '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + r + '" fill="' + f + '" stroke="' + K + '" stroke-width="3"/>' + dot(cx, cy, 5, K);
  };
  const cwArc = (cx, cy, q) => {
    const P = t => [cx + q * Math.sin(t * Math.PI / 180), cy - q * Math.cos(t * Math.PI / 180)], a = P(-70), b = P(70), t = 70 * Math.PI / 180;
    const d = [Math.cos(t), Math.sin(t)], n = [Math.sin(t), -Math.cos(t)];
    return '<path d="M' + f1(a[0]) + ' ' + f1(a[1]) + ' A' + q + ' ' + q + ' 0 0 1 ' + f1(b[0]) + ' ' + f1(b[1]) + '" fill="none" ' + st(RD, 5) + '/>' + pg([[b[0] + d[0] * 9, b[1] + d[1] * 9], [b[0] + n[0] * 7, b[1] + n[1] * 7], [b[0] - n[0] * 7, b[1] - n[1] * 7]], RD, RD);
  };
  /* 房子：ch = 'r' 右邊煙囪、'l' 左邊、'' 沒有；flat = 平屋頂；sil = 剪影（全黑） */
  const house = (ch, flat, sil) => (cx, cy) => {
    const b = sil ? K : LY, rf = sil ? K : RD, cc = sil ? K : '#92400e', sw = sil ? K : K;
    let s = '';
    if (ch) { const x = ch === 'r' ? cx + 11 : cx - 21; s += rc(x, cy - 34, 10, 22, cc, sw, 2.5); }
    s += flat ? rc(cx - 30, cy - 16, 60, 12, rf, sw, 2.5) : pg([[cx - 32, cy - 4], [cx, cy - 30], [cx + 32, cy - 4]], rf, sw);
    s += rc(cx - 24, cy - 4, 48, 32, b, sw, 2.5);
    if (!sil) s += rc(cx - 6, cy + 10, 12, 18, BL, K, 2);
    return s;
  };
  /* 杯子：h = 'r' 'l' 'b'（兩邊）'' */
  const mug = (h, sil) => (cx, cy) => {
    const c = sil ? K : BL, hd = d => '<path d="M' + f1(cx + d * 16) + ' ' + f1(cy - 12) + ' C' + f1(cx + d * 34) + ' ' + f1(cy - 12) + ' ' + f1(cx + d * 34) + ' ' + f1(cy + 12) + ' ' + f1(cx + d * 16) + ' ' + f1(cy + 12) + '" fill="none" ' + st(c, 7) + '/>';
    let s = (h === 'r' || h === 'b' ? hd(1) : '') + (h === 'l' || h === 'b' ? hd(-1) : '');
    s += '<path d="M' + f1(cx - 18) + ' ' + f1(cy - 26) + ' H' + f1(cx + 18) + ' V' + f1(cy + 18) + ' Q' + f1(cx + 18) + ' ' + f1(cy + 26) + ' ' + f1(cx + 10) + ' ' + f1(cy + 26) + ' H' + f1(cx - 10) + ' Q' + f1(cx - 18) + ' ' + f1(cy + 26) + ' ' + f1(cx - 18) + ' ' + f1(cy + 18) + ' Z" fill="' + c + '" ' + st(sil ? K : K, 3) + '/>';
    if (!sil) s += rc(cx - 18, cy - 8, 36, 7, '#fff');
    return s;
  };
  /* 衣服輪廓：k = 'T' 短袖、'L' 長袖、'V' 背心、'P' 短褲 */
  const CL = {
    T: [[-12, -26], [-28, -21], [-41, -5], [-31, 4], [-22, -4], [-22, 28], [22, 28], [22, -4], [31, 4], [41, -5], [28, -21], [12, -26], [0, -17]],
    L: [[-12, -26], [-28, -21], [-40, 25], [-30, 27], [-22, 0], [-22, 28], [22, 28], [22, 0], [30, 27], [40, 25], [28, -21], [12, -26], [0, -17]],
    V: [[-12, -27], [-19, -27], [-22, -5], [-22, 28], [22, 28], [22, -5], [19, -27], [12, -27], [0, -11]],
    P: [[-26, -16], [26, -16], [30, 24], [6, 24], [0, 6], [-6, 24], [-30, 24]]
  };
  const cloth = (k, sil) => (cx, cy) => {
    let s = pg(CL[k].map(p => [cx + p[0], cy + p[1]]), sil ? K : '#60a5fa', K);
    if (!sil) s += rc(cx + 6, cy - 6, 10, 10, '#fff', K, 2) + ln(cx - 22, cy + 14, cx + 22, cy + 14, '#fff', 4);
    return s;
  };
  /* 數圖形用的大圖 */
  const big = body => S(body, 240, 150);
  /* 迷宮 */
  const maze = (rows, u) => {
    let s = ''; const H = rows.length, W = rows[0].length, ox = (300 - W * u) / 2;
    rows.forEach((row, r) => row.split('').forEach((ch, c) => {
      const x = ox + c * u, y = 6 + r * u;
      if (ch === '#') s += rc(x, y, u, u, '#334155');
      else if (ch === 'S') s += dot(x + u / 2, y + u / 2, u * 0.36, GN);
      else if (/[A-D]/.test(ch)) s += tx(x + u / 2, y + u * 0.75, ch, u * 0.8, RD);
    }));
    return S(rc(ox, 6, W * u, H * u, '#fff', K, 2) + s, 300, H * u + 12);
  };

  ADD('visual', [
    /* ── 1. 數列：接下來是什麼 ── */
    im('img', SO([AR(0), AR(90), AR(180), '?'], [AR(270), AR(90), AR(0), AR(180)]),
      T3("箭頭依照規律轉動，問號應該是哪一個？", "The arrow turns by a rule. Which one replaces the question mark?", "ព្រួញបង្វិលតាមលំនាំ។ តើរូបណាគួរជំនួសសញ្ញាសួរ?"), ["A", "B", "C", "D"], 0,
      T3("每次順時針轉 90 度：上 → 右 → 下 → 左，所以是 A（朝左）。例如：倉庫的轉盤或旋轉門，也是每次轉固定的角度。",
        "Each step turns 90° clockwise: up → right → down → left, so A (pointing left). Example: a turntable in the warehouse also turns by the same angle each time.",
        "ជំហាននីមួយៗបង្វិល ៩០ ដឺក្រេ តាមទិសទ្រនិចនាឡិកា៖ លើ → ស្តាំ → ក្រោម → ឆ្វេង ដូច្នេះចម្លើយគឺ A (ចង្អុលទៅឆ្វេង)។ ឧទាហរណ៍៖ តុបង្វិលក្នុងឃ្លាំងក៏បង្វិលមុំដដែលរាល់ដង។")),
    im('img', SEQ([DT(1), DT(3), DT(5), '?']),
      T3("點點的數量有規律，問號裡應該有幾個點？", "The number of dots follows a rule. How many dots should be in the question box?", "ចំនួនចំណុចមានលំនាំ។ តើប្រអប់សញ្ញាសួរគួរមានចំណុចប៉ុន្មាន?"), ["6", "7", "8", "9"], 1,
      T3("1、3、5 每次多 2 個，下一個是 7。例如：每小時多做 2 打，產量就是 1、3、5、7 這樣往上加。",
        "1, 3, 5 – each box has 2 more, so next is 7. Example: if a line adds 2 dozen each hour, output grows 1, 3, 5, 7.",
        "១ ៣ ៥ ប្រអប់នីមួយៗកើនពីរ ដូច្នេះបន្ទាប់គឺ ៧។ ឧទាហរណ៍៖ បើខ្សែផលិតកើន ២ ឡូក្នុងមួយម៉ោង ផលិតផលកើន ១ ៣ ៥ ៧។")),
    im('img', SEQ([shp('c', RD), shp('c', BL), shp('c', GN), shp('c', RD), shp('c', BL), '?']),
      T3("顏色依照順序出現，問號應該是什麼顏色？", "The colours repeat in order. What colour is the question mark?", "ពណ៌លេចឡើងតាមលំដាប់។ តើសញ្ញាសួរគួរជាពណ៌អ្វី?"),
      [T3("紅色", "Red", "ក្រហម"), T3("藍色", "Blue", "ខៀវ"), T3("綠色", "Green", "បៃតង"), T3("黃色", "Yellow", "លឿង")], 2,
      T3("紅、藍、綠 三個一組重複，第 6 個是綠色。例如：每捆裁片依序綁紅、藍、綠標籤，看順序就知道下一捆用什麼顏色。",
        "Red, blue, green repeat as a group of three, so the 6th is green. Example: if bundles get red, blue, green tags in turn, the order tells you the next colour.",
        "ក្រហម ខៀវ បៃតង ធ្វើម្តងទៀតជាក្រុមបី ដូច្នេះទីប្រាំមួយគឺបៃតង។ ឧទាហរណ៍៖ បើបាច់ក្រណាត់កាត់ចងស្លាកក្រហម ខៀវ បៃតង តាមលំដាប់ មើលលំដាប់ក៏ដឹងពណ៌បាច់បន្ទាប់។")),
    im('img', SO([shp('t', LY), shp('s', LY), shp('p', LY), '?'], [shp('p', LY), shp('c', LY), shp('o', LY), shp('h', LY)]),
      T3("三角形、正方形、五邊形……問號應該是哪一個？", "Triangle, square, pentagon … which one comes next?", "ត្រីកោណ ការ៉េ បញ្ចកោណ … តើរូបណាមកបន្ទាប់?"), ["A", "B", "C", "D"], 3,
      T3("邊數是 3、4、5，每次多一邊，下一個是 6 邊的六邊形（D）。C 是 8 邊，A 是 5 邊。例如：螺帽常見就是六邊形。",
        "The sides go 3, 4, 5 – one more each time – so next is the 6-sided hexagon (D). C has 8 sides, A has 5. Example: most nuts on machines are hexagons.",
        "ចំនួនជ្រុង ៣ ៤ ៥ កើនមួយរាល់ដង ដូច្នេះបន្ទាប់គឺឆកោណ ៦ ជ្រុង (D)។ C មាន ៨ ជ្រុង A មាន ៥ ជ្រុង។ ឧទាហរណ៍៖ ក្បាលប៊ូឡុងលើម៉ាស៊ីនភាគច្រើនមានរាងឆកោណ។")),
    im('img', SO([quad([0]), quad([1]), quad([2]), '?'], [quad([3]), quad([1]), quad([2]), quad([0])]),
      T3("藍色的格子在移動，問號應該是哪一個？", "The blue square is moving. Which one replaces the question mark?", "ការ៉េពណ៌ខៀវកំពុងផ្លាស់ទី។ តើរូបណាគួរជំនួសសញ្ញាសួរ?"), ["A", "B", "C", "D"], 0,
      T3("藍格順時針走：左上 → 右上 → 右下 → 左下，所以是 A。例如：巡檢路線照固定方向繞一圈，就不會漏掉角落。",
        "The blue square moves clockwise: top-left → top-right → bottom-right → bottom-left, so A. Example: a safety walk that always goes round in the same direction never misses a corner.",
        "ការ៉េខៀវផ្លាស់ទីតាមទិសទ្រនិចនាឡិកា៖ លើឆ្វេង → លើស្តាំ → ក្រោមស្តាំ → ក្រោមឆ្វេង ដូច្នេះចម្លើយគឺ A។ ឧទាហរណ៍៖ ការដើរត្រួតពិនិត្យតាមទិសដដែលជានិច្ច មិនភ្លេចជ្រុងណាមួយទេ។")),
    im('img', SO([bars(1), bars(2), bars(3), '?'], [bars(3), bars(4), bars(0), bars(2)]),
      T3("黃色每次變多，問號應該是哪一個？", "The yellow part grows each time. Which one comes next?", "ផ្នែកពណ៌លឿងកើនឡើងរាល់ដង។ តើរូបណាមកបន្ទាប់?"), ["A", "B", "C", "D"], 1,
      T3("黃色是 1 格、2 格、3 格，下一個是 4 格全滿（B）。例如：裝箱進度條，從 1/4、2/4、3/4 到裝滿一箱。",
        "Yellow fills 1, 2, then 3 parts, so next is all 4 parts full (B). Example: a carton-packing progress bar goes 1/4, 2/4, 3/4, then full.",
        "ពណ៌លឿងពេញ ១ ២ ៣ ផ្នែក ដូច្នេះបន្ទាប់គឺពេញទាំង ៤ ផ្នែក (B)។ ឧទាហរណ៍៖ របារវឌ្ឍនភាពវេចខ្ចប់ ពី ១/៤ ២/៤ ៣/៤ រហូតពេញមួយកេស។")),
    im('img', SO([AR(0), AR(45), AR(90), '?'], [AR(180), AR(90), AR(135), AR(225)]),
      T3("箭頭每次轉一點，問號應該是哪一個？", "The arrow turns a little each time. Which one comes next?", "ព្រួញបង្វិលបន្តិចរាល់ដង។ តើរូបណាមកបន្ទាប់?"), ["A", "B", "C", "D"], 2,
      T3("每次順時針轉半個直角（45 度）：上 → 右上 → 右 → 右下，所以是 C。A 朝下是轉太多了。例如：時鐘的分針也是一直順時針前進。",
        "Each step turns 45° clockwise (half a right angle): up → up-right → right → down-right, so C. A (down) turns too far. Example: a clock's minute hand also keeps moving clockwise.",
        "ជំហាននីមួយៗបង្វិល ៤៥ ដឺក្រេ តាមទិសទ្រនិចនាឡិកា៖ លើ → លើស្តាំ → ស្តាំ → ក្រោមស្តាំ ដូច្នេះចម្លើយគឺ C។ A (ចុះក្រោម) បង្វិលហួស។ ឧទាហរណ៍៖ ទ្រនិចនាទីនៃនាឡិកាក៏ដើរតាមទិសនេះជានិច្ច។")),
    im('img', SO([nest('s', 'c'), nest('c', 's'), nest('s', 'c'), '?'], [nest('s', 'c'), nest('c', 'c'), nest('s', 's'), nest('c', 's')]),
      T3("裡面和外面的形狀有規律，問號應該是哪一個？", "The inside and outside shapes follow a rule. Which one comes next?", "រូបខាងក្នុង និងខាងក្រៅមានលំនាំ។ តើរូបណាមកបន្ទាប់?"), ["A", "B", "C", "D"], 3,
      T3("「方框裡有圓」和「圓框裡有方」輪流出現，第 4 個是圓框裡有方（D）。例如：兩種款式輪流上線，就要照順序準備物料。",
        "'Circle inside a square' and 'square inside a circle' take turns, so the 4th is a square inside a circle (D). Example: when two styles run in turn, materials must be prepared in that order.",
        "«រង្វង់ក្នុងការ៉េ» និង «ការ៉េក្នុងរង្វង់» ឆ្លាស់គ្នា ដូច្នេះទីបួនគឺការ៉េក្នុងរង្វង់ (D)។ ឧទាហរណ៍៖ ពេលម៉ូដពីរផលិតឆ្លាស់គ្នា ត្រូវរៀបចំសម្ភារៈតាមលំដាប់នោះ។")),
    im('img', SO([DT(1, BL), DT(2, RD), DT(3, BL), '?'], [DT(4, RD), DT(4, BL), DT(3, RD), DT(5, RD)]),
      T3("點的數量和顏色都有規律，問號應該是哪一個？", "Both the number and the colour of the dots follow a rule. Which one comes next?", "ទាំងចំនួន និងពណ៌នៃចំណុចមានលំនាំ។ តើរូបណាមកបន្ទាប់?"), ["A", "B", "C", "D"], 0,
      T3("數量 1、2、3、4 每次多 1；顏色藍、紅輪流，第 4 個是紅色。兩個條件都對的只有 A（4 個紅點）。例如：檢查成品要同時看尺寸和顏色，兩個都對才算合格。",
        "The count goes 1, 2, 3, 4 and the colour alternates blue, red, so the 4th is red. Only A (4 red dots) fits both rules. Example: a QC check looks at size and colour together – both must be right.",
        "ចំនួន ១ ២ ៣ ៤ កើនមួយៗ ពណ៌ខៀវ ក្រហម ឆ្លាស់គ្នា ដូច្នេះទីបួនជាពណ៌ក្រហម។ មានតែ A (ចំណុចក្រហម ៤) ដែលត្រូវទាំងពីរ។ ឧទាហរណ៍៖ ការត្រួតពិនិត្យគុណភាពមើលទំហំ និងពណ៌ជាមួយគ្នា ត្រូវទាំងពីរទើបជាប់។")),

    /* ── 2. 找不同 ── */
    im('img', ROW([shp('s'), shp('p'), shp('r'), shp('d')]),
      T3("哪一個圖形和其他三個不一樣？", "Which figure is different from the other three?", "រូបមួយណាខុសពីបីទៀត?"), ["A", "B", "C", "D"], 1,
      T3("A 正方形、C 長方形、D 菱形都有 4 條邊；B 是 5 條邊的五邊形。例如：分類布料時要先找出「共同點」，再看誰不一樣。",
        "A (square), C (rectangle) and D (diamond) all have 4 sides; B is a 5-sided pentagon. Example: when sorting fabric, first find what most have in common, then spot the odd one.",
        "A (ការ៉េ) C (ចតុកោណកែង) និង D (រាងពេជ្រ) សុទ្ធតែមាន ៤ ជ្រុង B ជាបញ្ចកោណ ៥ ជ្រុង។ ឧទាហរណ៍៖ ពេលបែងចែកក្រណាត់ ត្រូវរកចំណុចដូចគ្នាជាមុន រួចមើលមួយណាខុស។")),
    im('img', ROW([(x, y, c) => tri(x, y, c * 0.34, '#fff') + dot(x, y + 4, 5), (x, y, c) => sqr(x, y, c * 0.3, '#fff') + dot(x, y, 5),
      (x, y, c) => cir(x - 4, y + 4, c * 0.26, '#fff') + dot(x + c * 0.36, y - c * 0.34, 5), (x, y, c) => ngon(x, y, c * 0.34, 5, '#fff') + dot(x, y, 5)]),
      T3("哪一個圖形和其他三個不一樣？（注意黑點的位置）", "Which figure is different from the other three? (Look at the black dot.)", "រូបមួយណាខុសពីបីទៀត? (មើលទីតាំងចំណុចខ្មៅ)"), ["A", "B", "C", "D"], 2,
      T3("A、B、D 的黑點都在圖形「裡面」，只有 C 的黑點在圓的「外面」。例如：零件要放在籃子「裡面」，放在外面就是不合規定。",
        "In A, B and D the dot is inside the shape; only in C is the dot outside the circle. Example: parts must go inside the bin – one left outside is the odd one.",
        "ក្នុង A B និង D ចំណុចខ្មៅនៅខាងក្នុងរូប មានតែ C ដែលចំណុចនៅខាងក្រៅរង្វង់។ ឧទាហរណ៍៖ គ្រឿងបន្លាស់ត្រូវដាក់ក្នុងកន្ត្រក មួយដែលនៅខាងក្រៅគឺខុសគេ។")),
    im('img', ROW([(x, y) => dots(x, y, 3, 6, K, 3), (x, y) => dot(x, y - 10, 6) + dot(x - 11, y + 9, 6) + dot(x + 11, y + 9, 6),
      (x, y) => dot(x - 14, y - 14, 6) + dot(x, y, 6) + dot(x + 14, y + 14, 6), (x, y) => dots(x, y, 4, 6, K, 2)]),
      T3("哪一個和其他三個不一樣？", "Which one is different from the other three?", "មួយណាខុសពីបីទៀត?"), ["A", "B", "C", "D"], 3,
      T3("A、B、C 排法不同，但都是 3 個點；D 有 4 個點。要看「數量」而不是「排法」。例如：點數裁片時，不管怎麼堆放，數量才是重點。",
        "A, B and C are arranged differently but each has 3 dots; D has 4. Look at the number, not the layout. Example: when counting cut pieces, the count matters, not how they are stacked.",
        "A B និង C រៀបខុសគ្នា ប៉ុន្តែមាន ៣ ចំណុចដូចគ្នា D មាន ៤ ចំណុច។ ត្រូវមើលចំនួន មិនមែនរបៀបរៀបទេ។ ឧទាហរណ៍៖ ពេលរាប់ក្រណាត់កាត់ ចំនួនសំខាន់ជាងរបៀបដាក់គរ។")),
    (() => { const L = [[1, 0, 0], [1, 0, 0], [1, 1, 0]];
      return im('img', ROW([BK(rot(hf(L))), BK(rot(L)), BK(rot(rot(L))), BK(rot(rot(rot(L))))]),
        T3("其中三個是同一個形狀轉了不同角度，哪一個「轉不出來」？", "Three of these are the same shape turned to different angles. Which one can NOT be made by turning?", "បីក្នុងចំណោមនេះជារូបតែមួយបង្វិលមុំខុសៗគ្នា។ តើមួយណាមិនអាចបង្វិលឱ្យដូចបាន?"), ["A", "B", "C", "D"], 0,
        T3("B、C、D 都是同一個 L 形，只是轉了方向；A 是 L 形「翻面」（鏡像）後的樣子，在桌上怎麼轉都疊不上。例如：左袖和右袖裁片也是翻面關係，不能互相代替。",
          "B, C and D are the same L shape turned round; A is the L flipped over (a mirror image), and no turning on the table makes it match. Example: left and right sleeve pieces are mirror images, so one cannot replace the other.",
          "B C និង D ជារាង L ដដែល គ្រាន់តែបង្វិលទិស A ជារាង L ដែលត្រឡប់ផ្ទៃ (រូបកញ្ចក់) បង្វិលលើតុយ៉ាងណាក៏មិនត្រូវគ្នា។ ឧទាហរណ៍៖ ក្រណាត់ដៃអាវឆ្វេង និងស្តាំជារូបកញ្ចក់នៃគ្នា មិនអាចប្រើជំនួសគ្នាបានទេ។")); })(),
    im('img', ROW([nest('c', 'c'), nest('c', 't'), nest('s', 's'), nest('t', 't')]),
      T3("哪一個圖形和其他三個不一樣？", "Which figure is different from the other three?", "រូបមួយណាខុសពីបីទៀត?"), ["A", "B", "C", "D"], 1,
      T3("A 圓裡有圓、C 方裡有方、D 三角裡有三角，裡外形狀相同；只有 B 是圓裡放三角形。例如：同款同色才能放同一箱，混進一件就是錯。",
        "A has a circle in a circle, C a square in a square, D a triangle in a triangle – inside matches outside. Only B has a triangle inside a circle. Example: one carton must hold the same style – one mixed piece is wrong.",
        "A រង្វង់ក្នុងរង្វង់ C ការ៉េក្នុងការ៉េ D ត្រីកោណក្នុងត្រីកោណ ខាងក្នុងដូចខាងក្រៅ។ មានតែ B ដែលមានត្រីកោណក្នុងរង្វង់។ ឧទាហរណ៍៖ កេសមួយត្រូវដាក់ម៉ូដតែមួយ បើលាយមួយគឺខុស។")),
    im('img', ROW([quad([0]), quad([2]), quad([0, 2]), quad([1])]),
      T3("哪一個圖形和其他三個不一樣？", "Which figure is different from the other three?", "រូបមួយណាខុសពីបីទៀត?"), ["A", "B", "C", "D"], 2,
      T3("A、B、D 都只塗了 1 格（只是位置不同）；C 塗了 2 格。例如：貨架每格放 1 箱，有一格放了 2 箱就要調整。",
        "A, B and D each have just 1 blue part (in different places); C has 2. Example: if each shelf slot should hold 1 carton, the slot with 2 needs fixing.",
        "A B និង D មានពណ៌ខៀវតែ ១ ផ្នែក (ទីតាំងខុសគ្នា) C មាន ២ ផ្នែក។ ឧទាហរណ៍៖ បើធ្នើមួយប្រឡោះដាក់មួយកេស ប្រឡោះដែលមានពីរកេសត្រូវកែ។")),
    im('img', S(['M60 30 H180', 'M60 75 H180', 'M60 120 H180', 'M60 30 V120', 'M120 30 V120', 'M180 30 V120'].map(d => '<path d="' + d + '" ' + st(K, 5) + '/>').join('') +
      dot(60, 30, 11, GN) + tx(60, 18, 'S', 16, GN) + '<polygon points="' + pts([...Array(10)].map((_, i) => { const r = i % 2 ? 6 : 14, t = i * 36 * Math.PI / 180; return [180 + r * Math.sin(t), 120 - r * Math.cos(t)]; })) + '" fill="' + RD + '"/>', 240, 150),
      T3("從綠點走到紅星，只能沿著線「往右」或「往下」走，一共有幾條不同的路？", "Go from the green dot to the red star along the lines, moving only RIGHT or DOWN. How many different routes are there?", "ដើរពីចំណុចបៃតងទៅផ្កាយក្រហមតាមខ្សែ ដោយទៅស្តាំ ឬចុះក្រោមប៉ុណ្ណោះ។ តើមានផ្លូវខុសគ្នាប៉ុន្មាន?"), ["4", "5", "8", "6"], 3,
      T3("每條路都是 2 次「右」加 2 次「下」，排列方法有：右右下下、右下右下、右下下右、下右右下、下右下右、下下右右，共 6 條。例如：送料路線也常有好幾條一樣短的路，可以避開擁擠的走道。",
        "Every route is 2 RIGHTs and 2 DOWNs in some order: RRDD, RDRD, RDDR, DRRD, DRDR, DDRR – 6 routes. Example: a material runner often has several equally short routes and can choose the one with less traffic.",
        "ផ្លូវនីមួយៗមាន ស្តាំ ២ ដង និងចុះ ២ ដង តាមលំដាប់ផ្សេងៗ៖ ស្ដស្ដ… សរុប ៦ ផ្លូវ (ស្តាំស្តាំចុះចុះ ស្តាំចុះស្តាំចុះ ស្តាំចុះចុះស្តាំ ចុះស្តាំស្តាំចុះ ចុះស្តាំចុះស្តាំ ចុះចុះស្តាំស្តាំ)។ ឧទាហរណ៍៖ អ្នកដឹកសម្ភារៈតែងមានផ្លូវខ្លីស្មើគ្នាច្រើន អាចរើសផ្លូវដែលមិនសូវកកស្ទះ។")),

    /* ── 3. 數圖形 ── */
    im('img', big(sqr(120, 75, 58, '#fff') + ln(120, 17, 120, 133, K, 4) + ln(62, 75, 178, 75, K, 4)),
      T3("圖中一共有幾個正方形？", "How many squares are in the picture?", "តើក្នុងរូបមានការ៉េប៉ុន្មាន?"), ["5", "4", "6", "8"], 0,
      T3("小正方形 4 個，再加上外面整個大正方形 1 個，共 5 個。例如：點貨時大箱裡有小盒，大的和小的都要算。",
        "4 small squares plus the 1 big outer square: 5. Example: when counting stock, a big carton with small boxes inside – count both levels.",
        "ការ៉េតូច ៤ បូកនឹងការ៉េធំខាងក្រៅ ១ ស្មើ ៥។ ឧទាហរណ៍៖ ពេលរាប់ស្តុក កេសធំមានប្រអប់តូចខាងក្នុង ត្រូវរាប់ទាំងពីរ។")),
    im('img', big(pg([[120, 12], [20, 138], [220, 138]], '#fff') + ln(120, 12, 87, 138, K, 4) + ln(120, 12, 153, 138, K, 4)),
      T3("圖中一共有幾個三角形？", "How many triangles are in the picture?", "តើក្នុងរូបមានត្រីកោណប៉ុន្មាន?"), ["4", "6", "5", "7"], 1,
      T3("小三角形 3 個；兩個相鄰的合起來 2 個（左＋中、中＋右）；整個大的 1 個，共 3＋2＋1＝6。例如：數東西要有順序，先數小的再數組合，才不會漏。",
        "3 small triangles; 2 made of two neighbours (left+middle, middle+right); 1 whole big one: 3+2+1 = 6. Example: count in a fixed order – singles first, then groups – so nothing is missed.",
        "ត្រីកោណតូច ៣ ត្រីកោណផ្សំពីពីរជាប់គ្នា ២ (ឆ្វេង+កណ្តាល កណ្តាល+ស្តាំ) និងធំទាំងមូល ១៖ ៣+២+១ = ៦។ ឧទាហរណ៍៖ រាប់តាមលំដាប់ មួយៗមុន រួចក្រុម ទើបមិនខកខាន។")),
    im('img', big(rc(15, 25, 210, 100, '#fff', K, 4) + ln(85, 25, 85, 125, K, 4) + ln(155, 25, 155, 125, K, 4)),
      T3("圖中一共有幾個長方形？（大的、小的都算）", "How many rectangles are in the picture? (Count big and small.)", "តើក្នុងរូបមានចតុកោណកែងប៉ុន្មាន? (រាប់ទាំងធំ និងតូច)"), ["3", "4", "6", "7"], 2,
      T3("單格 3 個；相鄰兩格合起來 2 個；三格全部 1 個，共 6 個。例如：貨架上 3 個格子可以分開用，也可以合起來放長的貨。",
        "3 single parts; 2 made of two neighbours; 1 made of all three: 6. Example: 3 shelf slots can be used one by one, or joined to hold a long item.",
        "មួយៗ ៣ ផ្សំពីរជាប់គ្នា ២ និងទាំងបីរួមគ្នា ១៖ សរុប ៦។ ឧទាហរណ៍៖ ប្រឡោះធ្នើ ៣ អាចប្រើដាច់ៗ ឬរួមគ្នាដាក់ទំនិញវែង។")),
    im('img', big(pg([[120, 12], [20, 138], [220, 138]], '#fff') + ln(70, 75, 170, 75, K, 4)),
      T3("圖中一共有幾個三角形？", "How many triangles are in the picture?", "តើក្នុងរូបមានត្រីកោណប៉ុន្មាន?"), ["1", "3", "4", "2"], 3,
      T3("上面的小三角形 1 個，加上整個大三角形 1 個，共 2 個。下面那塊有 4 個角，是梯形，不是三角形。例如：數之前先確認「什麼才算」，就像先確認不良品的標準。",
        "The small top triangle plus the whole big triangle: 2. The bottom part has 4 corners – it is a trapezium, not a triangle. Example: first agree what counts, like agreeing the defect standard before inspecting.",
        "ត្រីកោណតូចខាងលើ ១ បូកនឹងត្រីកោណធំទាំងមូល ១ ស្មើ ២។ ផ្នែកខាងក្រោមមាន ៤ មុំ ជាចតុកោណព្នាយ មិនមែនត្រីកោណទេ។ ឧទាហរណ៍៖ ត្រូវព្រមព្រៀងថាអ្វីត្រូវរាប់ជាមុន ដូចកំណត់ស្តង់ដារផលិតផលខូចមុនពេលពិនិត្យ។")),
    im('img', big(sqr(120, 75, 60, '#fff') + ln(60, 15, 180, 135, K, 4) + ln(180, 15, 60, 135, K, 4)),
      T3("正方形畫上兩條對角線，一共有幾個三角形？", "A square with both diagonals drawn. How many triangles are there?", "ការ៉េមួយគូសអង្កត់ទ្រូងទាំងពីរ។ តើមានត្រីកោណប៉ុន្មាន?"), ["8", "4", "6", "10"], 0,
      T3("中間交叉切出 4 個小三角形；每條對角線又把正方形切成 2 個大三角形，兩條共 4 個大的。4＋4＝8。例如：裁布時一塊方布沿對角線剪，就得到三角形的布片。",
        "The crossing makes 4 small triangles; each diagonal also splits the square into 2 big triangles, 4 big ones in all. 4 + 4 = 8. Example: cutting a square of cloth along a diagonal gives triangle pieces.",
        "ចំណុចប្រសព្វបង្កើតត្រីកោណតូច ៤ អង្កត់ទ្រូងនីមួយៗក៏កាត់ការ៉េជាត្រីកោណធំ ២ សរុបត្រីកោណធំ ៤។ ៤+៤ = ៨។ ឧទាហរណ៍៖ កាត់ក្រណាត់ការ៉េតាមអង្កត់ទ្រូង បានក្រណាត់រាងត្រីកោណ។")),
    im('img', big(sqr(120, 75, 60, '#fff') + ln(100, 15, 100, 135, K, 4) + ln(140, 15, 140, 135, K, 4) + ln(60, 55, 180, 55, K, 4) + ln(60, 95, 180, 95, K, 4)),
      T3("3×3 的格子裡，一共有幾個正方形？（大小都算）", "In this 3×3 grid, how many squares are there? (Count every size.)", "ក្នុងក្រឡា ៣×៣ នេះ តើមានការ៉េប៉ុន្មាន? (រាប់គ្រប់ទំហំ)"), ["9", "14", "10", "13"], 1,
      T3("1×1 的有 9 個，2×2 的有 4 個，3×3 的整個 1 個，9＋4＋1＝14。例如：貼地板標線時，大區域裡還分小區域。",
        "9 of size 1×1, 4 of size 2×2 and 1 of size 3×3: 9 + 4 + 1 = 14. Example: floor markings often have small areas inside bigger areas.",
        "ទំហំ ១×១ មាន ៩ ទំហំ ២×២ មាន ៤ ទំហំ ៣×៣ មាន ១៖ ៩+៤+១ = ១៤។ ឧទាហរណ៍៖ ការគូសបន្ទាត់លើឥដ្ឋ តែងមានតំបន់តូចក្នុងតំបន់ធំ។")),
    im('img', big(pg([[120, 10], [176, 107], [64, 107]], 'none') + pg([[120, 140], [64, 43], [176, 43]], 'none')),
      T3("這顆星星由兩個大三角形疊成，一共有幾個三角形？", "This star is made of two big overlapping triangles. How many triangles are there?", "ផ្កាយនេះធ្វើពីត្រីកោណធំពីរត្រួតគ្នា។ តើមានត្រីកោណប៉ុន្មាន?"), ["2", "6", "8", "10"], 2,
      T3("6 個尖角各是一個小三角形，再加上 2 個大三角形，共 8 個。中間是六邊形，不算。例如：檢查時要同時看「整體」和「細部」。",
        "Each of the 6 points is a small triangle, plus the 2 big triangles: 8. The middle is a hexagon and does not count. Example: an inspection looks at the whole garment and at the small details.",
        "ចុងស្រួចទាំង ៦ នីមួយៗជាត្រីកោណតូច បូកនឹងត្រីកោណធំ ២ សរុប ៨។ កណ្តាលជាឆកោណ មិនរាប់ទេ។ ឧទាហរណ៍៖ ការត្រួតពិនិត្យត្រូវមើលទាំងរួម និងលម្អិត។")),

    /* ── 4. 鏡像 ── */
    im('img', S(bx(60, 10, 70, 70) + flag(1, 1)(95, 45, 70) + ln(150, 6, 150, 86, BL, 4) + '<line x1="150" y1="6" x2="150" y2="86" stroke="#fff" stroke-width="4" stroke-dasharray="6 6"/>' + tx(150, 100, '鏡 mirror', 13, BL) + bx(170, 10, 70, 70, RD, 1) + tx(205, 58, '?', 36, RD) +
      strip([flag(1, 1), flag(1, 0), flag(0, 0), flag(0, 1)], 110, 62, true), 300, 206),
      T3("藍線是一面鏡子，左邊的旗子在鏡子裡會是哪一個？", "The blue line is a mirror. What does the flag look like in the mirror?", "ខ្សែពណ៌ខៀវជាកញ្ចក់។ តើទង់ខាងឆ្វេងមើលក្នុងកញ្ចក់ទៅជាយ៉ាងណា?"), ["A", "B", "C", "D"], 3,
      T3("直立的鏡子會把「左右」對調，上下不變：旗桿換到右邊、旗子朝左，而且旗子還是在上面，所以是 D。例如：照鏡子舉右手，鏡中人舉的是左手。",
        "An upright mirror swaps left and right but keeps up and down: the pole moves to the right, the flag points left and stays at the top – D. Example: raise your right hand at a mirror and the reflection raises its left.",
        "កញ្ចក់បញ្ឈរប្តូរឆ្វេងស្តាំ តែលើក្រោមនៅដដែល៖ បង្គោលទៅខាងស្តាំ ទង់ចង្អុលទៅឆ្វេង ហើយនៅខាងលើដដែល ដូច្នេះចម្លើយ D។ ឧទាហរណ៍៖ លើកដៃស្តាំនៅមុខកញ្ចក់ រូបក្នុងកញ្ចក់លើកដៃឆ្វេង។")),
    im('img', S(bx(115, 8, 70, 62) + arw(150, 39, 22, 45) + '<path d="M20 80 Q45 72 70 80 T120 80 T170 80 T220 80 T280 80" fill="none" ' + st(BL, 4) + '/>' + tx(40, 70, '水 water', 13, BL) +
      bx(115, 90, 70, 62, RD, 1) + tx(150, 133, '?', 34, RD) + strip([AR(135), AR(315), AR(45), AR(225)], 166, 62, true), 300, 262),
      T3("藍色波浪是水面，上面箭頭在水裡的倒影是哪一個？", "The blue wave is the water. Which one is the arrow's reflection in the water?", "រលកពណ៌ខៀវគឺផ្ទៃទឹក។ តើរូបឆ្លុះរបស់ព្រួញក្នុងទឹកជាមួយណា?"), ["A", "B", "C", "D"], 0,
      T3("水面倒影會把「上下」對調，左右不變：右上變成右下，所以是 A。例如：雨天地上積水，看到的招牌倒影也是上下顛倒。",
        "A water reflection swaps up and down but keeps left and right: up-right becomes down-right – A. Example: in a puddle after rain, a sign's reflection is upside down but not left-right swapped.",
        "រូបឆ្លុះក្នុងទឹកប្តូរលើក្រោម តែឆ្វេងស្តាំនៅដដែល៖ លើស្តាំក្លាយជាក្រោមស្តាំ ដូច្នេះចម្លើយ A។ ឧទាហរណ៍៖ ក្នុងទឹកដក់ក្រោយភ្លៀង រូបឆ្លុះផ្លាកសញ្ញាបញ្ច្រាសលើក្រោម។")),
    (() => { const P = [[1, 1, 0], [1, 0, 0], [0, 1, 0]];
      return im('img', S(bx(60, 10, 70, 70) + PAT(P)(95, 45, 80) + ln(150, 6, 150, 86, BL, 4) + '<line x1="150" y1="6" x2="150" y2="86" stroke="#fff" stroke-width="4" stroke-dasharray="6 6"/>' + tx(150, 100, '鏡 mirror', 13, BL) + bx(170, 10, 70, 70, RD, 1) + tx(205, 58, '?', 36, RD) +
        strip([PAT(P), PAT(hf(P)), PAT(vf(P)), PAT(rot(P))], 110, 62, true), 300, 206),
        T3("藍線是一面直立的鏡子，左邊的圖案在鏡子裡是哪一個？", "The blue line is an upright mirror. What does the pattern look like in the mirror?", "ខ្សែខៀវជាកញ្ចក់បញ្ឈរ។ តើលំនាំខាងឆ្វេងមើលក្នុងកញ្ចក់ទៅជាយ៉ាងណា?"), ["A", "B", "C", "D"], 1,
        T3("鏡子把左右對調：原本在左邊那一欄的藍格，要跑到右邊那一欄，上下位置不變，所以是 B。A 是原圖，C 是上下翻，D 是轉了 90 度。例如：印在布上的圖案從背面看，也是左右相反。",
          "The mirror swaps left and right: blue squares in the left column move to the right column, and the rows stay the same – B. A is the original, C is flipped upside down, D is turned 90°. Example: a print seen from the back of the fabric is also left-right reversed.",
          "កញ្ចក់ប្តូរឆ្វេងស្តាំ៖ ការ៉េខៀវក្នុងជួរឈរខាងឆ្វេងទៅជួរឈរខាងស្តាំ ជួរដេកនៅដដែល ដូច្នេះ B។ A ជារូបដើម C ត្រឡប់លើក្រោម D បង្វិល ៩០ ដឺក្រេ។ ឧទាហរណ៍៖ រូបបោះពុម្ពលើក្រណាត់ មើលពីខាងក្រោយក៏បញ្ច្រាសឆ្វេងស្តាំដែរ។")); })(),
    im('img', S(gear(66, 72, 34, LY) + gear(150, 72, 34, LB) + gear(234, 72, 34, LY) + cwArc(66, 72, 20) + tx(234, 82, '?', 30, RD), 300, 150),
      T3("三個齒輪咬在一起。左邊的齒輪順時針轉，右邊的齒輪會怎麼轉？", "Three gears are meshed together. The left gear turns clockwise. How does the right gear turn?", "កង់ស្ពឺបីខាំគ្នា។ កង់ស្ពឺខាងឆ្វេងបង្វិលតាមទិសទ្រនិចនាឡិកា។ តើកង់ស្ពឺខាងស្តាំបង្វិលយ៉ាងណា?"),
      [T3("逆時針", "Anticlockwise", "ច្រាសទិសទ្រនិចនាឡិកា"), T3("完全不會轉", "It does not turn at all", "មិនបង្វិលសោះ"), T3("順時針", "Clockwise", "តាមទិសទ្រនិចនាឡិកា"), T3("一下正轉一下反轉", "It keeps switching direction", "បង្វិលទៅមកផ្លាស់ទិសរហូត")], 2,
      T3("咬在一起的兩個齒輪方向相反：左順 → 中逆 → 右順。所以右邊是順時針。例如：縫紉機和輸送帶裡的齒輪也是一正一反地傳動，手指千萬不要靠近。",
        "Two meshed gears always turn opposite ways: left clockwise → middle anticlockwise → right clockwise. Example: gears inside sewing machines and conveyors work the same way – keep fingers away from them.",
        "កង់ស្ពឺពីរដែលខាំគ្នាបង្វិលផ្ទុយទិសជានិច្ច៖ ឆ្វេងតាមទិស → កណ្តាលច្រាសទិស → ស្តាំតាមទិស។ ឧទាហរណ៍៖ កង់ស្ពឺក្នុងម៉ាស៊ីនដេរ និងខ្សែក្រវាត់ដឹកជញ្ជូនក៏ដំណើរការបែបនេះ ត្រូវរក្សាម្រាមដៃឱ្យឆ្ងាយ។")),

    /* ── 5. 正方體展開圖 ── */
    im('img', OPT4([NET([[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]]), NET([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]),
      NET([[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [4, 1]]), NET([[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3]])]),
      T3("哪一張紙可以摺成一個正方體（骰子形狀）？", "Which paper can be folded into a cube (dice shape)?", "តើក្រដាសមួយណាអាចបត់ជាគូប (រាងគ្រាប់ឡុកឡាក់)?"), ["A", "B", "C", "D"], 3,
      T3("D 是常見的十字形：直的 4 格圍成一圈，左右兩格變成上下蓋。A 和 C 有 5 格以上連成一直線會重疊；B 是 2×3 的長方形，摺起來也會重疊。例如：紙箱攤平就是一張展開圖。",
        "D is the classic cross: the column of 4 wraps round, and the 2 side squares become top and bottom. A and C have 5 or more in a straight line, which overlap; B (a 2×3 block) also overlaps. Example: a flattened carton is a net like this.",
        "D ជារាងឈើឆ្កាងធម្មតា៖ ការ៉េ ៤ បញ្ឈរព័ទ្ធជុំ ការ៉េពីរខាងក្លាយជាគម្របលើក្រោម។ A និង C មានការ៉េ ៥ ឬច្រើនជាប់ជួរត្រង់ ត្រួតគ្នា B (២×៣) ក៏ត្រួតគ្នាដែរ។ ឧទាហរណ៍៖ កេសក្រដាសដែលលាតសំប៉ែតគឺជាក្រដាសលាតបែបនេះ។")),
    im('img', OPT4([NET([[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]]), NET([[0, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1]]),
      NET([[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [2, 1]]), NET([[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]])]),
      T3("哪一張紙可以摺成一個正方體？", "Which paper can be folded into a cube?", "តើក្រដាសមួយណាអាចបត់ជាគូប?"), ["A", "B", "C", "D"], 0,
      T3("A 是「樓梯形」，摺起來 6 面剛好不重疊。B 和 C 的兩個小格在同一邊，摺起來會疊在同一面；D 有一個 2×2 的方塊，也會重疊。例如：設計紙盒時，先摺看看才知道能不能成形。",
        "A is the 'staircase' net – it folds into 6 faces with no overlap. In B and C the two extra squares are on the same side and land on the same face; D contains a 2×2 block, which also overlaps. Example: when designing a box, test-fold it before cutting many.",
        "A ជាក្រដាសលាត «រាងជណ្តើរ» បត់បានមុខ ៦ មិនត្រួតគ្នា។ ក្នុង B និង C ការ៉េបន្ថែមពីរនៅខាងតែមួយ ធ្លាក់លើមុខតែមួយ D មានដុំ ២×២ ក៏ត្រួតគ្នាដែរ។ ឧទាហរណ៍៖ ពេលរចនាប្រអប់ ត្រូវសាកបត់មុនកាត់ច្រើន។")),
    im('img', S([[1, 0, '1'], [1, 1, '2'], [1, 2, '3'], [1, 3, '4'], [0, 1, '5'], [2, 1, '6']].map(p => rc(78 + p[0] * 42, 8 + p[1] * 42, 42, 42, LY, K, 3) + tx(99 + p[0] * 42, 37 + p[1] * 42, p[2], 22)).join(''), 300, 184),
      T3("把這張展開圖摺成正方體，哪一個數字會在「1」的對面？", "Fold this net into a cube. Which number ends up opposite the 1?", "បត់ក្រដាសលាតនេះជាគូប។ តើលេខណានៅទល់មុខលេខ ១?"), ["2", "3", "4", "6"], 1,
      T3("直的一排 1、2、3、4 會圍成一圈，隔一格的就是對面：1 對 3、2 對 4；左右的 5 和 6 互為對面。例如：骰子的對面點數相加是 7，也是這種排法。",
        "The column 1, 2, 3, 4 wraps round, so faces one apart are opposite: 1–3 and 2–4; the side squares 5 and 6 are opposite each other. Example: on a real dice, opposite faces add up to 7 – the same idea.",
        "ជួរបញ្ឈរ ១ ២ ៣ ៤ ព័ទ្ធជុំ ដូច្នេះមុខដែលឃ្លាតមួយប្រអប់គឺទល់មុខគ្នា៖ ១–៣ និង ២–៤ ហើយ ៥ និង ៦ ទល់មុខគ្នា។ ឧទាហរណ៍៖ លើគ្រាប់ឡុកឡាក់ មុខទល់គ្នាបូកបាន ៧ ក៏ជាគំនិតដូចគ្នា។")),

    /* ── 6. 剪影 ── */
    im('img', OPT4([house('l', 0, 1), house('', 0, 1), house('r', 0, 1), house('r', 1, 1)], bx(110, 8, 80, 76) + house('r', 0, 0)(150, 50), 94),
      T3("上面這間房子的黑色剪影（影子）是哪一個？", "Which black silhouette (shadow) matches the house at the top?", "តើស្រមោលខ្មៅមួយណាត្រូវនឹងផ្ទះខាងលើ?"), ["A", "B", "C", "D"], 2,
      T3("房子是尖屋頂，煙囪在右邊，所以是 C。A 煙囪在左、B 沒有煙囪、D 是平屋頂。剪影看不到顏色和門，只看外形。例如：從遠處看貨車的輪廓，也能分辨是哪一種車。",
        "The house has a pointed roof with the chimney on the right – C. A has it on the left, B has none, D has a flat roof. A silhouette shows only the outline, not colours or the door. Example: you can tell a truck's type from its outline far away.",
        "ផ្ទះមានដំបូលស្រួច បំពង់ផ្សែងនៅខាងស្តាំ ដូច្នេះ C។ A នៅខាងឆ្វេង B គ្មាន D ដំបូលរាបស្មើ។ ស្រមោលបង្ហាញតែរាងខាងក្រៅ មិនឃើញពណ៌ ឬទ្វារទេ។ ឧទាហរណ៍៖ មើលរាងឡានដឹកទំនិញពីចម្ងាយក៏ដឹងថាជាប្រភេទណា។")),
    im('img', OPT4([mug('l', 1), mug('', 1), mug('b', 1), mug('r', 1)], bx(110, 8, 80, 76) + mug('r', 0)(150, 46), 94),
      T3("上面這個杯子的黑色剪影是哪一個？", "Which black silhouette matches the cup at the top?", "តើស្រមោលខ្មៅមួយណាត្រូវនឹងពែងខាងលើ?"), ["A", "B", "C", "D"], 3,
      T3("杯子只有一個把手，在右邊，所以是 D。A 把手在左（左右相反）、B 沒把手、C 有兩個把手。例如：看工具的外形就能把它放回工具牆上對應的輪廓格。",
        "The cup has one handle, on the right – D. A has it on the left (reversed), B has none, C has two. Example: a shadow board shows each tool's outline so it goes back to the right place.",
        "ពែងមានដៃកាន់តែមួយនៅខាងស្តាំ ដូច្នេះ D។ A នៅខាងឆ្វេង (បញ្ច្រាស) B គ្មាន C មានពីរ។ ឧទាហរណ៍៖ ក្តារស្រមោលបង្ហាញរាងឧបករណ៍នីមួយៗ ដើម្បីដាក់ត្រឡប់ទៅកន្លែងត្រឹមត្រូវ។")),
    im('img', OPT4([cloth('T', 1), cloth('L', 1), cloth('V', 1), cloth('P', 1)], bx(105, 8, 90, 76) + cloth('T', 0)(150, 46), 94),
      T3("上面這件衣服的黑色剪影是哪一個？", "Which black silhouette matches the garment at the top?", "តើស្រមោលខ្មៅមួយណាត្រូវនឹងសម្លៀកបំពាក់ខាងលើ?"), ["A", "B", "C", "D"], 0,
      T3("上面是短袖 T 恤，剪影是 A。B 是長袖、C 是無袖背心、D 是短褲。口袋和條紋在剪影上看不到。例如：看版型輪廓就能分辨款式，這是車間裡最常用的眼力。",
        "The garment is a short-sleeve T-shirt, so A. B is long-sleeve, C is a sleeveless vest, D is shorts. The pocket and stripe do not show in a silhouette. Example: telling styles apart by their pattern outline is an everyday skill on the floor.",
        "សម្លៀកបំពាក់ខាងលើជាអាវយឺតដៃខ្លី ដូច្នេះ A។ B ដៃវែង C អាវគ្មានដៃ D ខោខ្លី។ ហោប៉ៅ និងឆ្នូតមិនឃើញក្នុងស្រមោលទេ។ ឧទាហរណ៍៖ មើលរាងប៉ាតុងក៏ស្គាល់ម៉ូដ ជាជំនាញប្រចាំថ្ងៃក្នុងរោងចក្រ។")),

    /* ── 7. 旋轉 ── */
    (() => { const P = [[1, 1, 1], [1, 0, 0], [0, 0, 0]];
      return im('img', S(bx(115, 8, 70, 70) + PAT(P)(150, 43, 80) + tx(240, 50, '↻ 90°', 20, RD) + strip([PAT(rot(rot(rot(P)))), PAT(rot(P)), PAT(hf(P)), PAT(rot(rot(P)))], 96, 62, true), 300, 190),
        T3("把上面的圖案順時針轉 90 度（轉四分之一圈），會變成哪一個？", "Turn the pattern a quarter turn (90°) clockwise. Which one do you get?", "បង្វិលលំនាំខាងលើ ៩០ ដឺក្រេ (មួយភាគបួនជុំ) តាមទិសទ្រនិចនាឡិកា។ តើបានរូបមួយណា?"), ["A", "B", "C", "D"], 1,
        T3("順時針轉 90 度時，最上面一排會跑到最右邊一欄，左邊一欄會跑到最上面一排。所以上排 3 格變成右欄 3 格，左邊多的那格跑到上排右邊…答案是 B。A 是逆時針轉，C 是左右翻，D 是轉半圈。例如：把裁片轉向放到模板上，方向轉錯就會車反。",
          "Turning 90° clockwise moves the top row to the right column and the left column to the top row. So the 3 top squares become the right column – answer B. A is turned anticlockwise, C is flipped, D is a half turn. Example: placing a cut piece on a template turned the wrong way makes it sewn wrong.",
          "ពេលបង្វិល ៩០ ដឺក្រេ តាមទិសទ្រនិចនាឡិកា ជួរដេកខាងលើទៅជួរឈរខាងស្តាំ ជួរឈរខាងឆ្វេងទៅជួរដេកខាងលើ។ ដូច្នេះការ៉េ ៣ ខាងលើក្លាយជាជួរឈរស្តាំ ចម្លើយ B។ A បង្វិលច្រាសទិស C ត្រឡប់ឆ្វេងស្តាំ D បង្វិលពាក់កណ្តាលជុំ។ ឧទាហរណ៍៖ ដាក់ក្រណាត់កាត់លើគំរូខុសទិស នឹងដេរខុស។")); })(),
    (() => { const P = [[1, 0, 0], [1, 1, 0], [0, 0, 1]].map(r => r); P[0][1] = 1;
      return im('img', S(bx(115, 8, 70, 70) + PAT(P)(150, 43, 80) + tx(240, 50, '180°', 20, RD) + strip([PAT(hf(P)), PAT(vf(P)), PAT(rot(rot(P))), PAT(P)], 96, 62, true), 300, 190),
        T3("把上面的圖案轉半圈（180 度，像倒過來放），會變成哪一個？", "Turn the pattern half a turn (180°, upside down). Which one do you get?", "បង្វិលលំនាំខាងលើពាក់កណ្តាលជុំ (១៨០ ដឺក្រេ ដូចដាក់ផ្កាប់)។ តើបានរូបមួយណា?"), ["A", "B", "C", "D"], 2,
        T3("轉半圈時，左上角的格子會跑到右下角，右下角跑到左上角，每一格都換到「對角」的位置，所以是 C。A 只是左右翻，B 只是上下翻，D 是原圖。例如：紙箱倒過來放，標籤就從左上跑到右下。",
          "In a half turn, the top-left square goes to the bottom-right and the bottom-right to the top-left – every square moves to the opposite corner – C. A is only flipped left-right, B only upside down, D is the original. Example: turn a carton upside down and its label moves from top-left to bottom-right.",
          "ពេលបង្វិលពាក់កណ្តាលជុំ ការ៉េលើឆ្វេងទៅក្រោមស្តាំ ក្រោមស្តាំទៅលើឆ្វេង គ្រប់ការ៉េទៅទីតាំងទល់មុខ ដូច្នេះ C។ A គ្រាន់តែត្រឡប់ឆ្វេងស្តាំ B ត្រឡប់លើក្រោម D ជារូបដើម។ ឧទាហរណ៍៖ ដាក់កេសផ្កាប់ ស្លាកពីលើឆ្វេងទៅក្រោមស្តាំ។")); })(),
    (() => { const AD = (a, d) => (cx, cy, cs) => { const t = d * Math.PI / 180, r = cs * 0.34; return arw(cx, cy, cs * 0.3, a) + dot(cx + r * Math.sin(t), cy - r * Math.cos(t), cs * 0.09, RD); };
      return im('img', S(bx(115, 8, 70, 70) + AD(0, 270)(150, 43, 70) + tx(240, 50, '↻ 90°', 20, RD) + strip([AD(270, 180), AD(90, 180), AD(180, 90), AD(90, 0)], 96, 62, true), 300, 190),
        T3("把上面的圖（箭頭和紅點一起）順時針轉 90 度，會變成哪一個？", "Turn the picture (arrow and red dot together) 90° clockwise. Which one do you get?", "បង្វិលរូបខាងលើ (ព្រួញ និងចំណុចក្រហមជាមួយគ្នា) ៩០ ដឺក្រេ តាមទិសទ្រនិចនាឡិកា។ តើបានរូបមួយណា?"), ["A", "B", "C", "D"], 3,
        T3("箭頭從朝上轉成朝右；原本在左邊的紅點跟著轉到上面。所以是 D（朝右、點在上）。B 的點在下面，是翻面不是轉。例如：轉動整台推車時，車上的貨物也一起轉，相對位置不變。",
          "The arrow turns from up to right, and the dot on its left moves round to the top – D (right, dot on top). B has the dot below, which is a flip, not a turn. Example: when you turn a whole trolley, the goods on it turn too and keep their places.",
          "ព្រួញបង្វិលពីលើទៅស្តាំ ចំណុចដែលនៅខាងឆ្វេងក៏បង្វិលទៅខាងលើ ដូច្នេះ D (ស្តាំ ចំណុចនៅលើ)។ B មានចំណុចនៅក្រោម ជាការត្រឡប់ មិនមែនបង្វិលទេ។ ឧទាហរណ៍៖ ពេលបង្វិលរទេះទាំងមូល ទំនិញលើរទេះក៏បង្វិលតាម ទីតាំងនៅដដែល។")); })(),
    (() => { const F = [[0, 1, 1], [1, 1, 0], [0, 1, 0]], G = hf(F);
      return im('img', S(bx(115, 8, 70, 70) + BK(F)(150, 43, 70) + strip([BK(rot(F)), BK(G), BK(rot(rot(G))), BK(rot(G))], 96, 62, true), 300, 190),
        T3("哪一個是上面的形狀「只轉動、沒有翻面」得到的？", "Which one is the top shape only TURNED, not flipped over?", "តើមួយណាជារូបខាងលើដែលគ្រាន់តែបង្វិល មិនបានត្រឡប់ផ្ទៃ?"), ["A", "B", "C", "D"], 0,
        T3("A 是原形狀順時針轉 90 度。B、C、D 都是把形狀翻面（鏡像）後再轉，平放在桌上只用轉的做不出來。例如：有正反面的布料不能翻面裁，只能轉方向排版。",
          "A is the shape turned 90° clockwise. B, C and D are the shape flipped over (mirrored) and then turned – you cannot get them by turning it flat on a table. Example: fabric with a right and wrong side can be turned when laying out, but not flipped.",
          "A ជារូបដើមបង្វិល ៩០ ដឺក្រេ តាមទិសទ្រនិចនាឡិកា។ B C និង D ជារូបដែលត្រឡប់ផ្ទៃ (កញ្ចក់) ហើយបង្វិល បង្វិលលើតុតែម្យ៉ាងមិនអាចបានទេ។ ឧទាហរណ៍៖ ក្រណាត់ដែលមានមុខ និងខ្នង អាចបង្វិលទិសពេលរៀបប៉ាតុង តែមិនអាចត្រឡប់ផ្ទៃបានទេ។")); })(),

    /* ── 8. 九宮格 ── */
    im('img', G33([shp('c'), shp('s'), shp('t'), shp('s'), shp('t'), shp('c'), shp('t'), shp('c'), '?'], [shp('t'), shp('s'), shp('c'), shp('p')]),
      T3("每一列、每一行都有圓形、方形、三角形各一個。問號應該是哪一個？", "Each row and each column has one circle, one square and one triangle. Which one replaces the question mark?", "ជួរដេក និងជួរឈរនីមួយៗមានរង្វង់ ការ៉េ ត្រីកោណ មួយៗ។ តើរូបណាគួរជំនួសសញ្ញាសួរ?"), ["A", "B", "C", "D"], 1,
      T3("最下面一列已經有三角形和圓形，缺方形；最右邊一行已有三角形和圓形，也缺方形，所以是 B。例如：排班表每天每組都要排到不同的人，道理一樣。",
        "The bottom row already has a triangle and a circle, so it needs a square; the right column also lacks a square – B. Example: a duty roster where each team gets a different person each day works the same way.",
        "ជួរដេកខាងក្រោមមានត្រីកោណ និងរង្វង់រួចហើយ ខ្វះការ៉េ ជួរឈរខាងស្តាំក៏ខ្វះការ៉េដែរ ដូច្នេះ B។ ឧទាហរណ៍៖ តារាងវេនដែលក្រុមនីមួយៗបានមនុស្សខុសគ្នារាល់ថ្ងៃ ក៏ដូចគ្នា។")),
    im('img', G33([1, 2, 3, 2, 3, 4, 3, 4].map(n => DT(n, BL, 4.5)).concat(['?'])),
      T3("九宮格裡的點數有規律，問號裡應該有幾個點？", "The dots in the grid follow a rule. How many dots belong in the question box?", "ចំណុចក្នុងក្រឡាមានលំនាំ។ តើប្រអប់សញ្ញាសួរគួរមានចំណុចប៉ុន្មាន?"), ["4", "6", "5", "7"], 2,
      T3("每一列從左到右多 1 個點：第三列是 3、4，所以下一個是 5。往下看也是每行多 1：3、4 → 5。例如：每天目標多 1 件，看表格就能知道明天要做多少。",
        "In each row the dots go up by 1 from left to right: the bottom row is 3, 4, so next is 5. Down each column they also go up by 1. Example: if the daily target rises by 1 each day, the table tells you tomorrow's target.",
        "ក្នុងជួរដេកនីមួយៗ ចំណុចកើនមួយពីឆ្វេងទៅស្តាំ៖ ជួរក្រោមគឺ ៣ ៤ ដូច្នេះបន្ទាប់គឺ ៥។ តាមជួរឈរក៏កើនមួយដែរ។ ឧទាហរណ៍៖ បើគោលដៅប្រចាំថ្ងៃកើនមួយរាល់ថ្ងៃ តារាងប្រាប់គោលដៅថ្ងៃស្អែក។")),
    (() => { const C3 = [RD, BL, GN], sk = ['c', 's', 't'], g = [];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) g.push(r === 2 && c === 2 ? '?' : shp(sk[c], C3[(r + c) % 3]));
      return im('img', G33(g, [shp('t', RD), shp('s', BL), shp('t', GN), shp('t', BL)]),
        T3("九宮格的形狀和顏色都有規律，問號應該是哪一個？", "Both shape and colour follow a rule in this grid. Which one replaces the question mark?", "ក្នុងក្រឡានេះ ទាំងរាង និងពណ៌មានលំនាំ។ តើរូបណាគួរជំនួសសញ្ញាសួរ?"), ["A", "B", "C", "D"], 3,
        T3("每一行形狀相同，最右行都是三角形；每一列紅、藍、綠各一個，最下列已有綠、紅，缺藍色。所以是藍色三角形（D）。例如：每條線每天都要有紅、藍、綠三種顏色的單，排產時不能重複。",
          "Each column keeps the same shape, so the right column is triangles; each row has one red, one blue and one green, and the bottom row already has green and red, so it needs blue – a blue triangle (D). Example: planning lines so each gets one order of each colour per day.",
          "ជួរឈរនីមួយៗរាងដូចគ្នា ជួរឈរស្តាំជាត្រីកោណ ជួរដេកនីមួយៗមានក្រហម ខៀវ បៃតង មួយៗ ជួរក្រោមមានបៃតង និងក្រហមហើយ ខ្វះខៀវ ដូច្នេះត្រីកោណខៀវ (D)។ ឧទាហរណ៍៖ រៀបផែនការឱ្យខ្សែនីមួយៗមានការបញ្ជាទិញពណ៌នីមួយៗក្នុងមួយថ្ងៃ។")); })(),
    im('img', G33([0, 90, 180, 90, 180, 270, 180, 270].map(AR).concat(['?']), [AR(0), AR(270), AR(180), AR(90)]),
      T3("九宮格裡的箭頭有規律，問號應該是哪一個？", "The arrows in the grid follow a rule. Which one replaces the question mark?", "ព្រួញក្នុងក្រឡាមានលំនាំ។ តើរូបណាគួរជំនួសសញ្ញាសួរ?"), ["A", "B", "C", "D"], 0,
      T3("每往右一格，箭頭就順時針轉 90 度。最下列：下 → 左 → 上，所以是朝上的 A。往下看每行也一樣。例如：輪班也是照固定順序一班接一班。",
        "Each step to the right turns the arrow 90° clockwise. Bottom row: down → left → up, so A (up). The columns follow the same rule. Example: shifts rotate in a fixed order, one after another.",
        "រាល់ការផ្លាស់ទៅស្តាំមួយប្រអប់ ព្រួញបង្វិល ៩០ ដឺក្រេ តាមទិសទ្រនិចនាឡិកា។ ជួរក្រោម៖ ក្រោម → ឆ្វេង → លើ ដូច្នេះ A (លើ)។ ជួរឈរក៏ដូចគ្នា។ ឧទាហរណ៍៖ វេនការងារក៏ផ្លាស់តាមលំដាប់ថេរ។")),
    (() => { const V = (cx, cy, cs) => ln(cx, cy - cs * 0.34, cx, cy + cs * 0.34, K, 5), Hh = (cx, cy, cs) => ln(cx - cs * 0.34, cy, cx + cs * 0.34, cy, K, 5),
        D1 = (cx, cy, cs) => ln(cx - cs * 0.28, cy + cs * 0.28, cx + cs * 0.28, cy - cs * 0.28, K, 5), D2 = (cx, cy, cs) => ln(cx - cs * 0.28, cy - cs * 0.28, cx + cs * 0.28, cy + cs * 0.28, K, 5),
        O = (cx, cy, cs) => cir(cx, cy, cs * 0.28), J = (...fs) => (cx, cy, cs) => fs.map(f => f(cx, cy, cs)).join('');
      return im('img', G33([V, Hh, J(V, Hh), D1, D2, J(D1, D2), O, V, '?'], [J(O, Hh), J(O, V), O, V]),
        T3("每一列的第三格是怎麼來的？依照規律，問號應該是哪一個？", "How is the third box of each row made? Which one replaces the question mark?", "ប្រអប់ទីបីនៃជួរដេកនីមួយៗកើតឡើងយ៉ាងដូចម្តេច? តើរូបណាគួរជំនួសសញ្ញាសួរ?"), ["A", "B", "C", "D"], 1,
        T3("第三格＝前兩格「疊在一起」：直線＋橫線＝十字；兩條斜線＝叉叉。最下列是圓圈＋直線，所以是圓圈中間有一條直線（B）。例如：把兩張透明的工序圖疊起來，就能一次看到全部步驟。",
          "The third box = the first two laid on top of each other: vertical + horizontal = cross; two diagonals = X. The bottom row is circle + vertical line, so a circle with a vertical line (B). Example: laying two clear process sheets on top of each other shows all the steps at once.",
          "ប្រអប់ទីបី = ប្រអប់ពីរដំបូងដាក់ត្រួតគ្នា៖ បន្ទាត់បញ្ឈរ + ផ្តេក = សញ្ញាបូក បន្ទាត់ទ្រេតពីរ = សញ្ញាគុណ។ ជួរក្រោមជារង្វង់ + បន្ទាត់បញ្ឈរ ដូច្នេះរង្វង់មានបន្ទាត់បញ្ឈរកណ្តាល (B)។ ឧទាហរណ៍៖ ដាក់សន្លឹកដំណើរការថ្លាពីរត្រួតគ្នា ឃើញជំហានទាំងអស់ក្នុងពេលតែមួយ។")); })(),

    /* ── 9. 迷宮與路線 ── */
    im('img', maze(['#########', 'S...#...A', '###.#####', '#.....#.#', '#.###.#.B', '#...#.###', '###.#.#.#', 'C...###.D', '#########'], 26),
      T3("從綠點出發，只能走白色的路、不能穿牆，可以走到哪一個出口？", "Start at the green dot. Walk only on the white path, never through walls. Which exit can you reach?", "ចាប់ផ្តើមពីចំណុចបៃតង។ ដើរតែលើផ្លូវពណ៌ស មិនអាចឆ្លងជញ្ជាំង។ តើអាចទៅដល់ច្រកចេញណា?"), ["A", "B", "C", "D"], 2,
      T3("綠點往右，再往下走到中間的橫路，往左轉往下，再往右、往下，最後往左就到 C。A、B、D 都被牆擋住到不了。例如：火災時要沿著暢通的走道走到緊急出口，所以走道絕對不能堆貨。",
        "From the green dot go right, down to the middle corridor, left and down, then right, down, and finally left to C. Walls block the way to A, B and D. Example: in a fire you follow clear aisles to the exit – so never block aisles with goods.",
        "ពីចំណុចបៃតង ទៅស្តាំ ចុះទៅផ្លូវកណ្តាល បត់ឆ្វេងចុះក្រោម រួចទៅស្តាំ ចុះ ហើយចុងក្រោយទៅឆ្វេងដល់ C។ ជញ្ជាំងបិទផ្លូវទៅ A B និង D។ ឧទាហរណ៍៖ ពេលអគ្គិភ័យ ត្រូវដើរតាមផ្លូវដែលទំនេរទៅច្រកចេញ ដូច្នេះហាមដាក់ទំនិញបិទផ្លូវដើរ។")),
    (() => { const ys = [30, 75, 120, 165], end = [2, 3, 1, 0]; let s = '';
      end.forEach((e, i) => { s += '<path d="M40 ' + ys[i] + ' C150 ' + ys[i] + ' 150 ' + ys[e] + ' 255 ' + ys[e] + '" fill="none" stroke="' + K + '" stroke-width="5" stroke-linecap="round"/>' + tx(20, ys[i] + 8, AB[i], 22) + dot(40, ys[i], 6); });
      [0, 1, 2, 3].forEach(j => { s += j === 0 ? '<polygon points="' + pts([...Array(10)].map((_, i) => { const r = i % 2 ? 7 : 16, t = i * 36 * Math.PI / 180; return [274 + r * Math.sin(t), ys[j] - r * Math.cos(t)]; })) + '" fill="' + YL + '" stroke="' + K + '" stroke-width="2"/>' : rc(266, ys[j] - 8, 16, 16, '#e2e8f0', LG, 2); });
      return im('img', S(s, 300, 195),
        T3("沿著線走，哪一個字母會走到黃色星星？", "Follow the lines. Which letter leads to the yellow star?", "ដើរតាមខ្សែ។ តើអក្សរណានាំទៅផ្កាយពណ៌លឿង?"), ["A", "B", "C", "D"], 3,
        T3("每條線都要從頭跟到尾，交叉的地方直直穿過去不轉彎。D 從最下面一路往上彎到最上面的星星。A 到第 3 格、B 到第 4 格、C 到第 2 格。例如：整理電線或對照接線圖時，也要一條一條跟到底。",
          "Trace each line from start to end, going straight through the crossings. D curves up from the bottom to the top star. A ends at box 3, B at box 4, C at box 2. Example: when checking wiring against a diagram, follow each wire all the way.",
          "តាមខ្សែនីមួយៗពីដើមដល់ចុង កន្លែងប្រសព្វត្រូវទៅត្រង់។ D ពត់ពីក្រោមឡើងទៅផ្កាយខាងលើ។ A ដល់ប្រអប់ទី ៣ B ដល់ប្រអប់ទី ៤ C ដល់ប្រអប់ទី ២។ ឧទាហរណ៍៖ ពេលពិនិត្យខ្សែភ្លើងតាមប្លង់ ត្រូវតាមខ្សែនីមួយៗរហូតដល់ចុង។")); })()
  ]);
})();

