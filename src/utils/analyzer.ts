export type Severity = "Low" | "Medium" | "High";
export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Recommendation {
  id: string;
  category: "SEO" | "Performance" | "Accessibility" | "Content" | "UX" | "Technical";
  title: string;
  description: string;
  severity: Severity;
  difficulty: Difficulty;
  before?: string;
  after?: string;
}

const TEMPLATES: Omit<Recommendation, "id">[] = [
  { category: "SEO", title: "Add a compelling title tag", description: "Keep under 60 characters, include primary keyword and brand.", severity: "High", difficulty: "Easy", before: "Untitled | Home", after: "Revenue-Focused Marketing Agency | Hearth Beacon" },
  { category: "SEO", title: "Write meta descriptions", description: "Unique, ~150 chars, persuade clicks with benefits.", severity: "Medium", difficulty: "Easy" },
  { category: "SEO", title: "Use one H1 per page", description: "Match primary intent; structure subheads with H2/H3.", severity: "Medium", difficulty: "Easy" },
  { category: "SEO", title: "Optimize images with alt text", description: "Describe images with relevant keywords naturally.", severity: "Low", difficulty: "Easy" },
  { category: "Performance", title: "Compress and lazy-load images", description: "Use modern formats, responsive sizes, lazy loading.", severity: "High", difficulty: "Medium" },
  { category: "Performance", title: "Minimize render-blocking JS/CSS", description: "Defer non-critical scripts, code-split, prefetch.", severity: "Medium", difficulty: "Medium" },
  { category: "Performance", title: "Implement caching headers", description: "Long cache for assets, revalidation for HTML.", severity: "Medium", difficulty: "Medium" },
  { category: "Accessibility", title: "Ensure sufficient color contrast", description: "Meet WCAG AA; test primary CTAs and text.", severity: "High", difficulty: "Easy" },
  { category: "Accessibility", title: "Keyboard navigable menus", description: "Focus states visible, logical tab order.", severity: "Medium", difficulty: "Medium" },
  { category: "Accessibility", title: "Label all form inputs", description: "Associate labels and inputs, include errors.", severity: "Medium", difficulty: "Easy" },
  { category: "Content", title: "Clarify value proposition above the fold", description: "Outcome-oriented headline + proof + CTA.", severity: "High", difficulty: "Easy" },
  { category: "Content", title: "Add social proof", description: "Testimonials with names, logos, quantified results.", severity: "Medium", difficulty: "Easy" },
  { category: "Content", title: "Use benefit-led CTAs", description: "Replace generic \"Submit\" with outcome phrasing.", severity: "Low", difficulty: "Easy", before: "Submit", after: "Get My Free Growth Plan" },
  { category: "UX", title: "Reduce form fields on key flows", description: "Ask only essentials; multi-step if long.", severity: "Medium", difficulty: "Easy" },
  { category: "UX", title: "Add sticky header with primary CTA", description: "Keep navigation and action visible.", severity: "Low", difficulty: "Easy" },
  { category: "UX", title: "Improve mobile spacing and tap targets", description: "Min 44px target size; balanced spacing.", severity: "Medium", difficulty: "Medium" },
  { category: "Technical", title: "Add analytics and event tracking", description: "Track conversions on forms and CTAs.", severity: "Medium", difficulty: "Medium" },
  { category: "Technical", title: "Implement sitemap and robots.txt", description: "Ensure important pages are crawlable.", severity: "Low", difficulty: "Easy" },
  { category: "Technical", title: "Use canonical tags", description: "Avoid duplicate content and parameter issues.", severity: "Low", difficulty: "Easy" },
  { category: "Technical", title: "Secure forms and inputs", description: "Validate on client and server; sanitize.", severity: "High", difficulty: "Medium" },
];

export function generateRecommendations(url: string): Recommendation[] {
  // simple deterministic shuffle based on url hash
  const hash = Array.from(url).reduce((a, c) => (a + c.charCodeAt(0)) % 997, 0);
  const items = [...TEMPLATES];
  for (let i = items.length - 1; i > 0; i--) {
    const j = (hash + i * 7) % (i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items.map((t, idx) => ({ id: `${idx + 1}`, ...t }));
}
