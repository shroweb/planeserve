ALTER TABLE "aircraft_documents" ADD COLUMN IF NOT EXISTS "expires_at" timestamp with time zone;
ALTER TABLE "aircraft_documents" ADD COLUMN IF NOT EXISTS "review_status" text DEFAULT 'Received' NOT NULL;
ALTER TABLE "aircraft_documents" ADD COLUMN IF NOT EXISTS "review_note" text DEFAULT '' NOT NULL;
CREATE TABLE IF NOT EXISTS "aircraft_utilisation" (
  "id" text PRIMARY KEY NOT NULL,
  "aircraft_id" text NOT NULL,
  "user_id" text NOT NULL,
  "component" text DEFAULT 'Airframe' NOT NULL,
  "recorded_on" timestamp with time zone NOT NULL,
  "hours" double precision DEFAULT 0 NOT NULL,
  "cycles" integer,
  "note" text DEFAULT '' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE INDEX IF NOT EXISTS "aircraft_utilisation_aircraft_id_idx" ON "aircraft_utilisation" ("aircraft_id");
CREATE TABLE IF NOT EXISTS "maintenance_items" (
  "id" text PRIMARY KEY NOT NULL,
  "aircraft_id" text NOT NULL,
  "user_id" text NOT NULL,
  "title" text NOT NULL,
  "component" text DEFAULT 'Airframe' NOT NULL,
  "ata_chapter" text DEFAULT '' NOT NULL,
  "part_number" text DEFAULT '' NOT NULL,
  "due_date" timestamp with time zone,
  "due_hours" double precision,
  "due_cycles" integer,
  "status" text DEFAULT 'Open' NOT NULL,
  "notes" text DEFAULT '' NOT NULL,
  "sourcing_request_id" text,
  "completed_at" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE INDEX IF NOT EXISTS "maintenance_items_aircraft_id_idx" ON "maintenance_items" ("aircraft_id");
CREATE TABLE IF NOT EXISTS "team_tasks" (
  "id" text PRIMARY KEY NOT NULL,
  "user_id" text NOT NULL,
  "title" text NOT NULL,
  "assignee" text DEFAULT '' NOT NULL,
  "next_action" text DEFAULT '' NOT NULL,
  "due_date" timestamp with time zone,
  "status" text DEFAULT 'To do' NOT NULL,
  "aircraft_id" text,
  "request_id" text,
  "completed_at" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE INDEX IF NOT EXISTS "team_tasks_user_id_idx" ON "team_tasks" ("user_id");
CREATE TABLE IF NOT EXISTS "shipment_events" (
  "id" text PRIMARY KEY NOT NULL,
  "request_id" text NOT NULL,
  "stage" text NOT NULL,
  "location" text DEFAULT '' NOT NULL,
  "note" text DEFAULT '' NOT NULL,
  "occurred_at" timestamp with time zone NOT NULL,
  "created_by_user_id" text DEFAULT '' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE INDEX IF NOT EXISTS "shipment_events_request_id_idx" ON "shipment_events" ("request_id");
CREATE TABLE IF NOT EXISTS "spare_components" (
  "id" text PRIMARY KEY NOT NULL,
  "user_id" text NOT NULL,
  "part_number" text NOT NULL,
  "serial_number" text DEFAULT '' NOT NULL,
  "description" text DEFAULT '' NOT NULL,
  "aircraft_type" text DEFAULT '' NOT NULL,
  "location" text DEFAULT '' NOT NULL,
  "status" text DEFAULT 'Serviceable' NOT NULL,
  "trace_docs" text DEFAULT '' NOT NULL,
  "notes" text DEFAULT '' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE INDEX IF NOT EXISTS "spare_components_user_id_idx" ON "spare_components" ("user_id");
CREATE TABLE IF NOT EXISTS "spare_component_events" (
  "id" text PRIMARY KEY NOT NULL,
  "component_id" text NOT NULL,
  "event" text NOT NULL,
  "note" text DEFAULT '' NOT NULL,
  "occurred_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE INDEX IF NOT EXISTS "spare_component_events_component_id_idx" ON "spare_component_events" ("component_id");
CREATE TABLE IF NOT EXISTS "website_parts" (
  "id" text PRIMARY KEY NOT NULL,
  "part_number" text NOT NULL,
  "description" text DEFAULT '' NOT NULL,
  "aircraft_types" text DEFAULT '' NOT NULL,
  "condition" text DEFAULT '' NOT NULL,
  "cert_status" text DEFAULT '' NOT NULL,
  "quantity" integer DEFAULT 1 NOT NULL,
  "location" text DEFAULT '' NOT NULL,
  "published" boolean DEFAULT false NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
