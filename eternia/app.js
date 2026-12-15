import { categories, worlds, sources, stages } from './data.js?v=items-1';
import { categoryKey, checkPrefix, collectorPrefix, createProgress, editionKey } from './progress.js?v=items-1';
import { initializeBooks } from './books.js?v=items-1';
import { read, write, setCheckbox } from '../checklist-storage.js?v=shared-1';
import { bindFilters, byId as find, categoryFilter, checklistTabs, element as node, normalize, pressed } from '../checklist-ui.js?v=shared-1';
import { mountCatalog } from '../checklist-catalog.js?v=shared-1';
import { availableIn, editionNames, editionText, routeInEdition } from './editions.js?v=items-1';
import { skitCode } from './skit-catalog.js';
import { initializeLanguage, t } from './i18n.js?v=items-1';

initializeLanguage();

const search = find('search');
const edition = find('edition');
const missable = find('missable');
const unfinished = find('unfinished');
const chapters = find('chapters');
const route = find('route');
const progress = createProgress(stages, categories);
let checked = progress.read();
let forcedSkit = '';

function element(tag, css, content) { return node(tag, css, t(content)); }

function storageError() { find('storage-error').hidden = false; }

function makeSubgoals(item, change) {
  const details = element('details', 'item-subgoals');
  const summary = element('summary', 'subgoals-summary');
  const count = element('span');
  summary.setAttribute('aria-describedby', 'title-' + item.id);
  summary.append(count);
  const list = element('ul', 'subgoal-list');
  const rows = item.subgoals.map(subgoal => {
    const li = element('li');
    const label = element('label', 'subgoal-label');
    const input = element('input', 'check');
    input.type = 'checkbox';
    input.setAttribute('aria-describedby', 'title-' + item.id);
    input.addEventListener('change', () => change([[subgoal.id, input.checked]]));
    const text = element('span');
    label.append(input, text);
    li.append(label);
    return { subgoal, li, input, text };
  });
  details.append(summary, list);
  let active = [];
  return {
    details,
    setEdition(value) {
      active = rows.filter(({ subgoal }) => availableIn(subgoal, value));
      for (const { subgoal, text } of active) {
        text.textContent = editionText(subgoal.title, value);
      }
      list.replaceChildren(...active.map(row => row.li));
      details.hidden = active.length === 0;
      return active.flatMap(({ subgoal, text }) => [text.textContent, subgoal.title]);
    },
    render(legacyComplete) {
      let completed = 0;
      for (const { subgoal, input } of active) {
        input.checked = legacyComplete || checked.has(subgoal.id);
        if (input.checked) completed++;
      }
      const label = t('{done}/{total} субцелей', { done: completed, total: active.length });
      if (count.textContent !== label) count.textContent = label;
      return { completed, total: active.length };
    },
  };
}

function makeItem(stage, item) {
  const line = element('li', 'item');
  if (item.skitNumber) line.id = 'skit-route-' + item.id;
  const lineLabel = element('label', 'item-label');
  const box = element('input', 'check');
  const title = element('span', 'item-title');
  title.id = 'title-' + item.id;
  box.type = 'checkbox';
  box.setAttribute('aria-labelledby', title.id);
  function change(updates) {
    const saved = progress.update(stage.id, completed => {
      if (item.subgoals && completed.delete(item.id)) {
        // Materialize a completed goal saved before it had individual subgoals.
        for (const subgoal of item.subgoals) completed.add(subgoal.id);
      }
      for (const [id, done] of updates) {
        if (done) completed.add(id);
        else completed.delete(id);
      }
    });
    if (!saved) storageError();
    refreshProgress();
    if (line.hidden && pressed(unfinished)) focusNextItem(stage.id, item.id);
  }
  box.addEventListener('change', () => {
    const active = item.subgoals?.filter(editionMatches) || [item];
    change(active.map(entry => [entry.id, box.checked]));
  });
  const body = element('span', 'item-body');
  const heading = element('span', 'item-heading');
  const risk = element('span', 'risk', 'Пропускаемое');
  heading.append(title, risk);
  const meta = element('span', 'item-meta');
  const place = element('span', 'place');
  meta.append(element('span', 'type type-' + item.category, categories[item.category]), place);
  if (item.edition) meta.append(element('span', 'edition-label', item.edition === 'PS1' ? 'PS1' : editionNames[item.edition]));
  const guide = element('span', 'item-guide');
  guide.id = 'guide-' + item.id;
  body.append(heading, meta, guide);
  const deadline = element('span', 'deadline');
  deadline.id = 'deadline-' + item.id;
  body.append(deadline);
  lineLabel.append(box, body);
  line.append(lineLabel);
  if (item.skitNumber) {
    const link = element('a', 'catalog-link skit-catalog-link', 'Открыть в списке сценок');
    link.href = '#skits-' + item.id;
    line.append(link);
  }
  const subgoals = item.subgoals && makeSubgoals(item, change);
  if (subgoals) line.append(subgoals.details);
  const number = item.skitNumber ? `скит ${item.skitNumber} сценка ${item.skitNumber} skit ${item.skitNumber} #${item.skitNumber} #${String(item.skitNumber).padStart(3, '0')}` : '';
  const searchContext = [item.title, item.guide, item.place, item.deadline, stage.title, worlds[stage.world], categories[item.category], number];
  return {
    item, line, box, haystack: '', hasDeadline: false,
    setEdition(value) {
      const localized = routeInEdition(item, value);
      title.textContent = localized.title;
      guide.textContent = localized.guide;
      place.textContent = localized.place;
      this.hasDeadline = Boolean(localized.deadline);
      deadline.textContent = localized.deadline;
      deadline.hidden = risk.hidden = !this.hasDeadline;
      box.setAttribute('aria-describedby', this.hasDeadline ? `${guide.id} ${deadline.id}` : guide.id);
      const subgoalTitles = subgoals?.setEdition(value) || [];
      this.haystack = normalize([...searchContext, ...searchContext.map(field => t(field)), ...Object.values(localized), ...subgoalTitles].join(' '));
    },
    renderProgress() {
      const wasChecked = checked.has(item.id);
      const parts = subgoals?.render(wasChecked);
      if (parts) setCheckbox(box, parts.completed, parts.total);
      else box.checked = wasChecked;
      line.classList.toggle('done', box.checked);
    },
  };
}

function makeStage(stage, index) {
  const detail = element('details', 'chapter');
  detail.id = stage.id;
  detail.open = true;
  const summary = element('summary', 'chapter-heading');
  const badge = element('span', 'chapter-number', String(index + 1).padStart(2, '0'));
  badge.setAttribute('aria-hidden', 'true');
  const text = element('span', 'chapter-text');
  text.append(element('span', 'world', worlds[stage.world]), element('span', 'chapter-title', stage.title), element('span', 'milestone', stage.milestone));
  const count = element('span', 'chapter-count');
  const chevron = element('span', 'chevron');
  chevron.setAttribute('aria-hidden', 'true');
  summary.append(badge, text, count, chevron);
  const list = element('ul', 'items');
  const rows = stage.items.map(item => makeItem(stage, item));
  const regularRows = rows.filter(row => !row.item.skitNumber);
  const skitRows = rows.filter(row => row.item.skitNumber);
  list.append(...regularRows.map(row => row.line));
  const skits = element('details', 'skit-list');
  const skitSummary = element('summary', 'skit-summary');
  const skitLabel = element('span');
  const skitCount = element('span', 'skit-count');
  skitSummary.append(skitLabel, skitCount);
  const skitList = element('ul', 'items');
  skitList.append(...skitRows.map(row => row.line));
  skits.append(skitSummary, skitList);
  detail.append(summary, list);
  detail.append(skits);
  chapters.append(detail);

  const anchor = element('a', 'route-link', stage.title);
  anchor.href = '#' + stage.id;
  anchor.addEventListener('click', () => {
    detail.open = true;
    if (compact.matches) find('route-card').open = false;
  });
  route.append(anchor);
  return { stage, detail, count, rows, anchor, list, regularRows, skits, skitRows, skitCount, skitLabel };
}

const compact = matchMedia('(max-width: 800px)');
const panels = stages.map(makeStage);
const allRows = panels.flatMap(panel => panel.rows);
const filterOptions = { t, onChange: updateFilters, onError: storageError };
const types = categoryFilter(categoryKey, Object.fromEntries(Object.entries(categories).map(([id, name]) => [id, t(name)])), filterOptions);
const routeFilters = bindFilters('eternia:filters:route', { ...filterOptions, search, toggles: { missable, unfinished } });
for (const [title, url] of sources) {
  const li = element('li');
  const link = element('a', '', title);
  link.href = url;
  li.append(link);
  find('source-links').append(li);
}

function editionMatches(item) {
  return availableIn(item, edition.value);
}

function render() {
  const query = normalize(search.value).trim();
  const skitQuery = /^(?:[#№]|(?:скит|сценка|skit)\s+|([nh])[-–]?)\s*(\d{1,3})$/.exec(query);
  const terms = query.split(/\s+/).filter(Boolean);
  let visible = 0;
  for (const { detail, count, rows, anchor, list, regularRows, skits, skitRows, skitCount } of panels) {
    let stageVisible = 0;
    let applicable = 0;
    let completed = 0;
    for (const { item, box, line, haystack, hasDeadline, renderProgress } of rows) {
      const compatible = editionMatches(item);
      const matches = skitQuery
        ? item.skitNumber === Number(skitQuery[2]) && (!skitQuery[1] || skitCode(item.skitNumber).toLowerCase().startsWith(skitQuery[1]))
        : terms.every(term => haystack.includes(term));
      renderProgress();
      line.hidden = !compatible || (item.id !== forcedSkit && ((pressed(missable) && !hasDeadline)
        || (pressed(unfinished) && box.checked) || !types.matches(item.category) || !matches));
      if (compatible) applicable++;
      if (compatible && box.checked) completed++;
      if (!line.hidden) stageVisible++;
    }
    detail.hidden = stageVisible === 0;
    anchor.hidden = detail.hidden;
    list.hidden = regularRows.every(row => row.line.hidden);
    const skitVisible = skitRows.filter(row => !row.line.hidden).length;
    const editionSkits = skitRows.filter(row => editionMatches(row.item));
    const skitDone = editionSkits.filter(row => row.box.checked).length;
    skits.hidden = skitVisible === 0;
    skitCount.textContent = skitVisible === editionSkits.length ? `${skitDone} / ${editionSkits.length}` : t('{count} в списке', { count: skitVisible });
    count.textContent = `${completed} / ${applicable}`;
    visible += stageVisible;
  }
  const applicable = allRows.filter(({ item }) => editionMatches(item));
  const done = applicable.filter(({ box }) => box.checked).length;
  find('progress').max = applicable.length || 1;
  find('progress').value = done;
  find('percent').textContent = `${Math.floor(applicable.length ? 100 * done / applicable.length : 0)}%`;
  find('progress-count').textContent = t('{done} из {total} отмечено', { done, total: applicable.length });
  for (const key of ['lens', 'recipe', 'skit']) {
    const subset = applicable.filter(({ item }) => key === 'skit' ? item.skitNumber : item.category === key);
    find(key + '-progress').textContent = `${subset.filter(({ box }) => box.checked).length}/${subset.length}`;
    if (key === 'skit') find('skit-progress').parentElement.hidden = subset.length === 0;
  }
  const newStatus = t('Показано {shown} из {total}', { shown: visible, total: applicable.length });
  if (find('status').textContent !== newStatus) find('status').textContent = newStatus;
  find('empty').hidden = visible > 0;
  route.hidden = visible === 0;
}

function focusNextItem(stage, previousItem) {
  const current = panels.find(panel => panel.stage.id === stage);
  const focusable = current.skits.open ? current.rows : current.regularRows;
  const index = focusable.findIndex(row => row.item.id === previousItem);
  const following = focusable.slice(index + 1).find(row => !row.line.hidden);
  const prior = focusable.find(row => !row.line.hidden);
  (following?.box || prior?.box || unfinished).focus({ preventScroll: true });
}

function updateFilters() {
  forcedSkit = '';
  render();
  for (const panel of panels) {
    if (!panel.detail.hidden) panel.detail.open = true;
    if (!panel.skits.hidden && (search.value.trim() || types.includes('skit') || panel.list.hidden)) panel.skits.open = true;
  }
}

find('clear').addEventListener('click', () => {
  routeFilters.reset();
  types.clear();
  search.focus();
});
compact.addEventListener('change', event => { find('route-card').open = !event.matches; });
find('route-card').open = !compact.matches;

function restoreEdition() {
  const stored = read(editionKey);
  edition.value = Object.hasOwn(editionNames, stored) ? stored : 'Remastered';
}

restoreEdition();
const books = initializeBooks(edition.value, refreshProgress);
const tabs = checklistTabs(document.querySelector('.view-tabs'));
const skitSource = value => value === 'Remastered' ? sources[4][1] : sources[6][1];
const skitList = mountCatalog(find('skits'), {
  game: 'eternia', t, isChecked: id => checked.has(id),
  getRows: () => stages.flatMap(stage => stage.items.filter(item => item.skitNumber && editionMatches(item)).map(item => {
    const { title, place, guide, deadline } = routeInEdition(item, edition.value);
    return { id: item.id, number: item.skitNumber, title, place, condition: guide, deadline,
      chapter: t(stage.title), stage, routeHref: '#skit-route-' + item.id,
      source: skitSource(edition.value), missable: Boolean(deadline) };
  })),
  onChange({ id, stage }, done) {
    const saved = progress.update(stage.id, values => done ? values.add(id) : values.delete(id));
    refreshProgress();
    return saved;
  },
});

function refreshProgress() {
  checked = progress.read();
  skitList.render();
  render();
}

function followHash() {
  const hash = location.hash.slice(1);
  const isSkitCatalog = hash === 'skits' || hash.startsWith('skits-');
  forcedSkit = hash.startsWith('skit-route-') ? hash.slice('skit-route-'.length) : '';
  const target = isSkitCatalog ? 'skits' : hash;
  tabs.show(target);
  books.open(target);
  skitList.follow(hash.startsWith('skits-') ? hash : '');
  render();
  if (forcedSkit) {
    const row = find(hash);
    if (row) {
      row.closest('.skit-list').open = true;
      row.closest('.chapter').open = true;
      requestAnimationFrame(() => row.scrollIntoView({ block: 'start' }));
    }
  } else {
    const panel = panels.find(panel => panel.stage.id === hash);
    if (panel) {
      panel.detail.open = true;
      requestAnimationFrame(() => panel.detail.scrollIntoView({ block: 'start' }));
    }
  }
}

function updateEdition() {
  const value = edition.value;
  const classic = find('classic-skits');
  classic.hidden = value === 'Remastered';
  classic.textContent = t(value === 'PS1-JP'
    ? 'Лагерные сценки отмечены N, подсказки по Select на карте — H.'
    : 'В этом издании доступны сюжетные подсказки по Select на карте. Лагерные разговоры есть в японской PS1.');
  const label = value === 'Remastered' ? 'Сценки в Skit Player' : value === 'PS1-JP' ? 'Лагерные сценки и подсказки' : 'Сюжетные подсказки по Select';
  for (const { rows, skitLabel } of panels) {
    skitLabel.textContent = t(label);
    for (const row of rows) row.setEdition(value);
  }
  updateFilters();
}

edition.addEventListener('change', () => {
  if (!write(editionKey, edition.value)) storageError();
  books.setEdition(edition.value);
  skitList.setEdition();
  updateEdition();
});
addEventListener('storage', event => {
  if (event.key === null || event.key === editionKey) {
    restoreEdition();
    books.setEdition(edition.value);
    skitList.setEdition();
    updateEdition();
  }
  if (event.key === null || event.key?.startsWith(checkPrefix) || event.key?.startsWith(collectorPrefix)) refreshProgress();
});
addEventListener('hashchange', followHash);

updateEdition();
followHash();
