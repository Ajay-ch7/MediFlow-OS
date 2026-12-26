const isNumber = (value) => /^-?\d+(\.\d+)?$/.test(String(value ?? "").trim());

/**
 * Tests with numbers from at least two days, oldest result first, ready to draw.
 * Results in another unit are another line: 5 mmol/L and 90 mg/dL cannot share an axis.
 */
export const findTrends = (results) => {
  const groups = new Map();
  for (const { name, value, unit, date } of results) {
    if (!date || !isNumber(value)) continue;
    const key = `${name}|${unit ?? ""}`;
    if (!groups.has(key)) groups.set(key, { key, name, unit: unit ?? "", points: [] });
    groups.get(key).points.push({ date, time: Date.parse(date), value: Number(value) });
  }
  return [...groups.values()]
    .map((trend) => ({ ...trend, points: trend.points.reverse().sort((a, b) => a.time - b.time) }))
    .filter(({ points }) => points.length > 1 && points[0].time !== points.at(-1).time);
};
