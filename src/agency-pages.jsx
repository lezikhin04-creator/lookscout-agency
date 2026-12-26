import { useState } from 'react';
import { Link, useOutletContext, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bolt, Circle, CircleCheck, Layers3, Network, ShieldCheck, Workflow, Wrench } from 'lucide-react';
import { asset, FaqSection, FeatureBand, PageHero, SectionHeading } from './components.jsx';
import { agencyFaq, applicationUrl, billingPeriod, billingPeriods, formatPlanPrice, plans, pricingFaq, projects, projectTypes, team } from './agency-data.js';
import { productFeatures } from './content.js';

const values = [
  { icon: Network, title: 'Easier work organization', text: 'Keep feedback, decisions and deliverables visible across the team.' },
  { icon: Workflow, title: 'Fast connection', text: 'Bring the people, tools and project information together from the start.' },
  { icon: Layers3, title: 'Streamlined processes', text: 'Move through research, design and delivery with clear checkpoints.' },
];
const extendedValues = [
  { icon: Bolt, title: 'Easier integrations', text: 'Keep everyday tools connected to the same project context.' },
  { icon: ShieldCheck, title: 'Clear permissions', text: 'Give collaborators a clear place to find what they need.' },
  { icon: Wrench, title: 'Workflow builder', text: 'Put recurring reviews, handoffs and approvals into a consistent flow.' },
];

function ValuesSection({ extended = false }) {
  return (
    <section className="agency-values section-space container" aria-labelledby="values-title">
      <SectionHeading id="values-title" title="Messaging for all" description="A clear, shared workflow for people building digital products together." />
      <div className="agency-values__grid">
        {(extended ? [...values, ...extendedValues] : values).map(({ icon: Icon, title, text }) => (
          <article className="value-card" key={title}>
            <span className="value-card__icon"><Icon size={22} aria-hidden="true" /></span>
            <h3 className="value-card__title">{title}</h3>
            <p className="value-card__text">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function AgencyCta({ to = '/contact', label = 'Contact Us' }) {
  return (
    <section className="agency-cta">
      <div className="agency-cta__inner container">
        <p className="agency-cta__eyebrow">1% of the industry</p>
        <h2 className="agency-cta__title">Welcome to your new digital reality.</h2>
        <Link className="button button_secondary" to={to}>{label}<ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

function TeamCard({ member }) {
  return (
    <article className="team-card">
      <img className="team-card__image" src={asset(member.photo)} alt="" width="384" height="300" loading="lazy" />
      <div className="team-card__body">
        <h3 className="team-card__name">{member.name}</h3>
        <p className="team-card__role">{member.role}</p>
      </div>
    </article>
  );
}

export function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Lookscout" title="Design that helps teams move forward." description="Lookscout brings product design, brand identity and web experiences into one shared workflow." />
      <ValuesSection />
      <FeatureBand feature={{ ...productFeatures[2], title: 'A practical approach to design and collaboration.' }} />
      <section className="agency-team section-space container" aria-labelledby="team-title">
        <SectionHeading id="team-title" title="The Core of Our Team" description="Meet the design roles behind this demonstration of the Lookscout agency site." />
        <div className="agency-team__grid">
          {team.map((member) => <TeamCard key={member.name} member={member} />)}
        </div>
      </section>
      <FaqSection entries={agencyFaq} />
      <AgencyCta to="/portfolio" label="View our work" />
    </>
  );
}

function SegmentedControl({ label, options, selected, onChange }) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map(({ id, label: text }) => (
        <button className="segmented__option" type="button" key={id} aria-pressed={selected === id} onClick={() => onChange(id)}>{text}</button>
      ))}
    </div>
  );
}

function DashboardPreview() {
  return (
    <div className="work-preview" aria-hidden="true">
      <div className="work-preview__toolbar">
        <span><Layers3 size={18} /> Lookscout Studio</span>
        <span className="work-preview__toolbar-label">Project overview</span>
      </div>
      <div className="work-preview__metrics">
        {['Projects', 'In review', 'Delivered'].map((label, index) => <div key={label}><span>{label}</span><strong>{[9, 3, 6][index]}</strong></div>)}
      </div>
      <div className="work-preview__rows">
        {projects.slice(0, 3).map(({ id, title }, index) => (
          <div className="work-preview__row" key={id}><span className="work-preview__dot" /> <span>{title}</span><span className="work-preview__status">{index === 1 ? 'In review' : 'Delivered'}</span></div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  const category = projectTypes.find(({ id }) => id === project.type).label;

  return (
    <article className="project-card">
      <button className="project-card__link" type="button" aria-label={`View project: ${project.title}`} onClick={() => onOpen({ title: project.title, text: project.text })}>
        <img className="project-card__image" src={asset(project.image)} alt="" width="384" height="436" loading="lazy" />
        <div className="project-card__body">
          <p className="project-card__category">{category}</p>
          <h3 className="project-card__title">{project.title}</h3>
        </div>
      </button>
    </article>
  );
}

const portfolioPageSize = 6;

export function PortfolioPage() {
  const { openDialog } = useOutletContext();
  const [params, setParams] = useSearchParams();
  const selected = projectTypes.find(({ id }) => id === params.get('category'))?.id ?? 'all';
  const filtered = selected === 'all' ? projects : projects.filter(({ type }) => type === selected);
  const pages = Math.ceil(filtered.length / portfolioPageSize);
  const rawPage = Number(params.get('page'));
  const page = Number.isSafeInteger(rawPage) ? Math.min(pages, Math.max(1, rawPage)) : 1;
  const visible = filtered.slice((page - 1) * portfolioPageSize, page * portfolioPageSize);

  function selectCategory(id) {
    setParams((current) => {
      const next = new URLSearchParams(current);
      if (id === 'all') next.delete('category');
      else next.set('category', id);
      next.delete('page');
      return next;
    });
  }

  function pageLink(number) {
    const query = new URLSearchParams(params);
    if (number === 1) query.delete('page');
    else query.set('page', number);
    return { pathname: '/portfolio', search: query.toString(), hash: '#project-grid' };
  }

  return (
    <>
      <PageHero eyebrow="Portfolio" title="Work built around real design questions." description="Explore sample projects across product design, branding and the web.">
        <div className="page-hero__actions"><a className="button button_primary" href="#project-grid">Explore projects</a><Link className="button button_secondary" to="/contact">Contact Us</Link></div>
        <DashboardPreview />
      </PageHero>
      <section className="portfolio section-space container" id="project-grid" aria-labelledby="portfolio-title">
        <h2 className="visually-hidden" id="portfolio-title">Project gallery</h2>
        <div className="portfolio__filters">
          <SegmentedControl label="Project categories" options={projectTypes} selected={selected} onChange={selectCategory} />
        </div>
        <p className="visually-hidden" role="status">{filtered.length} projects</p>
        <div className="portfolio__grid">{visible.map((project) => <ProjectCard key={project.id} project={project} onOpen={openDialog} />)}</div>
        {pages > 1 && <nav className="portfolio__pagination" aria-label="Project pages">
          {page > 1 ? <Link className="portfolio__arrow" to={pageLink(page - 1)} aria-label="Previous project page"><ArrowLeft size={18} aria-hidden="true" /></Link> : <span className="portfolio__arrow portfolio__arrow_disabled"><ArrowLeft size={18} aria-hidden="true" /></span>}
          <span aria-live="polite">Page {page} of {pages}</span>
          {page < pages ? <Link className="portfolio__arrow" to={pageLink(page + 1)} aria-label="Next project page"><ArrowRight size={18} aria-hidden="true" /></Link> : <span className="portfolio__arrow portfolio__arrow_disabled"><ArrowRight size={18} aria-hidden="true" /></span>}
        </nav>}
      </section>
    </>
  );
}

function PriceCard({ plan, period }) {
  const features = [
    ['24/7 support', true],
    [Number.isFinite(plan.watchlists) ? `${plan.watchlists} ${plan.watchlists === 1 ? 'watchlist' : 'watchlists'} included` : 'Unlimited watchlists included', true],
    ['Access to all features', plan.allFeatures],
    ['Exclusive premium widgets', plan.widgets],
  ];

  return (
    <article className="price-card">
      <div className="price-card__price"><strong>{formatPlanPrice(plan, period)}</strong><span>/{period.unit}</span></div>
      <h3 className="price-card__title">{plan.name}</h3>
      <p className="price-card__description">{plan.description}</p>
      <ul className="price-card__features">
        {features.map(([name, included]) => (
          <li className={`price-card__feature${included ? '' : ' price-card__feature_excluded'}`} key={name}>
            {included ? <CircleCheck size={19} aria-hidden="true" /> : <Circle size={19} aria-hidden="true" />}
            <span>{name}{!included && <span className="visually-hidden"> (not included)</span>}</span>
          </li>
        ))}
      </ul>
      <Link className="button button_primary price-card__buy" aria-label={`Choose ${plan.name}, ${period.label.toLowerCase()}`} to={applicationUrl(plan, period)}>Buy now</Link>
    </article>
  );
}

function PlanComparison({ period }) {
  const rows = [
    { label: 'Price', value: (plan) => `${formatPlanPrice(plan, period)} / ${period.unit}` },
    { label: 'Support', value: () => '24/7' },
    { label: 'Watchlists', value: (plan) => Number.isFinite(plan.watchlists) ? plan.watchlists : 'Unlimited' },
    { label: 'All product features', value: (plan) => plan.allFeatures ? 'Included' : '—' },
    { label: 'Premium widgets', value: (plan) => plan.widgets ? 'Included' : '—' },
  ];

  return (
    <section className="plan-comparison" aria-labelledby="compare-title">
      <div className="plan-comparison__inner section-space container">
        <SectionHeading id="compare-title" title="Pricing that adapts to you" description="Compare the same packages side by side." />
        <div className="plan-comparison__scroll" role="region" aria-label="Plan comparison table" tabIndex={0}>
          <table className="plan-comparison__table">
            <thead><tr><th scope="col">Features</th>{plans.map((plan) => <th scope="col" key={plan.id}>{plan.name}</th>)}</tr></thead>
            <tbody>{rows.map(({ label, value }) => <tr key={label}><th scope="row">{label}</th>{plans.map((plan) => <td key={plan.id}>{value(plan)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const feedback = [
  { by: 'Product team', photo: 'morgan.jpg', quote: 'A shared design workflow makes handoffs easier to follow as the project grows.' },
  { by: 'Design team', photo: 'olivia.jpg', quote: 'Having one place for feedback gives each review a clearer starting point.' },
];

function PricingFeedback() {
  const [index, setIndex] = useState(0);
  const entry = feedback[index];
  const move = (delta) => setIndex((current) => (current + delta + feedback.length) % feedback.length);

  return (
    <section className="pricing-feedback section-space container" aria-label="Example feedback">
      <div className="pricing-feedback__copy">
        <p className="pricing-feedback__eyebrow">Example feedback</p>
        <div aria-live="polite">
          <blockquote className="pricing-feedback__quote">{entry.quote}</blockquote>
          <p className="pricing-feedback__by">{entry.by}</p>
        </div>
        <div className="pricing-feedback__controls">
          <button className="button button_secondary button_small" type="button" aria-label="Previous example" onClick={() => move(-1)}><ArrowLeft size={17} aria-hidden="true" /></button>
          <button className="button button_secondary button_small" type="button" aria-label="Next example" onClick={() => move(1)}><ArrowRight size={17} aria-hidden="true" /></button>
        </div>
      </div>
      <img className="pricing-feedback__image" src={asset(entry.photo)} alt="" width="384" height="300" loading="lazy" />
    </section>
  );
}

export function PricingPage() {
  const [params, setParams] = useSearchParams();
  const period = billingPeriod(params.get('period'));

  function selectPeriod(id) {
    setParams((current) => {
      const next = new URLSearchParams(current);
      next.set('period', id);
      return next;
    });
  }

  return (
    <>
      <PageHero eyebrow="Pricing" title="Find a plan that fits your workflow." description="Choose a package based on what your team needs today, with options for larger projects as you grow." variant="white" />
      <section className="pricing section-space container" aria-labelledby="plans-title">
        <h2 className="visually-hidden" id="plans-title">Pricing plans</h2>
        <div className="pricing__switch"><SegmentedControl label="Billing period" options={billingPeriods} selected={period.id} onChange={selectPeriod} /></div>
        <p className="pricing__period-note" role="status">{period.id === 'yearly' ? 'Yearly demo prices are totals for 12 months.' : 'Monthly demo prices in USD.'}</p>
        <div className="pricing__grid">{plans.map((plan) => <PriceCard key={plan.id} plan={plan} period={period} />)}</div>
      </section>
      <ValuesSection extended />
      <PlanComparison period={period} />
      <PricingFeedback />
      <FaqSection entries={pricingFaq} />
      <AgencyCta />
    </>
  );
}

