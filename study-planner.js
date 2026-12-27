'use strict';
const durations = {
  Beginner: { HTML: 8, CSS: 9, JavaScript: 15, Bootstrap: 10 },
  Intermediate: { HTML: 11, CSS: 12, JavaScript: 25, Bootstrap: 15 },
  Advanced: { HTML: 16, CSS: 18, JavaScript: 20, Bootstrap: 14 }
};
const preferences = ['Videos', 'Articles', 'Exercises'];
const form = document.getElementById('myForm');
const output = document.getElementById('last');
const result = document.getElementById('cal');
document.getElementById('dateandtime').textContent = new Date().toLocaleDateString();
function clearResult() { output.value = ''; result.textContent = ''; }
form.addEventListener('input', clearResult);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearResult();
  const topic = document.getElementById('sel').value;
  const level = form.querySelector('input[name="ex"]:checked')?.value;
  const selected = Array.from(form.querySelectorAll('input[name="pref"]:checked'), input => input.value);
  const hours = Number(document.getElementById('hours').value);
  if (!Object.hasOwn(durations, level) || !Object.hasOwn(durations[level], topic) ||
      !selected.length || !selected.every(value => preferences.includes(value)) ||
      !Number.isInteger(hours) || hours < 1 || hours > 168) {
    result.textContent = 'Select a valid topic, level, preference and 1–168 weekly hours.';
    return;
  }
  const weeks = durations[level][topic] / hours;
  result.textContent = 'Estimated duration: ' + weeks.toFixed(2) + ' weeks.';
  output.value = ['Topic: ' + topic, 'Level: ' + level, 'Preferences: ' + selected.join(', '), 'Weekly hours: ' + hours].join('\n');
});
