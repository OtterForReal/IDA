import { Link, useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import Tabs from "../components/Tabs";
import Button from "../components/Button";
import { getCommittee } from "../data/committees";

export default function CommitteeDetailPage() {
  const [searchParams] = useSearchParams();
  const committee = getCommittee(searchParams.get("id"));
  const breadcrumbs = [
    { label: "Home", path: "/" },
    { label: "Committees", path: "/committees" },
    { label: committee.name, path: `/committees/committee-detail?id=${committee.id}` },
  ];
  const tabs = [
    { label: "Overview", content: <div className="prose-panel"><h3>About this committee</h3><p>{committee.summary}</p><p>The committee brings together {committee.members} members across research, practice, policy, and community leadership.</p></div> },
    { label: "Priorities", content: <div className="detail-list">{committee.priorities.map((item, index) => <article key={item}><span>0{index + 1}</span><div><h3>{item}</h3><p>A current area for shared learning, practical collaboration, and coordinated action.</p></div></article>)}</div> },
    { label: "Activities", content: <div className="detail-list">{committee.activities.map((item, index) => <article key={item}><span>0{index + 1}</span><div><h3>{item}</h3><p>Members can participate through the committee workspace and scheduled sessions.</p></div></article>)}</div> },
  ];

  return (
    <>
      <PageHero title={committee.name} description={committee.summary} ctaLabel="Express interest" ctaTo="/join/membership-form" breadcrumbs={breadcrumbs} eyebrow={`${committee.type} committee`} />
      <section className="section">
        <div className="container detail-layout">
          <div>
            <Tabs tabs={tabs} />
          </div>
          <aside className="detail-sidebar">
            <span className="eyebrow">Committee details</span>
            <dl>
              <div><dt>Chair</dt><dd>{committee.chair}</dd></div>
              <div><dt>Focus</dt><dd>{committee.focus}</dd></div>
              <div><dt>Region</dt><dd>{committee.region}</dd></div>
              <div><dt>Members</dt><dd>{committee.members}</dd></div>
            </dl>
            <Button to="/join/membership-form">Join this committee</Button>
            <Link className="text-link" to="/committees">← Back to all committees</Link>
          </aside>
        </div>
      </section>
    </>
  );
}
