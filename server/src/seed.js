import bcrypt from "bcryptjs";

export const users = [
  { id: 1, username: "alice", passwordHash: bcrypt.hashSync("alice123", 10) },
  { id: 2, username: "bob", passwordHash: bcrypt.hashSync("bob123", 10) },
];

export const tasks = [
  { id: 1, title: "Set up project repository", completed: true, ownerId: 1 },
  { id: 2, title: "Write API documentation", completed: false, ownerId: 1 },
  { id: 3, title: "Review pull request #42", completed: true, ownerId: 1 },
  { id: 4, title: "Prepare sprint planning notes", completed: false, ownerId: 1 },
  { id: 5, title: "Restyle login page", completed: true, ownerId: 1 },
  { id: 6, title: "Update onboarding checklist", completed: false, ownerId: 1 },
  { id: 7, title: "Add unit tests for invoice export", completed: false, ownerId: 1 },
  { id: 8, title: "Schedule team retro", completed: true, ownerId: 1 },
  { id: 9, title: "Draft Q3 marketing plan", completed: false, ownerId: 2 },
  { id: 10, title: "Migrate staging database", completed: true, ownerId: 2 },
  { id: 11, title: "Respond to customer survey", completed: false, ownerId: 2 },
  { id: 12, title: "Refactor notification service", completed: true, ownerId: 2 },
  { id: 13, title: "Order new monitors", completed: false, ownerId: 2 },
  { id: 14, title: "Update deployment runbook", completed: true, ownerId: 2 },
  { id: 15, title: "Audit third-party dependencies", completed: false, ownerId: 2 },
  { id: 16, title: "Plan holiday schedule", completed: false, ownerId: 2 },
];
