import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import { ArticleCard, asset, FaqSection, NotFoundPage, PageHero, SectionHeading } from './components.jsx';
import { agencyFaq, pricingFaq } from './agency-data.js';
import { articles } from './content.js';

function ResourceCta({ title, text }) {
  return (
    <section className="resource-cta">
      <div className="resource-cta__inner container">
        <div>
          <h2 className="resource-cta__title">{title}</h2>
          <p className="resource-cta__description">{text}</p>
        </div>
        <Link className="button button_secondary" to="/contact#application">Start an enquiry <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

export function BlogPage() {
  const [featured, ...remaining] = articles;

  return (
    <>
      <PageHero eyebrow="Lookscout blog" title="Notes on design and collaboration." description="Practical ideas for organizing design work, understanding customers and building clearer interfaces." />
      <div className="section-space container"><ArticleCard article={featured} featured /></div>
      <section className="blog-library section-space container" aria-labelledby="more-articles-title">
        <SectionHeading id="more-articles-title" title="More from the blog" />
        <div className="blog-library__grid">
          {remaining.map((article) => <ArticleCard key={article.slug} article={article} />)}
        </div>
      </section>
      <ResourceCta title="Have a project in mind?" text="Tell us what you would like to build with Lookscout." />
    </>
  );
}

export function BlogArticlePage() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);

  if (!article) return <NotFoundPage returnTo="/blog" label="Back to blog" />;

  const related = articles.filter((item) => item.slug !== slug);

  return (
    <>
      <article className="editorial">
        <PageHero eyebrow={article.category} title={article.title} description={article.summary}>
          <div className="editorial__meta">
            <Link to="/blog"><ArrowLeft size={16} aria-hidden="true" />Back to blog</Link>
            <time dateTime="2022-04-25">25 Apr. 2022</time>
          </div>
        </PageHero>
        <div className="editorial__content section-space container">
          <img className="editorial__cover" src={asset(article.image)} alt={article.imageAlt} width="384" height="248" fetchPriority="high" />
          <div className="editorial__prose">
            {article.sections.map(({ title, text }) => (
              <section className="editorial__section" key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </section>
            ))}
          </div>
        </div>
      </article>
      <section className="blog-library section-space container" aria-labelledby="related-articles-title">
        <SectionHeading id="related-articles-title" title="Related articles" />
        <div className="blog-library__grid">
          {related.map((entry) => <ArticleCard key={entry.slug} article={entry} />)}
        </div>
      </section>
      <ResourceCta title="Put these ideas to work." text="Share a little about your project and the result you want." />
    </>
  );
}

const helpEntries = [
  ...agencyFaq,
  ...pricingFaq,
  { question: 'Which fields are required for an enquiry?', answer: 'Enter your first name, email address, phone number, country or region and a short message. Confirm the demo privacy notice before submitting.' },
  { question: 'Where does a demo enquiry go?', answer: 'The browser validates the form and displays a confirmation. Email or CRM delivery can be connected once a recipient is selected.' },
];

export function HelpPage() {
  const [search, setSearch] = useState('');
  const searchRef = useRef(null);
  const query = search.trim().toLowerCase();
  const filtered = helpEntries.filter(({ question, answer }) => `${question} ${answer}`.toLowerCase().includes(query));

  return (
    <>
      <PageHero eyebrow="Help & Support" title="How can we help?" description="Find answers about projects, pricing and the enquiry process.">
        <form className="help-search" role="search" aria-label="Search help articles" onSubmit={(event) => event.preventDefault()}>
          <label className="visually-hidden" htmlFor="faq-search">Search questions</label>
          <Search size={19} aria-hidden="true" />
          <input id="faq-search" ref={searchRef} type="search" placeholder="Search questions" value={search} onChange={(event) => setSearch(event.target.value)} aria-controls="help-results" />
          {search && <button className="help-search__clear" type="button" aria-label="Clear search" onClick={() => {
            setSearch('');
            searchRef.current?.focus();
          }}><X size={19} aria-hidden="true" /></button>}
        </form>
      </PageHero>
      <div id="help-results">
        <FaqSection entries={filtered} title="Frequently asked questions" id="help-faq-title">
          {query && <p className="help-results__status" role="status">
            {filtered.length ? `${filtered.length} ${filtered.length === 1 ? 'answer' : 'answers'} found.` : 'No answers found. Try another search or contact us below.'}
          </p>}
        </FaqSection>
      </div>
      <ResourceCta title="Still have a question?" text="Tell us what you need help with in the enquiry form." />
    </>
  );
}
