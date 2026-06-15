import Button from "../components/Button";

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="container">
        <span className="eyebrow">404 error</span>
        <h1>We could not find that page</h1>
        <p>The page may have moved, or the address may be incomplete.</p>
        <Button to="/">Return home</Button>
      </div>
    </section>
  );
}
