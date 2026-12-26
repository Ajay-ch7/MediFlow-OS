import { expect, it } from "vitest";

import { findTrends } from "../trends.js";

const result = (date, value, name = "Systolic BP", unit = "mmHg") => ({ date, value, name, unit });

it("draws a test from its second day on, oldest first", () => {
  const [trend, ...others] = findTrends([result("2026-12-03", "138"), result("2026-09-25", "148"), result("2026-06-27", "139.5")]);
  expect(others).toEqual([]);
  expect(trend.points.map((point) => point.value)).toEqual([139.5, 148, 138]);
  expect(findTrends([result("2026-12-03", "138")])).toEqual([]);
  expect(findTrends([result("2026-12-03", "138"), result("2026-12-03", "141")])).toEqual([]);
});

it("leaves out what is not a number and never mixes units", () => {
  const trends = findTrends([
    result("2026-12-03", "138/86", "BP"), result("2026-09-25", "148/90", "BP"),
    result("2026-12-03", "5.1", "Glucose", "mmol/L"), result("2026-09-25", "92", "Glucose", "mg/dL"), result("2026-06-27", "95", "Glucose", "mg/dL"),
    result(null, "4", "Glucose", "mmol/L"), result("2026-06-27", null, "Glucose", "mmol/L"),
  ]);
  expect(trends.map((trend) => [trend.name, trend.unit, trend.points.length])).toEqual([["Glucose", "mg/dL", 2]]);
});
