import { collectorItems, monsters } from './book-catalog.js?v=items-1';
import { itemAcquisition } from './item-acquisition-data.js';
import { availableIn, editionText, monsterInEdition } from './editions.js?v=items-1';
import { t } from './i18n.js?v=items-1';

const locations = new Map(itemAcquisition.map(([id, ...methods]) => [id, methods]));
const itemKey = name => name.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const idsByName = new Map(collectorItems.flatMap(({ id, name, alias }) =>
  [name, alias].filter(Boolean).map(value => [itemKey(value), id])));
const paymentNotes = new Set([16, 41, 47, 51, 62, 64, 74, 75, 111, 149, 165, 169, 229, 319, 338]);
const notesCoveredByLoot = new Set([113, 126, 232, 316]);
const sourceLabels = {
  'Cooking failure': 'Неудачное приготовление блюда',
  'Morle (Mazet, story)': 'Morle · Мазет, по сюжету',
  'First-class ferry (Inferia–Barole)': 'Переправа Инферия — Бароль, первый класс',
  'Jini (auction house)': 'Jini · аукционный дом',
  "Chat's Hut (basement)": 'Chat’s Hut · подвал',
};
const variants = new Map([
  [232, { 'PS1-JP': { find: [] }, default: { find: ['Luishka Station (Ticket Puncher quest)'] } }],
  [238, { 'PS1-JP': { find: [], rune: [] }, default: { find: ['Imen (water pump, after the attack)', 'Jini (dance hall)'] } }],
]);

export function buildAcquisition(edition) {
  const enemySources = new Map();
  for (const monster of monsters) {
    if (!availableIn(monster, edition)) continue;
    const localized = monsterInEdition(monster, edition);
    monster.loot.forEach((loot, index) => {
      if (!loot) return;
      const id = idsByName.get(itemKey(loot.replace(/\s*\([\d.]+%\)$/, '')));
      if (id === undefined) return;
      if (!enemySources.has(id)) enemySources.set(id, { drop: new Set(), steal: new Set() });
      const text = [localized.name, localized.place].filter(Boolean).join(' · ');
      enemySources.get(id)[index === 2 ? 'steal' : 'drop'].add(text);
    });
  }

  return entry => {
    const [find = [], buy = [], rune = []] = locations.get(entry.id) || [];
    const variant = variants.get(entry.id);
    const options = variant?.[edition] || variant?.default || {};
    const names = values => values.map(value => editionText(sourceLabels[value] || value, edition));
    const conversion = names(options.rune || rune).map(item => t('Преобразовать {item} с помощью Rune Bottle', { item }));
    const notes = entry.note && !notesCoveredByLoot.has(entry.id) ? [entry.note] : [];
    const payment = paymentNotes.has(entry.id);
    const enemies = enemySources.get(entry.id);
    return [
      ['Найти', [...(payment ? [] : notes), ...names(options.find || find), ...conversion]],
      ['Купить', [...(payment ? notes : []), ...names(buy)]],
      ['Добыча', [...(enemies?.drop || [])]],
      ['Украсть', [...(enemies?.steal || [])]],
    ].filter(([, entries]) => entries.length);
  };
}
