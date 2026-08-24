export function shuffle(array) {
  const source = [...array];
  const target = [];

  while (source.length > 0) {
    const index = Math.floor(Math.random() * source.length);
    target.push(source[index]);
    source.splice(index, 1);
  }

  return target;
}
