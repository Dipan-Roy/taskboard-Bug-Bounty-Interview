import { Router } from "express";
import auth from "../middleware/auth.js";
import { store } from "../store.js";

const router = Router();

router.get("/", auth, async (req, res) => {
  const tasks = await store.list(req.user.id);
  res.json(tasks);
});

router.post("/", auth, async (req, res) => {
  const { title } = req.body || {};

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "Title is required" });
  }

  const task = await store.add({ title: title.trim(), ownerId: req.user.id });
  res.status(201).json(task);
});

router.patch("/:id", auth, async (req, res) => {
  const task = await store.get(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Not found" });

  const { completed } = req.body || {};
  if (typeof completed !== "boolean") {
    return res.status(400).json({ error: "completed must be a boolean" });
  }

  const updated = await store.update(task.id, { completed });
  res.json(updated);
});

router.delete("/:id", auth, async (req, res) => {
  const task = await store.get(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Not found" });
  await store.remove(task.id);
  res.status(204).end();
});

export default router;
