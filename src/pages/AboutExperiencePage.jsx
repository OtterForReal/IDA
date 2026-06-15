import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import SearchBar from "../components/SearchBar";
import FilterChips from "../components/FilterChips";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";
import { breadcrumbFor, findPage } from "../data/routes";
import { advisors, governanceBodies, reports, supporters, team } from "../data/organization";
import { members } from "../data/members";

function PeopleDirectory({ people, title, description, roleKey = "role" }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => people.filter((person) => Object.values(person).join(" ").toLowerCase().includes(query.toLowerCase())), [people, query]);
  return (
    <section className="section">
      <div className="container">
        <SectionHeader eyebrow="People" title={title} description={description} />
        <div className="directory-tools"><SearchBar placeholder={`Search ${title.toLowerCase()}`} value={query} onChange={(event) => setQuery(event.target.value)} /></div>
        {results.length ? <div className="people-grid">{results.map((person) => (
          <article className="person-card" key={person.name}>
            <span className="person-card__avatar">{person.initials ?? person.name.split(" ").map((word) => word[0]).join("").slice(0, 2)}</span>
            <h3>{person.name}</h3>
            <p>{person[roleKey]}</p>
            <span>{person.region ?? person.area}</span>
          </article>
        ))}</div> : <EmptyState title="No people found" message="Try a broader name, region, or area of expertise." />}
      </div>
    </section>
  );
}

function MembersDirectory() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState([]);
  const types = [...new Set(members.map((member) => member.type))];
  const results = members.filter((member) => member.name.toLowerCase().includes(query.toLowerCase()) && (!filters.length || filters.includes(member.type)));
  const toggle = (value) => setFilters((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);
  return (
    <section className="section"><div className="container">
      <SectionHeader eyebrow="Alliance network" title="Member directory" description="Explore the organizations and networks contributing expertise across regions and disciplines." />
      <div className="directory-tools">
        <SearchBar placeholder="Search member organizations" value={query} onChange={(event) => setQuery(event.target.value)} />
        <div className="filter-row"><span>Member type:</span><FilterChips options={types} selected={filters} onChange={toggle} /></div>
      </div>
      {results.length ? <div className="member-list">{results.map((member) => <article key={member.id}><div><span className="tag">{member.type}</span><h3>{member.name}</h3><p>{member.expertise}</p></div><span>{member.region}</span></article>)}</div> : <EmptyState title="No members found" message="Try removing a member type or using a shorter search phrase." />}
    </div></section>
  );
}

export default function AboutExperiencePage() {
  const { pathname } = useLocation();
  const page = findPage(pathname);

  if (pathname === "/about/advisors") return <><PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} /><PeopleDirectory people={advisors} title="Our advisors" description="Independent experts help ID Alliance navigate science, policy, health systems, and community priorities." /></>;
  if (pathname === "/about/team") return <><PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} /><PeopleDirectory people={team} title="Meet the team" description="The Secretariat coordinates programs, partnerships, membership, events, and shared resources." /></>;

  if (pathname === "/about/members") return <><PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} /><MembersDirectory /></>;

  if (pathname === "/about/governance") return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} />
      <section className="section"><div className="container">
        <SectionHeader eyebrow="How decisions are made" title="Accountable, member-led governance" description="Each body has a clear role, from member direction and fiduciary oversight to program delivery and expert advice." />
        <div className="governance-flow">{governanceBodies.map((body, index) => <article key={body.title}><span>0{index + 1}</span><div><h3>{body.title}</h3><p>{body.description}</p></div></article>)}</div>
      </div></section>
    </>
  );

  if (pathname === "/about/annual-report-strategy") return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} />
      <section className="section"><div className="container">
        <SectionHeader eyebrow="Transparency" title="Reports and strategic direction" description="Review mock publications that demonstrate how strategy and organizational progress will be presented." />
        <div className="document-list">{reports.map((report) => <article key={report.title}><span>{report.year}</span><div><small>{report.type}</small><h3>{report.title}</h3><p>{report.summary}</p></div><Button variant="secondary" onClick={() => window.alert(`${report.title} is a prototype document.`)}>Preview</Button></article>)}</div>
      </div></section>
    </>
  );

  if (pathname === "/about/supporters") return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} />
      <section className="section"><div className="container">
        <SectionHeader eyebrow="With thanks" title="Partners who make collaboration possible" description="Support is recognized transparently while ID Alliance maintains independent governance and editorial decision-making." />
        <div className="supporter-grid">{supporters.map((supporter) => <article key={supporter.name}><span className="logo-placeholder">{supporter.name.split(" ").map((word) => word[0]).join("").slice(0, 3)}</span><h3>{supporter.name}</h3><p>{supporter.type}</p><small>{supporter.focus}</small></article>)}</div>
      </div></section>
    </>
  );

  return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} />
      <section className="section"><div className="container split-feature">
        <div><SectionHeader eyebrow="Our organization" title="A unifying platform for infectious disease action" description="ID Alliance brings civil society, researchers, practitioners, and communities together to strengthen policy, evidence, and collaboration through a One Health approach." /><Button to="/join">Join the Alliance</Button></div>
        <div className="mission-card"><span>Our mission</span><h3>Unite diverse voices to prevent, treat, and control infectious diseases across people, animals, and the environment.</h3></div>
      </div></section>
      <section className="section section--tint"><div className="container">
        <SectionHeader eyebrow="Strategic priorities" title="How the Alliance creates value" />
        <div className="card-grid"><article className="principle-card"><span>01</span><h3>Advocate</h3><p>Elevate infectious diseases on global policy agendas and mobilize sustainable resources.</p></article><article className="principle-card"><span>02</span><h3>Connect</h3><p>Strengthen civil society participation and build durable interdisciplinary partnerships.</p></article><article className="principle-card"><span>03</span><h3>Translate</h3><p>Turn research and lived experience into practical, evidence-informed action.</p></article></div>
      </div></section>
    </>
  );
}
