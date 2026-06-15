import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SearchBar from "../components/SearchBar";
import FilterChips from "../components/FilterChips";
import EmptyState from "../components/EmptyState";
import SectionHeader from "../components/SectionHeader";
import { events } from "../data/events";
import { breadcrumbFor, findPage } from "../data/routes";

const formats = ["Online", "Hybrid", "In person"];
const types = ["All", "Conference", "Roundtable", "Webinar", "Workshop"];

export default function EventsPage() {
  const page = findPage("/events");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState([]);
  const [type, setType] = useState("All");

  const results = useMemo(() => events.filter((event) => {
    const matchesQuery = `${event.title} ${event.summary} ${event.location}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (type === "All" || event.type === type) && (!filters.length || filters.includes(event.format));
  }).sort((a, b) => a.dateValue.localeCompare(b.dateValue)), [query, filters, type]);

  const toggle = (value) => setFilters((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);

  return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(page.path)} />
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Upcoming convenings" title="Learn, connect, and act together" description="Search upcoming ID Alliance events and register for sessions that match your work." />
          <div className="directory-tools">
            <SearchBar placeholder="Search events or locations" value={query} onChange={(event) => setQuery(event.target.value)} />
            <div className="tabs__list tabs__list--scroll" role="tablist" aria-label="Event types">
              {types.map((item) => <button type="button" key={item} role="tab" aria-selected={type === item} onClick={() => setType(item)}>{item}</button>)}
            </div>
            <div className="filter-row"><span>Format:</span><FilterChips options={formats} selected={filters} onChange={toggle} /></div>
          </div>
          <p className="results-count" aria-live="polite">{results.length} upcoming events</p>
          {results.length ? (
            <div className="event-grid">
              {results.map((event) => (
                <Link className="event-card" key={event.id} to={`/events/event-details?id=${event.id}`}>
                  <div className="event-card__date"><strong>{new Date(`${event.dateValue}T12:00:00`).toLocaleDateString("en-US", { day: "2-digit" })}</strong><span>{new Date(`${event.dateValue}T12:00:00`).toLocaleDateString("en-US", { month: "short" })}</span></div>
                  <div className="event-card__body">
                    <div><span className="tag">{event.type}</span><span className="tag tag--soft">{event.format}</span></div>
                    <h3>{event.title}</h3>
                    <p>{event.summary}</p>
                    <span className="event-card__location">{event.date} · {event.location}</span>
                    <span className="card__link">View details and register →</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : <EmptyState title="No events found" message="Try a different event type, format, or search phrase." />}
        </div>
      </section>
    </>
  );
}
