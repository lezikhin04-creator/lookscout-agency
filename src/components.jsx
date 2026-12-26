import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Check, Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { articleUrl, footerGroups } from './content.js';

export const asset = (name) => `${import.meta.env.BASE_URL}assets/${name}`;

export function Brand({ className = '', dark = false }) {
  return (
    <Link className={`brand ${className}`.trim()} to="/#top" aria-label="Lookscout home">
      <img className="brand__image" src={asset(dark ? 'company-logo-white.svg' : 'company-logo.svg')} width="160" height="40" alt="Lookscout" />
    </Link>
  );
}

const resourceLinks = [
  { label: 'About us', target: '/about' },
  { label: 'Portfolio', target: '/portfolio' },
  { label: 'Pricing', target: '/pricing' },
  { label: 'Blog', target: '/blog' },
  { label: 'Help & Support', target: '/help' },
  { label: 'Customer stories', target: '/#customers' },
];

export function Header({ onAccount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const menuButton = useRef(null);
  const resourcesButton = useRef(null);

  function closeMenu() {
    setMenuOpen(false);
    setResourcesOpen(false);
  }

  function handleEscape(event) {
    if (event.key !== 'Escape') return;
    if (resourcesOpen) {
      setResourcesOpen(false);
      resourcesButton.current?.focus();
    } else if (menuOpen) {
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={handleEscape} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
    }}>
      <div className="site-header__inner container">
        <div className="site-header__brand" onClick={closeMenu}><Brand /></div>
        <button
          ref={menuButton} className="site-header__toggle" type="button" aria-controls="site-menu"
          aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => {
            if (menuOpen) closeMenu();
            else setMenuOpen(true);
          }}
        >
          {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
        <div className={`site-header__menu${menuOpen ? ' site-header__menu_open' : ''}`} id="site-menu">
          <nav className="site-nav" aria-label="Main navigation">
            <Link className="site-nav__link" to="/#top" onClick={closeMenu}>Home</Link>
            <Link className="site-nav__link" to="/#products" onClick={closeMenu}>Our Products</Link>
            <div className="site-nav__resources">
              <button className="site-nav__link site-nav__toggle" type="button" ref={resourcesButton}
                aria-expanded={resourcesOpen} aria-controls="resources-menu" onClick={() => setResourcesOpen((open) => !open)}>
                Resources <ChevronDown size={16} aria-hidden="true" />
              </button>
              <ul className="site-nav__dropdown" id="resources-menu" hidden={!resourcesOpen}>
                {resourceLinks.map(({ label, target }) => <li key={target}><Link to={target} onClick={closeMenu}>{label}</Link></li>)}
              </ul>
            </div>
            <NavLink className="site-nav__link" to="/contact" onClick={closeMenu}>Contacts</NavLink>
          </nav>
          <div className="site-header__actions">
            <button className="button button_text" type="button" onClick={() => onAccount('Sign Up')}>Sign Up</button>
            <button className="button button_primary" type="button" onClick={() => onAccount('Log In')}>Log In</button>
          </div>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ dark = false }) {
  return (
    <footer className={`site-footer${dark ? ' site-footer_dark' : ''}`}>
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__about">
            <Brand dark={dark} />
            <p>Design resources for teams that build digital products together.</p>
            <ul className="site-footer__socials" aria-label="Social platforms featured in the design">
              {['Facebook', 'Google', 'Apple', 'Instagram'].map((name) => (
                <li key={name}><img src={asset(`${name.toLowerCase()}-logo.svg`)} alt={name} width="24" height="24" /></li>
              ))}
            </ul>
          </div>
          {footerGroups.map(({ title, links }) => (
            <nav className="footer-group" key={title} aria-label={title}>
              <h2 className="footer-group__title">{title}</h2>
              <ul className="footer-group__links">
                {links.map(([label, href]) => <li key={label}><Link to={href}>{label}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <div className="site-footer__bottom">
          <a className="site-footer__up" href="#top" aria-label="Back to top"><img src={asset('six-icon.svg')} width="24" height="24" alt="" /></a>
          <p>© Lookscout</p>
        </div>
      </div>
    </footer>
  );
}

export function SectionHeading({ id, title, description }) {
  return (
    <div className="section-heading">
      <h2 className="section-heading__title" id={id}>{title}</h2>
      {description && <p className="section-heading__description">{description}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, description, children, variant = 'light' }) {
  return (
    <section className={`page-hero page-hero_${variant}`}>
      <div className="page-hero__inner container">
        <p className="page-hero__eyebrow">{eyebrow}</p>
        <h1 className="page-hero__title">{title}</h1>
        {description && <p className="page-hero__description">{description}</p>}
        {children}
      </div>
    </section>
  );
}

export function ChannelCard({ channel, onOpen }) {
  return (
    <article className="channel-card">
      <div className="channel-card__top">
        <span className="channel-card__icon"><img src={asset(channel.icon)} alt="" width="24" height="24" /></span>
        <button className="button button_secondary button_small" type="button" aria-label={`Show more about ${channel.title}`} onClick={() => onOpen({ title: channel.title, text: channel.detail })}>Show more</button>
      </div>
      <h3 className="channel-card__title">{channel.title}</h3>
      <p className="channel-card__summary">{channel.summary}</p>
    </article>
  );
}

export function FeatureBand({ feature, action, heading: Heading = 'h3' }) {
  return (
    <section className={`feature-band feature-band_${feature.variant}`}>
      <div className="feature-band__inner container">
        <div className="feature-band__copy">
          {feature.eyebrow && <p className="feature-band__eyebrow">{feature.eyebrow}</p>}
          <Heading className="feature-band__title">{feature.title}</Heading>
          <p className="feature-band__description">{feature.description}</p>
          {feature.points && <ul className="feature-band__points">
            {feature.points.map((point) => <li key={point}><Check size={18} aria-hidden="true" />{point}</li>)}
          </ul>}
          {action ?? <Link className="button button_primary feature-band__button" to="/contact">Start now <ArrowRight size={18} aria-hidden="true" /></Link>}
        </div>
        <img className="feature-band__image" src={asset(feature.image)} width="560" height="560" alt={feature.imageAlt} loading="lazy" />
      </div>
    </section>
  );
}

export function FaqSection({ entries, id = 'faq-title', title = 'Frequently asked questions', description, children }) {
  return (
    <section className="agency-faq section-space container" aria-labelledby={id}>
      <SectionHeading id={id} title={title} description={description} />
      {children}
      {entries.length > 0 && <div className="agency-faq__list">
        {entries.map(({ question, answer }) => (
          <details className="faq-item" key={question}>
            <summary className="faq-item__question">{question}<ChevronDown size={18} aria-hidden="true" /></summary>
            <p className="faq-item__answer">{answer}</p>
          </details>
        ))}
      </div>}
    </section>
  );
}

export function ArticleCard({ article, featured = false }) {
  const Heading = featured ? 'h2' : 'h3';
  return (
    <article className={featured ? 'article-card article-card_featured' : 'article-card'}>
      <img className="article-card__image" src={asset(article.image)} width="384" height="248" alt={article.imageAlt} loading="lazy" />
      <div className="article-card__body">
        <div className="article-card__meta"><span>{article.category}</span><time dateTime="2022-04-25">25 Apr. 2022</time></div>
        <Heading className="article-card__title">{article.title}</Heading>
        <p className="article-card__summary">{article.summary}</p>
        <Link className="article-card__link" to={articleUrl(article)} aria-label={`Learn more: ${article.title}`}>Learn more <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
    </article>
  );
}

export function NotFoundPage({ returnTo = '/', label = 'Back to home' }) {
  return (
    <section className="section-space container resource-missing">
      <h1>Page not found</h1>
      <Link className="button button_primary" to={returnTo}>{label}</Link>
    </section>
  );
}

export function PreviewDialog({ content, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    if (content && !dialog.current.open) dialog.current.showModal();
  }, [content]);

  if (!content) return null;

  return (
    <dialog className="preview-dialog" ref={dialog} aria-labelledby="preview-title" onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const rect = event.currentTarget.getBoundingClientRect();
          if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.current.close();
        }
      }}>
      <button className="preview-dialog__close" type="button" aria-label="Close dialog" onClick={() => dialog.current.close()}><X size={22} aria-hidden="true" /></button>
      <h2 className="preview-dialog__title" id="preview-title">{content.title}</h2>
      <p className="preview-dialog__description">{content.text}</p>
      {content.list && <ul className="preview-dialog__list">
        {content.list.map(({ title, text }) => <li key={title}><strong>{title}</strong><p>{text}</p></li>)}
      </ul>}
      {content.contact && <Link className="button button_primary" to="/contact" onClick={() => dialog.current.close()}>Go to contact page</Link>}
    </dialog>
  );
}
