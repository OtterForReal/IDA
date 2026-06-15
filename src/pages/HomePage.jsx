import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import Card from "../components/Card";
import Button from "../components/Button";

const priorities = [
  { title: "Connect expertise", description: "Bring researchers, clinicians, advocates, and communities into sustained collaboration.", to: "/committees", icon: "01" },
  { title: "Share knowledge", description: "Make evidence, practical tools, and emerging insight easier to find and use.", to: "/digital-resources", icon: "02" },
  { title: "Advance equity", description: "Center the people and places most affected in global infectious disease decisions.", to: "/about", icon: "03" },
];

export default function HomePage() {
  return (
    <>
      <PageHero
        title="Stronger together against infectious diseases"
        description="ID Alliance connects experts, communities, and organizations to accelerate equitable action for infectious disease prevention, research, and care."
        ctaLabel="Explore our work"
        ctaTo="/about"
      />
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="How we work" title="A shared platform for global action" description="We create the conditions for people across disciplines, regions, and lived experiences to solve complex challenges together." align="center" />
          <div className="card-grid">
            {priorities.map((item) => <Card key={item.title} {...item} />)}
          </div>
        </div>
      </section>
      <section className="section section--tint">
        <div className="container split-feature">
          <div>
            <SectionHeader eyebrow="Get involved" title="Your perspective belongs in the conversation" description="Join a growing network committed to practical collaboration, stronger evidence, and fairer health outcomes." />
            <div className="button-row">
              <Button to="/join">Join the Alliance</Button>
              <Button to="/events" variant="secondary">Upcoming events</Button>
            </div>
          </div>
          <div className="impact-panel">
            <span className="impact-panel__label">Alliance in action</span>
            <strong>Global knowledge.<br />Local relevance.<br />Shared progress.</strong>
            <Button to="/digital-resources" variant="light">Explore resources</Button>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Explore" title="Find your way into the Alliance" />
          <div className="card-grid card-grid--four">
            <Card title="Upcoming events" description="Join conversations, workshops, and global convenings." to="/events" icon="↗" />
            <Card title="Expert committees" description="Contribute to focused and cross-cutting areas of work." to="/committees" icon="◎" />
            <Card title="IDPJ journal" description="Read and contribute research and informed perspectives." to="/journal" icon="▤" />
            <Card title="Support the mission" description="Help sustain open, inclusive collaboration." to="/donate" icon="◇" />
          </div>
        </div>
      </section>
    </>
  );
}
