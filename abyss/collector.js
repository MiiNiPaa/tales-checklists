import { read } from '../checklist-storage.js?v=shared-1';
import { chapters } from './data.js?v=collector-1';
import { collectorItems } from './collector-items.js';
import { language, t } from './i18n.js?v=shared-2';
import { checkPrefix, isChecked, setChecked } from './progress.js?v=shared-1';

export const bookCategories = {
  tools: 'Расходники и инструменты', food: 'Ингредиенты', cores: 'Capacity Cores', chambers: 'Fon Slot Chambers',
  trade: 'Торговые материалы', weapon: 'Оружие', armor: 'Доспехи', accessories: 'Аксессуары', valuables: 'Ключевые предметы',
};

// Only goals that already track obtaining the item reuse the route checkbox.
export const bookObjectives = {
  cbk01: ['valuables06-52', 'valuables06-02'],
  cc002: ['valuables01-07'], akz001: ['valuables01-10'], bdf02: ['valuables06-53'],
  aab01: ['valuables06-60'], gya02: ['valuables06-59'], cdc01: ['valuables06-03'],
  mbh01: ['valuables06-45'], swd02: ['weapon02-23'], sp001: ['valuables06-10'], fbs01: ['valuables06-58'],
  war003: ['valuables06-08'], tt001: ['accessories01-05'], tsp02: ['accessories06-15'],
  mbh03: ['valuables06-46'], kgp01: ['valuables06-42'], mbh04: ['valuables06-47'],
  caf01: ['valuables06-54', 'valuables06-55', 'valuables06-56'],
  shop01: ['armor06-08', 'accessories04-04'], shop02: ['armor02-09', 'armor03-09'],
  mbh05: ['valuables06-48'], ctw02: ['weapon01-40'], dwk01: ['valuables06-38'],
  mhr01: ['valuables06-57'], ufs01: ['valuables06-26'], ctw03: ['weapon03-32'],
  mbh06: ['valuables06-49'], ufs02: ['valuables06-27'], mcr02: ['weapon03-26'],
  mbh07: ['valuables06-50'], ctw04: ['weapon04-28'], mcr03: ['accessories02-12'],
  swd03: ['weapon01-34'], jwg03: ['weapon01-43'], aln06: ['accessories01-12'],
  ctw05: ['weapon02-31'], mbh08: ['valuables06-51'], neb001: ['valuables01-30'],
};

// These goals also track a quest, a fight, or a choice. A catalog check records acquisition only.
export const bookReferences = {
  ctw01: ['weapon01-39'], ctw06: ['weapon02-32', 'valuables01-29'],
  whs01: ['accessories06-13', 'tool01-04', 'accessories12-05'],
  whs02: ['accessories08-07', 'tool01-02', 'weapon02-19'],
  whs03: ['tool01-01', 'accessories08-09', 'accessories01-07'],
  whs04: ['tool01-01', 'tool04-02', 'accessories07-06'],
  war006: ['tool01-05', 'tool02-07', 'tool02-10'],
  bsm01: ['armor01-09', 'accessories02-06', 'armor05-07'],
  bsm02: ['weapon02-10', 'weapon03-11', 'armor02-09'],
  bsm03: ['weapon01-27', 'armor01-19', 'weapon04-16'],
  arf02: ['valuables02-04', 'valuables06-63', 'weapon03-28', 'weapon04-25'],
  dgb01: ['valuables06-28'], cgr01: ['valuables06-61', 'valuables06-62'],
  csz01: ['valuables06-19'], srg01: ['valuables06-36'], srg02: ['valuables06-37'],
  clm04: ['armor01-21'],
};

export const bookOverviewGoals = new Set(['cbk02', 'earlych', 'col001', 'col002', 'col003']);
export const bookRouteSteps = {
  akz001: 'Осмотреть остальные сундуки',
  caf01: 'Вернуться на базу Кимласки',
};

const itemNames = new Map(collectorItems.map(([id, , name]) => [id, name]));
const routes = new Map(Object.entries(bookObjectives).flatMap(([routeId, ids]) => ids.map(id => [id, routeId])));
const refs = new Map(Object.entries(bookReferences).flatMap(([routeId, ids]) => ids.map(id => [id, routeId])));
const destinations = new Map(chapters.flatMap(chapter => chapter.entries.map(entry => [entry.id, { entry, chapter }])));

export const bookTitle = id => itemNames.get(id);
export function bookKey(id) {
  const route = routes.get(id);
  return route && bookObjectives[route].length === 1 && !bookRouteSteps[route] ? route : 'collector:' + id;
}

export function migrateBookChecks() {
  for (const [route, ids] of Object.entries(bookObjectives)) {
    if ((ids.length < 2 && !bookRouteSteps[route]) || !isChecked(route)) continue;
    // Only fill missing values. An explicit zero from the catalog survives reloading.
    const keys = ids.map(bookKey);
    if (bookRouteSteps[route]) keys.push(route + ':route');
    for (const id of keys) {
      if (read(checkPrefix + id) === null) setChecked(id, true);
    }
  }
}

const methods = {
  shop: 'Магазин', chest: 'Находка', quest: 'Побочное событие или мини-игра', drop: 'Добыча', steal: 'Кража',
  point: 'Точка поиска', craft: 'Синтез у Дина', story: 'По сюжету', initial: 'В начальном снаряжении',
  other: 'Другой способ указан в источнике',
};

const aliases = {
  'armor06-08': 'Iron Mittens', 'armor06-11': 'Snow Gloves', 'armor06-12': 'Mythril Gloves',
  'valuables06-03': 'Character Disk', 'weapon01-28': 'Celcius Calibur', 'weapon03-28': 'Gugnir',
  'weapon04-17': 'Anclent Bow Enkrent Bow', 'valuables06-63': 'Gold Detector', 'tool04-01': 'Spectacles',
};

const deadlines = {
  'valuables06-02': 'cbk01', 'valuables06-52': 'cbk01', 'valuables01-07': 'cc002', 'valuables01-10': 'akz001',
  'valuables06-53': 'bdf02', 'weapon02-23': 'swd02', 'valuables06-08': 'war003', 'valuables06-38': 'dwk01',
  'valuables06-54': 'caf01', 'valuables06-55': 'caf01', 'valuables06-56': 'caf01', 'valuables06-57': 'mhr01',
  'valuables01-30': 'neb001',
};

const notes = {
  'valuables06-34': ['Победите в командном разряде Advanced в колизее Baticul.', 'Win the Advanced team event at Baticul Coliseum.'],
  'valuables06-63': ['Победите реплики God-Generals в Abyss Replica Facility. Детектор выдаётся в этом бою, до встречи с Replicantis. Обычно нужен New Game+.', 'Defeat the God-General replicas in the Abyss Replica Facility. This battle awards the detector before the Replicantis encounter. Normally requires New Game+.'],
  'armor06-05': ['Сундук в Akzeriuth можно пропустить. Позже перчатки продают в Belkend.', 'The Akzeriuth chest can be missed. The gloves are sold in Belkend later.'],
  'weapon01-27': ['Выберите меч в третьем заказе кузнеца Sheridan. За одно прохождение у этого заказа одна награда.', 'Choose a sword for the third Sheridan blacksmith order. The order awards one item per playthrough.'],
  'armor01-19': ['Выберите доспех в третьем заказе кузнеца Sheridan. Для альтернативных наград перенесите книгу через Grade Shop.', 'Choose armor for the third Sheridan blacksmith order. Carry the book over through the Grade Shop to collect the alternatives.'],
  'weapon04-16': ['Выберите лук в третьем заказе кузнеца Sheridan. Для альтернативных наград перенесите книгу через Grade Shop.', 'Choose a bow for the third Sheridan blacksmith order. Carry the book over through the Grade Shop to collect the alternatives.'],
};

function pointRoute(acquisition) {
  const point = acquisition.find(([method]) => method === 'point')?.[1];
  const number = Number(point?.match(/^SP (\d+)$/)?.[1]);
  return number >= 1 && number <= 18 ? '#search-points-search-' + String(number).padStart(2, '0') : undefined;
}

export function bookRows(supportsVersion) {
  return collectorItems.map(([id, category, name, japanese, acquisition, extra]) => {
    const target = destinations.get(routes.get(id) ?? refs.get(id));
    const route = target && supportsVersion(target.entry) ? target : undefined;
    const deadline = t(destinations.get(deadlines[id])?.entry.deadline);
    const searchPoint = pointRoute(acquisition);
    const onlyFacility = acquisition.every(([, ...places]) => places.length === 1 && places[0] === 'Abyss Replica Facility');
    const summary = acquisition.map(([method, ...places]) => [t(methods[method]), places.join(', ')].filter(Boolean).join(' · ')).join(' / ');
    const note = notes[id]?.[language === 'en' ? 1 : 0] ?? (routes.has(id) && route ? t(route.entry.description) : '');
    const sourceId = id.replace(/\d+-\d+$/, '');
    return {
      id, key: bookKey(id), category, title: name, condition: [note, summary].filter(Boolean).join('\n'),
      deadline, missable: Boolean(deadline),
      place: onlyFacility ? t('Abyss Replica Facility · обычно New Game+') : route ? t(route.entry.location) : '',
      chapter: route ? t(route.chapter.title) : searchPoint ? t('Точки поиска') : '',
      routeHref: route ? '#route-entry-' + route.entry.id : searchPoint,
      alternative: extra === 'grab-bag' ? t('Один из вариантов получения — Grab Bag.') : '',
      search: [japanese, aliases[id]].filter(Boolean).join(' '),
      source: `https://omoteura.com/toa/item-${sourceId}.html#${id}`,
    };
  });
}
