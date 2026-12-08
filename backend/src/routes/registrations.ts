
import { Router, Response } from 'express';
import { randomBytes, randomUUID } from 'crypto';
import { pool } from '../db.js';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';

const router = Router();

/**
 * POST /api/registrations
 * Creates a registration and records a simulated payment attempt.
 *
 * paymentStatus is accepted only as input to the DEMO payment simulator.
 * The backend controls the database update and ticket generation.
 */
router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  const userId = req.userId;

  if (!userId) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  const {
    eventId,
    participantName,
    email,
    course,
    paymentStatus
  } = req.body;

  if (
    !eventId ||
    !participantName?.trim() ||
    !email?.trim() ||
    !course?.trim()
  ) {
    return res.status(400).json({
      message: 'Event, participant name, email and course are required'
    });
  }

  // This is a demo payment simulation, not a real payment gateway.
  if (!['success', 'failed'].includes(paymentStatus)) {
    return res.status(400).json({
      message: 'Invalid demo payment result'
    });
  }

  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // Always fetch the event fee from the database.
    const eventResult = await client.query(
      'SELECT id, title, fee FROM events WHERE id = $1',
      [eventId]
    );

    if (eventResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ message: 'Event not found' });
    }

    const event = eventResult.rows[0];
    const fee = Number(event.fee);

    if (!Number.isFinite(fee) || fee < 0) {
      throw new Error('Invalid event fee in database');
    }

    const isSuccessful = paymentStatus === 'success';

    // A ticket is generated only for a successful payment.
    const ticketCode = isSuccessful
      ? `IGN-${randomBytes(5).toString('hex').toUpperCase()}`
      : null;

    const registrationResult = await client.query(
      `INSERT INTO registrations
        (user_id, event_id, event_title, participant_name, email,
         course, fee, payment_status, ticket_code)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [
        userId,
        event.id,
        event.title,
        participantName.trim(),
        email.trim().toLowerCase(),
        course.trim(),
        fee,
        isSuccessful ? 'success' : 'failed',
        ticketCode
      ]
    );

    const registration = registrationResult.rows[0];

    // Record both successful and failed demo payment attempts.
    const paymentReference = `DEMO-${randomUUID()}`;

    await client.query(
      `INSERT INTO payment_attempts
        (registration_id, amount, payment_status, payment_reference, payment_mode)
       VALUES ($1, $2, $3, $4, $5)`,
      [
        registration.id,
        fee,
        isSuccessful ? 'success' : 'failed',
        paymentReference,
        'DEMO'
      ]
    );

    await client.query('COMMIT');

    return res.status(201).json({
      message: isSuccessful
        ? 'Registration and demo payment successful'
        : 'Demo payment failed. No ticket has been issued.',
      registration,
      payment: {
        status: isSuccessful ? 'success' : 'failed',
        amount: fee,
        reference: paymentReference,
        mode: 'DEMO'
      }
    });
  } catch (error) {
    await client.query('ROLLBACK');

    console.error('Registration/payment error:', error);

    return res.status(500).json({
      message: 'Unable to process registration'
    });
  } finally {
    client.release();
  }
});

/**
 * GET /api/registrations/my
 * Returns registrations belonging to the logged-in user.
 */
router.get('/my', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT r.*, e.date, e.time, e.venue
       FROM registrations r
       LEFT JOIN events e ON r.event_id = e.id
       WHERE r.user_id = $1
       ORDER BY r.created_at DESC`,
      [req.userId]
    );

    return res.json(result.rows);
  } catch (error) {
    console.error('Fetch registrations error:', error);
    return res.status(500).json({
      message: 'Unable to fetch registrations'
    });
  }
});

/**
 * GET /api/registrations/:id
 * Returns one registration belonging to the logged-in user.
 */
router.get('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT r.*, e.date, e.time, e.venue
       FROM registrations r
       LEFT JOIN events e ON r.event_id = e.id
       WHERE r.id = $1 AND r.user_id = $2`,
      [req.params.id, req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Registration not found'
      });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    console.error('Fetch registration error:', error);
    return res.status(500).json({
      message: 'Unable to fetch registration'
    });
  }
});

export default router;
