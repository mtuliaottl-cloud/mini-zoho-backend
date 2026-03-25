const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL;

// Generic proxy to Apps Script
async function sheetRequest(method, sheet, data = null, id = null) {
  const params = new URLSearchParams({ method, sheet });
  if (data) params.append("data", JSON.stringify(data));
  if (id) params.append("id", id);
  const res = await axios.get(`${APPS_SCRIPT_URL}?${params.toString()}`);
  return res.data;
}

// ── Contacts ──────────────────────────────────────────────
app.get("/api/contacts", async (req, res) => {
  const result = await sheetRequest("GET", "Contacts");
  res.json(result);
});

app.post("/api/contacts", async (req, res) => {
  const result = await sheetRequest("POST", "Contacts", req.body);
  res.json(result);
});

app.put("/api/contacts/:id", async (req, res) => {
  const result = await sheetRequest("PUT", "Contacts", req.body, req.params.id);
  res.json(result);
});

app.delete("/api/contacts/:id", async (req, res) => {
  const result = await sheetRequest("DELETE", "Contacts", null, req.params.id);
  res.json(result);
});

// ── Deals ─────────────────────────────────────────────────
app.get("/api/deals", async (req, res) => {
  const result = await sheetRequest("GET", "Deals");
  res.json(result);
});

app.post("/api/deals", async (req, res) => {
  const result = await sheetRequest("POST", "Deals", req.body);
  res.json(result);
});

app.put("/api/deals/:id", async (req, res) => {
  const result = await sheetRequest("PUT", "Deals", req.body, req.params.id);
  res.json(result);
});

app.delete("/api/deals/:id", async (req, res) => {
  const result = await sheetRequest("DELETE", "Deals", null, req.params.id);
  res.json(result);
});

// ── Projects ──────────────────────────────────────────────
app.get("/api/projects", async (req, res) => {
  const result = await sheetRequest("GET", "Projects");
  res.json(result);
});

app.post("/api/projects", async (req, res) => {
  const result = await sheetRequest("POST", "Projects", req.body);
  res.json(result);
});

app.put("/api/projects/:id", async (req, res) => {
  const result = await sheetRequest("PUT", "Projects", req.body, req.params.id);
  res.json(result);
});

app.delete("/api/projects/:id", async (req, res) => {
  const result = await sheetRequest("DELETE", "Projects", null, req.params.id);
  res.json(result);
});

// ── Tasks ─────────────────────────────────────────────────
app.get("/api/tasks", async (req, res) => {
  const result = await sheetRequest("GET", "Tasks");
  res.json(result);
});

app.post("/api/tasks", async (req, res) => {
  const result = await sheetRequest("POST", "Tasks", req.body);
  res.json(result);
});

app.put("/api/tasks/:id", async (req, res) => {
  const result = await sheetRequest("PUT", "Tasks", req.body, req.params.id);
  res.json(result);
});

app.delete("/api/tasks/:id", async (req, res) => {
  const result = await sheetRequest("DELETE", "Tasks", null, req.params.id);
  res.json(result);
});

app.get("/health", (req, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
