import { Router } from "express";
import sensors from "../data/sensors.js";

const router = Router();
let nextId = Math.max(0, ...sensors.map((s) => s.id)) + 1;

function validSensor(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return false;
  }
  return (
    typeof data.name === "string" &&
    data.name.trim() !== "" &&
    typeof data.district === "string" &&
    data.district.trim() !== "" &&
    typeof data.noiseLevel === "number" &&
    Number.isFinite(data.noiseLevel) &&
    data.noiseLevel >= 0 &&
    data.noiseLevel <= 120 &&
    (data.status === "active" || data.status === "inactive")
  );
}

function parseId(value) {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

router.get("/", (req, res) => {
  res.json(sensors);
});

router.get("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ message: "Invalid sensor id" });
  }
  const sensor = sensors.find((s) => s.id === id);
  if (!sensor) {
    return res.status(404).json({ message: "Sensor not found" });
  }
  res.json(sensor);
});

router.post("/", (req, res) => {
  if (!validSensor(req.body)) {
    return res.status(400).json({ message: "Invalid sensor data" });
  }
  const newSensor = {
    id: nextId++,
    name: req.body.name.trim(),
    district: req.body.district.trim(),
    noiseLevel: req.body.noiseLevel,
    status: req.body.status,
  };
  sensors.push(newSensor);
  res.status(201).json(newSensor);
});

router.put("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ message: "Invalid sensor id" });
  }
  if (!validSensor(req.body)) {
    return res.status(400).json({ message: "Invalid sensor data" });
  }
  const index = sensors.findIndex((s) => s.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Sensor not found" });
  }
  sensors[index] = {
    id,
    name: req.body.name.trim(),
    district: req.body.district.trim(),
    noiseLevel: req.body.noiseLevel,
    status: req.body.status,
  };
  res.json(sensors[index]);
});

router.delete("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ message: "Invalid sensor id" });
  }
  const index = sensors.findIndex((s) => s.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Sensor not found" });
  }
  sensors.splice(index, 1);
  res.status(204).send();
});

export default router;