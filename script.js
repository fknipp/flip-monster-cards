import { createMonsterCard, createMonstersFromCsv } from './monster.js';
import { shuffle } from './data-functions.js';
import csv from './monsters.csv.js';

const monsters = createMonstersFromCsv(csv);

console.log(monsters);

const shuffled = shuffle(monsters);

for (let monster of shuffled) {
  const html = createMonsterCard(monster);
  const card = $(html);
  card.on('click', () => {
    console.log(monster);
    card.toggleClass('flipped');
  });
  $('.cards').append(card);
}
