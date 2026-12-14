import { createTranslator, initializeSiteLanguage, language } from '../site-language.js?v=shared-1';
import { read, write, setCheckbox } from '../checklist-storage.js?v=shared-1';
import { bindFilters, byId, categoryFilter, checklistTabs, element, normalize, termsFor, pressed, subgoalChecklist } from '../checklist-ui.js?v=shared-1';
import { categories, chapters, editions, sources } from './data.js?v=1';
import { enemySkills, limits, skillCopies, summons, weapons } from './collections.js?v=1';

const english = {
  'Final Fantasy VII — чеклист прохождения': 'Final Fantasy VII — Completion Checklist',
  'Хронологический чеклист побочных заданий, коллекций и пропускаемого контента оригинальной Final Fantasy VII.': 'A chronological checklist of side quests, collections, and missables in the original Final Fantasy VII.',
  'К чеклисту': 'Skip to checklist',
  'Навигация по прохождению': 'Checklist navigation',
  'Чеклист прохождения': 'Completion Checklist',
  'Прогресс маршрута': 'Route progress',
  'Сюжетные этапы': 'Story milestones',
  'Источники': 'Sources',
  'Выбор игры': 'Game selection',
  'Издание': 'Edition',
  'Язык': 'Language',
  'Оригинальная игра 1997 года': 'Original 1997 game',
  'Побочные задания, секреты и пропускаемый контент по трём дискам оригинальной игры.': 'Side quests, secrets, and missable content across all three original discs.',
  'Чеклисты Final Fantasy VII': 'Final Fantasy VII checklists',
  'Маршрут': 'Route',
  'Коллекции': 'Collections',
  'Поиск и фильтры': 'Search and filters',
  'Поиск по маршруту': 'Search the route',
  'Квест, предмет или локация': 'Quest, item, or location',
  'Пропускаемое': 'Missable',
  'Не выполнено': 'Unfinished',
  'Категории': 'Categories',
  'Фильтры по категориям': 'Category filters',
  'Сбросить категории': 'Reset categories',
  'Для отметок и фильтров нужен JavaScript.': 'Enable JavaScript to use the checklist and filters.',
  'По этим фильтрам ничего не найдено.': 'Nothing matches these filters.',
  'Сбросить фильтры': 'Reset filters',
  'Маршрут рассчитан на западные издания PlayStation, японское International и их порты. В описаниях есть сюжетные спойлеры.': 'This route covers the Western PlayStation editions, Japan’s International release, and their ports. Descriptions contain story spoilers.',
  'Отметки сохраняются в этом браузере и общие для русского и английского интерфейса.': 'Checks are saved in this browser and shared across both interface languages.',
};

const en = language === 'en';
const localized = parts => parts[en ? 1 : 0];
const tr = (ru, englishText) => en ? englishText : ru;
const t = createTranslator(english);
initializeSiteLanguage(t);

const search = byId('search');
const edition = byId('version');
const missable = byId('missable');
const unfinished = byId('unfinished');
const mobile = matchMedia('(max-width: 790px)');
const prefix = 'ff7:check:';
const editionKey = 'ff7:edition';
const categoryKey = 'ff7:categories';
const checked = new Set();
const stores = new Set();
const destinations = new Map();
const groups = [];
const catalogs = [];
const routeData = new Map(chapters.flatMap(chapter => chapter.entries.map(entry => [entry.id, { chapter, entry }])));
const skillIds = new Set(enemySkills.map(skill => skill.id));
const collectionIdsByRoute = new Map();
for (const item of [...summons, ...limits, ...weapons, ...skillCopies]) {
  if (!collectionIdsByRoute.has(item.route)) collectionIdsByRoute.set(item.route, []);
  collectionIdsByRoute.get(item.route).push(item);
}
let forcedRoute = '';
function storageError() {
  byId('storage-error').hidden = false;
}

function save(key, value) {
  if (!write(key, value)) storageError();
}

function setChecks(keys, value) {
  for (const key of keys) {
    if (value) checked.add(key);
    else checked.delete(key);
    save(prefix + key, value ? '1' : null);
  }
  refresh();
}

const countLabel = (done, total) => tr(`${done} из ${total} отмечено`, `${done} of ${total} checked`);

function link(label, href, className) {
  const node = element('a', className, label);
  node.href = href;
  return node;
}

function sourceLink(key) {
  const source = sources[key];
  const node = link(localized(source), source[2], 'entry-source');
  node.target = '_blank';
  node.rel = 'noopener noreferrer';
  return node;
}

function checkbox(keys) {
  const input = element('input');
  input.type = 'checkbox';
  keys.forEach(key => stores.add(key));
  input.addEventListener('change', () => setChecks(keys, input.checked));
  const update = () => {
    const done = keys.filter(key => checked.has(key)).length;
    setCheckbox(input, done, keys.length);
    return done;
  };
  return { input, update };
}

function progressKeys(item) {
  const key = item.key ?? item.id;
  if (skillIds.has(key)) return skillCopies.map(copy => ({ key: `${key}:${copy.id}`, title: copy.title }));
  if (item.steps) return item.steps.map(step => ({ key: step.key ?? `${item.id}:${step.id}`, title: step.title }));
  return [{ key, title: item.title }];
}

function row(item, id, target) {
  const { title, how, deadline, versions, category, source, enemies, route, catalog } = item;
  const keys = progressKeys(item);
  const node = element('li', 'entry');
  node.id = id;
  const box = checkbox(keys.map(step => step.key));
  box.input.id = `check-${id}`;
  const label = element('label', 'entry-title', localized(title));
  label.id = `title-${id}`;
  label.htmlFor = box.input.id;
  const info = element('div');
  const meta = element('div', 'meta');
  if (category) meta.append(element('span', 'tag', localized(categories[category])));
  if (deadline) meta.append(element('span', 'tag missable', tr('Можно пропустить', 'Missable')));
  for (const version of versions ?? []) meta.append(element('span', 'tag version', localized(editions[version])));
  info.append(label);
  if (meta.childElementCount) info.append(meta);
  if (how) info.append(element('p', '', localized(how)));
  if (deadline) info.append(element('p', 'deadline', localized(deadline)));
  const steps = keys.length > 1 ? subgoalChecklist(keys.map(step => ({ keys: [step.key], title: localized(step.title) })), {
    titleId: label.id, isChecked: key => checked.has(key), change: setChecks,
    countLabel: (done, total) => t('{done}/{total} подцелей', { done, total }),
  }) : null;
  if (steps) info.append(steps.details);
  let enemyDetails;
  if (enemies) {
    enemyDetails = element('details', 'enemy-details');
    const list = element('ul', 'enemy-list');
    for (const { name, location } of enemies) {
      const item = element('li');
      item.append(element('strong', '', name), element('span', '', localized(location)));
      list.append(item);
    }
    enemyDetails.append(element('summary', '', tr(`Источники навыка (${enemies.length})`, `Sources for this skill (${enemies.length})`)), list);
    info.append(enemyDetails);
  }
  if (route) {
    const { chapter } = routeData.get(route);
    info.append(link(`${tr('На маршруте', 'On the route')} · ${localized(chapter.title)}`, `#item-${route}`, 'route-link'));
  }
  if (source) info.append(sourceLink(source));
  if (catalog) info.append(link(tr('Справочник Enemy Skill', 'Enemy Skill catalog'), `#${catalog}`, 'catalog-link'));
  if (target === 'route') {
    for (const entry of collectionIdsByRoute.get(item.id) ?? []) {
      info.append(link(localized(entry.title), `#${entry.id}`, 'catalog-link'));
    }
  }
  node.append(box.input, info);
  destinations.set(id, { node, target, item });
  const stepText = normalize(keys.flatMap(step => step.title).join(' '));
  const enemyText = normalize((enemies ?? []).flatMap(enemy => [enemy.name, ...enemy.location]).join(' '));
  const searchable = normalize([title, how, deadline, categories[category], routeData.get(route)?.chapter.title, stepText, enemyText].flat().join(' '));
  return {
    node, item, box, keys, searchable,
    update() { box.update(); steps?.refresh(); },
    reveal(terms) {
      if (steps && terms.some(term => stepText.includes(term))) steps.details.open = true;
      if (enemyDetails && terms.some(term => enemyText.includes(term))) enemyDetails.open = true;
    },
  };
}

function makeRoute() {
  for (const disc of new Set(chapters.map(chapter => chapter.disc))) {
    const title = tr(`Диск ${disc}`, `Disc ${disc}`);
    const heading = element('h2', 'disc-title', title);
    const navHeading = element('strong', 'disc-nav', title);
    byId('chapters').append(heading);
    byId('chapter-nav').append(navHeading);
    const views = chapters.filter(chapter => chapter.disc === disc).map(chapter => {
      const section = element('details', 'chapter');
      section.id = chapter.id;
      section.open = chapter === chapters[0];
      const summary = element('summary');
      const count = element('span', 'chapter-count');
      const name = localized(chapter.title);
      summary.append(element('strong', 'chapter-title', name), count);
      const rows = chapter.entries.map(item => row(item, `item-${item.id}`, 'route'));
      const items = element('ul', 'items');
      items.append(...rows.map(row => row.node));
      section.append(summary, items);
      byId('chapters').append(section);
      const jump = link(name, `#${chapter.id}`);
      const navCount = element('small');
      jump.append(navCount);
      jump.addEventListener('click', () => { if (mobile.matches) byId('navigation').open = false; });
      byId('chapter-nav').append(jump);
      destinations.set(chapter.id, { node: section, target: 'route' });
      return { section, jump, count, navCount, rows };
    });
    groups.push({ heading, navHeading, views });
  }
}

function makeCatalog(id, title, notes, placeholder, sections) {
  const panel = byId(id);
  panel.append(element('h2', '', title), ...notes.map(note => element('p', 'catalog-intro', note)));
  const fields = element('div', 'fields');
  const searchLabel = element('label', 'search');
  const input = element('input');
  input.type = 'search';
  input.placeholder = placeholder;
  input.setAttribute('aria-label', placeholder);
  searchLabel.append(input);
  const pending = element('button', 'chip', tr('Не выполнено', 'Unfinished'));
  pending.type = 'button';
  const risk = element('button', 'chip', tr('Пропускаемое', 'Missable'));
  risk.type = 'button';
  fields.append(searchLabel, risk, pending);
  panel.append(fields);
  const views = sections.map(([title, entries, hasCopyCount]) => {
    const section = element('section', 'catalog-group');
    const heading = element('h3', '', title);
    const count = element('small');
    heading.append(count);
    const list = element('ul', 'items catalog-list');
    const rows = entries.map(item => row(item, item.id, id));
    list.append(...rows.map(row => row.node));
    section.append(heading, list);
    panel.append(section);
    return { section, count, rows, hasCopyCount };
  });
  const empty = element('p', 'empty', tr('По этим фильтрам ничего не найдено.', 'Nothing matches these filters.'));
  empty.setAttribute('role', 'status');
  panel.append(empty);
  catalogs.push({ input, pending, risk, empty, views });
  bindFilters(`ff7:filters:${id}`, {
    search: input, toggles: { unfinished: pending, missable: risk }, onChange: applyFilters, onError: storageError,
  });
}

function skillCatalogItem(item) {
  const { entry, chapter } = routeData.get(item.route);
  return {
    ...item,
    title: item.title ?? entry.title,
    how: [
      `Первый шанс: диск ${chapter.disc} · ${chapter.title[0]}. ${entry.how[0]}`,
      `First chance: Disc ${chapter.disc} · ${chapter.title[1]}. ${entry.how[1]}`,
    ],
    deadline: entry.deadline,
    versions: entry.versions,
  };
}

function collectionItem(item) {
  const { entry } = routeData.get(item.route);
  const deadline = item.id === 'summon-phoenix' || item.id === 'limit-catastrophe' ? null : entry.deadline;
  return { ...item, deadline, versions: entry.versions };
}

function available(item) {
  return !item.versions || edition.value === 'all' || item.versions.includes(edition.value);
}

function refreshCatalog(catalog, reveal) {
  const terms = termsFor(catalog.input.value);
  let shown = 0;
  for (const { section, count, rows, hasCopyCount } of catalog.views) {
    let visible = 0;
    let complete = 0;
    let any = 0;
    let total = 0;
    for (const view of rows) {
      view.update();
      const allowed = available(view.item);
      const matches = allowed && (forcedRoute === view.node.id || ((!pressed(catalog.pending) || !view.box.input.checked)
        && (!pressed(catalog.risk) || view.item.deadline) && terms.every(term => view.searchable.includes(term))));
      view.node.hidden = !matches;
      if (matches) visible++;
      if (matches && reveal) view.reveal(terms);
      if (!allowed) continue;
      total++;
      if (view.box.input.checked) complete++;
      if (view.keys.some(step => checked.has(step.key))) any++;
    }
    section.hidden = visible === 0;
    count.textContent = hasCopyCount
      ? tr(`${any}/${total} изучено · ${complete}/${total} на всех четырёх`, `${any}/${total} learned · ${complete}/${total} on all four`)
      : countLabel(complete, total);
    shown += visible;
  }
  catalog.empty.hidden = shown > 0;
}

function refresh(reveal = false) {
  const terms = termsFor(search.value);
  const filtering = terms.length || categoriesFilter.active || pressed(missable) || pressed(unfinished);
  let total = 0;
  let done = 0;
  let shown = 0;
  for (const { heading, navHeading, views } of groups) {
    for (const { section, jump, count, navCount, rows } of views) {
      let chapterTotal = 0;
      let chapterDone = 0;
      let chapterShown = 0;
      for (const view of rows) {
        const { item } = view;
        view.update();
        const allowed = available(item);
        const complete = view.box.input.checked;
        const matches = allowed && (forcedRoute === view.node.id || forcedRoute === section.id || (
          (!pressed(missable) || item.deadline) && (!pressed(unfinished) || !complete)
          && categoriesFilter.matches(item.category) && terms.every(term => view.searchable.includes(term))));
        if (allowed) {
          chapterTotal++;
          if (complete) chapterDone++;
        }
        if (matches) chapterShown++;
        view.node.hidden = !matches;
        if (matches && reveal) view.reveal(terms);
      }
      section.hidden = jump.hidden = chapterShown === 0;
      if (reveal && filtering && chapterShown > 0) section.open = true;
      count.textContent = navCount.textContent = `${chapterDone} / ${chapterTotal}`;
      total += chapterTotal;
      done += chapterDone;
      shown += chapterShown;
    }
    heading.hidden = navHeading.hidden = views.every(view => view.section.hidden);
  }
  byId('progress').max = total || 1;
  byId('progress').value = done;
  byId('percent').textContent = `${Math.round(total ? done / total * 100 : 0)}%`;
  byId('total').textContent = countLabel(done, total);
  byId('status').textContent = tr(`Показано ${shown} из ${total}`, `Showing ${shown} of ${total}`);
  byId('empty').hidden = shown > 0;
  for (const catalog of catalogs) refreshCatalog(catalog, reveal);
}

function setEdition(value) {
  edition.value = value && Object.hasOwn(editions, value) ? value : 'all';
}

function applyFilters() {
  forcedRoute = '';
  refresh(true);
}

const tabs = checklistTabs(document.querySelector('.checklist-tabs'));

function navigate(scroll) {
  const hash = location.hash.slice(1);
  const destination = destinations.get(hash);
  tabs.show(destination?.target ?? hash);
  forcedRoute = destination ? hash : '';
  refresh();
  const current = destination?.node.closest('.chapter');
  if (current) current.open = true;
  for (const jump of document.querySelectorAll('#chapter-nav a')) {
    if (jump.hash === `#${current?.id}`) jump.setAttribute('aria-current', 'location');
    else jump.removeAttribute('aria-current');
  }
  if (scroll && destination) requestAnimationFrame(() => destination.node.scrollIntoView({ block: 'start' }));
}

for (const [id, title] of Object.entries(editions)) edition.add(new Option(localized(title), id));
setEdition(read(editionKey));
const categoriesFilter = categoryFilter(categoryKey, Object.fromEntries(Object.entries(categories).map(([id, title]) => [id, localized(title)])), {
  t, onChange: applyFilters, onError: storageError,
});
const routeFilters = bindFilters('ff7:filters:route', {
  search, toggles: { missable, unfinished }, onChange: applyFilters, onError: storageError,
});

makeRoute();
makeCatalog('enemy-skill', 'Enemy Skill', [
  tr('У каждого навыка четыре отметки, по одной на экземпляр материи. Наденьте нужные экземпляры, примите атаку от врага и закончите бой победой. Галочки общие с маршрутом.', 'Each skill has one checkbox per materia copy. Equip the copies, take the attack from an enemy, and finish the fight with a victory. Checks are shared with the route.'),
  tr('Если одна из надетых на бойца материй уже знает навык, остальные на том же бойце его не выучат. Оставьте Godo до четвёртого экземпляра, а перед первым Dragon Zombie подготовьте все копии.', 'When one copy on a character already knows a skill, the other copies on that character cannot learn it. Save Godo until you have the fourth copy and equip all intended copies before the first Dragon Zombie.'),
], tr('Навык, противник или локация', 'Skill, enemy, or location'), [
  [tr('Четыре экземпляра материи', 'Four materia copies'), skillCopies.map(skillCatalogItem)],
  [tr('24 вражеских навыка', '24 Enemy Skills'), enemySkills.map(skillCatalogItem), true],
]);
makeCatalog('collections', tr('Коллекции', 'Collections'), [
  tr('Чеклисты призывов, руководств к лимитам и финального оружия. Для Great Gospel отметка означает, что Айрис изучила лимит. Ссылки ведут к этапам маршрута.', 'Checklists for summons, ultimate Limit Break manuals, and ultimate weapons. The Great Gospel check means Aeris has learned the limit. Links lead to the route milestones.'),
], tr('Материя, лимит или оружие', 'Summon, limit, or weapon'), [
  [tr('Призывы', 'Summons'), summons.map(collectionItem)],
  [tr('Лимиты 4-го уровня', 'Level 4 Limit Breaks'), limits.map(collectionItem)],
  [tr('Финальное оружие', 'Ultimate weapons'), weapons.map(collectionItem)],
]);

for (const key of stores) if (read(prefix + key) === '1') checked.add(key);
byId('source-links').append(...Object.keys(sources).map(sourceLink));
if (mobile.matches) byId('navigation').open = false;
edition.addEventListener('change', () => { save(editionKey, edition.value); applyFilters(); });
byId('clear').addEventListener('click', () => {
  routeFilters.reset();
  categoriesFilter.clear();
  search.focus();
});

addEventListener('hashchange', () => navigate(true));
addEventListener('storage', event => {
  if (event.key === null || event.key === editionKey) setEdition(read(editionKey));
  if (event.key === null) {
    checked.clear();
    for (const key of stores) if (read(prefix + key) === '1') checked.add(key);
  } else if (event.key !== editionKey && !event.key.startsWith(prefix)) return;
  if (event.key?.startsWith(prefix)) {
    const key = event.key.slice(prefix.length);
    if (!stores.has(key)) return;
    if (read(event.key) === '1') checked.add(key);
    else checked.delete(key);
  }
  refresh();
});
navigate(true);
if (search.value || categoriesFilter.active || pressed(missable) || pressed(unfinished)) refresh(true);
