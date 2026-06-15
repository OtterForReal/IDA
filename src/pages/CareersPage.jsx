import { useMemo, useState } from "react";
import PageHero from "../components/PageHero";
import SearchBar from "../components/SearchBar";
import FilterChips from "../components/FilterChips";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";
import SectionHeader from "../components/SectionHeader";
import { careers } from "../data/careers";
import { breadcrumbFor, findPage } from "../data/routes";

export default function CareersPage() {
  const page = findPage("/careers");
  const [query, setQuery] = useState("");
  const [types, setTypes] = useState([]);
  const options = [...new Set(careers.map((career) => career.type))];
  const results = useMemo(() => careers.filter((career) => `${career.title} ${career.location}`.toLowerCase().includes(query.toLowerCase()) && (!types.length || types.includes(career.type))), [query, types]);
  const toggle = (value) => setTypes((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);

  return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(page.path)} />
      <section className="section"><div className="container">
        <SectionHeader eyebrow="Work with us" title="Open opportunities" description="Help build an inclusive, effective global platform for infectious disease collaboration." />
        <div className="directory-tools"><SearchBar placeholder="Search roles or locations" value={query} onChange={(event) => setQuery(event.target.value)} /><div className="filter-row"><span>Work type:</span><FilterChips options={options} selected={types} onChange={toggle} /></div></div>
        {results.length ? <div className="job-list">{results.map((career) => <article key={career.id}><div><span className="tag">{career.type}</span><h3>{career.title}</h3><p>{career.location} / Apply by {career.closingDate}</p></div><Button to={`/contact?subject=${career.id}`} variant="secondary">Apply</Button></article>)}</div> : <EmptyState title="No roles found" message="Try a broader search or remove a work-type filter." />}
      </div></section>
    </>
  );
}
