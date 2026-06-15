export default function SuccessState({ title = "Success", message }) {
  return <div className="state-card state-card--success" role="status"><span aria-hidden="true">✓</span><h3>{title}</h3>{message && <p>{message}</p>}</div>;
}
