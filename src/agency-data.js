export const billingPeriods = [
  { id: 'monthly', label: 'Monthly', unit: 'month' },
  { id: 'yearly', label: 'Yearly', unit: 'year' },
];

export const plans = [
  { id: 'starter', name: 'Starter', monthly: 25, yearly: 250, watchlists: 1, allFeatures: false, widgets: false, description: 'Essentials for an individual designer or a small project.' },
  { id: 'advanced', name: 'Advanced', monthly: 50, yearly: 500, watchlists: 5, allFeatures: true, widgets: false, description: 'Collaboration and a fuller toolkit for growing teams.' },
  { id: 'pro', name: 'Pro', monthly: 90, yearly: 900, watchlists: Infinity, allFeatures: true, widgets: true, description: 'Flexible workflows and premium tools for larger teams.' },
];

export function billingPeriod(value) {
  return billingPeriods.find(({ id }) => value === id) ?? billingPeriods[0];
}

export function applicationUrl(plan, period) {
  return `/contact?${new URLSearchParams({ plan: plan.id, period: period.id })}#application`;
}

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export function formatPlanPrice(plan, period) {
  return usd.format(plan[period.id]);
}

export const team = [
  { name: 'Morgan Drew', role: 'Design Lead', photo: 'morgan.jpg' },
  { name: 'Olivia Walter', role: 'Product Designer', photo: 'olivia.jpg' },
  { name: 'Andrew Foster', role: 'Creative Director', photo: 'andrew.jpg' },
];

export const projectTypes = [
  { id: 'all', label: 'All work' },
  { id: 'product', label: 'Product Design' },
  { id: 'branding', label: 'Branding' },
  { id: 'web', label: 'Web Design' },
];

export const projects = [
  { id: 'visionary', type: 'product', image: 'case-interior.jpg', title: 'Visionary application', text: 'An early product concept focused on giving teams a clearer view of project status and ownership.' },
  { id: 'front-line', type: 'web', image: 'blog-post-image.png', title: 'Front-line client experience', text: 'A streamlined website concept for a client team that needs to present technical services in a clear way.' },
  { id: 'forecast', type: 'branding', image: 'case-arc.jpg', title: 'A clearer forecasting brand', text: 'An identity study pairing a simple type system with architectural imagery and a more focused editorial voice.' },
  { id: 'operations', type: 'product', image: 'case-office.jpg', title: 'Around-the-clock operations', text: 'A dashboard concept for monitoring active work and coordinating a distributed operations team.' },
  { id: 'service-desk', type: 'web', image: 'blog-post-image2.png', title: 'A multi-team service desk', text: 'A design concept that brings service categories, requests and status updates into one consistent interface.' },
  { id: 'tangible', type: 'branding', image: 'blog-post-image3.png', title: 'Tangible product identity', text: 'A visual direction built around structure, familiar shapes and a restrained set of brand elements.' },
  { id: 'studio', type: 'web', image: 'case-studio.jpg', title: 'A studio portfolio', text: 'An editorial portfolio concept that gives project images and short case summaries equal room.' },
  { id: 'handoff', type: 'product', image: 'right-left-photo.png', title: 'Design handoff toolkit', text: 'A connected set of resources for reviewers, designers and developers working on the same product.' },
  { id: 'workspace', type: 'branding', image: 'check-us-out-photo.png', title: 'Workspace brand system', text: 'A compact visual system for presenting a digital workspace across a website and product previews.' },
];

export const agencyFaq = [
  { question: 'What can Lookscout help with?', answer: 'Our focus is product design, websites and visual identity. We can help define the scope of a new project or improve an existing design.' },
  { question: 'What happens after I send an enquiry?', answer: 'The next step is to review the project goals, timeline and the materials already available, then agree on a scope.' },
  { question: 'Can you work with an existing design system?', answer: 'Yes. Existing components, typography and brand guidelines can become the starting point for the project.' },
  { question: 'How do I get started?', answer: 'Send a short description of what you are building and the outcome you want. Include a design link if you have one.' },
];

export const pricingFaq = [
  { question: 'How does yearly billing work?', answer: 'Yearly prices are displayed as the total for 12 months. The example totals reflect two months off the monthly rate.' },
  { question: 'Can I choose a different plan on the form?', answer: 'Yes. The request form starts with the plan and billing period you chose, and both options can be changed there.' },
  { question: 'Does selecting a plan start a subscription?', answer: 'Selecting a plan opens the demo enquiry form for that package.' },
  { question: 'Which plans include all product features?', answer: 'Advanced and Pro include all standard product features. Pro also includes premium widgets.' },
];
