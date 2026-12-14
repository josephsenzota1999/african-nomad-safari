const { test } = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const db = require("../config/db");

test("travel request API", async (t) => {
  const records = [];
  let available = true;
  let acknowledged = true;
  t.mock.method(db, "getDB", () => ({
    async command() {
      if (!available) throw new Error("offline");
    },
    collection(name) {
      assert.equal(name, "travel_requests");
      return {
        async insertOne(record) {
          if (!available) throw new Error("offline");
          if (acknowledged) records.push(record);
          return { acknowledged };
        },
      };
    },
  }));
  const app = express();
  app.use(express.json());
  app.use("/api", require("../routes/api"));
  const server = app.listen(0, "127.0.0.1");
  t.after(() => server.close());
  await require("node:events").once(server, "listening");
  const url = `http://127.0.0.1:${server.address().port}/api/requests`;
  const fields = {
    "Preferred experience": "Serengeti",
    "Travel dates": "June",
    Travelers: "2",
    "Budget range (USD)": "4000",
    Accommodation: "Lodge",
    "Additional requirements": "",
    "Full name": "Example Guest",
    Email: "guest@example.com",
    Phone: "000",
    "Country of residence": "TZ",
  };
  const submit = (kind, fields) =>
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, fields }),
    });
  await t.test("checks readiness and saves both request types", async () => {
    assert.equal((await fetch(url + "/status")).status, 200);
    assert.equal((await submit("enquiry", fields)).status, 201);
    assert.equal((await submit("newsletter", fields)).status, 201);
    assert.deepEqual(records[0].details, fields);
    assert.deepEqual(records[1].details, { Email: fields.Email });
  });
  await t.test("rejects invalid submissions", async () => {
    assert.equal(
      (await submit("enquiry", { ...fields, Travelers: "0" })).status,
      400,
    );
    assert.equal(
      (await submit("newsletter", { Email: "invalid" })).status,
      400,
    );
  });
  await t.test("never confirms unacknowledged or offline writes", async () => {
    acknowledged = false;
    assert.equal((await submit("enquiry", fields)).status, 503);
    available = false;
    assert.equal((await fetch(url + "/status")).status, 503);
    assert.equal((await submit("newsletter", fields)).status, 503);
    assert.equal(records.length, 2);
  });
});
