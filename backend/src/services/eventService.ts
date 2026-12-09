
import { pool } from "../db.js";

export async function getAllEventsService() {
  const result = await pool.query(
    "SELECT * FROM events ORDER BY date, time"
  );

  return result.rows;
}

export async function getEventByIdService(id: string) {
  const result = await pool.query(
    "SELECT * FROM events WHERE id = $1",
    [id]
  );

  if (!result.rows[0]) {
    throw Object.assign(new Error("Event not found"), {
      statusCode: 404,
    });
  }

  return result.rows[0];
}
