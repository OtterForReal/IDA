import { useState } from "react";
import { useLocation } from "react-router-dom";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import Button from "../components/Button";
import Tabs from "../components/Tabs";
import SuccessState from "../components/SuccessState";
import { breadcrumbFor, findPage } from "../data/routes";
import { journalItems } from "../data/journalItems";
import { legalSections, pageExperiences } from "../data/pageExperiences";

export default function PurposePage() {
  const { pathname } = useLocation();
  const page = findPage(pathname);
  const experience = pageExperiences[pathname];
  const legal = legalSections[pathname];
  const [selected, setSelected] = useState(0);

  if (["/journal/thank-you", "/join/thank-you"].includes(pathname)) return <><PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} /><section className="section"><div className="container state-page"><SuccessState title={page.title} message={page.description} /><Button to={pathname.startsWith("/journal") ? "/journal" : "/committees"}>Continue exploring</Button></div></section></>;

  if (legal) return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} />
      <section className="section"><div className="container legal-layout"><aside><span className="eyebrow">On this page</span>{legal.map(([title], index) => <a key={title} href={`#legal-${index}`}>{title}</a>)}</aside><article>{legal.map(([title, text], index) => <section id={`legal-${index}`} key={title}><h2>{title}</h2><p>{text}</p></section>)}<p className="legal-updated">Prototype policy content / Updated June 2026</p></article></div></section>
    </>
  );

  if (pathname === "/journal") {
    const tabs = [
      { label: "Latest issue", content: <div className="journal-list">{journalItems.map((item) => <article key={item.id}><span className="tag">{item.type}</span><h3>{item.title}</h3><p>{item.issue}</p><button type="button" onClick={() => window.alert(`Opening ${item.title}.`)}>Read abstract →</button></article>)}</div> },
      { label: "For authors", content: <div className="prose-panel"><h3>Submit policy-relevant work</h3><p>IDPJ welcomes original research, reviews, policy analyses, and perspectives that connect evidence to infectious disease action.</p><Button to="/journal/call-for-papers">View call for papers</Button></div> },
      { label: "For reviewers", content: <div className="prose-panel"><h3>Support rigorous, constructive review</h3><p>Share your expertise with the editorial team and help strengthen interdisciplinary infectious disease publishing.</p><Button to="/journal/reviewer-form">Become a reviewer</Button></div> },
    ];
    return <><PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} /><section className="section"><div className="container"><Tabs tabs={tabs} /></div></section></>;
  }

  return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} />
      <section className="section"><div className="container">
        <SectionHeader eyebrow={experience?.eyebrow ?? "ID Alliance"} title={page.title} description={experience?.intro ?? page.description} />
        <div className="experience-layout">
          <div className="experience-nav">{(experience?.items ?? ["Overview", "Current priorities", "How to participate"]).map((item, index) => <button type="button" className={selected === index ? "is-selected" : ""} key={item} onClick={() => setSelected(index)}><span>0{index + 1}</span>{item}</button>)}</div>
          <div className="experience-panel"><span className="eyebrow">Selected topic</span><h2>{experience?.items?.[selected] ?? "Overview"}</h2><p>This section gives {page.title} a distinct content destination and interaction model. It can be expanded with final approved copy, media, downloads, or partner content.</p><Button to={page.ctaTo}>{page.ctaLabel}</Button></div>
        </div>
      </div></section>
    </>
  );
}
