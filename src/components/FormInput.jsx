export default function FormInput({ label, id, error, as = "input", ...props }) {
  const Field = as;
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <Field id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />
      {error && <span className="form-error" id={`${id}-error`}>{error}</span>}
    </div>
  );
}
