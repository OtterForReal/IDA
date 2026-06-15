import { useMemo, useState } from "react";
import PageHero from "../components/PageHero";
import SearchBar from "../components/SearchBar";
import FilterChips from "../components/FilterChips";
import EmptyState from "../components/EmptyState";
import SectionHeader from "../components/SectionHeader";
import { repositoryItems } from "../data/repositoryItems";
import { breadcrumbFor, findPage } from "../data/routes";

export default function RepositoryPage() {
  const page = findPage("/digital-resources/repository");
  const [query, setQuery] = useState("");
  const [topics, setTopics] = useState([]);
  const [reach, setReach] = useState("All");
  const topicOptions = [...new Set(repositoryItems.map((item) => item.topic))];
  const results = useMemo(() => repositoryItems.filter((item) => {
    const haystack = `${item.title} ${item.organization} ${item.disease}`.toLowerCase();
    return haystack.includes(query.toLowerCase()) && (!topics.length || topics.includes(item.topic)) && (reach === "All" || item.reach === reach);
  }), [query, topics, reach]);
  const toggle = (value) => setTopics((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);

  return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(page.path)} />
      <section className="section"><div className="container">
        <SectionHeader eyebrow="Evidence library" title="Global infectious diseases repository" description="Search mock publications by disease, topic, organization, year, and geographic reach." />
        <div className="directory-tools">
          <SearchBar placeholder="Search titles, diseases, or organizations" value={query} onChange={(event) => setQuery(event.target.value)} />
          <div className="filter-row"><span>Topic:</span><FilterChips options={topicOptions} selected={topics} onChange={toggle} /></div>
          <div className="tabs__list" role="tablist">{["All", "Global", "Regional"].map((item) => <button type="button" role="tab" aria-selected={reach === item} key={item} onClick={() => setReach(item)}>{item}</button>)}</div>
        </div>
        <p className="results-count">{results.length} repository items</p>
        {results.length ? <div className="repository-list">{results.map((item) => <article key={item.id}><div><span className="tag">{item.topic}</span><span className="tag tag--soft">{item.reach}</span></div><h3>{item.title}</h3><p>{item.organization} / {item.year} / {item.disease}</p><button type="button" onClick={() => window.alert(`Opening ${item.title} in this prototype.`)}>Read resource <span aria-hidden="true">→</span></button></article>)}</div> : <EmptyState title="No repository items found" message="Try another keyword, topic, or geographic reach." />}
      </div></section>
    </>
  );
}
