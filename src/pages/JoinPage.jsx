import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import Button from "../components/Button";
import { breadcrumbFor, findPage } from "../data/routes";

const benefits = [
  ["Shape policy", "Contribute evidence and perspectives to shared advocacy priorities."],
  ["Join a global network", "Connect with experts, civil society, and community leaders."],
  ["Build visibility", "Share member work through Alliance channels and convenings."],
  ["Increase impact", "Collaborate on practical tools, statements, and initiatives."],
  ["Find partnerships", "Discover aligned organizations, projects, and opportunities."],
];

export default function JoinPage() {
  const page = findPage("/join");
  return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(page.path)} />
      <section className="section"><div className="container">
        <SectionHeader eyebrow="Membership benefits" title="A network built for contribution" description="Membership is designed for organizations, networks, researchers, practitioners, and advocates committed to equitable infectious disease action." />
        <div className="benefit-grid">{benefits.map(([title, description], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </div></section>
      <section className="section section--tint"><div className="container membership-choice">
        <div><span className="eyebrow">Membership options</span><h2>Choose how you participate</h2><p>Mock tiers demonstrate how organizational scope and ability to pay can shape membership pathways.</p></div>
        <div className="membership-tiers"><article><span>Network</span><h3>Community access</h3><p>News, public events, and selected collaboration opportunities.</p></article><article className="is-featured"><span>Member</span><h3>Full participation</h3><p>Committee access, briefings, voting, and member resources.</p></article></div>
        <Button to="/join/membership-form">Apply for membership</Button>
      </div></section>
    </>
  );
}
