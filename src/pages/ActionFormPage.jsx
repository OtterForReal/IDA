import { useState } from "react";
import { useLocation } from "react-router-dom";
import PageHero from "../components/PageHero";
import FormInput from "../components/FormInput";
import Checkbox from "../components/Checkbox";
import Button from "../components/Button";
import ErrorMessage from "../components/ErrorMessage";
import SuccessState from "../components/SuccessState";
import { breadcrumbFor, findPage } from "../data/routes";

const formConfigs = {
  "/contact": {
    success: "Your message is ready for the ID Alliance team.",
    submit: "Send message",
    fields: [
      { id: "name", label: "Full name" },
      { id: "email", label: "Email address", type: "email" },
      { id: "organization", label: "Organization (optional)", required: false },
      { id: "topic", label: "What can we help with?", as: "select", options: ["General inquiry", "Membership", "Partnerships", "Events", "Media"] },
      { id: "message", label: "Message", as: "textarea" },
    ],
  },
  "/join/membership-form": {
    success: "Your membership application has been submitted for review.",
    submit: "Submit membership application",
    consent: "I agree to the Terms of Membership and confirm this information is accurate.",
    fields: [
      { id: "name", label: "Primary contact name" },
      { id: "email", label: "Work email", type: "email" },
      { id: "organization", label: "Organization or network" },
      { id: "region", label: "Region", as: "select", options: ["Africa", "Asia", "Europe", "Latin America and the Caribbean", "Middle East", "North America", "Pacific", "Global"] },
      { id: "interest", label: "How would you like to contribute?", as: "textarea" },
    ],
  },
  "/journal/reviewer-form": {
    success: "Your reviewer profile has been received by the editorial team.",
    submit: "Submit reviewer profile",
    consent: "I agree to be contacted about relevant peer-review opportunities.",
    fields: [
      { id: "name", label: "Full name" },
      { id: "email", label: "Institutional email", type: "email" },
      { id: "institution", label: "Institution" },
      { id: "expertise", label: "Areas of expertise", as: "textarea" },
      { id: "orcid", label: "ORCID (optional)", required: false },
    ],
  },
  "/newsletter/subscribe": {
    success: "You are subscribed to ID Alliance updates.",
    submit: "Subscribe",
    consent: "I agree to receive email updates and can unsubscribe at any time.",
    fields: [
      { id: "name", label: "Name" },
      { id: "email", label: "Email address", type: "email" },
      { id: "interest", label: "Primary interest", as: "select", options: ["Alliance news", "Events", "Research and resources", "Journal", "Membership"] },
    ],
  },
  "/newsletter/unsubscribe": {
    success: "Your newsletter preference has been updated.",
    submit: "Unsubscribe",
    fields: [
      { id: "email", label: "Email address", type: "email" },
      { id: "reason", label: "Reason (optional)", as: "select", required: false, options: ["Too frequent", "Not relevant", "Changing email", "Other"] },
    ],
  },
  "/events/booking-form": {
    success: "Your booking request has been received.",
    submit: "Submit booking request",
    consent: "I agree to receive updates about this booking.",
    fields: [
      { id: "name", label: "Full name" },
      { id: "email", label: "Email address", type: "email" },
      { id: "event", label: "Event or meeting", as: "select", options: ["Global Infectious Disease Forum", "Committee consultation", "Partnership meeting", "Media briefing"] },
      { id: "participants", label: "Number of participants", type: "number" },
      { id: "notes", label: "Additional information (optional)", as: "textarea", required: false },
    ],
  },
};

export default function ActionFormPage() {
  const { pathname } = useLocation();
  const page = findPage(pathname);
  const config = formConfigs[pathname];
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    config.fields.forEach((field) => {
      const value = values[field.id]?.trim?.() ?? values[field.id];
      if (field.required !== false && !value) next[field.id] = `${field.label} is required.`;
      if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) next[field.id] = "Enter a valid email address.";
    });
    if (config.consent && !consent) next.consent = "Please confirm before submitting.";
    setErrors(next);
    if (!Object.keys(next).length) setSubmitted(true);
  };

  return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} />
      <section className="section section--tint"><div className="container compact-form-layout">
        <div>
          <span className="eyebrow">Secure prototype form</span>
          <h2>{page.title}</h2>
          <p>{page.description} No information is sent or stored in this front-end prototype.</p>
        </div>
        <div className="registration-card">
          {submitted ? <><SuccessState title="Thank you" message={config.success} /><Button variant="secondary" onClick={() => { setSubmitted(false); setValues({}); setConsent(false); }}>Start again</Button></> : (
            <form className="registration-form" noValidate onSubmit={submit}>
              {Object.keys(errors).length > 0 && <ErrorMessage>Review the highlighted fields.</ErrorMessage>}
              {config.fields.map((field) => field.as === "select" ? (
                <FormInput key={field.id} label={field.label} id={field.id} as="select" value={values[field.id] ?? ""} onChange={(event) => setValues({ ...values, [field.id]: event.target.value })} error={errors[field.id]}>
                  <option value="">Select an option</option>{field.options.map((option) => <option key={option}>{option}</option>)}
                </FormInput>
              ) : <FormInput key={field.id} label={field.label} id={field.id} as={field.as} type={field.type} rows={field.as === "textarea" ? 4 : undefined} value={values[field.id] ?? ""} onChange={(event) => setValues({ ...values, [field.id]: event.target.value })} error={errors[field.id]} />)}
              {config.consent && <div><Checkbox id="form-consent" label={config.consent} checked={consent} onChange={(event) => setConsent(event.target.checked)} />{errors.consent && <span className="form-error">{errors.consent}</span>}</div>}
              <Button type="submit">{config.submit}</Button>
            </form>
          )}
        </div>
      </div></section>
    </>
  );
}
