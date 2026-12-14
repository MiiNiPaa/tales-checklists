import { skitStops } from './skits.js';
import { skitsFor } from './skit-catalog.js';

export const categories = {
  quest: 'Побочные задания', scene: 'Побочные события', game: 'Мини-игры', lens: 'Линзы',
  recipe: 'Рецепты', secret: 'Секреты', combat: 'Бой и техники', collection: 'Коллекции и титулы', skit: 'Сценки',
};

export const worlds = { inferia: 'Инферия', celestia: 'Селестия', return: 'Возвращение', end: 'Финал' };

export const sources = [
  ['RPG Site · маршрут Remastered', 'https://www.rpgsite.net/guide/21580-tales-eternia-remastered-walkthrough-100-items-monsters-titles-all-achievements-step-by-step-guide'],
  ['Maestros del Mando · побочные задания', 'https://maestrosdelmando.com/tales-of-eternia-remastered-side-quests-guide/'],
  ['RPG Site · титулы', 'https://www.rpgsite.net/guide/21581-tales-eternia-remastered-all-titles-for-all-charact'],
  ['Maestros del Mando · маршрут для 200 сценок', 'https://maestrosdelmando.com/tales-of-eternia-remastered-200-skits-guide/'],
  ['Kamigame · 343 записи Skit Player в Remastered', 'https://kamigame.jp/tales-of-eternia/page/444573815394055089.html'],
  ['Maestros del Mando · 36 рецептов', 'https://maestrosdelmando.com/tales-of-eternia-remastered-all-recipes-wonder-chef/'],
  ['Yaminabe · список и условия сценок классических изданий', 'https://yaminabe.neocities.org/skitguide'],
  ['GameFAQs · управление и подсказки североамериканской PS1', 'https://gamefaqs.gamespot.com/ps/526350-tales-of-destiny-ii/faqs/14274'],
  ['GameFAQs · классический маршрут PS1 / PSP', 'https://gamefaqs.gamespot.com/psp/920817-tales-of-eternia/faqs/14290'],
  ['QiQoe · PocketStation в японской PS1', 'https://qiqoe.com/toe/toe-item-etapoke/'],
  ['Bandai Namco · различия Remastered', 'https://en.bandainamcoent.eu/tales-of/news/everything-new-tales-of-eternia-remastered-coming-october-16'],
];

const farlos = 'До завершения Mt. Farlos и первого перехода в Селестию.';

function stage(id, world, title, milestone, rows) {
  const items = (rows + (skitStops[id] || '')).trim().split('\n').map(line => {
    const [key, category, place, name, guide, window = '', edition = '', excludedEdition = ''] = line.trim().split('|');
    const lens = category === 'lens' ? Number(key.slice(1)) : undefined;
    return {
      id: key, category, place, title: lens ? `Lens ${String(lens).padStart(2, '0')} · ${name}` : name,
      guide, deadline: window === 'farlos' ? farlos : window, edition, excludedEdition,
    };
  });
  return { id, world, title, milestone, items: [...items, ...skitsFor(id)] };
}

export const stages = [
  stage('rasheans', 'inferia', 'Рашеанс и Регулус', 'От падения корабля Мереди до первого сплава по реке.', `
dark-pot|recipe|Меню готовки|Dark Pot|Начальный рецепт уже известен. Сверьте его с кулинарной книгой после открытия готовки.
collector-book|collection|Rasheans|Collector’s Book|В доме старейшины поднимитесь по лестнице и осмотрите книги. Покупайте по экземпляру новых товаров по дороге и забирайте уникальные награды.
l01|lens|Rasheans|Подвал Рида|Осмотрите сундук в подвале дома Рида.
l02|lens|Rasheans|Заколоченная дверь|Осмотрите заколоченную дверь на юго-западе экрана с магазином.
sandwiches|recipe|Rasheans|Sandwiches|Осмотрите копилку в доме к югу от дома Фары.
omurice|recipe|Rasheans|Omurice|Осмотрите доспех в магазине. Начните готовить блюдо Фарой для конкурса в Chambard.
rasheans-trade|secret|Rasheans|Обмен оружия|Торговец рядом с магазином предлагает обмен на Hand Axe, Short Sword или Short Spear.
deadly-force|combat|По ходу игры|Deadly Force|Поставьте Фару в слот первого игрока и проведите 300 боёв для открытия этой техники.
berserker|collection|По ходу игры|Berserker|Начните накапливать 256 боёв на Hard или выше, если собираете титулы Рида.
ambush|combat|Карта · Regulus Dojo · 24:132|Ambush Enemy|Найдите скрытую площадку у края обрыва за додзё и поговорите с наставником.
hearty-stew|recipe|Regulus Dojo|Hearty Stew|Осмотрите чайник в дальней комнате гостиницы.
l03|lens|Regulus Dojo|Крайняя восточная комната|После боя с учениками осмотрите левую сторону крайней восточной комнаты в коридоре.
l04|lens|Regulus Dojo|Южный стол|Осмотрите южный стол в средней комнате того же коридора.
dojo-trial|combat|Regulus Dojo|Тренировочный бой|Поговорите с учеником в северной части внутреннего зала. Бой против восьми учеников можно повторять всей группой.
`),
  stage('mintche', 'inferia', 'Минче, Ностос и Морл', 'После сплава, до встречи с Undine.', `
katrine-track|quest|Mintche|Катрин и Пьер · стадион|Пройдите к университетскому стадиону с северо-востока и посмотрите первую встречу пары.|farlos
hamburger|recipe|Mintche|Hamburger|Осмотрите розовый цветок в столовой на западе города.
l05|lens|Mintche|Под деревом|Проверьте дерево наверху лестницы к юго-западу от места встречи пары.
craymel-ball|game|Mintche|Craymel Ball · обычный матч|На стадионе выиграйте три раунда. Подбирайте кристаллы, чтобы отбивать мяч своей стихии. Награда Риду — Master Roller.|farlos
quiz-novice|game|Mintche University|Экзамен для новичков|На третьем этаже войдите в первую дверь слева. Награды — Tales Enthusiast и Melange Gel.
l06|lens|Mt. Mintche Observatory|Сундук у ящиков|Внутри обсерватории осмотрите сундук рядом с южным ящиком, в котором лежит Holy Bottle.
l07|lens|Mintche University|Трубы у доски|После возвращения в университет проверьте трубы у доски в правой комнате на втором этаже.
l08|lens|Nostos Cave|Поленница|Пройдите через восточную залу с кровью на полу и проверьте поленницу на следующем северном экране за Orange Gel.
nostos-tide|secret|Nostos Cave|Сокровища прилива|При начале прилива вернитесь к брёвнам за Circlet и Life Bottle. В полный прилив пройдите северным путём от входа за Rapier.
katrine-morle|quest|Morle|Катрин и Пьер · продуктовая лавка|Поднимитесь по лестницам и зайдите в продуктовую лавку в северо-западной части города.|farlos
garden-salad|recipe|Morle|Garden Salad|Осмотрите тыкву в продуктовой лавке.
l09|lens|Morle|Камин Мазета|Осмотрите камин в доме Мазета после разговора с ним.
fruit-juice|recipe|Morle|Fruit Juice|Осмотрите сундук в доме Мазета.
monster-book|collection|Morle|Monster Compendium|После событий в Morle Backwoods вернитесь к Мазету за справочником. Запись появляется при встрече с врагом. Spectacles отдельно раскрывают его характеристики.
morle-whistle|secret|Morle Backwoods|Chirp Chirp Whistle|Ищите свисток на юго-западном ответвлении тропы.
focus-attack|combat|Карта · севернее Morle · 113:143|Focus Attacks|Найдите скрытую поляну к северу от Morle и поговорите с наставником. Название команды зависит от издания.
morle-earring|secret|Morle|Orz Earring|Вернитесь в дом Мазета после событий в лесу, чтобы забрать серьгу вместе с Monster Compendium.
`),
  stage('inferia-city', 'inferia', 'Undine и столица Инферии', 'После знакомства с Мазетом, до отплытия из Port of Inferia.', `
l10|lens|Undine Stream|Дерево перед ручьём|Перед мелководьем сверните к северу под дерево.
l11|lens|Forest of Temptation|Пять статуй|Осмотрите точку строго за средней статуей.
l12|lens|Inferia · Royal Theater|Восточное растение|У входа в театр осмотрите растение справа.
softcake|recipe|Inferia · Royal Theater|Softcake|Осмотрите западное растение у входа в театр.
theater|quest|Inferia · Royal Theater|The Tale of Ultus Veigh|Посмотрите восемь актов. Цены по порядку: 10, 50, 200, 1 000, 5 000, 20 000, 100 000 и 500 000 gald. Начать можно при первом визите. За сценарием вернитесь после встреч с Black Wings.
cream-stew|recipe|Inferia · Hotel|Cream Stew|Осмотрите постамент справа на верхнем этаже гостиницы.
hotel-east|scene|Inferia · Hotel|Гостиница · восточная комната 2F|Переночуйте в восточной комнате второго этажа.
hotel-west|scene|Inferia · Hotel|Гостиница · западная комната 2F|Переночуйте в западной комнате второго этажа.
l13|lens|Inferia Castle|Шкаф после кат-сцены|Когда вернётся управление после событий в соборе и замке, осмотрите шкаф в комнате.
l14|lens|Royal Observatory|Лист у телескопа|На верхнем этаже осмотрите бумагу с южной стороны помещения.
smash-cape|quest|Inferia · Royal Arena|Пропавший меч|После разрешения на посадку поговорите со стариком у арены. Соберите наводки у собора, театра, гостиницы и стойки арены. Вернитесь за Smash Cape. Если пока нет реплик, повторите после возвращения в Инферию.
arena-capital|game|Inferia · Royal Arena|Capital Championship|Пройдите три одиночных раунда столичного турнира за Рида. Награда — 20 000 gald и Potion Set. Если регистрация закрыта, вернитесь позднее.
seafood-stew|recipe|Port of Inferia|Seafood Stew|Осмотрите якорь в западном здании порта.
l15|lens|Port of Inferia|Бочки в порту|Осмотрите бочки на следующем экране к северо-востоку.
`),
  stage('barole', 'inferia', 'Переправа, Бароль и Sylph', 'От первого рейса до получения Aerialboard.', `
calamari|recipe|Port Barole|Calamari|Осмотрите крайний южный ящик снаружи рыбного магазина.
l16|lens|Port Barole|Белый навес|Зайдите под белый навес над ящиками у рыбного магазина.
katrine-ship|quest|Рейс Port Barole → Port of Inferia|Катрин и Пьер · корабль|Из Port Barole возьмите обратный билет первого класса. На корабле идите на северо-восток к событию с парой.|farlos
ship-cabin|secret|Корабль · первый класс|Палуба и каюты первого класса|На обратном рейсе в Barole проверьте каюту, столовую и обе части верхней палубы. Среди находок — White Cloak, Crescent Axe, Chain Mail и Bird Whistle. На палубе есть короткая сценка Фары.
l17|lens|Корабль · первый класс|Вазы в дальней каюте|На рейсе из Port of Inferia в Port Barole осмотрите вазы в последней каюте первого класса.
steak|recipe|Barole|Steak|Войдите в западное здание, поднимитесь на крышу и поговорите с человеком наверху.
math-whiz|game|Barole|Три кучки камней|Победите игрока у магазина снаряжения. За ход берите от одного до трёх камней из одной кучки. Если начинаете с 7–9–7, возьмите один камень из средней кучки. Награда — Math Whiz и Lemon Gel.|farlos
impulsive|scene|Barole|Фара и Рас · Impulsive|На западной лестнице посмотрите сцену с Расом и завершите разговор о 50 000 gald. Проверьте титул Impulsive, пока Рас с вами.|В первое посещение Barole, до ухода Раса после Sylph Cavern.
l18|lens|Barole|Золотые вазы|Осмотрите золотые вазы в северной лавке Metal & Mettle.
katrine-books|quest|Barole|Катрин и Пьер · книжный магазин|Зайдите в здание с вывеской в виде книги. Если сцена не срабатывает, проверьте встречи в Mintche и Morle и рейс первого класса.|farlos
gratin|recipe|Barole|Gratin|Осмотрите высокий шкаф в комнате постоялого двора. Начните готовить блюдо Фарой для конкурса.
tim|quest|Barole|Тим · догнать воришку|Поговорите с Тимом у магазина. Ищите его за палаткой, под навесом лавки, у мебели справа в гостинице и за тканью у продавца похлёбки. В конце поговорите с ним у гостиницы и получите Rune Bottle. Событие открывает позднюю награду Donies Potpourri.|farlos
l19|lens|Sylph Cavern|Угол травяной площадки|В комнате с травяным полом обойдите провал на пути к Assault Dagger. Линза в северо-восточном углу.
sylph-ring|secret|Sylph Cavern|Mental Ring|На травяной площадке пройдите к сундуку напрямую и провалитесь на нижний уступ. После находки вернитесь за сундуком по обходу.
`),
  stage('chambard', 'inferia', 'Шамбар и ущелье Efreet', 'С Aerialboard можно исследовать острова и добраться до Chambard.', `
l20|lens|Карта · юго-запад Инферии|Поляна у края материка|На Aerialboard доберитесь до крайнего юго-запада материка Barole и зайдите на поляну.
aerial-stashes|secret|Карта · Barole|Тайники и торговец|В горах западнее Barole лежат Wind Crystal и Wind Shard. Малый северо-западный остров даёт Savory и Lavender. У реки севернее Barole найдите продавца Strawberry.
l21|lens|Карта · остров северо-западнее Chambard|Поляна с наставником|Линза лежит на северо-западной оконечности большого острова.
attack-front|combat|Карта · остров северо-западнее Chambard · 162:45|Attack Enemies Before You|Поговорите с наставником на поляне с Lens 21.
attack-rear|combat|Карта · центральный остров · 100:100|Attack Enemies Behind You|Найдите наставника на лесной поляне центрального острова рядом с Farlos.
chambard-stashes|secret|Карта · Chambard и острова|Поляны Инферии|Обыщите лес севернее Chambard (Tomato), северо-восточный остров (Pine Gel и Lemon Gel), остров южнее вулкана (Syrup Bottle и Life Bottle), остров южнее выхода из Forest of Temptation (Flare Cape) и островок к северо-востоку от центрального (Kirima). На песчаном полуострове севернее Undine Stream есть лагерная сценка.
carbonara|recipe|Chambard|Carbonara|Осмотрите северную кровать в спальне гостиницы.
l22|lens|Chambard|Фонтан с лошадью|На западном экране города проверьте фонтан со статуей коня.
balloons|game|Chambard|Chamballoon · первые пять раундов|У фонтана примите вызов Balloon Master. Пройдите пять раундов за King of Balloons. Затем поговорите с Айей, чтобы подготовить позднюю награду Hand Fan.
katrine-fashion|quest|Chambard|Катрин и Пьер · ателье|Зайдите в магазин одежды в северо-западной части города.|farlos
pasta-pescatore|recipe|Bistro Chambard|Pasta Pescatore|Осмотрите бутылку вина в западной части бистро. Доведите мастерство Фары до пяти звёзд перед финалом конкурса.
l23|lens|Bistro Chambard|Стулья с красными подушками|Поднимитесь наверх и осмотрите ряд стульев.
cook-omurice|game|Bistro Chambard|Конкурс Фары · Omurice|Нужно пять звёзд у Фары. Выберите Onion, Rice, Lemon, Egg. Награда — Three-Star Chef.
cook-gratin|game|Bistro Chambard|Конкурс Фары · Gratin|Нужно пять звёзд у Фары. Выберите Kirima, Pasta, Egg, Cheese. Награда — Kitchen Star.
l24|lens|Efreet Gorge|Комната с тремя дверями|После боя с Efreet вернитесь к запертым дверям и откройте их с помощью Sorcerer’s Ring.
`),
  stage('farlos', 'inferia', 'Возвращение в Рашеанс и Mt. Farlos', 'После договора с Efreet. Завершите дела Инферии перед первым переходом в Селестию.', `
katrine-dojo|quest|Regulus Dojo|Катрин и Пьер · додзё|После Efreet зайдите в додзё для шестой встречи. Перед Mt. Farlos проверьте весь маршрут: Mintche, Morle, рейс Barole → Inferia, Barole, Chambard, Regulus Dojo.|farlos
raft|game|Rasheans River Pier|Сплав на время|Вернитесь на пристань и закончите за время меньше 1:06. Титул — Master Coxswain.
crash-site|scene|Rasheans Forest|Место падения корабля|Вернитесь на поляну, где нашли Мереди, чтобы увидеть дополнительную сцену.
l25|lens|Rasheans Forest|Левый обломок|Осмотрите левую часть обломков на поляне падения.
l26|lens|Farlos Sanctuary|Шкаф в спальне|В северо-западной комнате святилища отдохните, посмотрите сцену и осмотрите крайний западный шкаф.
l27|lens|Mt. Farlos|За точкой сохранения|Проверьте пространство за Load Point у вершины.
`),
  stage('imen', 'celestia', 'Прибытие в Селестию и Имен', 'От Cape Fortress до первого рейса Craymel Express.', `
l28|lens|Cape Fortress|Восточный тупик|У входной двери идите в тупик на восток.
imen-shop|collection|Imen|Ассортимент оружейника|Купите новые предметы при первом посещении. В Remastered после событий в Имене часть ассортимента можно докупить у местного торговца.
imen-lotte|scene|Imen|Встреча с Лотте|Зайдите к юго-востоку от магазина снаряжения после прибытия в город.
eterpoke-dance|game|Imen|Eterpoke 2 · Танец Мереди|Получите Eterpoke 2 (エタポケ2) после разговоров с Бонзом и Лотте. Наберите 1 000 очков на PocketStation и покажите результат Бонзу у помпы за Technical Ring.|Для титула Мереди покажите результат до разрушения Imen.|PS1-JP
meredy-ribbon|scene|Imen|Комната Мереди|Наутро осмотрите северо-западную дверь в доме Мереди и полку за ней. Заберите Striped Ribbon.
l29|lens|Imen|Стеклянный стол|Осмотрите стеклянный стол в главной комнате дома Мереди.
tuskan-rice|recipe|Imen|Tuskan Rice|Осмотрите робота в главной комнате дома Мереди.|Заберите в первый визит, до возвращения в разрушенный Imen.
disheveled|scene|Imen · библиотека|Кил · Disheveled|Наутро идите к библиотеке и сначала поговорите с Бонзом снаружи. Разговор приносит Килу титул Disheveled.|После ночёвки в доме Мереди, до разговора с ней в библиотеке и воссоединения группы.
fresh-fruit-pudding|recipe|Imen · Library|Fresh Fruit Pudding|После встречи с Килом осмотрите открытую книгу в верхней левой части библиотеки. Её также можно проверить, когда вернётесь за Ticket Puncher.
train-mail|game|Imen Station → Luishka Station|Craymel Express · доставка почты|Трижды остановитесь на всех четырёх станциях маршрута. На полной скорости начните резко тормозить при реплике Кила о торможении. Награда Мереди — Choo-choo Girl.
`),
  stage('gnome', 'celestia', 'Луишка, Gnome и корабль Чат', 'От прибытия на Luishka Station до получения Van Eltia.', `
tofu|recipe|Luishka Village Ruins|Tofu|После сцен поднимитесь по лестнице, войдите в дом и осмотрите зелёный ящик.
borscht|recipe|Luishka Village Ruins|Borscht|На выходе из руин осмотрите деревянный ящик к западу от тропы.
train-toughhorn|collection|Luishka Station → Gnome’s Mine|Записать Toughhorn|В вагонетке дайте одному врагу догнать состав, чтобы открыть бой и запись. Этот монстр также попадается в самой шахте.
train-bombs|game|Luishka Station → Gnome’s Mine|Craymel Express · вагонетка|На повторной поездке наберите 20 000 очков, отбиваясь взрывчаткой. Награда — Train Bombardier.
vase|collection|Gnome’s Mine|Сокровище · Colrain’s Vase|Возьмите Shovel из шкафа с инструментами. В нижней части шахты раскопайте отверстие в стене рядом с Pine Gel. Для сценки №243 в лагере вернитесь за вазой после неё.
l30|lens|Gnome’s Mine|Деревня гномов|Проверьте юго-западный угол деревни. У здешнего продавца заодно можно купить Purple Soti.
honeysweet-ramen|recipe|Chat’s Hut|Honeysweet Ramen|После ночёвки вернитесь в комнату с диванами и осмотрите настенные часы.
chat-ducks|secret|Chat’s Hut|Испытания в подвале Чат|На этажах B8–B1 проверяйте боковые комнаты с Toy Duck и сундуками. На B2 поверните картины Stahn, Philia и Rutee соответственно 6, 4 и 2 раза, чтобы открыть путь к Emerald Ring.
l31|lens|Chat’s Hut · B4|Южный ящик|Из комнаты сохранения идите по юго-западному коридору в дальнюю комнату. Проверьте южный ящик.
l32|lens|Chat’s Hut · B1|Ящик с камнями|В конце северо-восточного коридора сдвиньте бочки и проверьте восточный ящик.
van-eltia|collection|Chat’s Hut|Сокровище · Van Eltia|После боя с Guardian согласитесь вступить в команду Чат. Корабль автоматически засчитывается в семь сокровищ Селестии.
l33|lens|Van Eltia|Машинное отделение|Осмотрите пространство за двигателем, рядом с которым стоит Чат.
`),
  stage('celsius', 'celestia', 'Перути и договор с Celsius', 'После первой швартовки в Peruti и возвращения с горы.', `
spicy-icy-shrimp|recipe|Peruti|Spicy Icy Shrimp|Осмотрите горшок справа в продуктовом магазине.|Соберите до победы над Celsius, пока город замёрзший.
astringent-sushi|recipe|Peruti|Astringent Sushi|Осмотрите снеговика во второй комнате на верхнем этаже гостиницы.|Соберите до победы над Celsius, пока город замёрзший.
l34|lens|Mt. Celsius|Снег под уступом|После сосулек и Silver Cloak подойдите к нижнему краю тропы, упадите и осмотрите снег.
hot-cold-noodles|recipe|Peruti|Hot ’n’ Cold Noodles|После возвращения с горы осмотрите южную статую на западном экране города.
l35|lens|Peruti|За фиолетовым прилавком|Зайдите за прилавок на западе города после событий с Celsius.
l36|lens|Peruti|Ящик с крабами|Осмотрите ящик снаружи открывшейся рыбной лавки.
circling-celestia|game|Peruti · причал|Гонка Van Eltia|После оттепели поговорите с Махом и пройдите контрольные точки за время меньше 2:32. Награда Чат — Seaworthy Navigator.
lesitia-peruti|quest|Peruti|Лесития · порт|Поговорите с художницей рядом с Van Eltia. Для цепочки держите Макса вне группы до разговора в Jini.
l37|lens|Imen|Витрина оружейника|После боя с Hyades вернитесь в город и осмотрите витрину магазина оружия.
imen-ring|secret|Imen|Technical Ring|После разорения города проверьте водяную помпу рядом с библиотекой.|||PS1-JP
`),
  stage('tinnsia', 'celestia', 'Тиннсия, Volt и замок Балир', 'Первая встреча с Максом, поход за Volt и возвращение из Balir Castle.', `
sushi-race|game|Tinnsia|Суши против Kongman|В суши-ресторане превзойдите 4 300 очков. Берите дорогие тарелки и пейте чай, когда Рид начинает замедляться. Награда — Speed-Eating Champion.
lesitia-tinnsia|quest|Tinnsia|Лесития · статуя гнома|Найдите художницу рядом со статуей гнома к северо-востоку от суши-ресторана.
l38|lens|Tinnsia|Статуя гнома|Осмотрите саму статую у места встречи с Леситией.
irene30|collection|Tinnsia · Item Shop|30 Lens · Celesti Cape|Обратитесь к Ирен за первой наградой за линзы.
crispy-rice|recipe|Tinnsia|Crispy Rice Sandwich|В здании к юго-востоку от лестницы у магазина предметов осмотрите западную статую.
fruit-parfait|recipe|Tinnsia|Fruit Parfait|Осмотрите статую птицы в западной части гостиницы.
l39|lens|Tinnsia · Shileska Hideout|Кабинет Макса|После присоединения Макса снова зайдите в его кабинет и обыщите комнату.
tinnsia-women|scene|Tinnsia · Hotel|Три ночёвки · Фара, Мереди и Чат|Соберите всех троих и проведите в гостинице три ночи, чтобы увидеть три разных эпизода.
tinnsia-men|scene|Tinnsia · Hotel|Три ночёвки · Рид, Кил и Макс|Проведите три ночи со всеми троими в команде. При полном составе обе гостиничные цепочки идут параллельно.
toss-hammer|combat|Селестия · цепь островов на юго-востоке|Чат · Toss Hammer|После присоединения Макса верните Чат в группу и осмотрите монумент на острове по дороге в Ruins of Volt. В Remastered на карте есть маркер события.
l40|lens|Ruins of Volt|Каменная табличка|Перейдите через электрические барьеры, прочитайте табличку и осмотрите её ещё раз.
volt-rooms|secret|Ruins of Volt|Побочные двери Volt|На панели из шести кнопок откройте синюю дверь сочетанием северо-запад, юг, восток. Белая дверь открывается сочетанием запад, юго-восток, север.
l41|lens|Balir Castle|Бочка у причала|Осмотрите северо-западную бочку на причале.
l42|lens|Balir Castle|Зал за красным шаром|Выстрелите Sorcerer’s Ring в красный шар, зайдите в открывшуюся дверь и возьмите линзу в конце прохода.
lesitia-cape|quest|Cape Fortress|Лесития · крепость|Вернитесь к первой локации Селестии после похода в Balir Castle. Поговорите с художницей без Макса в группе.
lesitia-luishka|quest|Luishka Village Ruins|Лесития · руины|После сюжетной сцены покиньте руины и войдите снова. Поговорите с Леситией без Макса.
plasma-cannon|quest|Tinnsia · Shileska Hideout|Макс · Plasma Cannon|Внесите 40 000 gald двумя платежами по 20 000 у техника возле пушки. Все пять этапов стоят суммарно 640 000 gald.
air-blade|combat|Peruti|Макс · Air Blade|В группе с Максом осмотрите розового Miacis у причала Van Eltia.
`),
  stage('aifish', 'celestia', 'Испытание Сейферта и Aifish', 'От Temple of Seyfert до запуска подлодки в убежище Айфрида.', `
l43|lens|Temple of Seyfert|Южная стеклянная сфера|Проверьте крайнюю южную стеклянную сферу перед входом на испытание.
l44|lens|Aifread’s Hidden Hideout · 204:98|Ящики у Flame Sword|После получения GPS зайдите в убежище и осмотрите ящики возле первого сундука.
lamia|collection|Aifread’s Hidden Hideout · 204:98|Lamia в настольной игре|Хотя бы раз встретьте Lamia в случайном бою с клетки поля. Держите отдельное сохранение перед мини-игрой, чтобы иметь возможность повторить заход.|До завершения первой игры на поле. Это уникальная запись справочника.
l45|lens|Aifread’s Hidden Hideout · 204:98|Якорь после игры|В конце поля осмотрите якорь на стене.
l46|lens|Van Eltia · убежище Айфрида|Бочка на корабле|После сцен в убежище поднимитесь на корабль и осмотрите бочку на верхнем уровне.
l47|lens|Van Eltia · убежище Айфрида|Подлодка Чат|Спуститесь вслед за Чат и осмотрите саму подлодку.
`),
  stage('jini', 'celestia', 'Джини и подводная Селестия', 'На Aifish можно добраться до Jini и Shadow Cavern.', `
jini-access|secret|Jini · под водой 35:15|Ночной город и карта моря|Найдите Jini на Aifish. Переночуйте в гостинице, чтобы открыть ночные заведения. У NPC в доме рядом с гостиницей можно купить Celesea Map за 10 000 gald.
l48|lens|Jini · Casino|Южный автомат|Осмотрите игровой автомат с южной стороны казино.
hot-pot|recipe|Jini · Casino|Hot Pot|Осмотрите самый северный игровой автомат.
whis-win|game|Jini · Casino|WHIS · победа|Выиграйте турнир карточной игры за титул Play Hard и jini.
whis-score|game|Jini · Casino|WHIS · WHIS Whiz|Накапливайте очки в турнирных матчах до получения титула WHIS Whiz.
red-hot-curry|recipe|Jini · Library|Red-Hot Curry|Осмотрите лягушку в библиотеке наверху лестницы.
l49|lens|Jini · Dance Hall|Обогреватель|Осмотрите обогреватель внутри танцевального зала.
dancing|game|Jini · Dance Hall|Танец Мереди|Держитесь в движущемся световом круге и наберите 8.00 балла. Награды — Dancing Queen и Technical Ring.
star-dancer|game|Jini · Dance Hall|Парный танец|В оригинале PS1 откройте парный режим танцев с двумя контроллерами и получите Star Dancer.||PS1
spicy-taters|recipe|Jini · Auction House|Spicy Taters|Осмотрите картину между диванами в северо-западной части аукциона.
l50|lens|Jini · Auction House|Жёлтая книга|Осмотрите книгу с восточной стороны зала аукциона.
auction|game|Jini · Auction House|Auction Magnate|Выставляйте предметы, ночуйте и проверяйте ставки. Доведите выручку до 100 000 jini. Ogre Sword из Tinnsia подходит для начала торгов.
resume-ring|collection|Jini · Auction House|Сокровище · Resume Ring|Купите кольцо за 50 000 jini через обмен в аукционном доме. Если отслеживаете сценки, сначала посмотрите №241 после открытия Shizel Castle.
auction-stock|collection|Jini · Auction House|Редкости аукциона|Для Collector’s Book проверьте Angel Bracelet, Crystal Dagger, Hero Cane, Magical Ribbon, Mjolnir, Rare Helm, Reflex и Light Crystal.
shadow|combat|Shadow Cavern · под водой 5:11|Большой крамель Shadow|В подводной пещере очистите боковые пути от светящихся врагов и победите Shadow с двумя Empty Doll в центральной комнате.
l51|lens|Shadow Cavern|Юго-западное ответвление|Сверните от точки сохранения на юго-запад. Линза находится за одним из светящихся врагов.
irene50|collection|Tinnsia · Item Shop|50 Lens · Krona Symbol|Покажите Ирен 50 линз.
aqua-spiral|combat|Tinnsia|Макс · Aqua Spiral|После Shadow подойдите с Максом к розовому Miacis у статуи гнома.
ticket-puncher|quest|Luishka Station → Imen|Пропавший компостер|Поговорите с верхним проводником в Luishka и проводником в Imen. В библиотеке нажмите варианты 1, 1, 3, 1, 3, 2. Отдайте Ticket Puncher в Luishka за Sephira.
charge|combat|Карта Селестии · 82:38|Charge|На суше найдите скрытое место с наставником.
pile-on|combat|Карта Селестии · 132:118|Pile On the Pain|На суше поговорите с наставником на скрытой поляне.
l52|lens|Карта Селестии · 60:126|Скрытая поляна|Проверьте точку на суше.
celestia-stashes|secret|Карта Селестии|Тайники по GPS|На суше: 15:10 Shrimp, 72:48 Amango, 52:153 Snow Crystal и Shard, 227:162 Rune Bottle, 228:121 Miracle Charm, 217:70 красные травы, 203:76 Volt Crystal и Shard, 177:31 gald, 187:14 Thunder Cape.
`),
  stage('inversion', 'return', 'Инверсия и возвращение в Инферию', 'После запуска Inversion Dome. Доступны подводные убежища и повторные визиты.', `
l53|lens|Aifread’s Platform · 98:92|Центральное устройство|Осмотрите устройство в северной части помещения.
black-jini|quest|Jini · Inn|Black Wings · первая встреча|После открытия перехода между мирами зайдите в гостиницу Jini и посмотрите разговор троицы.
celestia-hideouts|secret|Селестия · под водой|Пять убежищ Айфрида|При поиске Silver Cage обыщите боковые комнаты убежищ 56:112, 153:164, 167:112, 228:41 и 3:151. За S.D. в первое убежище вернитесь после Valkyrie.
inferia-hideout-one|secret|Инферия · под водой 76:123|Убежище I|Заберите содержимое тайника, включая Diamond Armlet и Holy Cloak.
ice-hammer|combat|Инферия · под водой 119:122|Убежище II · Ice Hammer|Обыщите убежище и выучите Ice Hammer для Чат.
inferia-hideout-three|secret|Инферия · под водой 142:1|Убежище III|Обыщите тайник за Ninja Sword и остальными сокровищами.
l54|lens|Инферия · под водой 142:1|Растение у моста|Проверьте растение к юго-западу от моста в убежище III.
inferia-hideout-four|secret|Инферия · под водой 226:130|Убежище IV|Заберите содержимое тайника, включая Elixir и Rune Bottle.
aifread-tomb|secret|Aifread’s Tomb · 88:64|Sphere of Light|Координаты даёт статуя в Remodeling Dock. В гробнице соберите бороду, шляпу и одежду Айфрида и наденьте их на статую. Для прохода к одежде заморозьте стража и поставьте Фару или Мереди первой в строю.
l55|lens|Aifread’s Tomb · 88:64|Деревянный ящик|В юго-западном крыле от зала со статуями ищите ящик у пути к Aifread’s Beard, на ответвлении от Red Savory.
quiz-medium|game|Mintche University|Промежуточный экзамен|На 3F войдите во вторую дверь. Награда Риду — Tales Scholar и Miracle Gel.
quiz-hard|game|Mintche University|Продвинутый экзамен|На 3F сдайте старший экзамен. Награды — Teller of All Tales и Combo Command.
pro-bowler|game|Mintche|Craymel Ball · повторный матч|После возвращения в Инферию выиграйте все три раунда. Награда — Pro Bowler и Crib Sheet.
dr-mintche|scene|Mintche University|Доктор Минче|Зайдите во вторую учебную комнату университета после возвращения из Селестии. Кил получает Dr. Mintche и продукты.
tim-perfume|quest|Barole|Тим · Donies Potpourri|Дважды поговорите с Тимом в магазине предметов после возвращения. Предмет выдаётся, если погоня в Barole была завершена до первого перехода.|Зависит от раннего этапа «Тим · догнать воришку».
hotel-east-three|scene|Inferia · Hotel|Гостиница · восточная комната 3F|После перехода между мирами переночуйте здесь, чтобы увидеть начало страшной истории.
hotel-west-three|scene|Inferia · Hotel|Гостиница · западная комната 3F|Смените комнату на западную, чтобы увидеть продолжение.
black-efreet|quest|Efreet Gorge|Black Wings · ущелье|После встречи в Jini найдите троицу в средней части Efreet Gorge.
black-sylph|quest|Sylph Cavern|Black Wings · вход в пещеру|Загляните к посту охраны у входа.
black-forest|quest|Forest of Temptation|Black Wings · площадь статуй|Посмотрите встречу на площади со статуями.
black-theater|quest|Inferia · Royal Theater|Ultus Script|После встреч с Black Wings и восьми актов вернитесь в театр во время антракта. Посмотрите заключительную сцену и осмотрите подмостки.
elder-start|quest|Rasheans|Лекарство старейшины · начать|Поговорите со старейшиной о больной спине, затем с человеком, который знает рецепт. Понадобятся Firewood Bug, Goat Horn и 15 Kirima для похода к источникам.
firewood-bug|quest|Nostos Cave|Firewood Bug|После начала цепочки старейшины отдохните в лагере в пещере.
goat-horn|quest|Mt. Farlos|Goat Horn|Побеждайте Caprihorn, пока не получите рог для лекарства.
chat-quiz|quest|Aifread’s Hidden Hideout · 204:98|Чат · Eternal Throw|С Чат в группе прочитайте приглашение в её доме, затем вернитесь к настольной игре Айфрида. Варианты ответов: 5, 6, 4, 4, 6, 3, 4, 1, 5, 6.
pow-revenge|combat|Селестия · 120:128|Чат · Pow Hammer Revenge|После перехода между мирами с Чат осмотрите монумент у её дома, затем найдите настоящий монумент по GPS.
snow-tomato|quest|Mt. Celsius|Snow Tomato|Вернитесь к площадке боя с Celsius после открытия перехода между мирами. Возьмите ингредиент для третьего конкурса.
cook-pasta|game|Bistro Chambard|Конкурс Фары · Pasta Pescatore|Пять звёзд у Фары. Выберите Shrimp, Snow Tomato, Pasta, Squid. Награда — Warrior Chef.
balloons-advanced|game|Chambard|Chamballoon · второй набор|Лопните шарики в пяти новых раундах за Step Ring. Поговорите с Айей за Hand Fan.
siren|combat|Sunken Ship · под водой 34:3|Затонувший корабль и Siren|Найдите Bulkhead Key и Pump Room Key, откачайте воду. Заберите Twinkle Flute, Insea Map и Vorpal Sword. Победите Siren и соберите четыре мешка gald.
maxwell|combat|Farlos Sanctuary|Большой крамель Maxwell|Осмотрите статую в главном зале, чтобы открыть тайный ход. Заберите Golden Helm и Spirit Robe по дороге и победите Maxwell.
`),
  stage('ribavius', 'return', 'Испытания Сейферта и Regulus Knoll', 'От Seyfert Garden до доставки Ribavius Crystals и открытия пути в Shizel Castle.', `
rage-laser|combat|Cape Fortress / Cape Observatory|Макс · Rage Laser|Когда сюжет направит в Seyfert Observatory, вернитесь в Селестию. С Максом в группе проверьте Miacis у Cape Fortress.
grand-magnum|quest|Tinnsia · Shileska Hideout|Макс · Grand Magnum|После возвращения группы в убежище доведите взносы технику до 80 000 gald.
hotel-four|scene|Inferia · Hotel|Гостиница · комната 4F|После второго визита в Seyfert Observatory вернитесь и переночуйте в комнате четвёртого этажа.
lesitia-finish|quest|Jini · ночь|Лесития · Canceler|После Regulus Knoll ночью найдите художницу недалеко от библиотеки и аукциона. В группе по-прежнему должен отсутствовать Макс. Награда — Canceler.
dark-laser|combat|Luishka Village Ruins|Макс · Dark Laser|Верните Макса в группу и проверьте северо-восточные обломки на втором экране руин.
last-fencer|quest|Balir Castle → Imen|Last Fencer|После доставки Ribavius порекомендуйте оружейника Сагуру Зосимосу. Поговорите с Сагурой в Имене, пять раз выйдите на карту и вернитесь. Заберите меч в оружейной лавке.
impulse-cannon|quest|Tinnsia · Shileska Hideout|Макс · Impulse Cannon|После возвращения в Инферию и продвижения по сюжету доведите общий взнос технику до 160 000 gald.
photon-ray|quest|Tinnsia · Shileska Hideout|Макс · Photon Ray|После Regulus Knoll доведите суммарные вложения до 320 000 gald.
`),
  stage('shizel', 'end', 'Замок Шизел и полёт Aibird', 'После входа в Shizel Castle можно забрать вторую сферу и вернуться к побочным делам.', `
fleet-footed|collection|Shizel Castle|Fleet-Footed|Войдите в замок менее чем за 20 часов по игровому таймеру. Удобно выполнить в NG+ со средствами ускорения.|Проверка при первом входе в Shizel Castle.
lightning-quick|collection|Shizel Castle|Lightning Quick|К моменту входа держите среднюю длительность боя меньше 15 секунд.|Проверка при первом входе в Shizel Castle.
darkness|secret|Shizel Castle|Sphere of Darkness|У развилки с Mystic Sword поднимитесь на лифте. Сфера находится в конце верхней ветки.
sekundes|combat|Shizel Castle|Sekundes и Derris Emblem|Получив Sekundes как крамеля, вернитесь в его комнату и примите необязательный бой. На Normal при половине HP босса попробуйте Indignation Мереди.
aibird|secret|Remodeling Dock|Воздушный корабль Aibird|Принесите Sphere of Light и Sphere of Darkness в док пролива между мирами. За открытие полёта Чат получит My Heart Belongs to the Sea.
mega-launcher|quest|Tinnsia · Shileska Hideout|Макс · Mega Launcher|После открытия Shizel Castle доведите суммарные вложения технику до 640 000 gald.
elemental-master|combat|Jini · Dance Hall|Макс · Elemental Master|В конце сюжета зайдите с Максом в ночной Jini к танцевальному залу.
katrine-finale|quest|Inferia · Royal Observatory|Катрин и Пьер · финал|После возвращения из Селестии проверьте второй этаж обсерватории. За всю цепочку Фара получит Cupid.|Доступно только после всех шести ранних встреч до Mt. Farlos.
gold-choker|secret|Inferia Castle|Gold Choker|Проверьте полку на западной стороне комнаты принцессы, наверху лестницы.
button|secret|Chambard|Button|Зайдите в примерочную магазина одежды и осмотрите её.
hot-springs|scene|Craymel Hot Springs · 208:108|Горячие источники и Para Ball|На Aibird найдите поляну между горами. Заплатите 600 gald за посещение и посмотрите сцену с Чат, чтобы выучить Para Ball.
l56|lens|Craymel Hot Springs · 208:108|Парящая бочка|У источников проверьте бочку, над которой виден пар.
l57|lens|Craymel Hot Springs · 208:108|Швабра в дальней комнате|Зайдите внутрь источников и осмотрите швабру в заднем помещении.
l58|lens|Карта Инферии · 160:130|Поляна для Aibird|Приземлитесь на скрытой поляне и обыщите её.
elder-finish|quest|Hot Springs → Rasheans|Лекарство старейшины · Wind Bell|Посетите источники с 15 Kirima и получите Dried Peels. Вместе с Firewood Bug и Goat Horn отнесите их знатоку в Rasheans, затем отдайте средство старейшине.
katz|collection|Katz Village · 120:110|Сокровище · деревня Katz|На Aibird найдите деревню Селестии. Посмотрите сцену при первом входе, затем зайдите ещё раз, чтобы обыскать дома.
l59|lens|Katz Village|Синий домик|Осмотрите кувшины внутри синего домика.
l60|lens|Katz Village|Розовый домик|Осмотрите овощи внутри розового домика.
irene60|collection|Tinnsia · Item Shop|60 Lens · Lens Hunter|Когда соберёте все 60 линз, поговорите с Ирен за финальной наградой и титулом Рида.
bush-baby|collection|Luishka Village Ruins|Сокровище · Bush Baby|В дальнем разрушенном доме дважды осмотрите мягкую игрушку. Если события пока нет, посмотрите соответствующую лагерную сценку о сокровищах в Remastered.
deck-brush|collection|Chat’s Hut → Van Eltia|Сокровище · Deck Brush|Осмотрите портрет и вазу в доме Чат, спуститесь на Van Eltia и проверьте цилиндр на северо-западе. Если события пока нет, посмотрите лагерную сценку о сокровищах в Remastered.
ship-remodel|quest|Tinnsia / Port of Inferia|Четыре комнаты Van Eltia|Закажите четыре перестройки у корабельщика Tinnsia и Angler в порту Инферии. Особые варианты — Warp Station за 1 800 000 и Recreation Room за 800 000 gald. Титул Чат — Every Plank in Its Place.
ocean-offensive|game|Van Eltia · Recreation Room|Ocean Offensive|В игровой комнате пройдите морской симулятор. Для запаса по очкам цельтесь на 12 000. Награда — Sovereign of the Seas.
`),
  stage('endgame', 'end', 'Арена, Valkyrie и лабиринт', 'Поздние испытания перед финальным боем и задачи для нового прохождения.', `
arena-national|game|Inferia · Royal Arena|National Championship|После Capital Championship выиграйте три раунда национального турнира. Награда — 30 000 gald и Gel Set.
arena-world|game|Inferia · Royal Arena|World Championship|Выиграйте три раунда мирового турнира. В последнем бою ждёт Red Dragon. Награда — 50 000 gald и Deluxe Gel Set.
arena-cress|combat|Inferia · Royal Arena|Cress · Eternal Sword|После мирового турнира победите приглашённого мечника. Награды — Eternal Sword, Cress’s Bandana и Certified Protagonist. В Remastered бой можно повторить.
arena-arche|combat|Inferia · Royal Arena|Arche на Hard|Выставьте Hard или выше перед особым боем. Arche присоединится к Cress. Возьмите её ленту и проверьте запись. В старой версии безопаснее сразу проходить особый бой на Hard.|В PS1/PSP подготовьте сложность до первого особого боя. В Remastered есть повтор.
valkyrie|combat|Tower of Radiance · Инферия 107:23|Башня света и Valkyrie|Пройдите семь этажей головоломок с кольцами и победите Valkyrie в одиночку за Рида. Заберите ключ к S.D. и сокровища башни.
sd|collection|Селестия · под водой 56:112|Сокровище · S.D.|После Valkyrie вернитесь в подводное убежище I. Проверьте титул Intrepid Explorer, когда будут все семь сокровищ.
nereid|combat|Барьер Орбус · северо-восток от Shizel Castle|Nereid’s Labyrinth|Подготовьте пять бойцов для одиночных этажей. На шестом сражайтесь всей группой за Hyper Gauntlet.
labyrinth-loot|collection|Nereid’s Labyrinth|Снаряжение пяти этажей|1F: Gungnir и Persha Boots. 2F: Star Circlet и Mystic Symbol. 3F: Star Helm и Blue Shield. 4F: Star Cloak и Star Bracelet. 5F: Gaia Cleaver и Reviverser.
hero-set|collection|Ruins of Volt → Farlos → Tower → Labyrinth|Комплект легендарного героя|Наденьте Риду одновременно Excalibur, Golden Armor, Golden Helm, Blue Shield, Jet Boots и Hyper Gauntlet. Щит лежит на третьем этаже лабиринта, перчатка выдаётся за Nereid.
auroras|combat|Shizel Castle|Все три Aurora Artes|После сюжетных Aurora Wall и Aurora Wave откройте Aurora Sword при финальном столкновении. Проверьте все три техники Рида.
craymel-all|collection|Craymel Cages|Десять больших крамелей|Проверьте Undine, Sylph, Efreet, Gnome, Celsius, Volt, Rem, Shadow, Maxwell и Sekundes. Для титула Мереди создайте все доступные заклинания через Fringe.
full-items|collection|Collector’s Book|Curator|Сверьте итог справочника с подробным маршрутом. Проверьте товары аукциона, предметы первого класса, награды мини-игр, редкие превращения Rune Bottle и добычу лабиринта.
full-monsters|collection|Monster Compendium|Connoisseur of Creatures|Проверьте бои на арене, Lamia в убежище Айфрида, врагов подводных зон и лабиринта, дневные и ночные встречи, а затем формы финального босса.
all-artes|collection|Меню техник|Боевые титулы всех героев|Доведите до конца изучение навыков Рида, Фары, Чат и Макса. Проверьте скрытые техники, сюжетные Aurora и формулы Fringe для Кила и Мереди.
fruit-sandwich|recipe|Меню готовки|Fruit Sandwich|Один повар осваивает Sandwiches, Softcake и Fresh Fruit Pudding до максимума. После этого приготовьте ещё одно блюдо тем же поваром.
nutrition-drink|recipe|Меню готовки|Nutrition Drink|Освойте одним поваром Steak, Fruit Juice и Garden Salad, затем приготовьте этим поваром ещё раз.
power-noodles|recipe|Меню готовки|Power Noodles|Освойте одним поваром Hamburger, Honeysweet Ramen и Crispy Rice Sandwich, затем приготовьте ещё раз.
master-seafood|recipe|Меню готовки|Мастер-рецепт · Seafood Stew|Освойте одним поваром Hearty Stew, портовый Seafood Stew (Fish Stew в старых версиях) и Hot Pot, затем приготовьте ещё раз.
potato-casserole|recipe|Меню готовки|Potato Casserole|Освойте одним поваром Spicy Taters, Omurice, Gratin и Carbonara, затем приготовьте ещё раз.
mabo-curry|recipe|Меню готовки|Mabo Curry|Освойте одним поваром Tuskan Rice, Tofu, Red-Hot Curry и Fruit Parfait, затем приготовьте ещё раз.
spicy-soup|recipe|Меню готовки|Spicy Soup|Освойте одним поваром Borscht, Hot ’n’ Cold Noodles и Pasta Pescatore, затем приготовьте ещё раз.
tuna-paella|recipe|Меню готовки|Tuna Paella|Освойте одним поваром Calamari, Spicy Icy Shrimp и Astringent Sushi, затем приготовьте ещё раз.
all-cooks|collection|Меню готовки|Кулинарные титулы шести героев|Освойте все 36 рецептов по отдельности каждым героем, чтобы открыть его кулинарный титул.
bard|collection|Лагерь и карта мира|The Bard · 200 разговоров|Для трофея запускайте разговоры в мире через лагерь и подсказки. Подробные маршруты есть в источниках.||Remastered
battle-titles|collection|Меню статуса|Уровни и боевые рекорды|Доведите героев до 99 уровня. Закройте 100 ударов в одном комбо, победу быстрее секунды, 10 млн gald и 100 повторов боя в Remastered.
extreme-clear|combat|Shizel Castle|Финал на Extreme или выше|Для достижения Remastered выставьте нужную сложность перед последним боем и победите.||Remastered
new-game-plus|collection|Главное меню|New Game+ и Unknown|Загрузите сохранение после финала. В актуальном Remastered можно выбрать перенос линз, рецептов, справочников, титулов и других данных. На новом круге можно добрать ранние события и пройти маршрут на время.||Remastered
`),
];
