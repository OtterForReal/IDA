import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SearchBar from "../components/SearchBar";
import FilterChips from "../components/FilterChips";
import EmptyState from "../components/EmptyState";
import SectionHeader from "../components/SectionHeader";
import { clinicalTrials } from "../data/clinicalTrials";
import { breadcrumbFor, findPage } from "../data/routes";

const statuses = ["Recruiting", "Active, not recruiting", "Completed"];
const regions = ["All regions", "Africa", "Asia", "Europe", "Multi-region"];

export default function ClinicalTrialsPage() {
  const page = findPage("/digital-resources/clinical-trial-portal");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState([]);
  const [region, setRegion] = useState("All regions");

  const results = useMemo(() => clinicalTrials.filter((trial) => {
    const matchesQuery = `${trial.title} ${trial.condition} ${trial.sponsor}`.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = !filters.length || filters.includes(trial.status);
    const matchesRegion = region === "All regions" || trial.region === region;
    return matchesQuery && matchesStatus && matchesRegion;
  }), [query, filters, region]);

  const toggle = (value) => setFilters((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);

  return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(page.path)} />
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Trial finder" title="Find infectious disease studies" description="Explore accessible mock trial records by condition, status, sponsor, and study region." />
          <div className="directory-tools">
            <SearchBar placeholder="Search condition, trial, or sponsor" value={query} onChange={(event) => setQuery(event.target.value)} />
            <div className="filter-row"><span>Status:</span><FilterChips options={statuses} selected={filters} onChange={toggle} /></div>
            <div className="select-row">
              <label htmlFor="trial-region">Study region</label>
              <select id="trial-region" value={region} onChange={(event) => setRegion(event.target.value)}>
                {regions.map((item) => <option key={item}>{item}</option>)}
              </select>
              {(query || filters.length || region !== "All regions") && <button className="text-button" type="button" onClick={() => { setQuery(""); setFilters([]); setRegion("All regions"); }}>Reset search</button>}
            </div>
          </div>
          <p className="results-count" aria-live="polite">{results.length} studies found</p>
          {results.length ? (
            <div className="list-results">
              {results.map((trial) => (
                <Link className="trial-card" key={trial.id} to={`/digital-resources/trial-details?id=${trial.id}`}>
                  <div className="trial-card__status"><span className={`status-dot status-dot--${trial.status === "Recruiting" ? "open" : "neutral"}`} />{trial.status}</div>
                  <div><span className="eyebrow">{trial.condition}</span><h3>{trial.title}</h3><p>{trial.summary}</p></div>
                  <dl><div><dt>Phase</dt><dd>{trial.phase}</dd></div><div><dt>Region</dt><dd>{trial.region}</dd></div><div><dt>Enrollment</dt><dd>{trial.enrollment}</dd></div></dl>
                  <span className="button button--secondary">View trial details</span>
                </Link>
              ))}
            </div>
          ) : <EmptyState title="No clinical trials found" message="Try removing a status filter or searching a broader condition." />}
        </div>
      </section>
    </>
  );
}
