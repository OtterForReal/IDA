import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import Tabs from "../components/Tabs";
import FormInput from "../components/FormInput";
import Checkbox from "../components/Checkbox";
import Button from "../components/Button";
import SuccessState from "../components/SuccessState";
import ErrorMessage from "../components/ErrorMessage";
import { getEvent } from "../data/events";

const emptyForm = { name: "", email: "", organization: "", accessibility: "", consent: false };

export default function EventDetailPage() {
  const [searchParams] = useSearchParams();
  const event = getEvent(searchParams.get("id"));
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const setField = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.consent) next.consent = "Confirm that you agree to receive registration updates.";
    return next;
  };
  const submit = (submitEvent) => {
    submitEvent.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (!Object.keys(nextErrors).length) {
      setSubmitted(true);
      document.getElementById("registration")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const breadcrumbs = [
    { label: "Home", path: "/" },
    { label: "Events", path: "/events" },
    { label: event.title, path: `/events/event-details?id=${event.id}` },
  ];
  const tabs = [
    { label: "Overview", content: <div className="prose-panel"><h3>About the event</h3><p>{event.summary}</p><p>This event is designed for researchers, practitioners, policymakers, advocates, and community partners.</p></div> },
    { label: "Agenda", content: <div className="detail-list">{event.agenda.map((item, index) => <article key={item}><span>0{index + 1}</span><div><h3>{item}</h3><p>Full timing and session details will be shared with registered participants.</p></div></article>)}</div> },
    { label: "Speakers", content: <div className="speaker-grid">{event.speakers.map((speaker) => <article key={speaker}><span>{speaker.split(" ").map((word) => word[0]).join("").slice(0, 2)}</span><h3>{speaker}</h3><p>ID Alliance contributor</p></article>)}</div> },
  ];

  return (
    <>
      <PageHero title={event.title} description={event.summary} ctaLabel="Register for this event" ctaTo="#registration" breadcrumbs={breadcrumbs} eyebrow={`${event.type} · ${event.format}`} />
      <section className="section">
        <div className="container detail-layout">
          <Tabs tabs={tabs} />
          <aside className="detail-sidebar">
            <span className="eyebrow">Event details</span>
            <dl>
              <div><dt>Date</dt><dd>{event.date}</dd></div>
              <div><dt>Location</dt><dd>{event.location}</dd></div>
              <div><dt>Format</dt><dd>{event.format}</dd></div>
              <div><dt>Capacity</dt><dd>{event.capacity} participants</dd></div>
            </dl>
            <Button href="#registration">Register now</Button>
            <Link className="text-link" to="/events">← Back to all events</Link>
          </aside>
        </div>
      </section>
      <section className="section section--tint" id="registration">
        <div className="container registration-layout">
          <div>
            <span className="eyebrow">Registration</span>
            <h2>Reserve your place</h2>
            <p>This prototype stores no personal data. Submit the form to preview the complete registration flow.</p>
          </div>
          <div className="registration-card">
            {submitted ? (
              <>
                <SuccessState title="Registration confirmed" message={`Thank you, ${form.name}. A confirmation for ${event.title} has been prepared for ${form.email}.`} />
                <Button variant="secondary" onClick={() => { setSubmitted(false); setForm(emptyForm); }}>Register another person</Button>
              </>
            ) : (
              <form className="registration-form" noValidate onSubmit={submit}>
                {Object.keys(errors).length > 0 && <ErrorMessage>Please review the highlighted fields below.</ErrorMessage>}
                <FormInput label="Full name" id="event-name" value={form.name} onChange={(e) => setField("name", e.target.value)} error={errors.name} />
                <FormInput label="Email address" id="event-email" type="email" value={form.email} onChange={(e) => setField("email", e.target.value)} error={errors.email} />
                <FormInput label="Organization (optional)" id="event-organization" value={form.organization} onChange={(e) => setField("organization", e.target.value)} />
                <FormInput label="Accessibility requirements (optional)" id="event-accessibility" as="textarea" rows="3" value={form.accessibility} onChange={(e) => setField("accessibility", e.target.value)} />
                <div>
                  <Checkbox id="event-consent" label="I agree to receive registration and event updates from ID Alliance." checked={form.consent} onChange={(e) => setField("consent", e.target.checked)} />
                  {errors.consent && <span className="form-error">{errors.consent}</span>}
                </div>
                <Button type="submit">Complete registration</Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
