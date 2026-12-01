import { sql } from "./db";

// Fixed-window counter in Postgres. Returns true when the request is allowed.
export async function rateLimit(key, limit, windowSeconds) {
  const rows = await sql()`
    INSERT INTO rate_limits (key, window_start, count)
    VALUES (${key}, to_timestamp(floor(extract(epoch from now()) / ${windowSeconds}) * ${windowSeconds}), 1)
    ON CONFLICT (key, window_start) DO UPDATE SET count = rate_limits.count + 1
    RETURNING count
  `;
  return Number(rows[0].count) <= limit;
}
