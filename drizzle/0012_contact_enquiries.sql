CREATE TABLE IF NOT EXISTS "contact_enquiries" (
  "id" text PRIMARY KEY NOT NULL,
  "name" text NOT NULL,
  "email" text NOT NULL,
  "company" text DEFAULT '' NOT NULL,
  "aircraft_type" text DEFAULT '' NOT NULL,
  "subject" text DEFAULT '' NOT NULL,
  "message" text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE INDEX IF NOT EXISTS "contact_enquiries_created_at_idx" ON "contact_enquiries" ("created_at");
