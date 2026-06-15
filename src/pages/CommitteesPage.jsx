import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SearchBar from "../components/SearchBar";
import FilterChips from "../components/FilterChips";
import EmptyState from "../components/EmptyState";
import SectionHeader from "../components/SectionHeader";
import { committees } from "../data/committees";
import { breadcrumbFor, findPage } from "../data/routes";

const tabs = ["All", "Specialized", "Cross-Cutting"];
const focusOptions = ["Clinical", "Research", "Policy", "Community"];

export default function CommitteesPage() {
  const page = findPage("/committees");
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [filters, setFilters] = useState([]);

  const results = useMemo(() => committees.filter((committee) => {
    const matchesQuery = `${committee.name} ${committee.summary} ${committee.chair}`.toLowerCase().includes(query.toLowerCase());
    const matchesTab = activeTab === "All" || committee.type === activeTab;
    const matchesFilters = filters.length === 0 || filters.includes(committee.focus);
    return matchesQuery && matchesTab && matchesFilters;
  }), [query, activeTab, filters]);

  const toggleFilter = (value) => setFilters((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);

  return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(page.path)} />
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Expert communities" title="Find a committee" description="Search by topic, explore committee types, and open a committee workspace to learn how to participate." />
          <div className="directory-tools">
            <SearchBar placeholder="Search committees or committee chairs" value={query} onChange={(event) => setQuery(event.target.value)} />
            <div className="tabs__list" role="tablist" aria-label="Committee types">
              {tabs.map((tab) => <button type="button" key={tab} role="tab" aria-selected={activeTab === tab} onClick={() => setActiveTab(tab)}>{tab}</button>)}
            </div>
            <div className="filter-row">
              <span>Focus:</span>
              <FilterChips options={focusOptions} selected={filters} onChange={toggleFilter} />
              {(query || filters.length || activeTab !== "All") && <button className="text-button" type="button" onClick={() => { setQuery(""); setFilters([]); setActiveTab("All"); }}>Clear all</button>}
            </div>
          </div>
          <p className="results-count" aria-live="polite">{results.length} {results.length === 1 ? "committee" : "committees"} found</p>
          {results.length ? (
            <div className="content-card-grid">
              {results.map((committee) => (
                <Link className="content-card" key={committee.id} to={`/committees/committee-detail?id=${committee.id}`}>
                  <div className="content-card__top">
                    <span className="tag">{committee.type}</span>
                    <span className="content-card__arrow" aria-hidden="true">→</span>
                  </div>
                  <h3>{committee.name}</h3>
                  <p>{committee.summary}</p>
                  <dl className="content-card__facts">
                    <div><dt>Chair</dt><dd>{committee.chair}</dd></div>
                    <div><dt>Members</dt><dd>{committee.members}</dd></div>
                  </dl>
                  <span className="card__link">View committee <span aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          ) : <EmptyState title="No committees found" message="Try a broader search or remove one of the active filters." />}
        </div>
      </section>
    </>
  );
}
