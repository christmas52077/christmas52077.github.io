const MINUTE_MS = 60_000;
const DAY_MS = 86_400_000;
const REQUESTS_PER_MINUTE = 15;
const DEFAULT_DAILY_REQUESTS = 200;

export class ChatLimiter {
  constructor(ctx, env) {
    this.storage = ctx.storage;
    this.sql = ctx.storage.sql;
    const configuredBudget = Number(env.CHAT_DAILY_REQUEST_LIMIT);
    this.dailyLimit = Number.isSafeInteger(configuredBudget) && configuredBudget > 0
      ? configuredBudget
      : DEFAULT_DAILY_REQUESTS;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS budget (
      id INTEGER PRIMARY KEY, day INTEGER NOT NULL, minute INTEGER NOT NULL, used INTEGER NOT NULL
    )`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS client_rate (
      client TEXT PRIMARY KEY, used INTEGER NOT NULL
    )`);
  }

  async fetch(request) {
    if (request.method !== "POST" || new URL(request.url).pathname !== "/reserve") {
      return new Response(null, { status: 404 });
    }
    const client = (await request.text()).trim().slice(0, 64) || "unknown";
    const now = Date.now();
    const day = Math.floor(now / DAY_MS);
    const minute = Math.floor(now / MINUTE_MS);

    const reservation = this.storage.transactionSync(() => {
      const [budget] = this.sql.exec("SELECT day, minute, used FROM budget WHERE id = 1").toArray();
      const usedToday = budget?.day === day ? budget.used : 0;
      if (usedToday >= this.dailyLimit) {
        return {
          code: "DAILY_BUDGET_EXHAUSTED",
          retryAfter: Math.ceil(((day + 1) * DAY_MS - now) / 1000),
        };
      }

      if (budget?.minute !== minute) this.sql.exec("DELETE FROM client_rate");
      const [rate] = this.sql.exec("SELECT used FROM client_rate WHERE client = ?", client).toArray();
      if (rate?.used >= REQUESTS_PER_MINUTE) {
        return {
          code: "RATE_LIMITED",
          retryAfter: Math.ceil(((minute + 1) * MINUTE_MS - now) / 1000),
        };
      }

      // Count each reservation even if Gemini later returns an error.
      this.sql.exec(`INSERT INTO client_rate (client, used) VALUES (?, 1)
        ON CONFLICT (client) DO UPDATE SET used = used + 1`, client);
      this.sql.exec(`INSERT INTO budget (id, day, minute, used) VALUES (1, ?, ?, ?)
        ON CONFLICT (id) DO UPDATE SET day = excluded.day, minute = excluded.minute, used = excluded.used`,
      day, minute, usedToday + 1);
      return { allowed: true };
    });
    return Response.json(reservation);
  }
}

export default {
  fetch() {
    return new Response(null, { status: 404 });
  },
};
