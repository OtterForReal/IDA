import { useMemo, useState } from "react";
import PageHero from "../components/PageHero";
import SearchBar from "../components/SearchBar";
import FilterChips from "../components/FilterChips";
import EmptyState from "../components/EmptyState";
import SectionHeader from "../components/SectionHeader";
import { blogPosts } from "../data/blogPosts";
import { breadcrumbFor, findPage } from "../data/routes";

export default function BlogPage() {
  const page = findPage("/blog");
  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState([]);
  const options = [...new Set(blogPosts.map((post) => post.category))];
  const results = useMemo(() => blogPosts.filter((post) => `${post.title} ${post.author} ${post.excerpt}`.toLowerCase().includes(query.toLowerCase()) && (!categories.length || categories.includes(post.category))), [query, categories]);
  const toggle = (value) => setCategories((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);

  return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(page.path)} />
      <section className="section"><div className="container">
        <SectionHeader eyebrow="Ideas and updates" title="From across the Alliance" description="Read policy perspectives, event reflections, field insight, and organizational news." />
        <div className="directory-tools"><SearchBar placeholder="Search posts or authors" value={query} onChange={(event) => setQuery(event.target.value)} /><div className="filter-row"><span>Category:</span><FilterChips options={options} selected={categories} onChange={toggle} /></div></div>
        {results.length ? <div className="blog-grid">{results.map((post, index) => <article key={post.id}><div className={`blog-card__visual blog-card__visual--${index + 1}`}><span>{post.category}</span></div><div className="blog-card__body"><small>{post.date} / {post.author}</small><h3>{post.title}</h3><p>{post.excerpt}</p><button type="button" onClick={() => window.alert(`${post.title} is ready for a future article detail page.`)}>Read article →</button></div></article>)}</div> : <EmptyState title="No posts found" message="Try another keyword or category." />}
      </div></section>
    </>
  );
}
