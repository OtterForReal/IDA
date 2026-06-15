import Button from "./Button";
import Breadcrumbs from "./Breadcrumbs";

export default function PageHero({ title, description, ctaLabel, ctaTo, breadcrumbs = [], eyebrow = "Infectious Disease Alliance" }) {
  const external = ctaTo?.startsWith("mailto:") || ctaTo?.startsWith("#");
  return (
    <section className="page-hero">
      <div className="page-hero__orb page-hero__orb--one" />
      <div className="page-hero__orb page-hero__orb--two" />
      <div className="container page-hero__content">
        <Breadcrumbs items={breadcrumbs} />
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        {external ? <Button href={ctaTo}>{ctaLabel}</Button> : <Button to={ctaTo}>{ctaLabel}</Button>}
      </div>
    </section>
  );
}
