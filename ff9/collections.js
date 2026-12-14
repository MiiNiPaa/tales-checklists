const early = {
  quina: ['Диск 1 · после найма Куины', 'Disc 1 · after recruiting Quina'],
  burmecia: ['Диск 1 · Gizamaluke’s Grotto и дорога в Burmecia', 'Disc 1 · Gizamaluke’s Grotto and the road to Burmecia'],
  cleyra: ['Диск 2 · Cleyra’s Trunk', 'Disc 2 · Cleyra’s Trunk'],
  fossil: ['Диск 2 · Fossil Roo и Outer Continent', 'Disc 2 · Fossil Roo and the Outer Continent'],
  ship: ['Диск 3 · после получения Blue Narciss', 'Disc 3 · after obtaining the Blue Narciss'],
  gulug: ['Диск 3 · Mount Gulug', 'Disc 3 · Mount Gulug'],
  ipsen: ['Диск 3 · Ipsen’s Castle', 'Disc 3 · Ipsen’s Castle'],
};

function spell(id, title, stage, first, enemies) {
  return { id: 'blue-' + id, title, earliest: early[stage], first, enemies };
}

export const blueMagic = [
  spell('frog-drop', 'Frog Drop', 'quina', 'Gigan Toad', [
    ['Gigan Toad', 'Qu’s Marsh (Mist Continent; Donna Plains; Blairsurpass Plains; Lanar Island)'],
  ]),
  spell('aqua-breath', 'Aqua Breath', 'quina', 'Axolotl', [
    ['Axolotl', 'Qu’s Marsh (Mist Continent)'],
    ['Clipper', 'Eunorus Plains', 'Побережье у Lindblum', 'Coast around Lindblum'],
    ['Sahagin', 'Qu’s Marsh (Outer Continent; Forgotten Continent)'],
    ['Vepal', 'Mount Gulug · Lost Continent', 'Зелёный вариант', 'Green variant'],
  ]),
  spell('mighty-guard', 'Mighty Guard', 'quina', 'Serpion', [
    ['Serpion', 'Lachenta Wetlands · Eunorus Plains', 'На карте мира у Qu’s Marsh', 'On the world map near Qu’s Marsh'],
    ['Myconid', 'Iifa Tree'],
    ['Gigan Octopus', 'Quelmiera Shores · Ryuki Shores · Lanar Island', 'Побережья и острова запада карты', 'Western shores and islands'],
    ['Antlion', 'Kiera Desert', 'Обычная встреча в зыбучих песках у Desert Palace', 'Regular quicksand encounter near the Desert Palace'],
    ['Gargoyle', 'Ipsen’s Castle'],
  ]),
  spell('pumpkin-head', 'Pumpkin Head', 'quina', 'Hedgehog Pie', [
    ['Hedgehog Pie', 'Eunorus Plains · Lindblum Dragon’s Gate'],
    ['Python', 'Nolrich Heights · Melda Plains'],
    ['Ladybug', 'Eunorus Plains · King Ed Plains', 'Обычная встреча у Chocobo’s Forest', 'Regular encounter near Chocobo’s Forest'],
    ['Skeleton', 'Gizamaluke’s Grotto'],
    ['Yeti', 'Daines-horse Basin', 'Обычная встреча у Burmecia и Cleyra', 'Regular encounter near Burmecia and Cleyra'],
    ['Basilisk', 'Burmecia'],
    ['Bandersnatch', 'Alexandria Castle · Mist Continent', 'Также встречается на карте мира на диске 4', 'Also appears on the world map on Disc 4'],
  ]),
  spell('def-less', 'LV3 Def-less', 'quina', 'Carve Spider', [
    ['Carve Spider', 'Nolrich Heights · Bentini Heights', 'Плато у Lindblum и окрестности Treno', 'Lindblum Plateau and the Treno area'],
    ['Lamia', 'Gizamaluke’s Grotto'],
    ['Lizard Man', 'Daines-horse Basin · Alexandria Plateau', 'Например, на равнинах у Burmecia', 'For example, on the plains around Burmecia'],
    ['Sand Scorpion', 'Cleyra’s Trunk'],
    ['Ochu', 'Magdalene Forest', 'Леса у Black Mage Village', 'Woods near Black Mage Village'],
    ['Grand Dragon', 'Popos Heights · Lanar Island · Sacrobless Island'],
  ]),
  spell('limit-glove', 'Limit Glove', 'quina', 'Axe Beak', [
    ['Axe Beak', 'Lindblum Plateau · Daines-horse Basin'],
    ['Mu', 'Nolrich Heights · Melda Plains', 'Обычная встреча у Dali', 'Regular encounter near Dali'],
    ['Mandragora', 'Bentini Heights', 'В лесах у Treno', 'In the woods around Treno'],
    ['Blazer Beetle', 'Donna Plains · Pualei Plains', 'Равнины Outer Continent', 'Outer Continent plains'],
    ['Jabberwock', 'Seaways Canyon · Forgotten Continent', 'Обычная встреча', 'Regular encounter'],
    ['Catoblepas', 'Forgotten Continent', 'Обычная встреча в долинах материка', 'Regular encounter in the continent’s valleys'],
  ]),
  spell('mustard-bomb', 'Mustard Bomb', 'quina', 'Bomb · Lindblum Plateau', [
    ['Bomb', 'Lindblum Plateau · Nolrich Heights', 'Вернитесь в леса на плато сразу после найма Куины, до входа в грот.', 'Return to the plateau forests immediately after recruiting Quina, before entering the grotto.'],
    ['Vepal', 'Mount Gulug · Lost Continent', 'Красный вариант', 'Red variant'],
    ['Grenade', 'Mount Gulug'],
    ['Wraith', 'Mount Gulug', 'Красная свеча', 'Red candle'],
    ['Maliris (Crystal)', 'Crystal World'],
  ]),
  spell('angels-snack', 'Angel’s Snack', 'quina', 'Ironite', [
    ['Ironite', 'King Ed Plains · Burmecia', 'Побережье у Chocobo’s Forest и город', 'Coast near Chocobo’s Forest and inside Burmecia'],
    ['Mistodon', 'Alexandria Castle · Mist Continent', 'Сюжетные встречи и карта мира на диске 4', 'Story encounters and Disc 4 world map'],
    ['Epitaph', 'Oeilvert', 'Команда Eat работает в Oeilvert', 'Eat works in Oeilvert'],
    ['Behemoth', 'Memoria', 'Случайный бой', 'Random encounter'],
  ]),
  spell('vanish', 'Vanish', 'quina', 'Vice', [
    ['Vice', 'King Ed Plains · Bohden Heights', 'У Chocobo’s Forest и Bohden Arch', 'Around Chocobo’s Forest and Bohden Arch'],
    ['Hornet', 'Gizamaluke’s Grotto'],
    ['Gnoll', 'Conde Petie Mountain Path'],
    ['Troll', 'Conde Petie Mountain Path · Iifa Tree · Lost Continent'],
    ['Drakan', 'Desert Palace'],
  ]),
  spell('white-wind', 'White Wind', 'burmecia', 'Garuda · Popos Heights', [
    ['Garuda', 'Popos Heights · Oeilvert · Esto Gaza', 'На диске 1 поднимитесь по лозе от муглов в гроте. Бой сложный для этого этапа.', 'On Disc 1 climb the vine from the grotto moogles. This is a tough early encounter.'],
    ['Zuu', 'Cleyra’s Trunk', 'Более простой вариант на диске 2', 'An easier Disc 2 option'],
    ['Griffin', 'Fossil Roo · Donna Plains'],
    ['Zemzelett', 'Dead Forest', 'Лес на пути к Black Mage Village', 'Forest on the way to Black Mage Village'],
  ]),
  spell('night', 'Night', 'burmecia', 'Nymph', [
    ['Nymph', 'Vube Desert · Eesistern Coast · Pualei Plains', 'Раннее место — трава севернее Cleyra', 'Early spot: grassland north of Cleyra'],
    ['Abomination', 'Fossil Roo'],
    ['Seeker Bat', 'Fossil Roo'],
    ['Grimlock', 'Desert Palace'],
  ]),
  spell('magic-hammer', 'Magic Hammer', 'burmecia', 'Magic Vice · Burmecia', [
    ['Magic Vice', 'Burmecia'],
    ['Ring Leader', 'Terra · Bran Bal'],
  ]),
  spell('matra-magic', 'Matra Magic', 'cleyra', 'Dragonfly', [
    ['Dragonfly', 'Cleyra’s Trunk · Gargan Roo', 'С Куиной первая возможность в Cleyra', 'Cleyra is the first opportunity with Quina'],
    ['Trick Sparrow', 'Bentini Heights · Bohden Heights', 'Равнины у Treno и South Gate. На первом сюжетном визите Куины в группе нет.', 'Plains around Treno and South Gate. Quina is absent on the first story visit.'],
    ['Zaghnol', 'Donna Plains · Outer Continent', 'Обычная встреча на карте мира', 'Regular world-map encounter'],
    ['Ogre', 'Oeilvert · Desert Palace'],
    ['Land Worm', 'Kiera Desert · Forgotten Continent'],
    ['Armstrong', 'Forgotten Continent', 'Равнины и каньоны материка', 'Continental plains and canyons'],
  ]),
  spell('auto-life', 'Auto-Life', 'cleyra', 'Carrion Worm', [
    ['Carrion Worm', 'Cleyra’s Trunk'],
    ['Gimme Cat', 'Lanar Island · Palmnell Island · Salvage Archipelago', 'Например, у Daguerreo', 'For example, around Daguerreo'],
    ['Cerberus', 'Ipsen’s Castle'],
    ['Yan', 'Vile Island', 'Обычный враждебный Yan', 'Regular hostile Yan'],
    ['Stilva', 'Memoria'],
  ]),
  spell('holy', 'LV4 Holy', 'fossil', 'Feather Circle · Fossil Roo', [
    ['Feather Circle', 'Fossil Roo · Mitmakis Ice Field · Gulug Mountains', 'Обычная встреча; позднее также в других районах Lost Continent', 'Regular encounter; also in other parts of the Lost Continent later'],
    ['Torama', 'Desert Palace'],
    ['Amdusias', 'Pandemonium', 'Случайный бой', 'Random encounter'],
  ]),
  spell('goblin-punch', 'Goblin Punch', 'fossil', 'Goblin Mage · Donna Plains', [
    ['Goblin Mage', 'Donna Plains · Magdalene Forest · Lucid Plains · Pualei Plains'],
    ['Goblin', 'Gunitas Basin · Melda Plains', 'Вариант из Evil Forest встречается до найма Куины', 'The Evil Forest encounter is before Quina joins'],
  ]),
  spell('needles', '1000 Needles', 'fossil', 'Cactuar · Donna Plains', [
    ['Cactuar', 'Donna Plains · Kiera Desert', 'Пустоши у Conde Petie и пески Forgotten Continent', 'Barrens near Conde Petie and the sands of the Forgotten Continent'],
  ]),
  spell('death', 'LV5 Death', 'ship', 'Whale Zombie / Stroper / Dracozombie', [
    ['Stroper', 'Iifa Tree'],
    ['Dracozombie', 'Iifa Tree'],
    ['Whale Zombie', 'Quelmiera Shores · Ryuki Shores · Kognish Shores', 'Пляжи Lost Continent и Outer Continent', 'Lost Continent and Outer Continent beaches'],
    ['Lich (Crystal)', 'Crystal World'],
  ]),
  spell('roulette', 'Roulette', 'ship', 'Zombie · Iifa Tree / Ghost · Bentini Heights', [
    ['Zombie', 'Iifa Tree', 'У корней и внутри дерева', 'At the roots and inside the tree'],
    ['Ghost', 'Bentini Heights · Bohden Heights · Dali', 'Обычная встреча. Вернитесь с Куиной, когда откроется свободное путешествие.', 'Regular encounter. Return with Quina once free travel is available.'],
    ['Hecteyes', 'Terra · Magdalene Forest · Donna Plains', 'На диске 4 встречается на карте мира', 'Appears on the world map on Disc 4'],
  ]),
  spell('earth-shake', 'Earth Shake', 'ship', 'Adamantoise · Lanar Island', [
    ['Adamantoise', 'Lanar Island · Forgotten Continent', 'Снаружи Qu’s Marsh, на карте мира', 'On the world map outside Qu’s Marsh'],
    ['Earth Guardian', 'Earth Shrine', 'Сюжетный бой Зидана и Куины', 'Zidane and Quina’s story fight'],
    ['Shell Dragon', 'Pandemonium', 'Случайный бой', 'Random encounter'],
  ]),
  spell('bad-breath', 'Bad Breath', 'ship', 'Anemone · Qu’s Marsh', [
    ['Anemone', 'Lanar Island · Blairsurpass Plains', 'Внутри Qu’s Marsh', 'Inside Qu’s Marsh'],
    ['Worm Hydra', 'Mount Gulug · Salvage Archipelago', 'Также на карте мира у Daguerreo', 'Also on the world map near Daguerreo'],
    ['Malboro', 'Pandemonium · Cazedil Plains', 'На карте мира на диске 4, севернее Black Mage Village', 'Disc 4 world-map encounter north of Black Mage Village'],
  ]),
  spell('frost', 'Frost', 'gulug', 'Wraith · Mount Gulug', [
    ['Wraith', 'Mount Gulug', 'Синяя свеча', 'Blue candle'],
    ['Chimera', 'Memoria'],
    ['Kraken (Crystal)', 'Crystal World'],
  ]),
  spell('twister', 'Twister', 'gulug', 'Red Dragon · Mount Gulug', [
    ['Red Dragon', 'Mount Gulug'],
    ['Abadon', 'Pandemonium', 'Случайная встреча. Сюжетного Abadon съесть нельзя.', 'Random encounter. The scripted Abadon cannot be eaten.'],
    ['Tiamat (Crystal)', 'Crystal World'],
  ]),
  spell('doom', 'Doom', 'ipsen', 'Veteran · Ipsen’s Castle', [
    ['Veteran', 'Ipsen’s Castle'],
    ['Ash', 'Memoria'],
  ]),
];

const digSites = {
  forest: ['Chocobo’s Forest', 'Chocobo’s Forest'],
  forest3: ['Chocobo’s Forest · после Blue Narciss', 'Chocobo’s Forest · after the Blue Narciss'],
  forest3Mountain: ['Chocobo’s Forest · после Blue Narciss и Mountain либо после Hilda Garde III', 'Chocobo’s Forest · after Blue Narciss and Mountain, or after the Hilda Garde III'],
  forestHigh: ['Chocobo’s Forest · верхние уступы после Mountain', 'Chocobo’s Forest · upper ledges after Mountain'],
  lagoon: ['Chocobo’s Lagoon · после Blue Narciss', 'Chocobo’s Lagoon · after the Blue Narciss'],
  lagoonDeep: ['Chocobo’s Lagoon · глубокая часть после Ocean', 'Chocobo’s Lagoon · deep section after Ocean'],
  lagoonAirship: ['Chocobo’s Lagoon · после Ocean и Hilda Garde III', 'Chocobo’s Lagoon · after Ocean and the Hilda Garde III'],
  garden: ['Chocobo’s Air Garden', 'Chocobo’s Air Garden'],
  pieces: ['6 фрагментов в Chocobo’s Forest и Lagoon. Последние два доступны после Hilda Garde III.', '6 pieces in Chocobo’s Forest and Lagoon. The final two become available after the Hilda Garde III.'],
};

function graph(number, title, site, ability, ru, en, reward) {
  return { number, id: 'choco-' + number, title, dig: digSites[site], ability, spot: [ru, en], reward };
}

export const chocographs = [
  graph(1, 'Streamside', 'forest', 'Field', 'Устье реки западнее Chocobo’s Forest. Копайте на берегу, где песок упирается в реку.', 'River mouth west of Chocobo’s Forest. Dig on the bank where the sand meets the river.', '2 Elixirs · 3 Hi-Potions · 4 Ethers · 2 Germinas Boots'),
  graph(2, 'Between Mountains', 'forest', 'Field', 'От Dragon’s Gate на запад к южному подножию гор. Тайник зажат между двумя вершинами.', 'Ride west from Dragon’s Gate along the southern foothills. The cache is wedged between two peaks.', '5 Potions · 5 Hi-Potions · 2 Tents · 2 Cotton Robes'),
  graph(3, 'Uncultivated Land', 'forest3Mountain', 'Mountain', 'К востоку от реки ниже Treno, на болотистом изгибе у Evil Forest. Можно также высадиться рядом с дирижабля.', 'East of the river below Treno on a marshy bend near Evil Forest. You can also land nearby by airship.', '10 Antidotes · Jade Armlet · 3 Wing Edges · Cargo Ship Card'),
  graph(4, 'Healing Shore', 'forest', 'Field', 'Трава за пляжем на северо-западном берегу Mist Continent, между Cleyra и Burmecia. Сначала пройдите грот.', 'Grass behind the beach on the northwest shore of the Mist Continent, between Cleyra and Burmecia. Go through the grotto first.', 'Reef'),
  graph(5, 'Abandoned Beach', 'forest', 'Field', 'Южный пляж Outer Continent. От следов у Qu’s Marsh спуститесь прямо к берегу.', 'Southern Outer Continent beach. Head straight down to the coast from the Qu’s Marsh tracks.', '9 Phoenix Pinions · 5 Phoenix Downs · 12 Peridots · Diamond Gloves'),
  graph(6, 'Cold Field', 'forest', 'Field', 'Берег Lost Continent восточнее Esto Gaza. Высадитесь с Blue Narciss и копайте на суше.', 'Lost Continent shore east of Esto Gaza. Land with the Blue Narciss and dig on land.', '5 Echo Screens · 7 Hi-Potions · 3 Tents · Theater Ship Card'),
  graph(7, 'Forgotten Lagoon', 'lagoon', 'Reef', 'Мелководье у северной кромки Forgotten Continent, в конце полосы воды, доступной светло-синему Choco.', 'Shallows off the north edge of the Forgotten Continent, at the end of the light-blue Choco’s shallow-water route.', '8 Gysahl Greens · 5 Ethers · 7 Hi-Potions · Dragon’s Claws'),
  graph(8, 'Faraway Lagoon', 'forest3', 'Reef', 'Мелководье у небольшого прибрежного острова в архипелаге к западу от Forgotten Continent.', 'Shallows beside a small island in the archipelago west of the Forgotten Continent.', '37 Potions · 6 Magic Tags · Shield Armor · Gaia Gear'),
  graph(9, 'Abandoned Lagoon', 'lagoon', 'Reef', 'Южный берег Outer Continent. От Kognish Shores двигайтесь на запад и копайте внутри изгиба полуострова.', 'Southern Outer Continent coast. Ride west from Kognish Shores and dig on the inside of the peninsula’s bend.', '6 Softs · 4 Ethers · Feather Boots · N-Kai Armlet'),
  graph(10, 'Bird’s-eye Lagoon', 'forest', 'Reef', 'Мелководье у маленького круглого острова к западу от Mist Continent.', 'Shallow water by the small round island west of the Mist Continent.', '8 Potions · 4 Phoenix Downs · 3 Ethers · Magician Robe'),
  graph(11, 'Small Beach', 'forest', 'Reef', 'Пляж маленького острова у южного берега Mist Continent. Копайте у кромки воды.', 'Beach on a small island south of the Mist Continent. Dig at the waterline.', '4 Remedies · 2 Elixirs · 8 Rising Suns · Oak Staff'),
  graph(12, 'Dawn Lagoon', 'lagoon', 'Reef', 'Южная сторона островка к юго-востоку от Mist Continent. Подойдите по мелководью с южного пляжа.', 'South side of the small island southeast of the Mist Continent. Approach through shallows from the southern beach.', 'Mountain'),
  graph(13, 'Forbidden Forest', 'forestHigh', 'Mountain', 'Лес, окружённый горами к западу-юго-западу от Dali.', 'Forest ringed by mountains west-southwest of Dali.', '7 Ethers · 2 Elixirs · 10 Wing Edges · High Mage Staff'),
  graph(14, 'Green Plains', 'forestHigh', 'Mountain', 'Высокий уступ над пляжем в форме подковы на севере Mist Continent.', 'High cliff above the horseshoe-shaped beach on the north of the Mist Continent.', 'Ocean'),
  graph(15, 'Dusk Plains', 'lagoon', 'Mountain', 'Низкая терраса среди плато у леса на юго-запад от Oeilvert.', 'Low terrace among the plateaus near the forest southwest of Oeilvert.', '12 Phoenix Downs · 14 Ore · Kaiser Knuckles · Iron Man Card'),
  graph(16, 'Forgotten Plains', 'forestHigh', 'Mountain', 'Подножие длинной скальной гряды к юго-западу от Ipsen’s Castle.', 'Foot of the long rock formation southwest of Ipsen’s Castle.', '17 Ore · 5 Ethers · 14 Opals · Demon’s Mail'),
  graph(17, 'Sea at Dusk', 'lagoonDeep', 'Ocean', 'Открытая вода у маленького лесистого мыса в середине восточного берега Forgotten Continent.', 'Open water off the small wooded cape halfway down the east coast of the Forgotten Continent.', '15 Phoenix Pinions · White Robe · Diamond · Masamune Card'),
  graph(18, 'Ocean', 'lagoonDeep', 'Ocean', 'Открытое море с западной стороны длинного острова у Forgotten Continent, северо-западнее леса.', 'Open sea west of the long island off the Forgotten Continent, northwest of its forest.', '27 Ore · Light Robe · Whale Whisker · Alexander Card'),
  graph(19, 'Cold Lagoon', 'forestHigh', 'Ocean', 'Бухта на северо-западном берегу Lost Continent, у излома береговой линии севернее леса.', 'Angled inlet on the northwest Lost Continent coast, just north of the forest.', '11 Peridots · 9 Opals · 15 Sapphires · 19 Topaz'),
  graph(20, 'Mist Ocean', 'pieces', 'Ocean', 'Море между двумя маленькими островами к северо-востоку от Mist Continent.', 'Sea between two small islands northeast of the Mist Continent.', 'Sky'),
  graph(21, 'Outer Island', 'garden', 'Sky', 'Остров у восточного края Outer Continent. Сядьте в лесу и проверьте площадку острова.', 'Island east of the Outer Continent. Land in its forest and search the island’s clearing.', '21 Amethysts · 16 Garnets · Genji Armor · Ragnarok'),
  graph(22, 'Outer Island 2', 'lagoonAirship', 'Sky', 'Малый остров севернее Outer Continent. Копайте на опушке со стороны пляжа материка.', 'Small island north of the Outer Continent. Dig at the forest edge nearest the mainland beach.', '11 Sapphires · Circlet · Pumice Piece · Hilda Garde 3 Card'),
  graph(23, 'Fairy Island', 'garden', 'Sky', 'Остров к западу от Outer Continent. Войдите с воздуха и копайте рядом с краем леса.', 'Island west of the Outer Continent. Fly in and dig near the edge of the forest.', '33 Potions · 15 Annoyntments · Holy Miter · Dark Matter Card'),
  graph(24, 'Forgotten Island', 'garden', 'Sky', 'Высокий уступ на острове у северной стороны Forgotten Continent.', 'High ledge on the island off the north side of the Forgotten Continent.', 'Ribbon · Rebirth Ring · 13 Amethysts · Ark Card'),
];
