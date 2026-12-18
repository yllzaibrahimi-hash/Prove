export function matches(item, query) {
  const q = query.trim().toLowerCase();
  const title = item.title.toLowerCase();
  return title.includes(q) && item.vende >= 2;
}
export function calculate(item) {
  return item.vende - 2;
}
