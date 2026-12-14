import { chapters, sources } from './data.js';
import { subgoalsFor } from './subgoals.js';

export const viviChoice = 'tour-ate-before:3';
export const viviBranches = ['ate-hippos-prize', 'ate-home-sweet-home'];
const tutorials = {
  'forest-ate': [
    ['ate-mogster-1', 'Teach Me, Mogster! · Lesson 1', 'Gunitas Basin', 'Автоматически в лагере после побега из Evil Forest.', 'Plays automatically at camp after escaping Evil Forest.'],
    ['ate-mogster-2', 'Teach Me, Mogster! · Lesson 2', 'Ice Cavern', 'В боковом проходе разморозьте мугла Mois при помощи Виви.', 'Have Vivi thaw Mois in the side passage.'],
  ],
  'lind-ate1': [
    ['ate-mogster-synthesis', 'Teach Me, Mogster! · My First Synthesis Lesson', 'Lindblum', 'Проверьте урок в гостинице при первом визите.', 'Check for the tutorial at the inn on your first visit.'],
  ],
};

// Keys follow the existing route goals, including the numbered subgoals already saved by the site.
const triggers = {
  'forest-ate': [
    ['У Mosco на месте крушения.', 'By Mosco at the crash site.'],
    ['В коридоре Prima Vista.', 'In the Prima Vista hallway.'],
    ['В коридоре Prima Vista, до ухода в лес.', 'In the Prima Vista hallway, before heading into the forest.'],
    ['В том же коридоре после Time to Escape.', 'In the same hallway after Time to Escape.'],
    ['На тропе в Evil Forest.', 'On the Evil Forest trail.'],
    ['У источника в Evil Forest.', 'By the spring in Evil Forest.'],
  ],
  'dali-ate': [
    ['В гостинице в начале визита.', 'At the inn early in your visit.'],
    ['В гостинице после пробуждения.', 'At the inn after waking up.'],
    ['На улице около мельницы.', 'On the village road by the windmill.'],
    ['На улице деревни после Cat’s Eye.', 'On the village road after Cat’s Eye.'],
    ['Посмотрите Dagger Tries и обойдите несколько экранов деревни.', 'Watch Dagger Tries and explore several village screens.'],
    ['Посмотрите Cat’s Eye и Dagger Tries Harder, поговорите с Гарнет в оружейной и вернитесь в гостиницу.', 'Watch Cat’s Eye and Dagger Tries Harder, talk to Garnet in the weapon shop, and return to the inn.'],
  ],
  'lind-ate1': [
    ['На главной улице торгового района.', 'On the main street in the Business District.'],
    ['У станции в торговом районе. Награда — Kupo Nut.', 'At the Business District station. Rewards a Kupo Nut.'],
    ['У станции в театральном районе.', 'At the Theater District station.'],
    ['В театральном районе после выхода из убежища Tantalus.', 'In the Theater District after leaving the Tantalus hideout.'],
    ['На улице театрального района.', 'On the avenue in the Theater District.'],
  ],
  'cleyra-ate': [
    ['Войдите в город с Куиной, нанятой на диске 1.', 'Enter the settlement with Quina recruited on Disc 1.'],
    ['С Куиной проверьте площадку обзора. После сцены Куину можно найти у песчаной ямы.', 'With Quina recruited, check the observation point. Find Quina at the sandpit afterwards.'],
    ['Проверьте экран у мельницы.', 'Check the area by the mill.'],
    ['Проверьте экран у мельницы после Don’t Hate Me.', 'Check by the mill after Don’t Hate Me.'],
  ],
  'conde-ate1': [
    ['В коридоре при первом визите, до подъёма по лестнице.', 'In the corridor on the first visit, before going upstairs.'],
    ['На левой тропе, до входа в лавку. Нужна Куина.', 'On the left path before entering the shop. Requires Quina.'],
    ['В гостинице, до прохода направо через торговый зал. Нужна Куина.', 'At the inn before crossing the shop to the right. Requires Quina.'],
    ['В святилище, до разговора с Виви. Сначала посмотрите сцены Куины.', 'At the shrine before speaking to Vivi. Watch Quina’s scenes first.'],
    ['После Dagger and William поговорите с Виви.', 'Talk to Vivi after Dagger and William.'],
  ],
  'bmv-ate1': [
    ['При входе в деревню.', 'At the village entrance.'],
    ['Идите по верхней правой тропе от входа.', 'Take the upper-right path from the entrance.'],
    ['Пройдите через магазин и посмотрите сцену до выхода к стойлу по нижней тропе. Нужна Куина.', 'Go through the shop and view the scene before taking the lower path to the stable. Requires Quina.'],
    ['После Gourmand’s Nose пройдите к мельнице и стойлу.', 'After Gourmand’s Nose, head to the mill and stable.'],
    ['На кладбище перед входом в кузницу.', 'At the cemetery before entering the synthesis shop.'],
    ['В кузнице после встречи с Гарнет.', 'At the synthesis shop after meeting Garnet.'],
  ],
  'tour-ate-before': [
    ['В доме Tot в начале турнира.', 'At Tot’s residence at the start of the tournament.'],
    ['Выйдите на лестницу из дома Tot. Выбор определяет сцену Виви.', 'Take the stairs out of Tot’s residence. This choice sets Vivi’s scene.'],
    null,
    ['Проверьте дорожку от башни Tot до ворот до посещения карточного зала.', 'Check the walkway between Tot’s tower and the gate before visiting the Card Stadium.'],
    ['В карточном зале после Memories by the Water. Награда — Chimera Armlet.', 'In the Card Stadium after Memories by the Water. Rewards a Chimera Armlet.'],
  ],
  'tour-ate-between': [
    ['После первого матча у оружейной или кузницы.', 'By the weapon shop or synthesis shop after round one.'],
    ['В Good Old Days согласитесь выслушать Амаранта.', 'Agree to hear Amarant’s story in Good Old Days.'],
    ['Сразу после второго матча в карточном зале. Посмотрите до выхода.', 'Immediately after round two in the Card Stadium. Watch it before leaving.'],
    ['После второго матча у оружейной.', 'By the weapon shop after round two.'],
  ],
  'lind-ate3a': [
    ['Выйдите из гостевой комнаты, если в Treno видели Hallucination.', 'Leave the guest room after having watched Hallucination in Treno.'],
    ['Спросите Бланка о Гарнет и идите к телескопу без повторного разговора с ним.', 'Ask Blank about Garnet, then go to the telescope without speaking to him again.'],
    ['В зале совета во время встречи с Сидом.', 'In the meeting room during the audience with Cid.'],
    ['В зале совета во время встречи с Сидом.', 'In the meeting room during the audience with Cid.'],
    ['В коридоре замка после совета.', 'In the castle hallway after the meeting.'],
    ['У станции театрального района.', 'At the Theater District station.'],
  ],
  'bran-ate': [
    ['За Эйко проверьте склад.', 'As Eiko, check the storage room.'],
    ['За Эйко выйдите к левой стороне пруда.', 'As Eiko, go to the left side of the pond.'],
    ['Обойдите пруд справа.', 'Circle around to the right side of the pond.'],
    ['После пруда идите к воротам.', 'After the pond, head to the gate.'],
  ],
};

export function activeTimeEvents(localized) {
  const rows = [];
  for (const chapter of chapters) {
    for (const entry of chapter.entries.filter(item => item.category === 'ate')) {
      const base = {
        place: entry.location, chapter: localized(chapter.title), deadline: localized(entry.deadline),
        routeHref: '#route-entry-' + entry.id, source: sources.ate[1], missable: Boolean(entry.deadline[0]),
      };
      const steps = subgoalsFor(entry.id);
      if (entry.id === 'lind-ate1') addTutorials();
      for (const [index, step] of (steps.length ? steps : [entry]).entries()) {
        if (step.id === viviChoice) {
          rows.push({ ...base, id: viviBranches[0], title: 'Hippo’s Prize', condition: localized([
            'В How He Ended Up Here оставьте Виви в Treno, затем посмотрите сцену на дорожке у башни Tot до первого матча.',
            'Have Vivi stay in Treno in How He Ended Up Here, then watch on the walkway by Tot’s tower before round one.',
          ]) });
          continue;
        }
        rows.push({ ...base, id: step.id, title: localized(step.title),
          condition: localized(triggers[entry.id]?.[index] ?? entry.description) });
      }
      if (entry.id === 'tour-ate-before') rows.push({ ...base, id: viviBranches[1], title: 'Home Sweet Home', condition: localized([
        'В How He Ended Up Here отправьте Виви домой. После победы в первом матче посмотрите сцену в карточном зале до визита в Quan’s Dwelling.',
        'Send Vivi home in How He Ended Up Here. After winning round one, watch in the Card Stadium before visiting Quan’s Dwelling.',
      ]) });
      if (entry.id === 'forest-ate') addTutorials();

      function addTutorials() {
        for (const [id, title, place, ru, en] of tutorials[entry.id] ?? []) {
          rows.push({ ...base, id, title, place, condition: localized([ru, en]), deadline: '', missable: false });
        }
      }
    }
  }
  return rows;
}
