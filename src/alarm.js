export function parseAlarmTime(value) {
  const match = /^(\d{2}):(\d{2})$/.exec(value ?? "");
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;
  return { hours, minutes };
}

export function nextAlarmDate(now, value) {
  const time = parseAlarmTime(value);
  if (!time) return null;
  const next = new Date(now);
  next.setHours(time.hours, time.minutes, 0, 0);
  if (next <= now) next.setDate(next.getDate() + 1);
  return next;
}

export function formatDuration(milliseconds) {
  const totalMinutes = Math.max(0, Math.ceil(milliseconds / 60_000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes} ${minutes === 1 ? "minute" : "minutes"}`;
  if (minutes === 0) return `${hours} ${hours === 1 ? "hour" : "hours"}`;
  return `${hours} ${hours === 1 ? "hour" : "hours"} and ${minutes} ${minutes === 1 ? "minute" : "minutes"}`;
}

export function formatAlarmTime(value) {
  const time = parseAlarmTime(value);
  if (!time) return "";
  return new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(
    new Date(2000, 0, 1, time.hours, time.minutes),
  );
}
