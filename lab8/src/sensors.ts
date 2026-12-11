interface Sensor {
  id: string;
  name?: string;
  Sensor_centr?: string;
  district: string;
  noiseLevel?: number;
  noiselevel?: number;
  status: "active" | "inactive";
}

const API_URL = "https://6b1ba54811ecea21e8b74d7e.mockapi.io/api/v1/sensors";

function renderSensors(sensors: Sensor[]): void {
  const container = document.querySelector<HTMLDivElement>("#sensors");

  if (!container) {
    return;
  }

  container.innerHTML = "";

  sensors.forEach((sensor) => {
    const card = document.createElement("div");
    card.className = "sensor-card";

    const sensorName =
      sensor.name ?? sensor.Sensor_centr ?? `Сенсор #${sensor.id}`;
    const noiseValue = sensor.noiseLevel ?? sensor.noiselevel ?? 0;

    card.innerHTML = `
      <h3>${sensorName}</h3>
      <p>Район: ${sensor.district}</p>
      <p>Рівень шуму: ${noiseValue} дБ</p>
      <p>Статус: ${sensor.status}</p>
    `;

    container.append(card);
  });
}

async function loadSensors(): Promise<void> {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Не вдалося завантажити сенсори");
    }

    const sensors: Sensor[] = await response.json();
    renderSensors(sensors);
  } catch (error) {
    console.error("Помилка:", error);
  }
}

loadSensors();