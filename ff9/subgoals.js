import { chapters } from './data.js';
import { blueMagic, chocographs } from './collections.js';

const goals = {
  'alex-rope': '20 · 10 gil|50 · Cactus Card|100 · Genji Card|200 · Alexandria Card|300 · Tiger Racket Card|1 000 · King of Jump Rope',
  'alex-duel': 'Впечатлить 100 зрителей~Impress 100 nobles|Получить Moonstone у Браны за Штайнера~Collect the Moonstone from Brahne as Steiner',
  'forest-ate': 'The Forest Keeper|Time to Escape|Girl Who Was Left Behind|My Little Baby|Orchestra in the Forest|Do as I Say, Not as I Do',
  'ice-wall': 'Ether|Elixir|Leather Wrist|Mage Masher',
  'ice-steal': 'Black Waltz No. 1 · Silk Shirt|Sealion · Mythril Dagger',
  'dali-ate': 'Vivi, Confused|Dagger Tries|Cat’s Eye|Cat’s Eye 2|Dagger Tries Harder|Queen Brahne’s Steiner',
  'lind-ate1': 'Small-Town Knight in a Big City|Vivi’s Shopping|Steam Engine|What Can I Do?|Baku and His Crew',
  'lind-lowell': 'Посмотреть сцену у театра~Watch the scene outside the theater|Получить Autograph у Lowell~Get the Autograph from Lowell|Осмотреть Moogle Suit в мастерской~Inspect the Moogle Suit in the studio',
  'lind-tantalus': 'Сундук · 68 gil~Chest · 68 gil|Сундук · 97 gil~Chest · 97 gil|Сундук · 282 gil~Chest · 282 gil|Mini-Burmecia',
  'choco-open': 'Поговорить с Mene~Speak to Mene|Позвать Choco на следах~Call Choco at the tracks|Начать первую игру Hot & Cold~Start the first Hot & Cold game',
  'burm-loot': 'Protection Bell|Germinas Boots|Mythril Spear|Lightning Staff',
  'treno-ate1': 'Treno Tradition|Pursuit|Confusion|Unexpected Visitor|Ambition|Meeting Place',
  'treno-auction': 'Reflect Ring|Fairy Earrings|Griffin’s Heart|Doga’s Artifact|Une’s Mirror|Rat Tail',
  'cleyra-ate': 'No Yummie-Yummies!|There a Mushroom!|Don’t Hate Me|I-I Haven’t Hurt Anyone',
  'cleyra-quina': 'Прыгнуть вслед за Куиной~Follow Quina into the sandpit|Silk Robe|Magician Shoes',
  'cleyra-loot': 'Magician Shoes|Healing Rod|Mythril Vest|Ore · комната с арфой~Ore · harp room|Phoenix Pinion · комната с арфой~Phoenix Pinion · harp room|Ether · комната с арфой~Ether · harp room',
  'cleyra-mail': 'Взять письмо Mopli у ямы Antlion~Accept Mopli’s letter at the Antlion pit|Mopli → Serino · Red Rose|Serino → Moodon · Lindblum|Moodon → Moonte · Dragon’s Gate',
  'cleyra-rescue': 'Вход · направо~Entrance · right|Семья Дана · налево~Dan’s family · left|Следующая развилка · направо~Next junction · right|У собора · Not yet~By the cathedral · Not yet|Забрать награды в соборе~Collect survivor rewards in the cathedral',
  'pinn-ramuh': 'Beginning|Cooperation|Silence|Hero|Human|Собрать рассказ и получить Peridot~Assemble the story and receive Peridot',
  'lind-ate2': 'The Third Jewel|Brahne’s Fleet Arrives| (Gwok-gwok!) How Infuriating!',
  'fossil-dig': 'Дать шахтёру Potion~Give the miner a Potion|Освободить Kuppo~Free Kuppo|Выкопать Madain’s Ring~Dig up Madain’s Ring',
  'conde-ate1': 'Vivi and the Couple|Quina Accused|Quina Can’t Communicate|Dagger and William|Hungry Bryan',
  'bmv-ate1': 'Everyday Life|Life on the Run|Gourmand’s Nose|Different Language|Visitor, Not Invader|Life Cycle',
  'path-moon': 'Blue Stone|Red Stone|Yellow Stone|Green Stone|Обменять камни на Moonstone у алтаря~Exchange the stones for a Moonstone at the altar',
  'madain-ate': 'Vivi’s Feelings|Dagger’s Feelings|Eiko’s Feelings|Eiko’s Kitchen|Eiko’s Kitchen 2',
  'iifa-loot': 'Fairy Earrings|Healing Rod|Brigandine|Lamia’s Flute',
  'alex-race': '10 · Wyerd Card|20 · Carrion Worm Card|30 · Tantarian Card|40 · Armstrong Card|50 · Ribbon Card|60 · Nova Dragon Card|70 · Genji Card|80 · Athlete Queen',
  'alex-ate3': 'It’s So Big|Long Time No See!|To Fly High|Artemicion|I Forgot!|Clowns on a Dark Night',
  'alex-mail3': 'Вручить письмо Kuppo~Deliver Kuppo’s letter|Прочитать письмо Mogrika~Read Mogrika’s letter|Прочитать письмо Stiltzkin~Read Stiltzkin’s letter',
  'alex-gems': 'Opal · Shiva|Topaz · Ifrit|Amethyst · Atomos',
  'tour-ate-before': 'Eiko Talks Life|How He Ended Up Here|Hippo’s Prize или Home Sweet Home~Hippo’s Prize or Home Sweet Home|Memories by the Water|City People',
  'tour-ate-between': 'Good Old Days|Lessons of Life|Hallucination|Premonition',
  'tour-dali-key': 'Mini-Brahne · стол~Mini-Brahne · desk|Mayor’s Key · печь~Mayor’s Key · stove|Burman Coffee · повторный осмотр сундука~Burman Coffee · inspect the chest again',
  'tour-coffee': 'Moccha Coffee · South Gate|Kirman Coffee · Madain Sari|Burman Coffee · Dali|Отдать все три сорта Морриду~Give all three coffees to Morrid|Забрать Mini Prima-Vista в убежище Tantalus~Collect Mini Prima-Vista from the Tantalus hideout',
  'attack-orders': 'Blutzen и Kohel · сбор сведений~Blutzen and Kohel · gather information|Weimar и Haagen · защита жителей~Weimar and Haagen · protect townspeople|Breireicht и Laudo · подкрепление из Lindblum~Breireicht and Laudo · request reinforcements|Dojebon и Mullenkedheim · пушки~Dojebon and Mullenkedheim · ready the cannons',
  'lind-ate3a': 'Something Washed Ashore|My Fault|Self-reproach|Deep Anger|My Hammer|The Rally',
  'lind-ate3b': 'No Free Lunch|Give Me My Money',
  'lind-potions': 'Unusual Potion · Cinna|Beautiful Potion · мастерская художника~Beautiful Potion · artist’s studio|Strange Potion · Alice|Передать зелья Сиду~Give the potions to Cid',
  'ship-kupo': 'Диск 2 · Elixir~Disc 2 · Elixir|Диск 3 · Extension~Disc 3 · Extension',
  'oeil-loot': 'Rising Sun|Gaia Gear|Shield Armor|Ark · украсть Holy Lance~Ark · steal Holy Lance',
  'desert-blood': 'Promist Ring|Anklet|Shield Armor|N-Kai Armlet|Black Hood|Venetia Shield',
  'gulug-mail': 'Mogrika → Moolan|Moolan → Mogtaka',
  'gulug-loot': 'Golden Hairpin|Wing Edge|Gaia Gear',
  'lind-ate4': 'Team|Recovery',
  'dag-armory': 'Опустить левую платформу~Lower the left platform|Вставить стержень~Insert the rod|Воспользоваться подъёмником~Use the lift',
  'terra-cutoff': 'Передать кофе Морриду~Deliver Morrid’s coffee|Обменять Kupo Nut на Extension~Trade a Kupo Nut for Extension|Проверить ассортимент Esto Gaza~Check Esto Gaza’s stock|Сделать отдельное сохранение~Make a separate save',
  'terra-loot': 'Dragon Wrist|Minerva’s Plate|Angel Earrings',
  'bran-ate': 'Place to Call Home|Where the Heart Is|Came Into This World|The Truth',
  'pande-loot': '20 007 gil~20,007 gil|Carabini Mail|Elixir|Battle Boots',
  'gaia-stilt': 'Купить последний свёрток · 5 555 gil~Buy the final bundle · 5,555 gil|После восьми покупок забрать Ribbon~Collect Ribbon after all eight purchases',
  'gaia-moonstones': 'Queen Brahne · сценический поединок~Queen Brahne · stage duel|Conde Petie Mountain Path · четыре камня~Conde Petie Mountain Path · four stones|Jabberwock · обмен на Emerald~Jabberwock · emerald trade|Stiltzkin · свёрток на диске 4~Stiltzkin · Disc 4 bundle',
  'gaia-mog-a': 'Kupo → Atla · Burmecia|Atla → Mogryo · Black Mage Village',
  'gaia-mog-b': 'Mogryo → Kumool · Ipsen’s Castle|Kumool → Mois · Qu’s Marsh|Mois → Noggy · Daguerreo',
  'gaia-mog-c': 'Noggy → Kupo · Alexandria|Получить Superslick у Руби~Get Superslick from Ruby|Отдать Superslick Artemicion~Give Superslick to Artemicion|Забрать Protect Ring~Collect the Protect Ring',
  'gaia-coins': 'Сдать Queen Stella первые 12 монет~Turn in the first 12 coins to Queen Stella|Подобрать Ophiuchus в Quan’s Dwelling~Find Ophiuchus in Quan’s Dwelling|Сдать Ophiuchus за Hammer~Turn in Ophiuchus for the Hammer',
  'gaia-excal': 'Купить и продать Griffin’s Heart~Buy and resell Griffin’s Heart|Купить и продать Doga’s Artifact~Buy and resell Doga’s Artifact|Купить и продать Une’s Mirror~Buy and resell Une’s Mirror|Купить и продать Rat Tail~Buy and resell Rat Tail|Выиграть лот Magical Fingertip~Win the Magical Fingertip auction|Вручить старику в Daguerreo за Excalibur~Trade it to the old man in Daguerreo for Excalibur',
  'end-cracks': 'Северо-восток Lost Continent · Protect Ring~Northeast Lost Continent · Protect Ring|Forgotten Continent · южнее посадки Hilda Garde I · Genji Helmet~Forgotten Continent · south of the Hilda Garde I landing · Genji Helmet|Forgotten Continent · южнее второй трещины · Dragon’s Hair~Forgotten Continent · south of the second crack · Dragon’s Hair|Остров севернее Outer Continent · вход в Mognet Central~Island north of the Outer Continent · Mognet Central entrance|Крайний северо-запад карты · вход в Chocobo’s Paradise~Far northwest corner of the map · Chocobo’s Paradise entrance',
  'end-dives': 'Открытое море на крайнем севере · расходники~Open sea at the far north · consumables|Юго-восточная оконечность Outer Continent · Aloha T-Shirts~Southeast tip of Outer Continent · Aloha T-Shirts|Юг Forgotten Continent · Genji Gloves~South of the Forgotten Continent · Genji Gloves|Прыжок от Quan’s Dwelling · Tiger Racket~Dive from Quan’s Dwelling · Tiger Racket|Бывшее Shimmering Island, диск 4 · Ultima Weapon~Former Shimmering Island, Disc 4 · Ultima Weapon',
  'end-beaches': 'Поговорить с Fat Chocobo после сбора сокровищ~Speak to Fat Chocobo after collecting the treasures|Makiki Beach|Metalark Shores|Nomarania Beach|Tuhanda Shores|Eesistern Coast|Togull Beach|Derek Beach|Banyano Shores|Kognish Shores|Gegalrish Shores|Falstead Coast|Shengalasta Shores|Dyshnose Shores|Lost Continent · пляж на северо-западной оконечности~Lost Continent · beach at the northwest tip|Lost Continent · северный пляж восточнее предыдущего~Lost Continent · northern beach east of the previous one|Lanshake Island|Commure Shores · Mognet Central|Everlang Island|Lanar Island|Salvage Archipelago|Palmnell Island · Chocobo’s Lagoon',
  'end-frogs': '2 · Ore|5 · Ether|9 · Silk Robe|15 · Elixir|23 · Silver Fork|33 · Bistro Fork|45 · Battle Boots|99 · вызвать Quale~99 · trigger Quale|Победить Quale и забрать Gastro Fork~Beat Quale and collect the Gastro Fork',
  'end-eidolon': 'Показать Гарнет Лани~Bring Garnet to Lani|Прочитать сообщение в комнате Эйко~Read the message in Eiko’s room|Обойти стену по очереди в обе стороны до звука исцеления~Circle the wall in alternating directions until the healing sound|Осмотреть надпись у Ifrit~Inspect the inscription by Ifrit',
  'end-rag': 'Начало 15-й войны Lindblum в 1600 · False~15th Lindblum War began in 1600 · False|Автор пьесы о канарейке — Lord Afon · False~Lord Afon wrote the canary play · False|Prima Vista построена в Artania · False~Prima Vista built at Artania · False|Лес чокобо между Lindblum и South Gate · True~Chocobo’s Forest between Lindblum and South Gate · True|Дружелюбные Mu существуют · True~Some Mus are friendly · True|Канатная дорога Berkmea работает восемь лет · True~Berkmea cable cars operating for eight years · True|Топливо Prima Vista — Mist · True~Prima Vista powered by Mist · True|Замок Lindblum больше замка Alexandria · True~Lindblum Castle bigger than Alexandria Castle · True|Аэротакси Lindblum работают круглосуточно · True~Lindblum air cabs operate day and night · True|Fossil Roo соединяет Treno и Alexandria · False~Fossil Roo links Treno and Alexandria · False|Prima Vista означает «любовь с первого взгляда» · False~Prima Vista means love at first sight · False|Птица Bobo приносит удачу · False~The Bobo bird brings luck · False|В мире одна пустыня · False~The world has only one desert · False|Card Carta в Treno только для членов клуба · True~Treno’s Card Carta is members-only · True|Conde Petie — деревня гоблинов · False~Conde Petie is a goblin village · False|Ragtime Mouse можно победить · True~Ragtime Mouse can be beaten · True|Вернуться за итоговой наградой~Return for the final reward',
  'end-card': '10 разных соперников~10 different opponents|25 разных соперников~25 different opponents|50 разных соперников~50 different opponents|75 разных соперников~75 different opponents|100 разных соперников~100 different opponents',
  'mem-nero': 'Сцена 1 · в начале диска 4~Scene 1 · at the start of Disc 4|Сцена 2 · например, после Nova Dragon~Scene 2 · for example, after Nova Dragon|Сцена 3 · например, после Maliris~Scene 3 · for example, after Maliris|Сцена 4 · например, после видения Alexander~Scene 4 · for example, after the Alexander flashback|Сцена 5 · например, после разговора Зидана с самим собой~Scene 5 · for example, after Zidane speaks to himself|Сцена 6 · например, после видения Гарнет в лодке~Scene 6 · for example, after the vision of Garnet in the boat|Сцена 7 · например, после видения огромного глаза~Scene 7 · for example, after the giant eye vision|Сцена 8 · например, после Tiamat~Scene 8 · for example, after Tiamat|Сцена 9 · например, после видения столкновения планет~Scene 9 · for example, after the vision of the planets colliding|Забрать Protect Ring в убежище~Collect the Protect Ring in the hideout',
  'mem-weapons': 'Kain’s Lance · стена у входа~Kain’s Lance · entrance wall|The Tower · выступ перед Maliris~The Tower · ledge before Maliris|Angel Flute · платформа с видением замка~Angel Flute · castle-vision platform|Rune Claws · слева от лестницы к глазу~Rune Claws · left of the steps toward the eye|Mace of Zeus · уступ после Kraken~Mace of Zeus · landing after Kraken',
  'mem-hades': 'Найти Hades в подводной комнате~Find Hades in the underwater room|Победить Hades и открыть кузницу~Defeat Hades and unlock the shop',
  'mem-excal2': 'Победить Lich до отметки 12:00:00~Defeat Lich before 12:00:00|Подобрать меч у правой колонны~Pick up the sword by the right-hand pillar',
};

export function chocographSteps(graph) {
  const steps = graph.number === 20
    ? Array.from({ length: 6 }, (_, index) => ({
      id: graph.id + '-piece-' + (index + 1),
      title: ['Выкопать фрагмент ' + (index + 1), 'Dig up piece ' + (index + 1)],
    }))
    : [{ id: graph.id + '-map', title: ['Выкопать чокограф', 'Dig up the Chocograph'] }];
  return [...steps, { id: graph.id + '-treasure', title: ['Открыть сокровище', 'Open the treasure'] }];
}

const collectionGoals = {
  'end-blue': blueMagic.map(spell => ({ id: spell.id, title: [spell.title, spell.title] })),
  'end-cgraphs': chocographs.map(graph => ({ ids: chocographSteps(graph).map(step => step.id), title: [graph.title, graph.title] })),
  'choco-reef': chocographs.filter(graph => graph.number === 4),
  'ship-lagoon': chocographs.filter(graph => graph.number === 12),
  'choco-deep': chocographs.filter(graph => graph.number === 14 || graph.number === 20),
};
for (const key of ['choco-reef', 'ship-lagoon', 'choco-deep']) {
  collectionGoals[key] = collectionGoals[key].map(graph => ({
    ids: chocographSteps(graph).map(step => step.id), title: [graph.title, graph.title],
  }));
}
collectionGoals['ship-lagoon'].unshift({
  id: 'ship-lagoon-access',
  title: ['Начать раскопки в Chocobo’s Lagoon', 'Start digging in Chocobo’s Lagoon'],
});

export function subgoalsFor(id) {
  if (collectionGoals[id]) return collectionGoals[id];
  return (goals[id]?.split('|') ?? []).map((text, index) => {
    const [ru, en = ru] = text.trim().split('~');
    return { id: id + ':' + (index + 1), title: [ru, en] };
  });
}

const routeEntries = chapters.flatMap(chapter => chapter.entries);
const coins = routeEntries.filter(entry => entry.title[1].startsWith('Stellazzio · '));
collectionGoals['gaia-coins'] = [
  ...coins.map(entry => ({ id: entry.id, title: entry.title.map(title => title + ' · ' + entry.location) })),
  ...subgoalsFor('gaia-coins'),
];

const movieMilestones = routeEntries.filter(entry => entry.category === 'ate');
collectionGoals.movie = [
  ...movieMilestones.map(entry => {
    const steps = subgoalsFor(entry.id);
    return { ids: steps.length ? steps.map(step => step.id) : [entry.id], title: entry.title };
  }),
  { id: 'movie-earned', title: ['Получить Movie Critic', 'Earn Movie Critic'] },
];
