const heroes = [
  ['reid', 'Рид'], ['farah', 'Фара'], ['keele', 'Кил'],
  ['meredy', 'Мереди'], ['chat', 'Чат'], ['max', 'Макс'],
];

function numbered(count, label) {
  return Array.from({ length: count }, (_, index) => [String(index + 1), label(index + 1)]);
}

function recipeMastery(...recipes) {
  const steps = recipes.map(([id, title]) => [id, `Освоить ${title} до максимума`]);
  return [...steps, ['unlock', 'Приготовить ещё одно блюдо этим поваром и открыть рецепт']];
}

const tournament = numbered(3, round => `Выиграть раунд ${round}`);

const goals = {
  'craymel-ball': tournament,
  theater: [10, 50, 200, 1000, 5000, 20000, 100000, 500000].map((price, index) => [
    `act-${index + 1}`, `Посмотреть акт ${index + 1} · ${price.toLocaleString('ru-RU')} gald`,
  ]),
  'arena-capital': tournament,
  tim: [
    ['tent', 'Найти Тима за палаткой'],
    ['awning', 'Найти Тима под навесом лавки'],
    ['inn', 'Найти Тима у мебели в гостинице'],
    ['stew', 'Найти Тима за тканью у продавца похлёбки'],
    ['reward', 'Получить Rune Bottle у гостиницы'],
  ],
  balloons: [
    ...numbered(5, round => `Пройти раунд ${round}`),
    ['aya', 'Поговорить с Айей после пятого раунда'],
  ],
  'pro-bowler': tournament,
  'balloons-advanced': [
    ...numbered(5, round => `Пройти раунд ${round} второго набора`),
  ],
  siren: [
    ['pump', 'Найти оба ключа и откачать воду'],
    ['boss', 'Победить Siren'],
  ],
  'ship-remodel': numbered(4, cabin => `Переоборудовать каюту ${cabin}`),
  'arena-national': tournament,
  'arena-world': tournament,
  valkyrie: [
    ['tower', 'Решить головоломки семи этажей и добраться до вершины'],
    ['boss', 'Победить Valkyrie за Рида'], ['key', 'Забрать ключ к S.D.'],
  ],
  nereid: [
    ...numbered(5, floor => `Выиграть одиночный бой на этаже ${floor}`),
    ['6', 'Победить Nereid на шестом этаже и получить Hyper Gauntlet'],
  ],
  'hero-set': [
    ['sword', 'Excalibur'], ['armor', 'Golden Armor'], ['helm', 'Golden Helm'],
    ['shield', 'Blue Shield'], ['boots', 'Jet Boots'], ['gauntlet', 'Hyper Gauntlet'],
    ['equip', 'Надеть весь комплект на Рида одновременно'],
  ],
  auroras: [
    ['wall', 'Открыть Aurora Wall'], ['wave', 'Открыть Aurora Wave'], ['sword', 'Открыть Aurora Sword'],
  ],
  'craymel-all': [
    ['undine', 'Undine'], ['sylph', 'Sylph'], ['efreet', 'Efreet'], ['gnome', 'Gnome'],
    ['celsius', 'Celsius'], ['volt', 'Volt'], ['rem', 'Rem'], ['shadow', 'Shadow'],
    ['maxwell', 'Maxwell'], ['sekundes', 'Sekundes'],
  ],
  'all-artes': [
    ['reid', 'Рид · все боевые техники'], ['farah', 'Фара · все боевые техники'],
    ['keele', 'Кил · все доступные заклинания через Fringe'], ['meredy', 'Мереди · все доступные заклинания через Fringe'],
    ['chat', 'Чат · все боевые техники'], ['max', 'Макс · все боевые техники'],
  ],
  'fruit-sandwich': recipeMastery(['sandwiches', 'Sandwiches'], ['softcake', 'Softcake'], ['pudding', 'Fresh Fruit Pudding']),
  'nutrition-drink': recipeMastery(['steak', 'Steak'], ['juice', 'Fruit Juice'], ['salad', 'Garden Salad']),
  'power-noodles': recipeMastery(['hamburger', 'Hamburger'], ['ramen', 'Honeysweet Ramen'], ['rice', 'Crispy Rice Sandwich']),
  'master-seafood': recipeMastery(['hearty', 'Hearty Stew'], ['port', 'портовый рецепт Seafood Stew (Fish Stew в классических изданиях)'], ['hot', 'Hot Pot']),
  'potato-casserole': recipeMastery(['taters', 'Spicy Taters'], ['omurice', 'Omurice'], ['gratin', 'Gratin'], ['carbonara', 'Carbonara']),
  'mabo-curry': recipeMastery(['rice', 'Tuskan Rice'], ['tofu', 'Tofu'], ['curry', 'Red-Hot Curry'], ['parfait', 'Fruit Parfait']),
  'spicy-soup': recipeMastery(['borscht', 'Borscht'], ['noodles', 'Hot ’n’ Cold Noodles'], ['pasta', 'Pasta Pescatore']),
  'tuna-paella': recipeMastery(['calamari', 'Calamari'], ['shrimp', 'Spicy Icy Shrimp'], ['sushi', 'Astringent Sushi']),
  'all-cooks': heroes.map(([id, name]) => [id, `${name} · получить кулинарный титул`]),
  'battle-titles': [
    ...heroes.map(([id, name]) => [id, `${name} · достичь 99-го уровня`]),
    ['combo', 'Сделать комбо из 100 ударов'],
    ['speed', 'Выиграть бой быстрее чем за секунду'],
    ['gald', 'Накопить 10 000 000 gald'],
    ['retry', '100 повторов боя после поражения', 'Remastered'],
  ],
};

export function subgoalsFor(id) {
  return goals[id]?.map(([key, title, edition]) => ({ id: `${id}:${key}`, title, edition }));
}
