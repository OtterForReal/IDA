import { Link, useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import Tabs from "../components/Tabs";
import Button from "../components/Button";
import { getTrial } from "../data/clinicalTrials";

export default function TrialDetailsPage() {
  const [searchParams] = useSearchParams();
  const trial = getTrial(searchParams.get("id"));
  const breadcrumbs = [
    { label: "Home", path: "/" },
    { label: "Clinical Trial Portal", path: "/digital-resources/clinical-trial-portal" },
    { label: "Trial details", path: `/digital-resources/trial-details?id=${trial.id}` },
  ];
  const tabs = [
    { label: "Study overview", content: <div className="prose-panel"><h3>About this study</h3><p>{trial.summary}</p><h3>Study sponsor</h3><p>{trial.sponsor}</p></div> },
    { label: "Eligibility", content: <div className="check-list">{trial.eligibility.map((item) => <p key={item}><span aria-hidden="true">✓</span>{item}</p>)}</div> },
    { label: "Locations", content: <div className="detail-list">{trial.locations.map((location, index) => <article key={location}><span>0{index + 1}</span><div><h3>{location}</h3><p>Contact the study team to confirm current recruitment and site requirements.</p></div></article>)}</div> },
  ];

  return (
    <>
      <PageHero title={trial.title} description={trial.summary} ctaLabel="Contact study team" ctaTo="/contact" breadcrumbs={breadcrumbs} eyebrow={`${trial.status} · ${trial.phase}`} />
      <section className="section">
        <div className="container detail-layout">
          <Tabs tabs={tabs} />
          <aside className="detail-sidebar">
            <span className="eyebrow">Study at a glance</span>
            <dl>
              <div><dt>Status</dt><dd>{trial.status}</dd></div>
              <div><dt>Condition</dt><dd>{trial.condition}</dd></div>
              <div><dt>Phase</dt><dd>{trial.phase}</dd></div>
              <div><dt>Enrollment</dt><dd>{trial.enrollment}</dd></div>
            </dl>
            <Button to="/contact">Ask about this trial</Button>
            <Link className="text-link" to="/digital-resources/clinical-trial-portal">← Back to trial search</Link>
          </aside>
        </div>
      </section>
    </>
  );
}
