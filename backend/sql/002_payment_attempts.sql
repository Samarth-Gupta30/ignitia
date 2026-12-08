
-- Failed registrations must not receive a ticket code.
ALTER TABLE registrations
ALTER COLUMN ticket_code DROP NOT NULL;

-- Store every simulated payment attempt.
CREATE TABLE IF NOT EXISTS payment_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  registration_id UUID NOT NULL
    REFERENCES registrations(id) ON DELETE CASCADE,
  amount INTEGER NOT NULL CHECK (amount >= 0),
  payment_status TEXT NOT NULL
    CHECK (payment_status IN ('success', 'failed')),
  payment_reference TEXT UNIQUE NOT NULL,
  payment_mode TEXT NOT NULL DEFAULT 'DEMO',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_payment_registration
ON payment_attempts(registration_id);
