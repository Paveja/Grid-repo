import test from "node:test";
import assert from "node:assert/strict";
import { formatDuration, nextAlarmDate, parseAlarmTime } from "../src/alarm.js";

test("parses valid 24-hour alarm times and rejects invalid values", () => {
  assert.deepEqual(parseAlarmTime("00:00"), { hours: 0, minutes: 0 });
  assert.deepEqual(parseAlarmTime("23:59"), { hours: 23, minutes: 59 });
  assert.equal(parseAlarmTime("24:00"), null);
  assert.equal(parseAlarmTime("12:60"), null);
  assert.equal(parseAlarmTime("7:00"), null);
});

test("schedules a future time today and rolls a past or equal time to tomorrow", () => {
  const now = new Date(2025, 2, 10, 6, 30, 15);
  assert.equal(nextAlarmDate(now, "07:00").getTime(), new Date(2025, 2, 10, 7, 0).getTime());
  assert.equal(nextAlarmDate(now, "06:30").getTime(), new Date(2025, 2, 11, 6, 30).getTime());
  assert.equal(nextAlarmDate(now, "06:00").getTime(), new Date(2025, 2, 11, 6, 0).getTime());
});

test("handles a month boundary and malformed alarm times", () => {
  const now = new Date(2025, 0, 31, 23, 59);
  assert.equal(nextAlarmDate(now, "00:00").getTime(), new Date(2025, 1, 1, 0, 0).getTime());
  assert.equal(nextAlarmDate(now, "nonsense"), null);
});

test("formats time remaining with singular and plural units", () => {
  assert.equal(formatDuration(60_000), "1 minute");
  assert.equal(formatDuration(3_600_000), "1 hour");
  assert.equal(formatDuration(5_000), "1 minute");
  assert.equal(formatDuration(90 * 60_000), "1 hour and 30 minutes");
});
