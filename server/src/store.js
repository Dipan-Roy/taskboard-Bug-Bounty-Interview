import { tasks as seedTasks } from "./seed.js";

const tasks = seedTasks.map((task) => ({ ...task }));
let nextId = Math.max(...tasks.map((task) => task.id)) + 1;

export const store = {
  async list(ownerId) {
    return tasks.filter((task) => task.ownerId === ownerId);
  },

  async get(id) {
    return tasks.find((task) => task.id === id) || null;
  },

  async add({ title, ownerId }) {
    const task = { id: nextId, title, completed: false, ownerId };
    nextId += 1;
    tasks.push(task);
    return task;
  },

  async update(id, changes) {
    const task = await store.get(id);
    if (!task) return null;
    Object.assign(task, changes);
    return task;
  },

  async remove(id) {
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) return false;
    tasks.splice(index, 1);
    return true;
  },
};
