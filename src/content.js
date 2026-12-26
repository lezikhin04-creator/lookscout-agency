export const channels = [
  { title: 'Wireless', icon: 'soup-icon.svg', summary: 'Keep your teams connected wherever they work.', detail: 'Bring project updates and conversations into one shared workflow so your team can keep moving across locations.' },
  { title: 'Synergistic', icon: 'lightning-icon.svg', summary: 'Connect designers, developers and stakeholders.', detail: 'Give each contributor the same project context and make it easier to share feedback before ideas reach production.' },
  { title: 'Distributed', icon: 'user-icon.svg', summary: 'Give distributed teams a common place to work.', detail: 'Keep handoffs, decisions and reusable materials together, even when colleagues work in different time zones.' },
  { title: 'Seamless', icon: 'light-bulb-icon.svg', summary: 'Move from the first idea to the final handoff.', detail: 'Use repeatable steps for reviews, approvals and delivery so that work continues without losing the original intent.' },
  { title: 'Revolutionary', icon: 'star-icon.svg', summary: 'Make room for better ideas and faster feedback.', detail: 'Test ideas early, put them in front of the right people and carry the strongest decisions through to the final design.' },
  { title: 'Web-enabled', icon: 'globe-icon.svg', summary: 'Access your workflow directly from the browser.', detail: 'Share work through a link and give the team a straightforward place to find the latest project information.' },
];

export const productFeatures = [
  {
    variant: 'light',
    image: 'right-photo.png',
    imageAlt: 'Transaction cards arranged over a workspace photograph',
    eyebrow: '1% of the industry',
    title: 'Demonstrate branding consequently think outside the box and beyond.',
    description: 'Bring design, collaboration and delivery closer together. Give teams a clear view of the work that matters, from first concepts to the final release.',
  },
  {
    variant: 'blue',
    image: 'right-left-photo.png',
    imageAlt: 'A mobile interface with connected product tools',
    eyebrow: '1% of the industry',
    title: 'Demonstrate branding consequently think outside the box and beyond.',
    description: 'Connect the tools your people already know. Shared resources and consistent patterns make it easier to move between projects and keep everyone in sync.',
  },
  {
    variant: 'light',
    image: 'check-us-out-photo.png',
    imageAlt: 'A desk with a product callout and preview',
    title: 'Demonstrate branding consequently think outside.',
    description: 'Create a reliable starting point for your next project, with the tools and support your team needs to move through each stage.',
    points: ['Enterprise-grade security', '99.9% guaranteed uptime SLA', 'Designated customer success team'],
  },
];

export const articles = [
  {
    slug: 'organize-digital-assets',
    category: 'Article',
    title: 'Organize your digital assets with a new methodology.',
    image: 'blog-post-image.png',
    imageAlt: 'Layered architectural forms viewed from below',
    summary: 'A practical approach to naming and organizing design files so your team can find the right materials.',
    sections: [
      { title: 'Define a shared structure', text: 'Group assets by purpose. For example, keep brand files, interface components and campaign images in separate folders. Use file names that describe what someone will find inside, such as product-preview-desktop, and keep the naming rules beside the assets.' },
      { title: 'Separate drafts from approved work', text: 'Set up one location for the files your team can safely publish. Archive older drafts with the reason they were replaced. A short note is often enough to stop a teammate from reviving an outdated asset.' },
      { title: 'Build maintenance into the handoff', text: 'Give each group of assets an owner. Before closing a project, ask that owner to replace obsolete files, confirm permissions and update any links the next team will need.' },
    ],
  },
  {
    slug: 'reach-your-customers',
    category: 'Guide',
    title: 'Faster ways to reach your customers and their needs.',
    image: 'blog-post-image2.png',
    imageAlt: 'A minimal interior with pale architectural lines',
    summary: 'Plan a simple feedback cycle that brings customer questions into the design process early.',
    sections: [
      { title: 'Start with one decision', text: 'Write down what the team is trying to decide. If the question is whether a price label is clear, show people the label in context and ask them to explain the cost in their own words.' },
      { title: 'Make feedback easy to compare', text: 'Give participants the same task before you ask follow-up questions. Record where they pause, what they expect to happen and which terms they use. Look for patterns across sessions.' },
      { title: 'Put one change back in front of people', text: 'Pick a recurring issue and change one part of the experience. Run the task again to see whether the new version removes the obstacle. Keep a short record of what changed and why.' },
    ],
  },
  {
    slug: 'gestalt-psychology-in-ui',
    category: 'Interview',
    title: 'Gestalt psychology in UI/UX design and beyond.',
    image: 'blog-post-image3.png',
    imageAlt: 'A modern building with diagonal structural lines',
    summary: 'How proximity, similarity and alignment help people understand a screen at a glance.',
    sections: [
      { title: 'Use spacing to show relationships', text: 'Place a label close to its input, and put extra space between independent groups. Try squinting at the screen. If two unrelated controls look like a group, their spacing needs another pass.' },
      { title: 'Make repeated actions look related', text: 'Use the same visual treatment for the same kind of action. Keep button labels concrete so that similar controls still make sense when someone is navigating with a keyboard or screen reader.' },
      { title: 'Check the layout at each breakpoint', text: 'A row of cards may become a column on a phone. Review headings, images and buttons in the new order so that each item is still easy to understand on its own.' },
    ],
  },
];

export function articleUrl(article) {
  return `/blog/${article.slug}`;
}

export const footerGroups = [
  { title: 'Products', links: [['Features', '/#channels'], ['Solutions', '/#products'], ['Integrations', '/#integrations'], ['Pricing', '/pricing']] },
  { title: 'Resources', links: [['Blog', '/blog'], ['Help & Support', '/help'], ['Customers', '/#customers'], ['Contact', '/contact']] },
  { title: 'Why Lookscout?', links: [['Our channels', '/#channels'], ['Our products', '/#products'], ['Get started', '/contact']] },
  { title: 'Company', links: [['Home', '/#top'], ['About us', '/about'], ['Portfolio', '/portfolio'], ['Contacts', '/contact']] },
];
