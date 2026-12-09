
import { randomBytes, randomUUID } from "crypto";
import { pool } from "../db.js";

function createError(message: string, statusCode: number) {
  return Object.assign(new Error(message), { statusCode });
}

export async function createRegistrationService(
  userId: string,
  data: {
    eventId: string;
    participantName: string;
    email: string;
    course: string;
    paymentStatus: "success" | "failed";
  }
) {
  const {
    eventId,
    participantName,
    email,
    course,
    paymentStatus,
  } = data;

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const eventResult = await client.query(
      "SELECT id, title, fee FROM events WHERE id = $1",
      [eventId]
    );

    if (!eventResult.rows[0]) {
      throw createError("Event not found", 404);
    }

    const event = eventResult.rows[0];
    const fee = Number(event.fee);

    if (!Number.isFinite(fee) || fee < 0) {
      throw new Error("Invalid event fee in database");
    }

    const successful = paymentStatus === "success";

    const ticketCode = successful
      ? `IGN-${randomBytes(5).toString("hex").toUpperCase()}`
      : null;

    const registrationResult = await client.query(
      `INSERT INTO registrations
       (user_id, event_id, event_title, participant_name,
        email, course, fee, payment_status, ticket_code)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       RETURNING *`,
      [
        userId,
        event.id,
        event.title,
        participantName.trim(),
        email.trim().toLowerCase(),
        course.trim(),
        fee,
        successful ? "success" : "failed",
        ticketCode,
      ]
    );

    const registration = registrationResult.rows[0];

    const paymentReference = `DEMO-${randomUUID()}`;

    await client.query(
      `INSERT INTO payment_attempts
       (registration_id, amount, payment_status,
        payment_reference, payment_mode)
       VALUES ($1,$2,$3,$4,$5)`,
      [
        registration.id,
        fee,
        paymentStatus,
        paymentReference,
        "DEMO",
      ]
    );

    await client.query("COMMIT");

    return {
      message: successful
        ? "Registration and demo payment successful"
        : "Demo payment failed. No ticket has been issued.",

      registration,

      payment: {
        status: paymentStatus,
        amount: fee,
        reference: paymentReference,
        mode: "DEMO",
      },
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function getMyRegistrationsService(userId: string) {
  const result = await pool.query(
    `SELECT r.*, e.date, e.time, e.venue
     FROM registrations r
     LEFT JOIN events e ON r.event_id = e.id
     WHERE r.user_id = $1
     ORDER BY r.created_at DESC`,
    [userId]
  );

  return result.rows;
}

export async function getRegistrationByIdService(
  registrationId: string,
  userId: string
) {
  const result = await pool.query(
    `SELECT r.*, e.date, e.time, e.venue
     FROM registrations r
     LEFT JOIN events e ON r.event_id = e.id
     WHERE r.id = $1 AND r.user_id = $2`,
    [registrationId, userId]
  );

  if (!result.rows[0]) {
    throw createError("Registration not found", 404);
  }

  return result.rows[0];
}
