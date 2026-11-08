// Дані сенсорів відповідно до макета
const sensors = [
  { id: "NS-01", district: "Галицький", location: "просп. Свободи, 14", noiseLevel: 52, status: "normal" },
  { id: "NS-02", district: "Франківський", location: "вул. Наукова, 8", noiseLevel: 68, status: "warning" },
  { id: "NS-03", district: "Шевченківський", location: "просп. Чорновола, 21", noiseLevel: 83, status: "critical" },
  { id: "NS-04", district: "Сихівський", location: "вул. Зелена, 102", noiseLevel: 49, status: "normal" },
  { id: "NS-05", district: "Личаківський", location: "вул. Пасічна, 30", noiseLevel: 71, status: "warning" },
  { id: "NS-06", district: "Залізничний", location: "вул. Городоцька, 155", noiseLevel: 86, status: "critical" }
];

// 1. Знаходимо DOM-елементи
const sensorList = document.querySelector(".sensor-list");
const districtFilter = document.querySelector("#district-filter");
const criticalFilter = document.querySelector("#critical-filter");

// 2. Функція генерації HTML-картки для одного сенсора
function createSensorCard(sensor) {
  return `
    <div class="sensor-card">
      <div class="card-header">
        <h3>${sensor.id}</h3>
        <span class="status-badge status-${sensor.status}">${sensor.status}</span>
      </div>
      <div class="card-body">
        <p>📍 ${sensor.district} район</p>
        <p>🏢 ${sensor.location}</p>
      </div>
      <div class="card-footer">
        📊 Рівень шуму: <span class="noise-level ${sensor.status}">${sensor.noiseLevel} дБ</span>
      </div>
    </div>
  `;
}

// 3. Функція відображення списку сенсорів
function renderSensors(sensorArray) {
  sensorList.innerHTML = sensorArray.map(createSensorCard).join("");
}

// 4. Функція фільтрації
function filterSensors() {
  const selectedDistrict = districtFilter.value;
  const isCriticalOnly = criticalFilter.checked;

  const filtered = sensors.filter(sensor => {
    // Перевірка району
    const matchesDistrict = selectedDistrict === "all" || sensor.district === selectedDistrict;
    // Перевірка статусу (тільки критичні)
    const matchesCritical = !isCriticalOnly || sensor.status === "critical";

    return matchesDistrict && matchesCritical;
  });

  renderSensors(filtered);
}

// 5. Події зміни фільтрів
districtFilter.addEventListener("change", filterSensors);
criticalFilter.addEventListener("change", filterSensors);

// Первинне відображення при завантаженні сторінки
renderSensors(sensors);