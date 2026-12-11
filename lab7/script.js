
const API_URL = "https://6b1ba54811ecea21e8b74d7e.mockapi.io/api/v1/sensors";

async function loadSensors() {
  const container = document.querySelector("#sensors-list");

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const sensors = await response.json();
    renderSensors(sensors);
  } catch (error) {
    console.error("Не вдалося завантажити сенсори:", error);

    if (container) {
      container.innerHTML =
        '<p class="sensors__error">Не вдалося завантажити дані.</p>';
    }
  }
}

function renderSensors(sensors) {
  const container = document.querySelector("#sensors-list");

  if (!container) {
    console.error("Не знайдено контейнер #sensors-list");
    return;
  }

  container.innerHTML = "";

  if (!Array.isArray(sensors) || sensors.length === 0) {
    container.innerHTML = "<p>Сенсори відсутні.</p>";
    return;
  }

  sensors.forEach((sensor) => {
    const card = document.createElement("article");
    card.classList.add("sensor-card");

    const isActive = sensor.status === "active";
    const statusClass = isActive
      ? "sensor-card__status--active"
      : "sensor-card__status--inactive";

    const name = sensor.name ?? sensor.Sensor_centr ?? `Сенсор #${sensor.id}`;
    const noise = sensor.noiseLevel ?? sensor.noiselevel ?? 0;

    card.innerHTML = `
      <h3 class="sensor-card__name">${name}</h3>
      <p class="sensor-card__info">Район: ${sensor.district}</p>
      <p class="sensor-card__info">Рівень шуму: ${noise} дБ</p>
      <span class="sensor-card__status ${statusClass}">${sensor.status}</span>
    `;

    container.append(card);
  });
}

loadSensors();