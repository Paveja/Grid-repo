import { formatAlarmTime, formatDuration, nextAlarmDate } from "./alarm.js";

const timeDisplay = document.querySelector("#current-time");
const periodDisplay = document.querySelector("#current-period");
const dateDisplay = document.querySelector("#current-date");
const alarmInput = document.querySelector("#alarm-time");
const enabledInput = document.querySelector("#alarm-enabled");
const statusDisplay = document.querySelector("#alarm-status");
const dialog = document.querySelector("#ringing-dialog");
const stopButton = document.querySelector("#stop-button");
const snoozeButton = document.querySelector("#snooze-button");

let audioContext;
let soundTimer;
let scheduledAt = null;
let ringing = false;

function updateClock() {
  const now = new Date();
  timeDisplay.textContent = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(now).replace(/\s?[AP]M$/i, "");
  periodDisplay.textContent = new Intl.DateTimeFormat(undefined, { hour: "2-digit", hour12: true }).format(now).replace(/^\d+\s?/, "");
  dateDisplay.textContent = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(now);

  if (enabledInput.checked && !ringing) {
    if (scheduledAt === null) {
      const target = nextAlarmDate(now, alarmInput.value);
      scheduledAt = target?.getTime() ?? null;
      if (target) {
        statusDisplay.textContent = `Alarm set for ${formatAlarmTime(alarmInput.value)} · in ${formatDuration(target - now)}.`;
      }
    }
    if (scheduledAt !== null && now.getTime() >= scheduledAt) startRinging();
  } else if (!enabledInput.checked) {
    scheduledAt = null;
  }
}

function playChime() {
  if (!audioContext || audioContext.state !== "running") return;
  const now = audioContext.currentTime;
  [659.25, 783.99, 987.77].forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const start = now + index * 0.24;
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.12, start + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.48);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.5);
  });
}

function startRinging() {
  if (ringing) return;
  ringing = true;
  dialog.hidden = false;
  stopSound();
  playChime();
  soundTimer = window.setInterval(playChime, 1_800);
  stopButton.focus();
}

function stopSound() {
  if (soundTimer) window.clearInterval(soundTimer);
  soundTimer = null;
}

function finishRinging() {
  stopSound();
  ringing = false;
  dialog.hidden = true;
  scheduledAt = null;
  if (enabledInput.checked) statusDisplay.textContent = "Alarm dismissed. See you tomorrow morning.";
  enabledInput.focus();
}

enabledInput.addEventListener("change", async () => {
  if (enabledInput.checked) {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioContext ??= new AudioContextClass();
        await audioContext.resume();
      }
    } catch {
      statusDisplay.textContent = "Alarm enabled, but audio couldn't start. Check your browser sound settings.";
    }
    scheduledAt = null;
    updateClock();
  } else {
    stopSound();
    ringing = false;
    dialog.hidden = true;
    scheduledAt = null;
    statusDisplay.textContent = "Alarm is off. Turn it on when you're ready.";
  }
});

alarmInput.addEventListener("input", () => {
  scheduledAt = null;
  if (enabledInput.checked) updateClock();
});

stopButton.addEventListener("click", finishRinging);
snoozeButton.addEventListener("click", () => {
  stopSound();
  ringing = false;
  dialog.hidden = true;
  scheduledAt = Date.now() + 5 * 60_000;
  const target = new Date(scheduledAt);
  alarmInput.value = `${String(target.getHours()).padStart(2, "0")}:${String(target.getMinutes()).padStart(2, "0")}`;
  statusDisplay.textContent = "Snoozed for 5 minutes. We'll gently remind you.";
  enabledInput.focus();
});

updateClock();
window.setInterval(updateClock, 1_000);
