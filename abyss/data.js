export const categories = {
  quest: 'Задание',
  scene: 'Дополнительная сцена',
  arte: 'Приём',
  item: 'Коллекция и предметы',
  recipe: 'Рецепт',
  boss: 'Босс',
  game: 'Мини-игра',
  title: 'Титул',
  misc: 'Магазин и секрет',
  skit: 'Скит'
};

export const sources = {
  bundle: { name: 'Хронология BundleB', url: 'https://gamefaqs.gamespot.com/3ds/609541-tales-of-the-abyss/faqs/67607' },
  gray: { name: 'Прохождение GrayFox', url: 'https://www.abyssalchronicles.com/guides/totaguidegrayfox.php' },
  omote: { name: 'Чекпоинты и сайдквесты 表裏一体', url: 'https://omoteura.com/toa/subevent.html' },
  items: { name: 'Collector’s Book и добыча', url: 'https://gamefaqs.gamespot.com/ps2/929343-tales-of-the-abyss/faqs/48849' },
  itemTables: { name: '表裏一体 · таблицы Collector’s Book', url: 'https://omoteura.com/toa/#:~:text=コレクターブック' },
  manual: { name: 'Руководство PS2 · Library и Magic Lens', url: 'https://www.videogamemanual.com/PS2/Tales%20of%20the%20Abyss%20%28USA%29.pdf#page=35' },
  cores: { name: 'Capacity Cores и AD Skills', url: 'https://gamefaqs.gamespot.com/ps2/929343-tales-of-the-abyss/faqs/40811' },
  skits: { name: 'Указатель скитов PS2', url: 'https://gamefaqs.gamespot.com/ps2/929343-tales-of-the-abyss/faqs/45991' },
  skitIndex: { name: 'Скиты по номерам просмотрщика', url: 'https://omoteura.com/toa/chat.html' },
  skitViewer: { name: '表裏一体 · просмотрщик в New Game+', url: 'https://omoteura.com/toa/clear_bonus.html#:~:text=チャット閲覧' },
  din: { name: 'Рецепты мастерской Дина', url: 'https://gamefaqs.gamespot.com/ps2/929343-tales-of-the-abyss/faqs/45708/dins-shop-guide' },
  economy: { name: 'Town Link и цены по городам', url: 'https://gamefaqs.gamespot.com/ps2/929343-tales-of-the-abyss/faqs/42107' },
  cooking: { name: 'swordsmanoftime · все 20 рецептов', url: 'https://gamefaqs.gamespot.com/ps2/929343-tales-of-the-abyss/faqs/79101' },
  cooking3ds: { name: 'DQFF · рецепты Nintendo 3DS', url: 'https://dqff.sakura.ne.jp/toa-3ds/item/food.html' },
  searchMap: { name: 'Cyllya · карта точек поиска', url: 'https://gamefaqs.gamespot.com/ps2/929343-tales-of-the-abyss/map/3554-world-map' },
  searchGrid: { name: 'Path Shower · координаты точек поиска', url: 'https://pathshower.wordpress.com/toa/sidequests/#:~:text=12.%20Search%20Points' },
};

function chapter(id, title, note, rows) {
  const entries = rows.trim().split('\n').map(line => {
    const [entryId, category, title, location, description, deadline = '', flags = '', source = ''] = line.split('|');
    const tags = flags.split(',');
    return { id: entryId, category, title, location, description, deadline, source,
      missable: Boolean(deadline) || tags.includes('miss'), ng: tags.includes('ng'),
      version: tags.find(tag => tag === 'ps2' || tag === '3ds') };
  });
  return { id, title, note, entries };
}

export const chapters = [
  chapter('engeve', 'Пролог и Engeve', 'Поместье Fabre, Tataroo Valley и первая дорога в Cheagle Woods.', `
rice-ball|recipe|Rice Ball|Меню готовки|Сверьте первый рецепт после сюжетного открытия готовки. Rice Ball выдаётся автоматически.|||cooking
pro001|scene|Обучение с Ваном|Fabre Manor|Поговорите с Ваном в тренировочном дворе и пройдите доступные упражнения. Следите за подсказками к скитам в прологе.|До ухода из поместья в Tataroo Valley.||gray
scn001|scene|Первые скиты в Tataroo и Engeve|Tataroo Valley · Engeve|Останавливайтесь после сюжетных сцен и при входе в новые районы, чтобы открывать подсказки к скитам. В Engeve задержитесь ради Impressions of Engeve.|Смотрите при появлении подсказки. Часть сцен привязана к первому визиту.||skits
mcf01|recipe|Pasta / Spaghetti|Engeve|В доме у западного входа поговорите с женщиной у плиты. Возьмите мисо у жительницы дома с водяным колесом и принесите обратно.|Сделайте при первом посещении. GrayFox указывает вход в Akzeriuth как предел.||gray
cbk01|quest|Collector’s Book и Secret Box|Engeve · Cheagle Woods|После ночёвки поговорите с торговцем яблоками. Заберите Secret Box из сундука на левой развилке в лесу и верните торговцу. Откроется каталог, а продукты подешевеют.|До входа в Akzeriuth.||bundle
mon001|item|Изучить ранних боссов и разовых врагов|Cheagle Woods и далее|Чтобы увидеть HP и стихии Queen Liger и других уникальных противников, используйте Magic Lens во время боя. У повторных форм босса могут быть другие характеристики. Для Collector’s Book проверьте добычу.|До завершения каждого разового боя.||manual
`),
  chapter('binah', 'St. Binah и Tartarus', 'После Cheagle Woods, до первого перехода через Fubras River.', `
mcf02|recipe|Sandwich|St. Binah|Осмотрите тетрадь на полу первого дома слева в восточной части города.|Безопасный момент — первый визит, до входа в Akzeriuth.||cooking
sbm01|quest|Аптека St. Binah|St. Binah|Доставьте аптекарю Gel Base из Search Point 1 и Cotton из Search Point 4. Вы получите Miracle Gel, дополнительную лавку и снижение цен на лекарства.|До входа в Akzeriuth.||bundle
stb01|scene|Soil Tree of St. Binah|St. Binah|После встречи с Макговерном поднимитесь по лестнице в восточной части города и осмотрите оборудование наверху.|До входа в Akzeriuth.
bdf01|quest|Black Dream Fan Club · Айн|St. Binah|После ночёвки обожгите Mieu Fire плакат на доске объявлений в восточной части. Айн поручит купить журнал и даст 200 Gald.|Сделайте до перехода через Fubras River. В уточнённом гайде граница указана с вопросом.||bundle
cc002|item|Capacity Core на Tartarus|Tartarus|Откройте сундук с ранним Capacity Core на корабле во время сюжетного прохода. По списку ядер отдельно проверьте всё ответвление перед уходом.|До ухода с корабля в этой сюжетной последовательности.||cores
snt01|arte|Sonic Thrust|St. Binah · Kaitzur|Когда Гай в группе, переночуйте в St. Binah, Kaitzur или Kaitzur Naval Port для тренировки Люка.|До входа в Akzeriuth.
`),
  chapter('choral', 'Choral Castle и Kaitzur', 'После сюжетного боя в замке и до отплытия в Chesedonia.', `
swd01|boss|Sword Dancer I|Choral Castle|После сюжетной зачистки осмотрите меч в холле. Победа открывает следующие встречи. Можно вернуться с более сильной группой по дороге в Akzeriuth.|До входа в Akzeriuth.
earlych|item|Предметы первых маршрутов|Choral Castle · Kaitzur|Проверьте сундуки, разовых врагов и ранний ассортимент в списке предметов. Сверяйте названия с Collector’s Book, особенно если собираете его на двух прохождениях.|||items
`),
  chapter('first-chesedonia', 'Первая остановка в Chesedonia', 'Сделайте дела на обеих сторонах города до встречи с Астором.', `
tsp01|quest|Tear’s Pendant · расспросить возницу|Chesedonia|Найдите возницу из Tataroo Valley на рынке стороны Малькута возле гостиницы. Без разговора выкуп кулона можно упустить.|До входа в особняк Астора.
bdf02|quest|Black Dream Fan Club · журнал|Chesedonia|После поручения Айна купите Fanzine за 1 000 Gald у прилавка рядом с гостиницей на стороне Малькута.|Купите при первом переправочном визите, до первого прохождения Zao Ruins.||bundle
aln01|quest|Ant Lion Man · Apple Gel|Chesedonia|В переулке рядом с гостиницей на стороне Кимласки отдайте Apple Gel. Награда — рецепт Fried Chicken.|До входа в особняк Астора.
fri01|quest|Free Items|Chesedonia|У торговца между двумя оружейными лавками выберите продукты или медикаменты. Выбор также влияет на очки снабжения Town Link.|Сделайте при первом посещении, до отъезда в Kaitzur Naval Port.||economy
`),
  chapter('baticul', 'Baticul и Abandoned Factory', 'Аудиенция у короля, возвращение домой и путь через фабрику.', `
hwm01|scene|Have We Met?|Fabre Manor|После аудиенции найдите Пера во дворе поместья. Первый разговор запускает короткую сцену.|Посмотрите сразу после аудиенции. Точный предел не подтверждён.
gya01|arte|Guy’s Artes · разговор с Пером|Fabre Manor|Поговорите с Пером ещё раз после первой сцены. Это начало цепочки приёмов Гая.
aab01|arte|Arcane Arte Books · Demon Fist|Baticul|Загляните к Сюзанне, возьмите у Рамдаса 20 000 Gald и купите Arcana Albertis у торговца в порту.
cne01|scene|Contamination Effect · копьё Джейда|Baticul Port|После аудиенции спуститесь к докам. Если только что прошла сцена покупки книги, уедьте на аэрокаре и вернитесь.|До входа в Abandoned Factory.
jwg01|quest|Jewel of Gardios · Пер|Fabre Manor|После первого шага Guy’s Artes и книги Люка поговорите с Пером в вестибюле.|До конференции в Yulia City. Начните при первом возвращении домой.
sgt01|title|Sigmund Tactician|Miyagi Dojo|Прослушайте все уроки Мияги и накопите 300 боёв. Когда Анис снова в группе, поговорите с Мияги для титула Гая.
mcf03|recipe|Fried Rice|Baticul|После первого разговора с Мияги переночуйте в гостинице Baticul.
`),
  chapter('zao-one', 'Desert Oasis, первые Zao Ruins и Akzeriuth', 'Закончите ранние цепочки до входа в Akzeriuth.', `
gya02|arte|Guy’s Artes · список жителей Hod|Desert Oasis|После разговора с Пером обратитесь к Ги в глубине продуктовой лавки за Hod Citizen Registry.
aln02|quest|Ant Lion Man · Scimitar и Magic Lens|Chesedonia|После первых Zao Ruins принесите два предмета в тот же переулок. Награда — Orange Gel.|До визита в консульство Малькута в Chesedonia.
crp01|title|Curious Princess|Din’s Shop · Chesedonia|После фабрики изготовьте у Дина пять предметов и проверьте первые шесть Search Points. Поговорите с Дином, управляя Наталией. Титул помогает собирать материалы.
gya03|arte|Guy’s Artes · Tempest|Kaitzur|После отплытия из Chesedonia сверните в Kaitzur. Член совета на стороне Малькута стоит южнее гостиницы. Нужен список жителей Hod.
bdf03|quest|Black Dream Fan Club · вернуть журнал|St. Binah|Отдайте Fanzine Айну в восточной части города и заберите 800 Gald.|Вернитесь при первой возможности после высадки в Kaitzur Naval Port. Сделайте до следующего сюжетного ухода из St. Binah.||bundle
akz001|item|Capacity Core и сундуки Akzeriuth|Akzeriuth · Tunnel 14|Осмотрите боковые проходы Tunnel 14, соберите Capacity Core и прочие сундуки до сюжетной сцены в конце шахты.|До прохождения сюжетного участка Tunnel 14.||cores
arc001|item|Магазины и цели до первого перелома|Chesedonia · St. Binah|Перед Akzeriuth проверьте Collector’s Book, аптеку, первый Sword Dancer и ранние покупки. Возьмите 5 Rice для поставок в Yulia City, когда снова сможете закупиться.|Ранние квесты закрываются при входе в Akzeriuth.||items
`),
  chapter('asch', 'Yulia City и маршрут Аша', 'После Akzeriuth, пока управление передано Ашу.', `
mcf04|recipe|Ramen|Yulia City|Осмотрите тетрадь в комнате под покоями Тир.
yci01|quest|Yulia City Items · 3 Apple Gel|Yulia City|Передайте три геля человеку у входа в город, напротив дорожки к комнате Тир.|Выполните до ухода из Yulia City, пока играете за Аша.
nla01|arte|Natalia’s Artes · Gallant Barrage|Port Sheridan|После выхода из Yulia City отклонитесь от маршрута в порт Sheridan и пройдите налево для сцены.|Выполните до входа в Ortion Cavern. Для надёжности посетите порт сразу, до продвижения по маршруту Аша.
mcf05|recipe|Soba Noodles|Belkend|От развилки с тремя лестницами идите на юг и под площадку. Помогите человеку в конце прохода.|Получите при первом визите. Гайд указывает Ortion Cavern как возможную границу.
asch01|item|Ассортимент Belkend во время маршрута Аша|Belkend|Проверьте доступную Ашу экипировку и аптеку. Таблица Aileron выделяет оружейную лавку этой фазы.|До возвращения управления Люку.||economy
`),
  chapter('daath-one', 'Возвращение Люка и Oracle Headquarters', 'От стрижки Люка до отплытия к Keterburg.', `
cdc01|item|Character Disc|Yulia City|После стрижки Люка осмотрите стол в комнате под покоями Тир и откройте сундук с Capacity Core.
yci02|quest|Yulia City Items · 5 Rice|Yulia City|Вернитесь к снабженцу с пятью порциями риса. Нужна первая поставка.|До получения Albiore.
tfh01|arte|Tear’s Fonic Hymns · Holy Song|Yulia City|После сцены у конференц-зала найдите Лейлу в комнате под залом и поговорите с ней.
mbh01|item|Music Box House · Prelude|Daath|Поднимитесь по лестнице слева сразу после входа в город и подойдите к ящикам.
hrt01|quest|Hyperresonance Training · Daath|Daath|Ночёвка в гостинице запускает первую тренировку Люка с Тир.|До ухода из Daath после Oracle Headquarters.
mcf06|recipe|Pizza|Daath|Поговорите с поваром в ресторане чуть выше гостиницы по улице и согласитесь выслушать рецепт.|||cooking
mcf07|recipe|Sushi|Daath Cathedral|После разговора с Тритхеймом осмотрите книгу на столе в библиотеке слева от главного зала.
gya04|arte|Guy’s Artes · Первый монумент|Daath|После Oracle Headquarters поговорите с членом совета у монумента справа от подъёма к собору. Нужен Tempest.
`),
  chapter('keterburg-one', 'Keterburg и дорога в Grand Chokmah', 'От первой высадки в Keterburg Bay до спасения St. Binah.', `
whs01|game|Warehouse Cleanup · Keterburg Bay|Keterburg Bay|Поговорите с человеком у двери над доком и расчистите склад. Проверьте Stun Bracelet, Pineapple Gel и Rebirth Doll.
mcf08|recipe|Salad|Keterburg Bay|Осмотрите зелёную тетрадь на скамье в здании слева.
guc01|title|Grown-Up Child|Keterburg|Зайдите в казино для сцены и титула Анис.
cas001|game|Казино Keterburg|Keterburg|Откройте обмен фишек и проверьте награды казино. Его призы пополняются после Meggiora Highlands и Absorption Gate.|||economy
lbm01|quest|Labyrinth Mansion · встреча у особняка|Keterburg|Поговорите с человеком у большого дома на востоке. Плата и сама игра станут доступны позднее.
egw01|game|Easygoing Waitress|Keterburg Hotel|На втором этаже гостиницы зайдите в ресторан и выполните хотя бы один уровень мини-игры за Тир.
chm01|scene|Childhood Manor|Keterburg|Сверните направо перед домом Нефри в западной части города.
skv01|misc|Skit Viewer|Keterburg|На повторном прохождении зайдите в северо-восточное иглу. Ant Lion Man открывает просмотр скитов.||ng
swd02|boss|Sword Dancer II|Rugnica · Rotelro Bridge|После высадки у моста найдите меч у точки поиска к северо-востоку. Требуется первая победа.|До завершения первого Absorption Gate.
sp001|item|All-Purpose Knife|Theor Forest|Спуститесь по длинному склону и выйдите из леса через боковой выход. Осмотрите точку справа на карте мира. Нож нужен в кулинарной цепочке и входит в список 29 точек поиска.|||cooking
mcf09|recipe|Curry|Grand Chokmah|После возвращения Джейда сделайте его видимым персонажем и поговорите с барменом на первом этаже.|||cooking
whs02|game|Warehouse Cleanup · Grand Chokmah|Grand Chokmah|После возвращения Гая поговорите с человеком у дальней двери на первом этаже бара. Заберите Strange Mark, Lemon Gel и Lollipop.
gya05|arte|Guy’s Artes · старик в баре|Grand Chokmah|После возвращения Гая поговорите со стариком у бочки на втором этаже. Нужны предыдущие встречи совета.
fbs01|arte|Forbidden Spells · Ancient Scroll|Grand Chokmah|Поговорите с Сеземаном в переговорной штаба Малькута. Сцена содержит ранний сюжетный спойлер. Свиток также можно получить позднее.
`),
  chapter('sheridan-one', 'Спасение St. Binah и получение Albiore', 'Перед вылетом завершите ранние поставки и ночёвки.', `
whs03|game|Warehouse Cleanup · Port Belkend|Port Belkend|Идите налево от входа вместо подъёма по лестнице. Организуйте склад и заберите Apple Gel, Dark Seal и куклу Great Pirate.
gya06|arte|Guy’s Artes · встреча в Belkend|Belkend|Поговорите с членом совета у основания лестницы возле вращающейся машины. Нужен разговор в баре Grand Chokmah.
whs04|game|Warehouse Cleanup · Port Sheridan|Port Sheridan|Организуйте склад у моряка слева в порту. За все четыре склада Анис получает Push & Pull Girl, который повышает цену выкупа.
gj001|scene|Спасение Гинджи|Sheridan · Meggiora Highlands|Когда группа разделится ради двух пилотов, помогите Гинджи и уложитесь в таймер, чтобы увидеть связанные сцены. Альтернативный исход можно проверить на другом прохождении.|До окончания таймера спасения.||gray
bsm01|game|Blacksmith · Iron Sand, Gold Dust, Rock|Sheridan|В комнате при магазине снаряжения отдайте кузнецу материалы. Выберите Battlesuit, Cross Helm или Gold Bracelet. Для уникальных вариантов запланируйте повторное прохождение.|||items
hrt02|quest|Hyperresonance Training · первая ночёвка в Sheridan|Sheridan|После первой тренировки в Daath переночуйте в гостинице Sheridan.|Сделайте сразу при первом визите, до получения Albiore.||bundle
mcf10|recipe|Udon Noodles|Sheridan|Осмотрите зелёную тетрадь на столике справа в баре под гостиницей.
mbh02|scene|Music Box House · Иштар|Sheridan|Посетите дом с музыкальной шкатулкой на северо-востоке Sheridan.
`),
  chapter('binah-war', 'Shurrey Hill и война за St. Binah', 'После Shurrey Hill группа разделится. Оба маршрута заканчиваются в Chesedonia.', `
war001|scene|Ветка Джейда · эвакуация Engeve|Engeve · Rotelro Bridge|Пройдите ветку Джейда, защищая жителей Роуз по пути к Chesedonia. Порядок маршрутов зависит от того, куда отправлен Люк.|Выбор Люка и связанные скиты фиксируются при разделении группы.||gray
war002|scene|Ветка Наталии · переговоры|Kaitzur · Chesedonia|Проверьте лагерные сцены и скиты по дороге к Chesedonia. Присутствие Люка и состав группы меняют отдельные реплики.|Ветка завершается воссоединением группы в Chesedonia.||gray
war003|item|Magical Pouch|Engeve → Chesedonia|Во время разделения группы идите от Engeve до Chesedonia отрядом Джейда. Избегайте боёв на карте, чтобы получить Magical Pouch в конце перехода. Он нужен для Grand Master Chef.|Получите до переключения управления на отряд Наталии. Если награду упустили, загрузите сохранение до перехода.||bundle
war004|misc|Военные цены Chesedonia|Chesedonia|После воссоединения магазины временно повышают закупочные цены и цену выкупа. В этот момент можно продать старую экипировку дороже.|До второго прохождения Zao Ruins.||economy
aln03|quest|Ant Lion Man · Miracle Gel, Panacea Bottle и Apple|Chesedonia|После воссоединения принесите три предмета. Награда — Thief’s Cape. Нужен второй обмен.|До второго прохождения Zao Ruins.
war005|scene|Ночёвка после разговора с Астором|Chesedonia|После беседы с Астором переночуйте в гостинице, чтобы проверить дополнительный скит этого визита.|До ухода в Zao Ruins.||bundle
war006|item|Припасы Астора|Chesedonia|После разговора с Астором обратитесь к человеку возле его комнаты. Заберите Melange Gel, Life Bottle и Panacea Bottle.|Заберите во время военного визита перед вторыми Zao Ruins.||bundle
tt001|item|Time Traveling Hero|Chesedonia|В особняке Астора пройдите на север из прихожей, сверните в левую комнату и осмотрите столик возле кровати. Это кукла для Tokunaga.|||items
`),
  chapter('zao-two', 'Вторые Zao Ruins и падение Chesedonia', 'После подземелья и до возвращения в Daath.', `
tsp02|quest|Tear’s Pendant · выкупить кулон|Chesedonia · Grand Chokmah|Снова расспросите возницу, затем найдите Райза в торговом центре Grand Chokmah и заплатите 100 000 Gald. Нужна первая встреча с возницей.
mbh03|item|Music Box House · Purity|Grand Chokmah|Обойдите торговый центр справа, войдите через скрытую дверь сзади и откройте сундук.
kgp01|quest|King’s Portrait|Aramis Spring|После второго визита в Zao Ruins поднимитесь по склону, следуйте за собакой и спасите Шибу при помощи Mieu Fire.
yci03|quest|Yulia City Items · 5 Mace|Yulia City|Принесите пять булав снабженцу. Запаситесь ими в Chesedonia или ранее в St. Binah. Этот обмен понадобится для Final Town Link.|Выполните до первого завершения Absorption Gate.||omote
aab02|arte|Arcane Arte Books · торговец у комнаты Тир|Yulia City|После первых переговоров о книге Люка поговорите с человеком из St. Binah снаружи комнаты Тир.
mbh04|item|Music Box House · Requiem|Choral Castle|С King’s Portrait пройдите на балкон по правой лестнице. В соседней комнате подойдите к креслам и проверьте потайное отделение.
caf01|quest|Cecille and Frings · письма и кольцо|Engeve · Kaitzur · Chesedonia|Начните с Роуз и Сесиль в Engeve. Пройдите встречи в южном и северном Kaitzur, передайте меч и письмо, заберите Memento Ring у Астора и вернитесь на базу Кимласки.|До следующего сюжетного входа в Daath.||gray
shop01|item|Iron Gauntlets и Green Beret|Chesedonia|Сразу после падения города проверьте магазины и добавьте эту пару в Collector’s Book.|||items
sk3d01|scene|Дополнительный скит в Daath|Daath|После возвращения из Chesedonia и встречи с Ионом проверьте новую подсказку к скиту у входа в Daath.|До сюжетного перехода в Baticul.|3ds|omote
`),
  chapter('belkend-two', 'Daath, Inista Marsh и второе посещение Belkend', 'От возвращения в Daath до второго прохождения Tataroo Valley.', `
hrt03|quest|Hyperresonance Training · вторая ночёвка в Daath|Daath|После вторых руин Zao, при следующем посещении Daath, переночуйте после первых двух тренировок.|Сделайте до сюжетного ухода из Daath, при первой возможности.||bundle
shop02|item|Light Guard и Mirage Cloak|Daath|Проверьте оба предмета в лавках Daath во время этого визита, если заполняете Collector’s Book.|||items
gnv01|scene|Guy and Van|Belkend|После расшифровки древней книги переночуйте и выберите пойти за Гаем.|До мирной конференции в Yulia City.
mcf11|recipe|Egg Bowl|Belkend|После встречи с Class I осмотрите зелёную тетрадь в кабинете Вана за Replica Lab.
csz01|quest|Chasing Spinoza|Fourth Monument Hill · Daath|После ухода Аша пройдите вручную через Fourth Monument Hill и проверьте встречи по цепочке. Для этого откажитесь от мгновенного перехода.|До входа в Daath. Quick Jump пропускает цепочку.||bundle
`),
  chapter('tataroo-two', 'Второй Tataroo Valley и возвращение в Baticul', 'Проверьте цветочный луг до ухода из долины и откройте колизей.', `
wib01|scene|Where It All Began|Tataroo Valley|При втором посещении вернитесь на цветочный луг у моря для сцены.|Посмотрите в этот визит до ухода из долины.||bundle
srg01|arte|Sorcerer’s Ring · Mieu Wing|Tataroo Valley|Перейдите реку, сверните на юг, затем на восток и подойдите к валуну у лозы. Разбейте валун Mieu Attack, чтобы открыть путь.
mcf12|recipe|Cake|Tataroo Valley|После замера вибраций у Sephiroth вернитесь на цветочный луг.
hrt04|quest|Hyperresonance Training · Big Sister|Sheridan|После второго Tataroo Valley переночуйте в Sheridan. Все предыдущие тренировки нужны для титула Тир и позднего Locrian Colonel.|Сделайте при первой возможности после Tataroo Valley. Точный предел не подтверждён.
prm01|title|Proud Maid|Baticul Castle|После возвращения Наталии в королевскую семью поговорите с горничной в её комнате.
aab03|arte|Arcane Arte Books · 40 000 Gald|Fabre Manor|После получения Child of Lanvaldear поговорите с Сюзанной. Нужен разговор с продавцом в Yulia City.
apd01|scene|A Princess’s Duty|Baticul|После получения Child of Lanvaldear пройдите по дорожке справа от гостиницы.|Посмотрите при ближайшем визите после возвращения Наталии.||bundle
clm01|game|Coliseum · открыть испытания|Baticul|После возвращения Наталии запишитесь в колизей. Откроются одиночные и командные испытания. Более сложные награды можно добрать позже.
mcf13|recipe|Fruit Cocktail|Keterburg Hotel|После Easygoing Waitress экипируйте Тир титул Proud Maid и пройдите шесть раундов в ресторане.
`),
  chapter('peace', 'Мирная конференция, Meggiora Highlands и Absorption Gate', 'Перед первым Absorption Gate проверьте временные встречи и Sword Dancer II.', `
ctw01|quest|Catalyst Weapons · Тритхейм|Daath|Снимите с Люка оружие Nebilim, полученное за Blade Rex, и поговорите с Тритхеймом в соборе.
mbh05|item|Music Box House · Noble Thief|Oracle Headquarters|На пути к Райнеру в Training Hall спуститесь на ярус под входной дверью и откройте сундук с диском.
ctw02|quest|Catalyst Weapons · Lost Celesti|Keterburg · Grand Chokmah|После встречи с Райнером поговорите с Нефри и Пиони. Получите Lost Celesti и зайдите в кабинет Джейда в штабе Малькута.
aab04|arte|Arcane Arte Books · Lightning Blade|Yulia City|После встречи с Райнером купите книгу за 40 000 Gald у продавца возле комнаты Тир.
caf02|quest|Cecille and Frings · после мирной конференции|Kaitzur Naval Port|После конференции войдите на базу Кимласки. Нужна предыдущая цепочка писем.|До первого завершения Absorption Gate.
dwk01|quest|Dark Wings · Key of Darkness|Grand Chokmah|После конференции выйдите на мост к западу от порта и рынка. Нуар даст ключ, который нужен для поздней сцены на Nam Cobanda Isle.|До первого завершения Absorption Gate.
gcw01|scene|Водопад Grand Chokmah|Grand Chokmah|После мирной конференции осмотрите водопад за тронами в зале аудиенций Пиони.
aab05|arte|Arcane Arte Books · 80 000 Gald|Keterburg · Baticul|Поговорите с продавцом в холле гостиницы Keterburg. Затем попросите Сюзанну о деньгах и вернитесь за книгой.
gya07|arte|Guy’s Artes · Soaring Light Spear|Keterburg|После цепочки совета найдите человека в левом иглу у снежной площадки.
mhl01|quest|Meggiora Highlands · головоломки и сундуки|Meggiora Highlands|Осмотрите боковые входы в комплексы. Пройдите три головоломки, чтобы отключить три заклинания следующего босса. Последний посещённый механизм окажется сломан, поэтому выбор входов определяет оставшееся заклинание.|До сюжетной битвы на этом маршруте.||bundle
mhl02|item|Meggiora Highlands · сокровища ответвлений|Meggiora Highlands|Проверьте ответвления и сундуки, особенно четвёртый вход. Пропущенную добычу сверяйте с картой и списком предметов.|||items
`),
  chapter('after-absorption', 'После первых Absorption Gate', 'От расставания команды до возвращения Наталии.', `
caf03|quest|Cecille and Frings · Сесиль в порту|Baticul|После первых Absorption Gate подойдите к Сесиль в порту.|До возвращения Джейда в группу.
bbk01|game|Barrel Breaker|Sheridan|После возвращения Тир поговорите с человеком у лестницы справа от Meeting Hall. Заплатите 1 000 Gald и разбейте бочки Mieu Attack.
mcr01|quest|Monster Collector · заказ Katz|Keterburg Hotel|На третьем этаже гостиницы найдите Katz и примите задание на трофеи с необязательных монстров. Обычный способ открытия требует пройденной игры.||ng
mcf14|recipe|Onion Soup|St. Binah|После возвращения Джейда осмотрите тетрадь на дальней кровати гостиницы.
lwm01|title|Lawman|Din’s Shop · Chesedonia|После возвращения Джейда изготовьте предмет третьего ранга в мастерской, затем войдите снова. Экипированный титул Джейда влияет на цены.|||din
`),
  chapter('regroup', 'Наталия возвращается, Mushroom Road и Mt. Zaleho', 'Свободное исследование перед вторым Mt. Zaleho.', `
mhr01|quest|Mushroom Road|Fabre Manor · Mushroom Road|Поговорите с Рамдасом и найдите красный гриб для Сюзанны. Если хотите увидеть Abyss Silver в NG+, сначала завершите доступную часть Abyss Man.|До входа в Eldrant.
ufs01|item|Greater Flightstone|Mushroom Road|В северной части Mushroom Road сверните к выходу из Т-образной развилки и осмотрите точку поиска на карте мира.
jwg02|quest|Jewel of Gardios · история Пера|Fabre Manor|После возвращения Наталии снова поговорите с Пером в вестибюле. Нужен ранний разговор о Gardios.
hls01|scene|History Lessons · история Baticul|Fabre Manor|Осмотрите левый стол в комнате Пера и Гая.|До второго визита в Absorption Gate.
bkr01|title|Berserker|Baticul Coliseum|После 256 побед на сложности Hard или выше поговорите с человеком на трибунах. Для титула учитывайте особенности переноса счётчика боёв в вашей версии.|||bundle
caf04|quest|Cecille and Frings · снова в порту|Baticul|После возвращения Наталии снова подойдите к Сесиль в порту. Нужна предыдущая встреча.
ctw03|quest|Catalyst Weapons · Blood Pain|St. Binah|Поговорите с обоими Макговернами, найдите Августа за городом и вернитесь в гостиницу.
fbs02|arte|Forbidden Spells · камень Макговерна|St. Binah|Покажите Ancient Scroll старшему Макговерну.
evm01|quest|Engeve’s Monsters|Engeve|Поговорите с Роуз и торговцем яблоками. Получите Gourmet Apple, выиграйте серию боёв и заберите Rose’s Charm. Нужно для Final Town Link.
fns01|scene|Fonic Sight · Касим|Grand Chokmah|Поговорите с Касимом внизу слева возле порта.
kbs01|quest|Keterburg Spa · поиски rappigs|Grand Chokmah|Начните в покоях Пиони и соберите его питомцев в замке. Награда открывает сцену в спа и титул Emperor’s Best Friend.
abm01|title|Abyss Man · костюмы команды|Grand Chokmah|Поговорите с горничной у стола в покоях Пиони. Она выдаст костюмы команды, включая Abyss Silver для Аша.|Сделайте до завершения Isle of Feres. Для показа костюма Аша получите его до встречи в Mushroom Road.|ng|bundle
abm02|scene|Abyss Silver · показать костюм Аша|Mushroom Road|После Abyss Man посетите Mushroom Road, чтобы увидеть Аша и надеть полученный костюм.|Связано с визитом Аша в Mushroom Road.|ng|bundle
kbs02|title|Keterburg Spa · купальные костюмы|Keterburg Hotel|После поисков rappigs подойдите к стойке гостиницы и посмотрите сцену с группой.
kbs03|title|Keterburg Spa · Naughty Devil|Keterburg Hotel|Поговорите с правой стойкой и посетите спа ещё раз для титула Гая.
fbs03|arte|Forbidden Spells · статуя Karl III|Keterburg|После Макговерна осмотрите заднюю сторону статуи на площади.
hls02|scene|History Lessons · история Yulia City|Yulia City|После истории Baticul проверьте шкаф за считывателем Character Disc рядом с комнатой Тир.|До второго визита в Absorption Gate.
gds01|title|Good Spirits|Grand Chokmah · Keterburg Bay · Chesedonia|После спа подойдите к дереву возле бара со стороны порта, проверьте сцену в Keterburg Bay и затем таверну Chesedonia.
fbs04|arte|Forbidden Spells · гостиница Chesedonia|Chesedonia|В гостинице Малькута проверьте комод в центральной комнате верхнего этажа.
fbs05|arte|Forbidden Spells · камень у порта|Kaitzur Naval Port|После Макговерна войдите в порт с карты мира ради сцены.
rpr01|scene|Replica Research|Belkend|В лаборатории фонных машин пройдите через Replica Lab в комнату к северо-западу.
fbs06|arte|Forbidden Spells · камень в Replica Lab|Belkend|В Replica Lab откройте калитку в юго-западной части ограждения и осмотрите проход внизу.
rkt01|scene|Rocket Tower|Sheridan|Идите по металлическому переходу рядом с Music Box House и поговорите с человеком наверху башни.
cne02|scene|Contamination Effect · чигл в Sheridan|Sheridan|После сцены с копьём Джейда поговорите с чиглом в Meeting Hall.
fbs07|arte|Forbidden Spells · Absolute|Sheridan|После сбора камней из St. Binah, Keterburg, Chesedonia, Kaitzur и Belkend зайдите в северо-западную часть города.
bsm02|game|Blacksmith · Copper Ore, Silver Ore, Gold Ore|Sheridan|После первой ковки и получения Greater Flightstone принесите кузнецу три руды. Выберите награду для этого прохождения.|||items
`),
  chapter('after-zaleho', 'После второго Mt. Zaleho', 'Улучшите кольцо и Albiore, чтобы открыть скрытые области.', `
cbk02|title|Collector’s Book · Item Collector|Daath|Заполните книгу и получите титул Джейда. Для полной коллекции нужны награды и вещи из повторного прохождения. В Daath проверьте библиотеку собора и гостиницу по маршруту своей версии.||ng|bundle
cbk03|misc|Brillante и секретные магазины|Grand Chokmah · Daath|После Item Collector экипируйте титул и сделайте Джейда видимым персонажем. Найдите торговца возле гостиницы Grand Chokmah, а также проверьте секретную лавку Daath.||ng|economy
nla02|arte|Natalia’s Artes · Healing Force|Daath Bay|После второго Mt. Zaleho вернитесь в порт Daath. Для обучения нужен Gallant Barrage из Port Sheridan.
lbm02|quest|Labyrinth Mansion · взнос|Keterburg|После первой встречи оплатите владельцу 200 000 Gald. Дождитесь открытия особняка.
srg02|arte|Sorcerer’s Ring · Mieu Fire 2|Keterburg · Mt. Zaleho|После спасения Шибы и получения Mieu Wing найдите Шибу и Пэко возле гостиницы Keterburg. Они доставят вас в Mt. Zaleho. Пройдите по затвердевшей лаве мимо места боя с драконом к скоплению огненных фононов.|||bundle
mbh06|item|Music Box House · Silver and White|Mt. Zaleho|После заморозки лавы проверьте ветку развилки между точкой с Wing Bottle и местом боя с драконом.
fire01|item|Mieu Fire 2 · сундук в Shurrey Hill|Shurrey Hill|Вернитесь после улучшения огня и выстрелите в синий камень, который был вне досягаемости в первый визит.|||bundle
fire02|item|Mieu Fire 2 · сундуки Cheagle Woods|Cheagle Woods|После улучшения огня проверьте боковые проходы леса. У дерева чиглов откройте дальние сундуки и тайник за преградой.|||bundle
lbm03|game|Labyrinth Mansion · пять уровней и Labyrinth Princess|Keterburg|После взноса и улучшения Mieu войдите в особняк. Пройдите пять уровней за Наталию для титула. Проверьте бонусный Reverse Doll за чистое прохождение.
mcf15|recipe|Toast|Keterburg|Победите на пятом уровне Labyrinth Mansion. Рецепт даётся независимо от выбранного персонажа.
ufs02|item|Refined Flightstone|Mt. Roneal|С Greater Flightstone высадитесь на отрезанном участке гор. Используйте умения Mieu и заберите улучшение, позволяющее проходить преграды на Albiore.
mcr02|boss|Monster Collector · Sand Worm|Zao Desert|С Refined Flightstone войдите в песчаную бурю и победите Sand Worm за первый трофей. Для зачёта примите заказ Katz.
avp01|title|Adventurous Princess|Chesedonia|Отметьте все 29 точек поиска. Сделайте Наталию видимым персонажем с Curious Princess и поговорите с Дином.
nci01|quest|Nam Cobanda Isle · доступ и лифт|Карта мира · Nam Cobanda Isle|С Refined Flightstone пройдите через водовороты у северного полуострова Radessia. Дойдите до комнаты наблюдения и активируйте короткий путь.
dwk02|title|Dark Wings · Noble Rogue|Nam Cobanda Isle|Выйдите через центральный выход из комнаты наблюдения с Key of Darkness. Люк получит костюмный титул.|Ключ надо получить до первого завершения Absorption Gate.
mbh07|item|Music Box House · Comedy|Nam Cobanda Isle|Поговорите с крайним слева Katz в комнате наблюдения.
acv01|misc|Anime Cutscene Viewer|Nam Cobanda Isle|Поговорите с мальчиком справа в комнате наблюдения, чтобы открыть повтор аниме-сцен.
smk01|quest|Star of Malkuth · Эллион|Nam Cobanda Isle · Yulia City|Поговорите с Эллионом в костюме коровы. Затем загляните в комнату под залом конференций Yulia City.
ctw04|item|Catalyst Weapons · Abandoned Factory|Abandoned Factory|Вернитесь на фабрику через аэрокар. Поднимитесь к трубе при помощи Mieu Wing и активируйте дальний переключатель Mieu Fire 2.|||bundle
mcr03|boss|Monster Collector · Behemoth|Inista Marsh|Вернитесь в болото после второго Mt. Zaleho и победите Behemoth за Golden Helm.
smk02|title|Star of Malkuth · титул Наталии|Engeve · Cheagle Woods · Baticul Port|После визита к Эллиону подойдите к дому Роуз, посетите лес чиглов и поговорите с Миской в порту Baticul.
ckc01|title|Cat Cat Kitty Cat|Nam Cobanda Isle|В левой зоне за Эллионом поговорите с Ant Lion Man и приготовьте 76 500 Gald. Экипированный титул Анис повышает цену выкупа.
dgb01|game|Dragon Buster|Nam Cobanda Isle|После Star of Malkuth отдайте Эллиону Giant Fish Bone, чтобы открыть игру. Пройдите её для костюма Dragon Buster.
dgb02|game|Dragon Buster? · альтернативный титул|Nam Cobanda Isle|На повторном прохождении выполните альтернативные условия мини-игры для второго костюма Люка.||ng|bundle
cgr01|quest|Cheagle Rescue|Ortion Cavern|Обойдите водоворот у восточного входа с Refined Flightstone. Активируйте переключатели через конвейер с помощью Mieu Fire и освободите пять чиглов.
bsm03|game|Blacksmith · Libavius Ore, Sacred Tree, Naevimetal|Sheridan|После второй ковки принесите редкие материалы. Выберите меч, лук или броню. Меч и броня требуют разных прохождений для полной коллекции.|||items
`),
  chapter('feres', 'Isle of Feres и Final Town Link', 'После сюжетной сцены в особняке Feres можно закрыть городские цепочки.', `
swd03|boss|Sword Dancer III|Isle of Feres|После сюжетной сцены выйдите из особняка и осмотрите меч перед входом. Нужны обе предыдущие победы.
fns02|title|Fonic Sight · Soft Meanie|Grand Chokmah|После встречи с Касимом и Feres пройдите от порта в сторону дворца. Джейд получит титул.
hwk01|quest|Hard Worker · семена для Engeve|Engeve|Поговорите с фермером на западе, затем с человеком в сарае позади дома Роуз. Соберите два вида семян из точек поиска 20–26 и вернитесь к фермеру.
smp01|scene|Stone Monument Pilgrimage|Daath|Перед верхом лестницы к собору сверните направо к монументу и посмотрите сцену с выбором.
fni01|quest|Financial Investor · Luke Bridge|Sheridan|Вложите 1 000 000 Gald у Астона в Meeting Hall. Переночуйте пять раз, вновь поговорите с Астоном и получите титул Люка.
mct01|quest|Final Town Link · разговор с Астором|Chesedonia|Завершите Ant Lion Man, поставку булав в Yulia City, защиту Engeve, сбор семян и Luke Bridge. Вернитесь к Астору. Финальная встреча повышает Town Link по городам.|||gray
mct02|title|Final Town Link · Vagabond Son|Fabre Manor|После разговора с Астором поговорите с Сюзанной.
mct03|title|Final Town Link · Flower of the Qliphoth|Yulia City|Вернитесь к снабженцу, которому отдавали предметы.
mct04|title|Final Town Link · Gambler at Heart|Keterburg|Поговорите с Нефри после финального разговора с Астором. С экипированным титулом Джейда меняется курс фишек.
mct05|title|Final Town Link · Mini Maven|Fourth Monument Hill|Зайдите к четвёртому монументу после разговора с Астором.
mct06|title|Final Town Link · Fontech Scholar|Sheridan|Подойдите к телескопу после разговора с Астором.
mct07|title|Final Town Link · Beloved Princess|Baticul|Подойдите к гостинице после разговора с Астором.
`),
  chapter('tower', 'Tower of Rem и вторые Absorption Gate', 'После событий башни, до Radiation Gate.', `
tfh02|arte|Tear’s Fonic Hymns · Judgement|Daath|После разговора Люка с Шу в Belkend проверьте комнату Иона. Тир изучит Judgement.
caf05|quest|Cecille and Frings · Dashing Gent|Tower of Rem|После разговора с Шу вернитесь ко входу в башню. Финальная сцена цепочки даёт Гаю костюм Dashing Gent.
jwg03|quest|Jewel of Gardios · награда|Fabre Manor|После возвращения Наталии в Baticul поговорите с герцогом Фабром в холле. Нужны два ранних шага.
vct01|title|Viscount|Fabre Manor|После возвращения Наталии поговорите с Рамдасом в прихожей.
lgp01|quest|Largo’s Past · король и няня|Baticul · Chesedonia|Поговорите с Ингобертом и разыщите няню Наталии в одной из левых комнат дома Астора.|Завершите до повторного Absorption Gate, чтобы увидеть продолжение.
drm01|title|Doctor Mambo|Belkend|Вернитесь в лабораторию фонных машин. Выбор Люка, Тир, Анис или Гая даёт отдельный скит после сцены. Джейд получает костюм.|До завершения Radiation Gate. За один визит доступна одна ветка.||bundle
rfn01|scene|Reflection|Yulia City|При возвращении Наталии посетите сад селений за комнатой Тир.
lgp02|scene|Largo’s Past · продолжение|Absorption Gate|При выходе на карту мира после второго Absorption Gate посмотрите сцену. Она требует ранних разговоров с королём и няней.|На выходе после прохождения вторых Absorption Gate.
mcf16|recipe|Stew|Daath|После встречи с Флорианом зайдите в комнату Иона с All-Purpose Knife.
mcf17|recipe|Miso Stew|Fabre Manor|Поговорите с Рамдасом, когда у персонажа освоено несколько рецептов. Для Grand Master Chef выберите Анис, предварительно прокачав её кулинарию.|Выбор повара в сцене одноразовый, от него зависит поздний титул Анис.
`),
  chapter('radiation', 'Radiation Gate и военный совет', 'После босса Radiation Gate и совета в Grand Chokmah.', `
aln04|quest|Ant Lion Man · Striped Ribbon, Beef и Chicken|Chesedonia|Купите ленту возле переулка после Radiation Gate и отдайте её вместе с мясом. Награда — Holy Ring и Spirit Ring.
aln05|recipe|Ant Lion Man · Gratin|Chesedonia|После четырёх обменов поговорите с Ant Lion Man ещё раз для рецепта Gratin.
aln06|item|Ant Lion Man · кукла для Tokunaga|Nam Cobanda Isle|После Gratin найдите торговца в крайней левой зоне острова. За 150 000 Gald он отдаст куклу и несколько припасов.
mcf18|title|Кулинарные титулы у Бернала|Keterburg|Освойте все 20 рецептов персонажем, сделайте его видимым и поговорите с Берналом на втором этаже гостиницы. Повторите для всех шести героев.
fbs08|arte|Forbidden Spells · Prism Sword|Radiation Gate|После совета в Grand Chokmah вернитесь к Radiation Gate со свитком и нужными камнями.
ctw05|item|Catalyst Weapons · Heart of Chaos|Daath|После совета зайдите в собор и проследуйте за Флорианом через жёлтый глиф.
ldv01|title|Little Devil|Daath Cathedral|После совета вернитесь в главный зал и сыграйте с Флорианом в прятки ради костюма Анис.
fbs09|arte|Forbidden Spells · камень Флориана|Daath|Поговорите с Флорианом в комнате Иона после совета. Нужно начать цепочку свитка.
aab06|arte|Arcane Arte Books · финальная книга|Daath Cathedral|В дальней библиотеке с потайным входом к Sephiroth найдите продавца у окна. Проверьте, что предыдущие книги Люка получены.
fbs10|arte|Forbidden Spells · камень Yulia City|Yulia City|На нижнем уровне здания совета осмотрите объект справа от входа в комнату под конференц-залом, севернее точки сохранения.
cne03|scene|Contamination Effect · Спиноза|Belkend|После совета найдите Спинозу в Fon Machine Lab I. Нужна сцена с чиглом в Sheridan.|До входа в Eldrant.
fbs11|arte|Forbidden Spells · Meteor Storm|Fubras River|После получения последних двух камней войдите к реке с севера.
`),
  chapter('eldrant', 'Eldrant и дела перед финалом', 'После входа в Eldrant можно вернуться за поздними наградами. Сохранитесь до финального боя.', `
mbh08|item|Music Box House · Finale|Chesedonia|После первого входа в Eldrant поговорите с женщиной за прилавком на стороне Малькута. Сначала соберите предыдущие диски.
hdr01|title|Hopeless Dreamer|Sheridan|После посещения Nam Cobanda Isle и входа в Eldrant подойдите к Meeting Hall.
mbh09|title|Music Box House · Servant of Melodies|Sheridan|Собрав диски, поговорите с Иштар в доме с музыкальной шкатулкой.
ctw06|item|Catalyst Weapons · оружие Eldrant|Eldrant|После титула Swordsman of Lorelei решите головоломку со статуями, лестницами и переключателями Mieu. Обыщите открытый проход.|||bundle
lnc01|title|Locrian Colonel|Yulia City|Когда в Eldrant открыт путь к финалу, вернитесь в сад Тир. Нужны все четыре тренировки Hyperresonance.
fbo01|title|Final Battle Outfits|Grand Chokmah|Перед финальным боем вернитесь в тронный зал Пиони за костюмами для шести героев.
mcf19|title|Grand Master Chef|Grand Chokmah|После выбора Анис в сцене Miso Stew, получения Little Big Chef, Magical Pouch и All-Purpose Knife экипируйте Little Big Chef и поговорите с Сеземаном в штабе.
ctw07|boss|Catalyst Weapons · Nebilim|Nebilim’s Crag|Соберите все катализаторы и доберитесь через воздушную преграду на Albiore с Refined Flightstone. Победите Небилим, чтобы раскрыть силу оружия.
neb001|item|Tutti у Nebilim|Nebilim’s Crag|Украдите Capacity Core Tutti в бою у Небилим, используя подходящую технику с эффектом кражи. Перед боем сохранитесь.|До победы над Небилим.||cores
tcl01|title|Tactical Leader|Fabre Manor|Победите Небилим на Very Hard или Unknown и поговорите с Пером. Для выбора этих сложностей понадобится пройденная игра.||ng
cne04|scene|Contamination Effect · завершение|Grand Chokmah|После Спинозы и победы над Небилим посетите военный штаб.
clm02|game|Coliseum · одиночные разряды|Baticul|Пройдите Beginner, Intermediate и Advanced. Для всех персональных титулов и призов повторите Advanced каждым из шести героев.|||gray
clm03|game|Coliseum · командные разряды|Baticul|Закройте командные Beginner, Intermediate и Advanced. Перепроверьте награды и список врагов.|||gray
clm04|boss|Coliseum · команда гостей Tales|Baticul|После командного Advanced вернитесь за боем с героями других Tales. Победите гостей и проверьте награды для Collector’s Book.|||gray
col001|item|Collector’s Book · уникальные развилки крафта|Din’s Shop · Sheridan|Сверьте альтернативные награды кузнеца и особые заказы Дина. Перенос записей Collector’s Book позволяет закрыть взаимоисключающие награды следующим прохождением.|||items
col002|item|Куклы Tokunaga и предметы Дина|Chesedonia · Nam Cobanda Isle|Сверьте куклы из сундуков, складов, синтеза и цепочки Ant Lion Man. Отдельно проверьте рецепты редких Capacity Cores и снаряжения.|||din
col003|item|Полная проверка коллекций|Карта мира|Сверьте все 29 Search Points, Capacity Cores, трофеи разовых боёв и раннюю экипировку перед переносом Collector’s Book.|||items
`),
  chapter('ng-plus', 'После финала и New Game+', 'Сохраните Clear Data. Условия NG+ также отмечены в тех главах, где соответствующий контент открывается.', `
ng001|misc|Clear Data и Grade Shop|Финал|После титров сохраните Clear Data в отдельной ячейке. При новом прохождении выберите перенос нужных записей, титулов, рецептов, Cores и других параметров.||ng
ng002|arte|Дополнительные Mystic Artes|Повторное прохождение|Сверьте условия продвинутых Mystic Artes и усиленных вариантов для вашей версии, уровня и экипировки. У японской PS2 и западных изданий наборы различаются.||ng|gray
arf01|quest|Abyss Replica Facility · открыть вход|Sheridan · Ortion Cavern|На повторном прохождении после поздней части Eldrant и спасения чиглов найдите Шибу возле ангара Sheridan. Нужны оба улучшения полёта, Mieu Fire 2 и King’s Portrait.||ng
arf02|boss|Abyss Replica Facility · Replicantis|Ortion Cavern|Пройдите раскопки Шибы, разбейте машины Mieu Attack и победите Replicantis. Заберите Sunlight Chamber и уникальные сокровища боковых комнат.||ng|bundle
mcr04|title|Monster Collector · костюм Тир|Keterburg Hotel|Отнесите Katz трофеи Sand Worm, Behemoth и Sunlight Chamber от Replicantis.||ng
arf03|misc|Abyss Replica Facility на первом прохождении|Nintendo 3DS|В гайде BundleB описан обходной способ после получения Clear Data в другом слоте. При обычном маршруте ориентируйтесь на условие повторного прохождения.||3ds|bundle
ng003|misc|Проверить альтернативные сцены и награды|Keterburg · New Game+|На повторном прохождении поговорите с Ant Lion Man в иглу на северной площади Keterburg, чтобы открыть просмотрщик сценок. Вернитесь к развилкам Гинджи, военного маршрута Люка, Doctor Mambo и кузницы.||ng|skitIndex
`),
  { id: 'free-skits', title: 'Скиты вне сюжета', note: 'Сцены за бои, рецепты, костюмы и другие условия без фиксированного сюжетного этапа.', entries: [] },
];
