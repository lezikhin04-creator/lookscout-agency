import { StrictMode, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Outlet, Route, Routes, useLocation, useOutletContext } from 'react-router-dom';
import '@fontsource-variable/inter';
import { ArticleCard, asset, ChannelCard, FeatureBand, Header, NotFoundPage, PreviewDialog, SectionHeading, SiteFooter } from './components.jsx';
import { articles, articleUrl, channels, productFeatures } from './content.js';
import { AboutPage, PortfolioPage, PricingPage } from './agency-pages.jsx';
import { ContactPage } from './contact-page.jsx';
import { BlogArticlePage, BlogPage, HelpPage } from './resource-pages.jsx';
import './styles.css';
import './agency.css';
import './contact.css';
import './resources.css';

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__inner container">
        <div className="hero__copy">
          <h1 className="hero__title" id="hero-title">Your Supercharged Design Workflow.</h1>
          <p className="hero__description">Bring your design tools and team into one workflow. From the first idea to the final handoff, keep everyone aligned as you build digital products together.</p>
          <div className="hero__actions">
            <Link className="button button_primary" to="/pricing">Get Started</Link>
            <Link className="button button_secondary" to="/contact">Contact Us</Link>
          </div>
        </div>
        <img className="hero__image" src={asset('Scene.png')} width="1168" height="385" alt="Three-dimensional design tools with a blue geometric mark" fetchPriority="high" />
      </div>
    </section>
  );
}

function Customers() {
  const highlights = [
    { image: 'avatar-group.png', width: 109, height: 36, alt: '', statement: 'Repurpose analytics with the possibility to come.' },
    { image: 'rating.png', width: 140, height: 28, alt: 'Five stars', statement: '5 out of 5 stars from 123 reviews from our users.' },
    { image: 'icon-placeholder.png', width: 29, height: 28, alt: '', statement: 'Repurpose analytics with the possibility to come up.' },
  ];

  return (
    <section className="customers section-space container" id="customers" aria-labelledby="customers-title">
      <SectionHeading id="customers-title" title="What Our Customers Say" description="See how teams use shared workflows to organize their work and collaborate." />
      <ul className="customers__grid">
        {highlights.map((item) => <li className="customers__item" key={item.image}>
          <img src={asset(item.image)} width={item.width} height={item.height} alt={item.alt} loading="lazy" />
          <p>{item.statement}</p>
        </li>)}
      </ul>
    </section>
  );
}

function ContactBanner() {
  const [message, setMessage] = useState('');

  function submitEmail(event) {
    event.preventDefault();
    setMessage('Email accepted in this local preview.');
    event.currentTarget.reset();
  }

  return (
    <section className="newsletter container" id="contact" aria-labelledby="newsletter-title">
      <div className="newsletter__panel">
        <div>
          <p className="newsletter__eyebrow">1% of the industry</p>
          <h2 className="newsletter__title" id="newsletter-title">Welcome to your new digital reality that will rock your world.</h2>
        </div>
        <form className="newsletter__form" onSubmit={submitEmail}>
          <label className="visually-hidden" htmlFor="newsletter-email">Email address</label>
          <div className="newsletter__controls">
            <input className="newsletter__input" type="email" id="newsletter-email" name="email" autoComplete="email" placeholder="Enter your email" required onChange={() => setMessage('')} />
            <button className="button button_primary newsletter__submit" type="submit">Submit</button>
          </div>
          {message && <p className="newsletter__status" role="status">{message}</p>}
        </form>
      </div>
    </section>
  );
}

function HomePage() {
  const { openDialog } = useOutletContext();
  return (
    <div id="home">
        <Hero />
        <section className="channels section-space container" id="channels" aria-labelledby="channels-title">
          <SectionHeading id="channels-title" title="Our Channels Review" description="Find the collaboration tools and workflows that help your team do its best work." />
          <div className="channels__grid">
            {channels.map((channel) => <ChannelCard key={channel.title} channel={channel} onOpen={openDialog} />)}
          </div>
          <button className="button button_primary channels__button" type="button" onClick={() => openDialog({
            title: 'All channels',
            text: 'Explore the channels that support the design workflow.',
            list: channels.map(({ title, summary }) => ({ title, text: summary })),
          })}>Reveal all channels</button>
        </section>
        <section className="products" id="products" aria-labelledby="products-title">
          <div className="products__intro container">
            <SectionHeading id="products-title" title="Redefining Product Features" description="Connect the stages of your design process with a workflow that adapts to the way your team works." />
          </div>
          {productFeatures.map((feature, index) => <div key={feature.image} id={index === 1 ? 'integrations' : undefined}><FeatureBand feature={feature} /></div>)}
        </section>
        <section className="blog section-space container" id="blog" aria-labelledby="blog-title">
          <SectionHeading id="blog-title" title="Latest Blog Posts" description="Ideas and practical guides on product design, collaboration and customer research." />
          <div className="blog__grid">
            {articles.map((article) => <ArticleCard key={article.slug} article={article} />)}
          </div>
          <div className="blog__browse"><Link className="button button_secondary" to="/blog">View all articles</Link></div>
        </section>
        <Customers />
        <ContactBanner />
    </div>
  );
}

const pageTitles = {
  '/': 'Your Supercharged Design Workflow',
  '/about': 'About the agency',
  '/portfolio': 'Portfolio',
  '/pricing': 'Pricing',
  '/contact': 'Contact us',
  '/blog': 'Blog',
  '/help': 'Help & Support',
  ...Object.fromEntries(articles.map((article) => [articleUrl(article), article.title])),
};

function Layout() {
  const [dialog, setDialog] = useState(null);
  const { pathname, hash, key } = useLocation();
  const previousPath = useRef();

  useEffect(() => {
    document.title = `Lookscout — ${pageTitles[pathname] ?? 'Page not found'}`;
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (previousPath.current !== pathname) {
      window.scrollTo(0, 0);
    }
    previousPath.current = pathname;
  }, [pathname, hash, key]);

  return (
    <div id="top">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header onAccount={(title) => setDialog({ title, text: 'Account access is planned for a later stage. The contact page is available in this preview.', contact: true })} />
      <main id="main" tabIndex={-1}>
        <Outlet context={{ openDialog: setDialog }} />
      </main>
      <SiteFooter dark={pathname === '/portfolio' || pathname === '/pricing'} />
      <PreviewDialog content={dialog} onClose={() => setDialog(null)} />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<BlogArticlePage />} />
          <Route path="help" element={<HelpPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
