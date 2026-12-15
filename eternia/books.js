import { collectorItems, itemGroups, monsters, bookSources } from './book-catalog.js?v=items-1';
import { buildAcquisition } from './item-acquisition.js?v=items-1';
import { createCatalogProgress } from './progress.js?v=items-1';
import { bindFilters, normalize as normalized } from '../checklist-ui.js?v=shared-1';
import { availableIn, collectorInEdition, editionText, monsterInEdition } from './editions.js?v=items-1';
import { t } from './i18n.js?v=items-1';

const seen = 1;
const scanned = 2;
const lootBits = [4, 8, 16];
const lootMask = lootBits.reduce((flags, bit) => flags | bit, 0);

function node(tag, style, text) {
  const element = document.createElement(tag);
  if (style) element.className = style;
  if (text) element.textContent = t(text);
  return element;
}

function checkbox(label, accessibleName) {
  const wrapper = node('label');
  const input = node('input', 'book-check');
  input.type = 'checkbox';
  if (accessibleName) input.setAttribute('aria-label', accessibleName);
  wrapper.append(input, label);
  return { wrapper, input };
}

function selectControl(label, options) {
  const select = node('select');
  select.setAttribute('aria-label', t(label));
  for (const [value, title] of options) select.add(new Option(t(title), value));
  return select;
}

function collectorRow(entry, update) {
  const li = node('li', 'book-row');
  const description = node('span');
  description.append(node('strong', 'book-name', entry.name), node('span', 'book-meta', itemGroups[entry.group]));
  const { wrapper, input } = checkbox(description, `${t('Получено')} · ${entry.name}`);
  input.addEventListener('change', () => update(entry.id, input.checked ? () => 1 : () => 0, input));
  li.append(wrapper);
  if (entry.acquisition.length) {
    const details = node('details', 'book-acquisition');
    details.append(node('summary', '', 'Где получить'));
    const methods = node('dl');
    for (const [label, locations] of entry.acquisition) {
      const group = node('div');
      const definition = node('dd');
      const list = node('ul');
      for (const location of locations) list.append(node('li', '', location));
      definition.append(list);
      group.append(node('dt', '', label), definition);
      methods.append(group);
    }
    details.append(methods);
    li.append(details);
  }
  return {
    li,
    render(flags) { input.checked = Boolean(flags); li.classList.toggle('completed', Boolean(flags)); },
    search: normalized([entry.name, entry.alias, itemGroups[entry.group], t(itemGroups[entry.group]),
      ...entry.acquisition.flatMap(([label, locations]) => [label, t(label), ...locations])].join(' ')),
  };
}

function monsterOptions(entry) {
  const options = [[seen, 'Встречен'], [scanned, entry.optionalScan ? 'Характеристики (если открылись)' : 'Изучен (Spectacles)']];
  for (const [index, item] of entry.loot.entries()) {
    if (item) options.push([lootBits[index], `${t(index === 2 ? 'Кража' : 'Добыча')} · ${item}`]);
  }
  return options;
}

function monsterComplete(entry, flags) {
  return (flags & entry.requiredMask) === entry.requiredMask;
}

function monsterRow(entry, update) {
  const li = node('li', 'book-row');
  const heading = node('div', 'book-entry-heading');
  const number = String(entry.id).padStart(3, '0');
  heading.append(node('span', 'monster-number', `№${number}`), node('h3', 'book-name', entry.name));
  li.append(heading);
  if (entry.place) li.append(node('p', 'book-meta', entry.place));
  if (entry.note) li.append(node('p', 'book-meta', entry.note));
  const list = node('div', 'monster-flags');
  const fields = monsterOptions(entry).map(([bit, title]) => {
    const { wrapper, input } = checkbox(node('span', '', title), `№${number} ${entry.name} · ${t(title)}`);
    input.addEventListener('change', () => update(entry.id, previous => {
      if (input.checked) return previous | seen | bit;
      if (bit === seen && (previous & ~seen)) return previous;
      return previous & ~bit;
    }, input));
    list.append(wrapper);
    return { bit, input };
  });
  li.append(list);
  return {
    li,
    render(flags) {
      for (const { bit, input } of fields) {
        input.checked = Boolean(flags & bit);
        input.disabled = bit === seen && Boolean(flags & ~seen);
      }
      li.classList.toggle('completed', monsterComplete(entry, flags));
    },
    search: normalized([number, String(entry.id), entry.name, entry.alias, entry.place, ...entry.loot, entry.note].filter(Boolean).join(' ')),
  };
}

const groups = Object.entries(itemGroups);
const books = {
  collector: {
    title: 'Книга коллекционера',
    intro: () => 'Книгу можно взять у старейшины в Rasheans, на верхней полке его дома.',
    help: edition => edition === 'PS1-JP'
      ? 'Отмечайте предметы после их появления в книге. Для PocketStation добавлены четыре записи Eterpoke. Для части предметов приводятся японские названия, для остальных — английские.'
      : 'Отмечайте предметы после их появления в книге. Каталог основан на перечне Remastered с проверенными названиями выбранного издания.',
    placeholder: 'Название предмета или место получения',
    typeOptions: [['', 'Все категории'], ...groups],
    statusOptions: [['', 'Вся коллекция'], ['missing', 'Не получено'], ['complete', 'Получено']],
    items: collectorItems.map(entry => ({ ...entry, mask: 1 })),
    localizeFor(edition) {
      const acquisition = buildAcquisition(edition);
      return entry => {
        const localized = collectorInEdition(entry, edition);
        return { ...localized, acquisition: acquisition(localized) };
      };
    },
    matchType: (type, entry) => !type || entry.group === type,
    matchStatus: (status, _entry, flags) => !status || (status === 'complete' ? Boolean(flags) : !flags),
    stats: [['Получено', () => true, (_entry, flags) => Boolean(flags)]],
    row: collectorRow,
    sources: bookSources.collector,
  },
  monsters: {
    title: 'Справочник монстров',
    intro: edition => t('В {book} 256 записей, от №000 до №255. Мазет отдаёт справочник в Morle после событий в лесу.', { book: editionText('Monster Compendium', edition) }),
    help: () => 'Первой встречи достаточно для записи и прогресса к титулу. Отмечайте изучение, когда в книге открылись характеристики, обычно после Spectacles. Добычу и кражу отмечайте отдельно, когда получили предмет именно от этого врага. У духов Нерейда №235 и №255 галочка характеристик добровольная. Отслеживание полного изучения обходится без неё.',
    placeholder: 'Имя, № монстра, локация или добыча',
    typeOptions: [['', 'Все монстры'], ['limited', 'Ограниченные встречи']],
    statusOptions: [['', 'Любой прогресс'], ['unseen', 'Не встречены'], ['unscanned', 'Без Spectacles'], ['missing-loot', 'Не вся добыча'], ['complete', 'Полные записи']],
    items: monsters.map(entry => {
      const mask = monsterOptions(entry).reduce((flags, [bit]) => flags | bit, 0);
      return { ...entry, mask, requiredMask: entry.optionalScan ? mask & ~scanned : mask };
    }),
    localize: monsterInEdition,
    matchType: (type, entry) => !type || entry.limited,
    matchStatus(status, entry, flags) {
      if (status === 'unseen') return !(flags & seen);
      if (status === 'unscanned') return Boolean(entry.requiredMask & scanned) && !(flags & scanned);
      if (status === 'missing-loot') return (flags & lootMask) !== (entry.mask & lootMask);
      if (status === 'complete') return monsterComplete(entry, flags);
      return true;
    },
    stats: [
      ['Встречено', () => true, (_entry, flags) => Boolean(flags & seen)],
      ['Изучены характеристики', entry => Boolean(entry.requiredMask & scanned), (_entry, flags) => Boolean(flags & scanned)],
      ['Записи со всей добычей', entry => Boolean(entry.mask & lootMask), (entry, flags) => (flags & lootMask) === (entry.mask & lootMask)],
      ['Полные записи', () => true, monsterComplete],
    ],
    row: monsterRow,
    sources: bookSources.monsters,
  },
};

function mountBook(panel, key, initialEdition, onCollectorChange) {
  const options = books[key];
  const progress = createCatalogProgress(key, options.items);
  let values = progress.read();
  const header = node('div', 'main-heading');
  header.append(node('h2', '', options.title));
  const stats = node('div', 'book-progress');
  const counters = options.stats.map(([title, applicable, matches]) => {
    const card = node('div', 'book-stat');
    const count = node('strong');
    card.append(node('span', '', title), count);
    stats.append(card);
    return { count, applicable, matches };
  });
  const intro = node('p', 'book-intro');
  const help = node('details', 'book-help');
  const instructions = node('p');
  help.append(node('summary', '', 'Как отмечать'), instructions);
  const controls = node('div', 'toolbar book-toolbar');
  const fields = node('div', 'fields');
  const search = node('input');
  search.type = 'search';
  search.placeholder = t(options.placeholder);
  search.setAttribute('aria-label', t(options.placeholder));
  const searchField = node('label', 'search');
  const icon = node('span', 'search-icon');
  icon.setAttribute('aria-hidden', 'true');
  searchField.append(icon, search);
  const group = selectControl(key === 'collector' ? 'Категория предметов' : 'Тип встречи', options.typeOptions);
  const status = selectControl('Состояние записи', options.statusOptions);
  fields.append(searchField, group, status);
  const countLabel = node('p', 'status');
  countLabel.setAttribute('role', 'status');
  const warning = node('p', 'storage-notice', 'Браузер заблокировал сохранение. Изменения действуют до перезагрузки.');
  warning.setAttribute('role', 'status');
  warning.hidden = true;
  controls.append(fields, countLabel, warning);
  const list = node('ul', key === 'collector' ? 'book-list collector-list' : 'book-list');
  const empty = node('p', 'empty', 'По этим фильтрам ничего не найдено.');
  const links = node('p', 'book-footnote');
  options.sources.forEach(([label, url], index) => {
    const link = node('a', '', label);
    link.href = url;
    if (index) links.append(document.createTextNode(' · '));
    links.append(link);
  });
  let rows;
  panel.append(header, intro, stats, help, controls, list, empty, links);
  bindFilters(`eternia:filters:${key}`, {
    search, toggles: {}, selects: { group, status }, onChange: render, onError: () => { warning.hidden = false; },
  });
  window.addEventListener('storage', event => {
    if (event.key === null || event.key.startsWith(`eternia:${key}:`)) refresh();
  });
  setEdition(initialEdition);

  function setEdition(edition) {
    intro.textContent = t(options.intro(edition));
    instructions.textContent = t(options.help(edition));
    const localize = options.localizeFor?.(edition) || (entry => options.localize(entry, edition));
    rows = options.items.filter(entry => availableIn(entry, edition)).map(entry => {
      const localized = localize(entry);
      return { entry: localized, ...options.row(localized, change) };
    });
    list.replaceChildren(...rows.map(row => row.li));
    refresh();
  }

  function change(id, transform, input) {
    warning.hidden = progress.update(id, transform);
    values = progress.read();
    render();
    if (key === 'collector') onCollectorChange();
    if (input.closest('li').hidden) search.focus({ preventScroll: true });
  }

  function render() {
    const query = normalized(search.value).trim();
    const number = key === 'monsters' && /^(?:[#№]\s*)?(\d{1,3})$/.exec(query);
    const terms = query.split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const row of rows) {
      const flags = values.get(row.entry.id) || 0;
      row.render(flags);
      const found = number ? row.entry.id === Number(number[1]) : terms.every(term => row.search.includes(term));
      row.li.hidden = !found || !options.matchType(group.value, row.entry) || !options.matchStatus(status.value, row.entry, flags);
      if (!row.li.hidden) visible++;
    }
    const text = t('Показано {shown} из {total}', { shown: visible, total: rows.length });
    if (countLabel.textContent !== text) countLabel.textContent = text;
    empty.hidden = visible > 0;
    for (const { count, applicable, matches } of counters) {
      const items = rows.map(row => row.entry).filter(applicable);
      count.textContent = `${items.filter(entry => matches(entry, values.get(entry.id) || 0)).length} / ${items.length}`;
    }
  }

  function refresh() {
    values = progress.read();
    render();
  }

  return { refresh, setEdition };
}

export function initializeBooks(initialEdition, onCollectorChange) {
  const mounted = new Map();
  let edition = initialEdition;
  return {
    open(id) {
      if (!Object.hasOwn(books, id)) return;
      if (!mounted.has(id)) mounted.set(id, mountBook(document.getElementById(id), id, edition, onCollectorChange));
      else mounted.get(id).refresh();
    },
    setEdition(value) {
      edition = value;
      for (const book of mounted.values()) book.setEdition(value);
    },
  };
}
