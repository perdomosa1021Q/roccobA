import { useState } from "react";
import Section from "./Section.jsx";
import Button from "./Button.jsx";
import { services } from "../data.js";
import trackSpotlight from "../spotlight.js";

const emptyForm = { name: "", email: "", businessName: "", service: "", message: "", consent: false, website: "" };
const endpoint = import.meta.env.VITE_FORM_ENDPOINT || "";
const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (!values.businessName.trim()) errors.businessName = "Please enter your business name.";
  if (!values.service) errors.service = "Please choose a service.";
  if (values.message.trim().length < 10) errors.message = "Please describe your project in at least 10 characters.";
  if (!values.consent) errors.consent = "Please accept the privacy consent to send your message.";
  return errors;
}

const fieldClass =
  "mt-2 w-full border border-paper/20 bg-transparent px-4 py-3 text-paper placeholder:text-paper/35 transition-colors hover:border-paper/40 focus:border-brand focus:outline-none aria-[invalid=true]:border-brand";

export default function Contact() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: "idle", message: "" });

  function handleChange(event) {
    const { name, type, checked, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus({ state: "error", message: "Please fix the highlighted fields." });
      return;
    }

    // Honeypot: real visitors never fill this hidden field. Bots do, so we pretend success and send nothing.
    if (values.website) {
      setValues(emptyForm);
      setStatus({ state: "success", message: "" });
      return;
    }

    if (!endpoint) {
      setStatus({
        state: "error",
        message: contactEmail
          ? `The contact form is not connected yet. Please email us at ${contactEmail}.`
          : "The contact form is not connected yet. Please try again later.",
      });
      return;
    }

    setStatus({ state: "sending", message: "Sending your message..." });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          businessName: values.businessName,
          service: values.service,
          message: values.message,
          consent: values.consent ? "yes" : "no",
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
      setValues(emptyForm);
      setStatus({ state: "success", message: "" });
    } catch {
      setStatus({
        state: "error",
        message: contactEmail
          ? `We could not send your message. Please email us at ${contactEmail}.`
          : "We could not send your message. Please try again later.",
      });
    }
  }

  return (
    <Section id="contact" index="04" eyebrow="Contact" title="Start a project">
      <div onMouseMove={trackSpotlight} className="spotlight spotlight-wide relative grid gap-16 lg:grid-cols-[1fr_1.4fr]">
        <div data-reveal className="relative">
          <span aria-hidden="true" className="glow-red pointer-events-none absolute -left-32 -top-20 h-80 w-80" />
          <p className="relative text-lg leading-relaxed text-paper/70">
            Tell us about your business and the work you want to simplify. We will reply to schedule a short discovery
            call.
          </p>
          {contactEmail && (
            <p className="mt-8">
              <span className="block font-display text-sm uppercase tracking-wider text-paper/50">Email</span>
              <a href={`mailto:${contactEmail}`} className="mt-2 inline-block text-xl font-bold transition-colors hover:text-brand">
                {contactEmail}
              </a>
            </p>
          )}
        </div>

        {status.state === "success" ? (
          <div role="status" aria-live="polite" className="relative flex flex-col justify-center border border-paper/10 bg-paper/[0.02] p-10">
            <span aria-hidden="true" className="absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-brand" />
            <p className="font-display text-sm uppercase tracking-[0.2em] text-brand">Success</p>
            <h3 className="mt-4 font-display text-4xl font-bold">Message sent</h3>
            <p className="mt-4 max-w-md leading-relaxed text-paper/70">
              Thank you for reaching out. We have received your message and will reply soon.
            </p>
            <div className="mt-10">
              <Button type="button" variant="secondary" onClick={() => setStatus({ state: "idle", message: "" })}>
                Go back
              </Button>
            </div>
          </div>
        ) : (
        <form data-reveal style={{ "--reveal-delay": "120ms" }} onSubmit={handleSubmit} noValidate className="contact-panel relative grid gap-6 border border-paper/10 bg-paper/[0.015] p-6 sm:grid-cols-2 md:p-10" aria-describedby="form-status">
          <span aria-hidden="true" className="absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-brand" />
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website (leave empty)</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={handleChange} />
          </div>
          <Field label="Name" name="name" error={errors.name} value={values.name} onChange={handleChange} autoComplete="name" maxLength={100} required />
          <Field label="Email" name="email" type="email" error={errors.email} value={values.email} onChange={handleChange} autoComplete="email" maxLength={254} required />
          <Field label="Business name" name="businessName" error={errors.businessName} value={values.businessName} onChange={handleChange} autoComplete="organization" maxLength={120} required />

          <div>
            <label htmlFor="service" className="block font-display text-sm uppercase tracking-wider">
              Service <span className="text-brand" aria-hidden="true">*</span>
            </label>
            <select
              id="service"
              name="service"
              value={values.service}
              onChange={handleChange}
              required
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? "service-error" : undefined}
              className={`${fieldClass} bg-ink`}
            >
              <option value="">Select a service</option>
              {services.map((service) => (
                <option key={service.id} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
            {errors.service && <p id="service-error" className="mt-2 text-sm text-brand">{errors.service}</p>}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="message" className="block font-display text-sm uppercase tracking-wider">
              Message <span className="text-brand" aria-hidden="true">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              maxLength={2000}
              value={values.message}
              onChange={handleChange}
              required
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={fieldClass}
              placeholder="What would you like to automate or build?"
            />
            {errors.message && <p id="message-error" className="mt-2 text-sm text-brand">{errors.message}</p>}
          </div>

          <div className="sm:col-span-2">
            <label className="flex items-start gap-3 text-sm leading-relaxed text-paper/70">
              <input
                type="checkbox"
                name="consent"
                checked={values.consent}
                onChange={handleChange}
                required
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? "consent-error" : undefined}
                className="mt-1 h-4 w-4 shrink-0 accent-[#E50914]"
              />
              <span>
                I agree that ROCCOB Agency may use the details I send to reply to my request. My data will not be sold or shared
                with third parties.
              </span>
            </label>
            {errors.consent && <p id="consent-error" className="mt-2 text-sm text-brand">{errors.consent}</p>}
          </div>

          <div className="sm:col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Button type="submit" disabled={status.state === "sending"} className="w-full sm:w-auto" arrow={status.state !== "sending"}>
              {status.state === "sending" ? "Sending..." : "Send message"}
            </Button>
            <p
              id="form-status"
              role="status"
              aria-live="polite"
              className={`text-sm ${status.state === "error" ? "text-brand" : "text-paper/70"}`}
            >
              {status.message}
            </p>
          </div>
        </form>
        )}
      </div>
    </Section>
  );
}

function Field({ label, name, error, required, maxLength, ...props }) {
  const id = name;
  return (
    <div>
      <label htmlFor={id} className="block font-display text-sm uppercase tracking-wider">
        {label} {required && <span className="text-brand" aria-hidden="true">*</span>}
      </label>
      <input
        id={id}
        name={name}
        required={required}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={fieldClass}
        {...props}
      />
      {error && <p id={`${id}-error`} className="mt-2 text-sm text-brand">{error}</p>}
    </div>
  );
}
