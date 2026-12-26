import { useEffect, useRef, useState } from 'react';
import { Link, useOutletContext, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, CircleCheck } from 'lucide-react';
import { billingPeriod, billingPeriods, formatPlanPrice, plans } from './agency-data.js';
import { ChannelCard, FeatureBand, PageHero } from './components.jsx';
import { channels, productFeatures } from './content.js';
import { contactRegions, initialEnquiry, validateEnquiry } from './contact-data.js';

function Field({ name, label, error, wide = false, children }) {
  return (
    <div className={`application__field${wide ? ' application__field_wide' : ''}`}>
      <label htmlFor={`enquiry-${name}`}>{label}</label>
      {children}
      {error && <p className="application__error" id={`enquiry-error-${name}`}>{error}</p>}
    </div>
  );
}

function Confirmation({ receipt, onReset }) {
  const title = useRef(null);

  useEffect(() => title.current?.focus(), []);

  return (
    <div className="application__confirmation">
      <CircleCheck size={32} aria-hidden="true" />
      <h2 className="application__title" id="application-title" tabIndex={-1} ref={title}>Demo enquiry confirmed</h2>
      <p>The form passed validation in this browser. Delivery to email or CRM will be enabled when a recipient is configured.</p>
      {receipt.selection && <p className="application__selection">{receipt.selection}</p>}
      <div className="application__actions">
        <button className="button button_primary" type="button" onClick={onReset}>Start another enquiry</button>
        <Link to={`/pricing?period=${receipt.period}`}>Back to pricing</Link>
      </div>
    </div>
  );
}

function EnquiryForm() {
  const [params, setParams] = useSearchParams();
  const [draft, setDraft] = useState(initialEnquiry);
  const [attempted, setAttempted] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const plan = plans.find(({ id }) => id === params.get('plan'));
  const period = billingPeriod(params.get('period'));
  const selection = plan ? `${plan.name} · ${formatPlanPrice(plan, period)} / ${period.unit}` : '';
  const errors = attempted ? validateEnquiry(draft) : {};

  function updateChoice(name, value) {
    setParams((current) => {
      const next = new URLSearchParams(current);
      if (value) next.set(name, value);
      else next.delete(name);
      return next;
    }, { replace: true });
  }

  function fieldProps(name) {
    return {
      id: `enquiry-${name}`,
      name,
      required: true,
      value: draft[name],
      'aria-invalid': errors[name] ? 'true' : undefined,
      'aria-describedby': errors[name] ? `enquiry-error-${name}` : undefined,
      onChange: (event) => {
        const value = event.target.value;
        setDraft((current) => ({ ...current, [name]: value }));
      },
    };
  }

  function submit(event) {
    event.preventDefault();
    const invalid = Object.keys(validateEnquiry(draft));
    if (invalid.length) {
      setAttempted(true);
      event.currentTarget.elements.namedItem(invalid[0])?.focus();
      return;
    }

    setReceipt({ selection, period: period.id });
    setDraft(initialEnquiry);
    setAttempted(false);
  }

  return (
    <section className="application container" id="application" aria-labelledby="application-title">
      {receipt ? <Confirmation receipt={receipt} onReset={() => setReceipt(null)} /> : (
        <form className="application__form" noValidate onSubmit={submit}>
          <h2 className="application__title" id="application-title">Project enquiry</h2>
          <div className="application__grid">
            <Field name="name" label="First name" error={errors.name}>
              <input {...fieldProps('name')} autoComplete="given-name" placeholder="First name" maxLength={100} />
            </Field>
            <Field name="email" label="Email address" error={errors.email}>
              <input {...fieldProps('email')} type="email" autoComplete="email" placeholder="name@example.com" maxLength={254} />
            </Field>
            <Field name="phone" label="Phone number" error={errors.phone}>
              <input {...fieldProps('phone')} type="tel" autoComplete="tel" placeholder="+1 (555) 000-0000" maxLength={32} />
            </Field>
            <Field name="region" label="Country or region" error={errors.region}>
              <select {...fieldProps('region')} autoComplete="country">
                <option value="">Choose a country or region</option>
                {contactRegions.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}
              </select>
            </Field>
            <Field name="message" label="Message" error={errors.message} wide>
              <textarea {...fieldProps('message')} rows={4} placeholder="Tell us about your project…" maxLength={2000} />
            </Field>
          </div>
          <fieldset className="application__plan">
            <legend>Package (optional)</legend>
            <div className="application__grid">
              <div className="application__field">
                <label htmlFor="enquiry-plan">Plan</label>
                <select id="enquiry-plan" value={plan?.id ?? ''} onChange={(event) => updateChoice('plan', event.target.value)}>
                  <option value="">General enquiry</option>
                  {plans.map(({ id, name }) => <option value={id} key={id}>{name}</option>)}
                </select>
              </div>
              {plan && <div className="application__field">
                <label htmlFor="enquiry-period">Billing period</label>
                <select id="enquiry-period" value={period.id} onChange={(event) => updateChoice('period', event.target.value)}>
                  {billingPeriods.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}
                </select>
              </div>}
            </div>
            {plan && <p className="application__selection" role="status"><Check size={17} aria-hidden="true" />{selection}</p>}
          </fieldset>
          <div className="application__consent">
            <input
              id="enquiry-consent" name="consent" type="checkbox" required checked={draft.consent}
              aria-invalid={errors.consent ? 'true' : undefined}
              aria-describedby={errors.consent ? 'enquiry-privacy enquiry-error-consent' : 'enquiry-privacy'}
              onChange={(event) => {
                const consent = event.target.checked;
                setDraft((current) => ({ ...current, consent }));
              }}
            />
            <label htmlFor="enquiry-consent">I agree to the demo privacy notice.</label>
          </div>
          <p className="application__note" id="enquiry-privacy">Contact details stay in the form until you submit or leave this page. The preview checks the enquiry locally.</p>
          {errors.consent && <p className="application__error" id="enquiry-error-consent">{errors.consent}</p>}
          <div className="application__actions">
            <button className="button button_primary" type="submit">Submit demo enquiry</button>
            <Link to={`/pricing?period=${period.id}`}>{plan ? 'Back to pricing' : 'View pricing'}</Link>
          </div>
          {Object.keys(errors).length > 0 && <p className="visually-hidden" role="alert">Check the highlighted fields and try again.</p>}
        </form>
      )}
    </section>
  );
}

const contactFeature = {
  ...productFeatures[0],
  variant: 'dark',
  title: 'Make the next step clear.',
  description: 'Share your goals, the materials you already have and the timeline you are working toward. Use the enquiry form to give your project a starting point.',
};

export function ContactPage() {
  const { openDialog } = useOutletContext();

  return (
    <>
      <PageHero eyebrow="Contact us" title="Tell us what you’d like to build." description="Describe your project or get in touch about a Lookscout package." />
      <section className="contact-channels section-space container" aria-labelledby="contact-channels-title">
        <h2 className="visually-hidden" id="contact-channels-title">Ways we can help</h2>
        <div className="channels__grid">
          {channels.map((channel) => <ChannelCard key={channel.title} channel={channel} onOpen={openDialog} />)}
        </div>
      </section>
      <EnquiryForm />
      <FeatureBand
        feature={contactFeature}
        heading="h2"
        action={<a className="button button_primary feature-band__button" href="#application">Go to the form <ArrowRight size={18} aria-hidden="true" /></a>}
      />
    </>
  );
}
