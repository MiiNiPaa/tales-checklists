import { initializeSiteLanguage } from './site-language.js?v=header-1';

const english = {
  'Чеклисты прохождения': 'Game Checklists',
  'Чеклисты побочных заданий, коллекций и пропускаемого контента для Tales of Eternia, Tales of the Abyss, Final Fantasy VII и Final Fantasy IX.': 'Side quest, collection, and missable-content checklists for Tales of Eternia, Tales of the Abyss, Final Fantasy VII, and Final Fantasy IX.',
  'Чеклисты игр': 'Game checklists',
  'Язык': 'Language',
};

initializeSiteLanguage(text => english[text] ?? text);
