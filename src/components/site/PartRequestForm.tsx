import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Eyebrow } from "@/components/site/Section";
import { submitOneOffPartRequest } from "@/lib/app.functions";
import { AlertTriangle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

interface PartRequestFormProps {
  /** Short label, e.g. "Citation" or "AOG". Used in headings and button text. */
  label: string;
  eyebrow: string;
  heading: string;
  intro: string;
  /** When given, aircraft model is a select; otherwise free text. */
  models?: string[];
  defaultUrgency?: string;
  submitLabel: string;
  /** Pre-fill the part number and description, e.g. on a part number page. */
  defaultPartNumber?: string;
  defaultPartDescription?: string;
}

export function PartRequestForm({
  label,
  eyebrow,
  heading,
  intro,
  models,
  defaultUrgency = "AOG Grounded",
  submitLabel,
  defaultPartNumber = "",
  defaultPartDescription = "",
}: PartRequestFormProps) {
  const info = { name: label, popularModels: models ?? [] };
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    aircraftType: models?.[0] ?? "",
    aircraftReg: "",
    partNumber: defaultPartNumber,
    partDescription: defaultPartDescription,
    condition: "Any Certified (Fastest)",
    urgency: defaultUrgency,
    deliveryLocation: "",
    additionalNotes: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    try {
      const res = await submitOneOffPartRequest({ data: formData });
      if (res.ok) {
        setSubmittedRef(res.reference);
      } else {
        setErrorMessage(
          "Unable to submit parts request. Please check fields or email ops@aircraftprogram.com.",
        );
      }
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Submission error. Please email ops@aircraftprogram.com directly.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* ── Request Form ─────────────────────────────────────────────────── */}
      <section
        id="request-form"
        className="scroll-mt-20 py-20 bg-background border-b border-border"
      >
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center max-w-xl mx-auto">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground">{heading}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{intro}</p>
          </div>

          <div className="mt-12 rounded-2xl border border-border bg-card p-8 md:p-10 shadow-sm">
            {submittedRef ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-2xl font-bold text-foreground">Request Submitted</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Reference:{" "}
                  <strong className="text-foreground font-mono bg-muted px-2 py-0.5 rounded">
                    {submittedRef}
                  </strong>
                </p>
                <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
                  Our operations team has received your request and is checking availability now.
                </p>
                <div className="mt-6 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium hover:bg-muted"
                  >
                    Submit Another Component
                  </button>
                  <Link
                    to="/enrol"
                    className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110"
                  >
                    Enrol for 24/7 Cover ($100/mo)
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {errorMessage && (
                  <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 shrink-0 text-red-600" />
                    <div>{errorMessage}</div>
                  </div>
                )}

                {/* Essentials only: what the desk needs to start sourcing. */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="prf-pn"
                      className="block text-xs font-medium text-foreground mb-1"
                    >
                      Part Number (P/N) *
                    </label>
                    <input
                      id="prf-pn"
                      type="text"
                      required
                      autoComplete="off"
                      placeholder="Or describe the part if unknown"
                      value={formData.partNumber}
                      onChange={(e) => setFormData({ ...formData, partNumber: e.target.value })}
                      className="w-full rounded-md border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent font-mono"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="prf-aircraft"
                      className="block text-xs font-medium text-foreground mb-1"
                    >
                      {models ? `${info.name} Model *` : "Aircraft Type or Tail Number *"}
                    </label>
                    {models ? (
                      <select
                        id="prf-aircraft"
                        value={formData.aircraftType}
                        onChange={(e) => setFormData({ ...formData, aircraftType: e.target.value })}
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                      >
                        {models.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                        <option value={`Other ${info.name}`}>Other {info.name} Model</option>
                      </select>
                    ) : (
                      <input
                        id="prf-aircraft"
                        type="text"
                        required
                        placeholder="e.g. Citation XLS or G-ABCD"
                        value={formData.aircraftType}
                        onChange={(e) => setFormData({ ...formData, aircraftType: e.target.value })}
                        className="w-full rounded-md border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                      />
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="prf-delivery"
                      className="block text-xs font-medium text-foreground mb-1"
                    >
                      Delivery Airport (ICAO / IATA) *
                    </label>
                    <input
                      id="prf-delivery"
                      type="text"
                      required
                      placeholder="e.g. EGGW, LTN or hangar name"
                      value={formData.deliveryLocation}
                      onChange={(e) =>
                        setFormData({ ...formData, deliveryLocation: e.target.value })
                      }
                      className="w-full rounded-md border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="prf-name"
                      className="block text-xs font-medium text-foreground mb-1"
                    >
                      Name *
                    </label>
                    <input
                      id="prf-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-md border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="prf-email"
                      className="block text-xs font-medium text-foreground mb-1"
                    >
                      Email *
                    </label>
                    <input
                      id="prf-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="name@flightdept.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-md border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="prf-phone"
                      className="block text-xs font-medium text-foreground mb-1"
                    >
                      Phone or WhatsApp (for a call back)
                    </label>
                    <input
                      id="prf-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+44 7700 900000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-md border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </div>
                </div>

                <details className="group rounded-md border border-border px-4 py-3">
                  <summary className="cursor-pointer text-sm font-medium text-foreground">
                    Add more detail (optional)
                  </summary>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="prf-reg"
                        className="block text-xs font-medium text-foreground mb-1"
                      >
                        Tail / Registration Number
                      </label>
                      <input
                        id="prf-reg"
                        type="text"
                        placeholder="e.g. N123XX or G-XXXX"
                        value={formData.aircraftReg}
                        onChange={(e) => setFormData({ ...formData, aircraftReg: e.target.value })}
                        className="w-full rounded-md border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="prf-desc"
                        className="block text-xs font-medium text-foreground mb-1"
                      >
                        Part Description / ATA System
                      </label>
                      <input
                        id="prf-desc"
                        type="text"
                        placeholder="e.g. Starter Generator, Hydraulic Valve"
                        value={formData.partDescription}
                        onChange={(e) =>
                          setFormData({ ...formData, partDescription: e.target.value })
                        }
                        className="w-full rounded-md border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="prf-cond"
                        className="block text-xs font-medium text-foreground mb-1"
                      >
                        Condition Required
                      </label>
                      <select
                        id="prf-cond"
                        value={formData.condition}
                        onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                      >
                        <option value="Any Certified (Fastest)">Any Certified (Fastest)</option>
                        <option value="Factory New / New Surplus (FN/NS)">
                          Factory New / New Surplus
                        </option>
                        <option value="Overhauled (OH)">Overhauled (OH)</option>
                        <option value="Serviceable (SV)">Serviceable (SV)</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="prf-urgency"
                        className="block text-xs font-medium text-foreground mb-1"
                      >
                        Urgency
                      </label>
                      <select
                        id="prf-urgency"
                        value={formData.urgency}
                        onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                      >
                        <option value="AOG Grounded">🚨 Aircraft Grounded (AOG)</option>
                        <option value="Dispatch Critical (Next 24-48h)">
                          ⚠️ Dispatch Critical (24–48h)
                        </option>
                        <option value="Planned Maintenance / Stock">📦 Planned Maintenance</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="prf-notes"
                        className="block text-xs font-medium text-foreground mb-1"
                      >
                        Notes
                      </label>
                      <textarea
                        id="prf-notes"
                        rows={3}
                        placeholder="Certificate needed, alternates, exchange or outright, departure time…"
                        value={formData.additionalNotes}
                        onChange={(e) =>
                          setFormData({ ...formData, additionalNotes: e.target.value })
                        }
                        className="w-full rounded-md border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                      />
                    </div>
                  </div>
                </details>

                <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs text-muted-foreground">
                    Handling fee of US$150–250 applies upon quote acceptance.
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-7 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
                      </>
                    ) : (
                      <>
                        {submitLabel} <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
