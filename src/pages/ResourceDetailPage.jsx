import { Link, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import Button from "../components/Button";
import { resources } from "../data/resources";

export default function ResourceDetailPage() {
  const { resourceId } = useParams();
  const resource = resources.find((item) => item.id === resourceId) ?? resources[0];
  const breadcrumbs = [
    { label: "Home", path: "/" },
    { label: "Digital Resources", path: "/digital-resources" },
    { label: resource.title, path: `/digital-resources/resources/${resource.id}` },
  ];

  return (
    <>
      <PageHero title={resource.title} description={resource.summary} ctaLabel="Request accessible format" ctaTo="/contact" breadcrumbs={breadcrumbs} eyebrow={`${resource.type} · ${resource.year}`} />
      <section className="section">
        <div className="container detail-layout">
          <article className="prose-panel">
            <span className="eyebrow">{resource.topic}</span>
            <h2>About this resource</h2>
            <p>{resource.summary}</p>
            <p>This mock detail page demonstrates the destination for resource cards. A future content phase can add downloads, authors, citations, and related materials.</p>
          </article>
          <aside className="detail-sidebar">
            <span className="eyebrow">Resource details</span>
            <dl>
              <div><dt>Format</dt><dd>{resource.type}</dd></div>
              <div><dt>Topic</dt><dd>{resource.topic}</dd></div>
              <div><dt>Published</dt><dd>{resource.year}</dd></div>
            </dl>
            <Button to="/contact">Request this resource</Button>
            <Link className="text-link" to="/digital-resources">← Back to resource search</Link>
          </aside>
        </div>
      </section>
    </>
  );
}
