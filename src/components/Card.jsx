import { Link } from "react-router-dom";

export default function Card({ title, description, to, icon = "→", meta }) {
  const content = (
    <>
      <span className="card__icon" aria-hidden="true">{icon}</span>
      {meta && <span className="card__meta">{meta}</span>}
      <h3>{title}</h3>
      <p>{description}</p>
      {to && <span className="card__link">Learn more <span aria-hidden="true">→</span></span>}
    </>
  );
  return to ? <Link className="card" to={to}>{content}</Link> : <article className="card">{content}</article>;
}
