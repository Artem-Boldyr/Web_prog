// js/monitoring.js

// 1. Вихідні дані
const noiseLevels = [
  42, 55, 61, 78, 83, 67, 49, 72, 91, 58, 64, 76,
  53, 47, 88, 69, 74, 82, 95, 51, 71, -1, 85, 63,
  79, 39, 141, 86
];

const warningLevel = 70;
const criticalLevel = 85;
const minValidLevel = 30;
const maxValidLevel = 130;

// 2. Перевірка коректності значення (від 30 до 130 включно)
function isValidMeasurement(val) {
  return typeof val === 'number' && Number.isFinite(val) && val >= minValidLevel && val <= maxValidLevel;
}

// 3. Фільтрація масиву від некоректних даних (використання for...of та continue)
function filterValidData(data) {
  const validData = [];
  for (const level of data) {
    if (!isValidMeasurement(level)) {
      continue; // пропускаємо некоректні записи (-1, 141 тощо)
    }
    validData.push(level);
  }
  return validData;
}

// 4. Пошук першого критичного значення (використання for та break)
function findFirstCritical(data, limit) {
  for (let i = 0; i < data.length; i++) {
    if (data[i] >= limit) {
      return { index: i, value: data[i] }; // зупиняємось після першого критичного
    }
  }
  return null;
}

// Початковий тест логування
const validLevels = filterValidData(noiseLevels);
console.log('Очищені дані:', validLevels);
console.log('Перше критичне значення:', findFirstCritical(validLevels, criticalLevel));