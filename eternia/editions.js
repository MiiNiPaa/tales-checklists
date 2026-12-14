import { japaneseMonsterNames } from './ps1-jp-monsters.js';
import { skitCode } from './skit-catalog.js';
import { language, t } from './i18n.js?v=bilingual-1';

export const editionNames = {
  Remastered: 'Remastered',
  PSP: 'PSP · Европа',
  PS1: 'PS1 · Северная Америка',
  'PS1-JP': 'PS1 · Япония',
};

export function availableIn(entry, edition) {
  if (entry.excludedEdition === edition) return false;
  if (entry.editions) return entry.editions.includes(edition);
  if (!entry.edition) return true;
  return entry.edition === edition || (entry.edition === 'PS1' && edition === 'PS1-JP');
}

// English names used by the classic releases. See the source links in the books.
const classicItems = {
  "Arche's Ribbon": 'Arche Ribbon',
  "Cress's Bandana": "Cress' Bandana",
  'Hand Fan': 'Uchiwa',
  "Rozania's Dress": "Losagna's Dress",
  'Ultus Script': 'Drama Script',
  'Sphere of Light': 'Light Sphere',
  'Sphere of Darkness': 'Dark Sphere',
  'Monster Compendium': 'Monster Collection',
};

const japaneseItems = {
  'Hand Fan': 'うちわ',
  'Smash Cape': 'スマッシュマント',
  'Technical Ring': 'テクニカルリング',
  Sephira: 'セフィラ',
  'Wind Bell': 'ウィンドベル',
  'Goat Horn': 'やまつの',
  'Dried Peels': 'ほしかわ',
  'Firewood Bug': 'たきぎむし',
};

const classicMonsters = {
  2: 'Night Flyer', 6: 'Anchor Lizard', 21: 'Heavy Snake', 25: 'Volt',
  58: 'Hard Horn', 61: 'Madman', 84: 'Culprit', 88: 'G.Spider',
  91: 'River Sickle', 200: 'Hominicle', 202: 'Gallows', 225: 'Hyades',
  236: 'Falsea Horns', 237: 'Criminal', 247: 'Jungler',
};

const classicText = { ...classicItems, Caprihorn: 'Falsea Horns', 'Glimmer Spire': 'Tower of Radiance' };
const japaneseText = { ...japaneseItems, Caprihorn: japaneseMonsterNames[236] };

function textFormatter(names) {
  const replacements = new Map(Object.entries(names).map(([name, label]) => [name.toLowerCase(), label]));
  const pattern = [...replacements.keys()].map(name => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replaceAll("'", "['’‘]")).join('|');
  const namesInText = new RegExp(`(?<![A-Za-z0-9])(?:${pattern})(?![A-Za-z0-9])`, 'gi');
  return value => value?.replace(namesInText, name => replacements.get(name.toLowerCase().replace(/[’‘]/g, "'")));
}

const formatClassic = textFormatter(classicText);
const formatJapanese = textFormatter(japaneseText);

export function editionText(value, edition) {
  value = t(value);
  if (edition === 'Remastered') return value;
  return edition === 'PS1-JP' ? formatJapanese(value) : formatClassic(value);
}

const japaneseQuests = {
  'smash-cape': {
    title: 'Пропавший меч · Eterpoke 1',
    guide: 'После разрешения на посадку поговорите со стариком у арены, мужчиной у магазина брони, солдатом у ворот замка и солдатом у стойки арены. Верните меч старику за Eterpoke 1 (エタポケ1). Пройдите игру на PocketStation и принесите результат старику за Smash Cape.',
  },
  'ticket-puncher': {
    title: 'Пропавший компостер · Eterpoke 3',
    guide: 'Поговорите с проводниками в Luishka и Imen. В библиотеке выберите 1, 1, 3, 1, 3, 2. Верните компостер в Luishka за Eterpoke 3 (エタポケ3). После PocketStation покажите результат Карлайлу в Mintche за титул и продукты.',
  },
  'elder-finish': {
    title: 'Лекарство старейшины · Eterpoke 4',
    guide: 'Посетите источники с 15 Kirima и получите Dried Peels. Отнесите их вместе с Firewood Bug и Goat Horn знатоку в Rasheans и отдайте лекарство старейшине за Eterpoke 4 (エタポケ4). Пройдите игру на PocketStation и покажите результат старейшине за Wind Bell.',
  },
};

const classicSkitDetails = {
  32: { guide: 'Выучите Fish Stew в порту Инферии и приготовьте его. Затем выйдите на карту и разбейте лагерь.' },
  284: { guide: 'После прибытия в порт Бароля выиграйте бой на карте и нажмите Select.', deadline: 'До первого входа в город Бароль.' },
  342: { guide: 'Нажмите Select сразу после прибытия в порт Бароля. Подсказка также появляется на некоторых следующих этапах, в том числе после первого входа в шахту Гнома и дом Чат.', deadline: 'Для первой возможности проверьте до боя у Бароля и до входа в город.' },
};

export function routeInEdition(entry, edition) {
  const quest = edition === 'PS1-JP' ? japaneseQuests[entry.id] : null;
  const classicSkit = edition !== 'Remastered' && entry.skitNumber;
  const details = classicSkit ? classicSkitDetails[classicSkit] : null;
  const opening = edition === 'Remastered' ? 'Лабиринт откроется после входа в Shizel Castle, уже на первом прохождении.' : 'Загрузите сохранение после финала, чтобы открыть лабиринт.';
  const guide = entry.id === 'nereid' ? `${t(opening)} ${t(entry.guide)}` : details?.guide || quest?.guide || entry.guide;
  let title = quest?.title || entry.title;
  if (entry.skitNumber) {
    const separator = entry.title.indexOf(' · ');
    const number = classicSkit ? skitCode(classicSkit) : entry.title.slice(0, separator).replace('№', language === 'en' ? '#' : '№');
    title = `${number} · ${t(entry.title.slice(separator + 3))}`;
  }
  return {
    title: editionText(title, edition),
    place: editionText(entry.place, edition),
    guide: editionText(guide, edition),
    deadline: editionText(details?.deadline || entry.deadline, edition),
  };
}

const japaneseItemNotes = {
  'Smash Cape': 'Верните пропавший меч старику у Royal Arena. Затем пройдите Eterpoke 1 на PocketStation и покажите ему результат.',
  'Technical Ring': 'Пройдите Eterpoke 2 на PocketStation и покажите результат Бонзу возле помпы в Imen.',
  Sephira: 'Добыча с Siren. За возвращение компостера в Luishka выдают Eterpoke 3.',
  'Wind Bell': 'Пройдите Eterpoke 4 на PocketStation и покажите результат старейшине Rasheans.',
};

export function collectorInEdition(entry, edition) {
  const name = editionText(entry.name, edition);
  const note = edition === 'PS1-JP' ? japaneseItemNotes[entry.name] || entry.note : entry.note;
  return { ...entry, name, alias: [entry.name, entry.alias].filter(Boolean).join(' '), note: editionText(note, edition) };
}

export function monsterInEdition(entry, edition) {
  let name = entry.name;
  if (edition === 'PS1-JP') name = japaneseMonsterNames[entry.id];
  else if (edition !== 'Remastered') name = classicMonsters[entry.id] || name;

  let note = entry.note;
  if (entry.id === 230) {
    note = edition === 'Remastered' ? 'Особый бой Royal Arena. Бой можно повторить.' : 'Особый бой Royal Arena. Сохранитесь и выставьте Hard или выше, чтобы встретить Arche.';
  }
  if (entry.id === 231) {
    note = 'Появляется рядом с Cress на Hard или выше.';
    if (edition !== 'Remastered') note = `${t(note)} ${t('Выставьте сложность до первого особого боя.')}`;
  }
  return {
    ...entry, name,
    alias: [entry.name, entry.alias, ...entry.loot].filter(Boolean).join(' '),
    place: editionText(entry.place, edition),
    note: editionText(note, edition),
    loot: entry.loot.map(item => editionText(item, edition)),
  };
}
