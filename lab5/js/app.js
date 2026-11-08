import { NoiseSensor } from './models/NoiseSensor.js';
import { NoiseMeasurement } from './models/NoiseMeasurement.js';
import { MonitoringSystem } from './services/MonitoringSystem.js';

// Стартові дані з методички (Розділ 6.1)
const rawSensorsData = [
  { id: "NS-01", district: "Галицький", location: "просп. Свободи", noiseLevel: 58 },
  { id: "NS-02", district: "Франківський", location: "вул. Наукова", noiseLevel: 74 },
  { id: "NS-03", district: "Шевченківський", location: "просп. Чорновола", noiseLevel: 83 }
];

// Ініціалізація системи та створення екземплярів
const system = new MonitoringSystem();
rawSensorsData.forEach(data => system.addSensor(NoiseSensor.fromObject(data)));

// ==========================================
// КОНСОЛЬНІ ЕКСПЕРИМЕНТИ ТА ПЕРЕВІРКИ (Розділ 7.1)
// ==========================================
console.group('--- Експерименти з Prototype та Власними властивостями ---');
const sensorA = system.findSensorById("NS-01");
const sensorB = system.findSensorById("NS-02");

console.log("sensorA.getStatus === sensorB.getStatus:", sensorA.getStatus === sensorB.getStatus); // true
console.log("Object.hasOwn(sensorA, 'noiseLevel'):", Object.hasOwn(sensorA, "noiseLevel")); // true
console.log("Object.hasOwn(sensorA, 'getStatus'):", Object.hasOwn(sensorA, "getStatus")); // false
console.groupEnd();

console.group('--- Аналіз системи моніторингу ---');
console.log("Середній рівень шуму:", system.getAverageNoiseLevel(), "dB");
console.log("Критичні сенсори:", system.getCriticalSensors());
console.groupEnd();

// ==========================================
// РЕНДЕРИНГ НА СТОРІНКУ (Розділ 15)
// ==========================================
function renderSensorCard(sensor) {
  const card = document.createElement('div');
  const status = sensor.getStatus();
  
  card.className = `sensor-card ${status}`;
  card.innerHTML = `
    <h3>Датчик: ${sensor.id}</h3>
    <p><strong>Район:</strong> ${sensor.district}</p>
    <p><strong>Адреса:</strong> ${sensor.location}</p>
    <p><strong>Рівень шуму:</strong> <span class="level-value">${sensor.noiseLevel} dB</span></p>
    <p><strong>Статус:</strong> <span class="status-badge ${status}">${status.toUpperCase()}</span></p>
    <button class="add-meas-btn">Додати вимірювання (+5 dB)</button>
  `;

  // Демонстрація оновлення об'єкта через додавання нових вимірювань
  const btn = card.querySelector('.add-meas-btn');
  btn.addEventListener('click', () => {
    const newMeasurement = new NoiseMeasurement(sensor.noiseLevel + 5);
    sensor.addMeasurement(newMeasurement);
    updateUI(); // перемальовуємо UI після зміни стану
  });

  return card;
}

function updateUI() {
  const container = document.getElementById('sensors-container');
  const avgElement = document.getElementById('avg-noise');
  
  if (container) {
    container.innerHTML = '';
    system.sensors.forEach(sensor => {
      container.appendChild(renderSensorCard(sensor));
    });
  }

  if (avgElement) {
    avgElement.textContent = `${system.getAverageNoiseLevel()} dB`;
  }
}

// Запуск рендерингу при завантаженні
document.addEventListener('DOMContentLoaded', updateUI);