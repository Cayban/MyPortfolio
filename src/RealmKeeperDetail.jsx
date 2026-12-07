import { useEffect, useState } from "react";
import { Page, Arrow } from "./shared";
import { REALM_KEEPER_DEVLOG } from "./content";
import "./realm-keeper.css";

const features = [
  { name: "Profit planner", title: "Plan before you plant.", text: "Compare costs and estimated returns before committing your seeds. The learning engine blends harvest evidence with your settings, handles uncertainty, and keeps Shard and Token costs separate.", image: 2 },
  { name: "Goal preview", title: "See where the plan leads.", text: "Review your estimated balances, break-even chance when available, and whether your planned sales can reach your goal. Scenarios help you understand uncertainty rather than treating a configured chance as measured fact.", image: 3 },
  { name: "Timers", title: "Keep your farming day in view.", text: "Track crops, animals, and processing tasks with timers, so the next harvest is easier to keep up with.", image: 1 },
  { name: "Daz-l", title: "A little help with the numbers.", text: "Daz-l explains the active Profit Plan using its own numbers, with 28 help topics in English, Filipino and Spanish and improved natural question matching.", image: 4 },
  { name: "Community", title: "Find help in your realm.", text: "Discover player services and view their details, availability, and reviews in the companion app.", image: 5 },
];

export default function RealmKeeperDetail({ theme }) {
  const [active, setActive] = useState(0);
  const feature = features[active];
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <Page theme={theme}>
    <article className="rk-page">
      <div className="rk-intro">
        <div>
          <h1>Realm Keeper</h1>
          <p className="rk-lead">A calmer way to plan your next harvest.</p>
          <p className="rk-summary">My free, unofficial Crystal Realms companion, built under KLEI Labs. Plan with harvest-based estimates, compare Shard and Token returns, estimate Seed Maker outcomes, and keep farming timers, market prices, and realms together.</p>
          <a className="rk-launch" href="https://titoayban.itch.io/realm-keeper" target="_blank" rel="noreferrer">Open Realm Keeper <Arrow /></a>
          <dl className="rk-meta"><div><dt>Project</dt><dd>Personal · KLEI Labs</dd></div><div><dt>Available on</dt><dd>Browser & Android</dd></div><div><dt>Access</dt><dd>Free to use</dd></div></dl>
        </div>
        <figure className="rk-hero-image"><img src="/projects/realm-1.png" alt="Realm Keeper home screen with its forest theme and active timers" /><figcaption>Your farming day, at a glance.</figcaption></figure>
      </div>
      <section className="rk-showcase" aria-labelledby="rk-explore">
        <h2 id="rk-explore">Inside the companion</h2>
        <p className="rk-section-intro">Choose a feature to take a closer look.</p>
        <div className="rk-options" aria-label="Feature previews">{features.map((f, i) => <button key={f.name} type="button" aria-pressed={active === i} aria-controls="rk-feature" onClick={() => setActive(i)}>{f.name}</button>)}</div>
        <div id="rk-feature" className="rk-feature">
          <div className="rk-feature-copy" aria-live="polite"><h3>{feature.title}</h3><p>{feature.text}</p><p className="rk-caption">Earlier interface preview; the latest release includes the improvements below.</p></div>
          <figure><img key={feature.image} src={`/projects/realm-${feature.image}.png`} alt={`${feature.name} screen in Realm Keeper`} /></figure>
        </div>
      </section>
      <section className="rk-devlog" aria-labelledby="rk-devlog-title">
        <div className="rk-devlog-heading">
          <p className="rk-kicker">Development update</p>
          <h2 id="rk-devlog-title">A smarter, more transparent farming engine.</h2>
          <p className="rk-section-intro">The latest update makes estimates evidence-based, lets players manage learned data, adds Seed Maker planning, and brings Realm Keeper to the browser. Estimates remain conditional on the evidence and assumptions available.</p>
        </div>
        <div className="rk-devlog-grid">
          {REALM_KEEPER_DEVLOG.map(({ title, before, after }) => (
            <article className="rk-devlog-card" key={title}>
              <h3>{title}</h3>
              <p className="rk-devlog-label">Before</p>
              <p>{before}</p>
              <p className="rk-devlog-label rk-devlog-after">After</p>
              <p>{after}</p>
            </article>
          ))}
        </div>
        <a className="rk-devlog-link" href="https://titoayban.itch.io/realm-keeper" target="_blank" rel="noreferrer">Realm Keeper on itch.io <Arrow /></a>
      </section>
      <section className="rk-context"><h2>Built around the farming loop.</h2><div><p>I wanted a place to keep track of farming time, estimate what a project could earn, and decide which products to sell. Realm Keeper brings those decisions together instead of leaving them scattered across notes.</p><p>Alongside planning, the app includes market prices, trade evaluation, an item library, realm organization, and backup tools.</p></div></section>
      <footer className="rk-close"><h2>Take it into your realm.</h2><a className="rk-launch" href="https://titoayban.itch.io/realm-keeper" target="_blank" rel="noreferrer">Try it on itch.io <Arrow /></a><p>Unofficial companion for Crystal Realms. Not affiliated with or endorsed by Cosmic Shark Games.</p></footer>
    </article>
  </Page>;
}
