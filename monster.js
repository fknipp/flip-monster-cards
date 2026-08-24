// This will be the module to contain a number of functions.

export function createMonster(name, speed, eyes, legs, volume, weight, deck) {
  return {
    name,
    speed,
    eyes,
    legs,
    volume,
    weight,
    deck,
  };
}

export function createMonstersFromCsv(csv) {
  const lines = csv.trim().split('\n');

  const monsters = [];

  for (let line of lines) {
    const parts = line.split(',');
    monsters.push(
      createMonster(
        parts[0].trim(),
        parseInt(parts[1]),
        parseInt(parts[2]),
        parseInt(parts[3]),
        parseInt(parts[4]),
        parseInt(parts[5]),
        parts[6].trim()
      )
    );
  }
  return monsters;
}

export function createMonsterCard(monster) {
  return `
  <div class="card">
  <div class="backside"></div>
  <div class="picture" style="background-image: url(https://pixabay.com/get/g60771602a267f9f1159c23c8fcff9212631bd967a6a7598e6d351c73f620acf13971b4d15876e9f3da4351136a4a6d21bfc906d868c1b95ac759eb5560506ac3b9abb15c54a787524d9a19905bf2e499_640.png)"></div>
  <div class="name">${monster.name}</div>
  <div class="attributes">
    <div class="speed">
      <div class="caption">Speed</div>
      <div class="value">${monster.speed} km/h</div>
    </div>
    <div class="eyes">
      <div class="caption">Eyes</div>
      <div class="value">${monster.eyes}</div>
    </div>
    <div class="legs">
      <div class="caption">Legs</div>
      <div class="value">${monster.legs}</div>
    </div>
    <div class="volume">
      <div class="caption">Volume</div>
      <div class="value">${monster.volume}</div>
    </div>
    <div class="weight">
      <div class="caption">Weight</div>
      <div class="value">${monster.weight}</div>
    </div>
  </div>
  </div>
  `;
}
