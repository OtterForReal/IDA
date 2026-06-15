import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SearchBar from "../components/SearchBar";
import FilterChips from "../components/FilterChips";
import EmptyState from "../components/EmptyState";
import SectionHeader from "../components/SectionHeader";
import { resources } from "../data/resources";
import { breadcrumbFor, findPage } from "../data/routes";

const types = ["All", "Toolkit", "Guide", "Report", "Policy Brief", "Webinar"];
const topics = ["Research", "Policy", "Community", "Clinical"];

export default function DigitalResourcesPage() {
  const page = findPage("/digital-resources");
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [filters, setFilters] = useState([]);

  const results = useMemo(() => resources.filter((resource) => {
    const matchesQuery = `${resource.title} ${resource.summary}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (type === "All" || resource.type === type) && (!filters.length || filters.includes(resource.topic));
  }), [query, type, filters]);

  const toggle = (value) => setFilters((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);

  return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(page.path)} />
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Knowledge in practice" title="Search the resource library" description="Find practical, evidence-informed materials from ID Alliance committees, members, and partners." />
          <div className="directory-tools">
            <SearchBar placeholder="Search by title or keyword" value={query} onChange={(event) => setQuery(event.target.value)} />
            <div className="tabs__list tabs__list--scroll" role="tablist" aria-label="Resource types">
              {types.map((item) => <button type="button" key={item} role="tab" aria-selected={type === item} onClick={() => setType(item)}>{item}</button>)}
            </div>
            <div className="filter-row"><span>Topics:</span><FilterChips options={topics} selected={filters} onChange={toggle} /></div>
          </div>
          <div className="results-heading"><p className="results-count">{results.length} resources</p><Link to="/digital-resources/clinical-trial-portal">Search clinical trials →</Link></div>
          {results.length ? (
            <div className="content-card-grid">
              {results.map((resource) => (
                <Link className="content-card" key={resource.id} to={`/digital-resources/resources/${resource.id}`}>
                  <div className="content-card__top"><span className="tag">{resource.type}</span><span>{resource.year}</span></div>
                  <h3>{resource.title}</h3>
                  <p>{resource.summary}</p>
                  <span className="tag tag--soft">{resource.topic}</span>
                  <span className="card__link">View resource <span aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          ) : <EmptyState title="No resources match your search" message="Try another keyword, resource type, or topic." />}
        </div>
      </section>
    </>
  );
}
