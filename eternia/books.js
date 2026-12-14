import { collectorItems, itemGroups, monsters, bookSources } from './book-catalog.js';
import { createCatalogProgress } from './progress.js';
import { availableIn, collectorInEdition, editionText, monsterInEdition } from './editions.js?v=bilingual-1';
import { t } from './i18n.js?v=bilingual-1';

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

function normalized(value) {
  return value.toLowerCase().replaceAll('ё', 'е').replace(/[’‘]/g, "'");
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
  if (entry.note) description.append(node('span', 'book-meta', entry.note));
  const { wrapper, input } = checkbox(description, `${t('Получено')} · ${entry.name}`);
  input.addEventListener('change', () => update(entry.id, input.checked ? () => 1 : () => 0, input));
  li.append(wrapper);
  return {
    li,
    render(flags) { input.checked = Boolean(flags); li.classList.toggle('completed', Boolean(flags)); },
    search: normalized(`${entry.name} ${entry.alias || ''} ${itemGroups[entry.group]} ${t(itemGroups[entry.group])} ${entry.note || ''}`),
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
    localize: collectorInEdition,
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

function mountBook(panel, key, initialEdition) {
  const options = books[key];
  const progress = createCatalogProgress(document, key, options.items, location.protocol === 'https:');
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
  const warning = node('p', 'cookie-error', 'Браузер заблокировал запись cookies. Отметки могут потеряться после перезагрузки.');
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
  search.addEventListener('input', render);
  group.addEventListener('change', render);
  status.addEventListener('change', render);
  setEdition(initialEdition);

  function setEdition(edition) {
    intro.textContent = t(options.intro(edition));
    instructions.textContent = t(options.help(edition));
    rows = options.items.filter(entry => availableIn(entry, edition)).map(entry => {
      const localized = options.localize(entry, edition);
      return { entry: localized, ...options.row(localized, change) };
    });
    list.replaceChildren(...rows.map(row => row.li));
    refresh();
  }

  function change(id, transform, input) {
    warning.hidden = progress.update(id, transform);
    values = progress.read();
    render();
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

export function initializeBookTabs(initialEdition) {
  const tabs = [...document.querySelectorAll('.view-tabs [role="tab"]')];
  const panels = new Map(tabs.map(link => [link, document.getElementById(link.getAttribute('aria-controls'))]));
  const mounted = new Map();
  let edition = initialEdition;
  let active;

  function activate(link) {
    active = link;
    for (const [tab, panel] of panels) {
      tab.setAttribute('aria-selected', String(tab === link));
      tab.tabIndex = tab === link ? 0 : -1;
      panel.hidden = tab !== link;
    }
    const panel = panels.get(link);
    if (books[panel.id] && !mounted.has(link)) mounted.set(link, mountBook(panel, panel.id, edition));
    else mounted.get(link)?.refresh();
  }

  function go(link) {
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    activate(link);
  }

  function followHash() {
    const linked = tabs.find(link => link.hash === location.hash);
    const wasBook = active && active !== tabs[0];
    activate(linked || tabs[0]);
    if (wasBook && !linked && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }

  for (const [index, link] of tabs.entries()) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      go(link);
    });
    link.addEventListener('keydown', event => {
      const target = { ' ': index, Home: 0, End: tabs.length - 1, ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      go(tabs[target]);
      tabs[target].focus();
    });
  }
  window.addEventListener('hashchange', followHash);
  window.addEventListener('focus', () => mounted.get(active)?.refresh());
  followHash();
  return {
    setEdition(value) {
      edition = value;
      for (const book of mounted.values()) book.setEdition(value);
    },
  };
}
