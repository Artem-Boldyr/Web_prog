import { NoiseMeasurement } from './NoiseMeasurement.js';

// Централізовані бізнес-правила (Розділ 9)
export const NOISE_LIMITS = Object.freeze({
  normalMax: 55,
  warningMax: 70,
});

export class NoiseSensor {
  constructor(id, district, location, noiseLevel) {
    this.id = id;
    this.district = district;
    this.location = location;
    this.noiseLevel = noiseLevel;
    this.measurements = []; // Композиція: масив вимірювань
  }

  // Визначення статусу на основі централізованих констант
  getStatus() {
    if (this.noiseLevel <= NOISE_LIMITS.normalMax) {
      return 'normal';
    } else if (this.noiseLevel <= NOISE_LIMITS.warningMax) {
      return 'warning';
    }
    return 'critical';
  }

  // Оновлення рівня шуму після валідації
  updateNoiseLevel(value) {
    if (!NoiseSensor.isValidNoiseLevel(value)) {
      throw new Error(`Некоректне значення шуму: ${value}`);
    }
    this.noiseLevel = value;
  }

  // Додавання об'єкта вимірювання
  addMeasurement(measurement) {
    if (!(measurement instanceof NoiseMeasurement)) {
      throw new Error("Очікується об'єкт типу NoiseMeasurement");
    }
    this.measurements.push(measurement);
    this.updateNoiseLevel(measurement.value);
  }

  // Static-метод (не потребує конкретного екземпляра)
  static isValidNoiseLevel(value) {
    return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 200;
  }

  // Static-фабрика створення екземпляра з звичайного об'єкта
  static fromObject(data) {
    return new NoiseSensor(data.id, data.district, data.location, data.noiseLevel);
  }
}