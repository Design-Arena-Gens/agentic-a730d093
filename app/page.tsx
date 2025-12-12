import Link from "next/link";

const principles = [
  {
    title: "Leverage free AI suites for production",
    detail:
      "Stack together tier-free tools: ChatGPT Free or o1-preview for ideation, Claude.ai for long-form writing, NotebookLM for knowledge bases, Gamma.app or Canva for design, and Google Sheets for tracking KPIs."
  },
  {
    title: "Monetize via repeatable micro-services",
    detail:
      "Package deliverables that can be completed in <3 hours each (e.g., content systems, automations, lead magnets) and sell as one-off gigs or monthly retainers."
  },
  {
    title: "Use audience flywheel",
    detail:
      "Grow a niche audience on X/LinkedIn/TikTok by publishing AI-assisted case studies, then convert inbound leads through DM scripts and Calendly consultations."
  },
  {
    title: "Track numbers daily",
    detail:
      "Hold yourself accountable with a revenue dashboard: leads, conversion ratio, fulfilled orders, referrals, repeat work."
  }
];

const offers = [
  {
    name: "AI-accelerated content engine",
    price: "$350 per client (monthly retainer)",
    details: [
      "Deliver 12 social posts + 4 long-form drafts using Claude, Perplexity, and Canva",
      "Bundle includes content calendar and KPI dashboard templates",
      "Upsell newsletter ghostwriting by reusing research"
    ]
  },
  {
    name: "Automation sprint for solopreneurs",
    price: "$250 per sprint",
    details: [
      "Map workflow in Whimsical, prototype with Make.com free tier and Google Sheets",
      "Deliver automation SOP video recorded via Loom",
      "Offer $100/month maintenance retainer after sprint"
    ]
  },
  {
    name: "AI knowledge base setup",
    price: "$300 per build",
    details: [
      "Use NotebookLM and Notion AI to organize SOPs, FAQs, and snippets",
      "Train free chatbots (e.g., Poe bots) that clients can embed",
      "Include 2-week support via async Loom responses"
    ]
  }
];

const marketingSystems = [
  {
    label: "Audience growth",
    description:
      "Daily thread + short video documenting builds, wins, client stories. Repurpose across X, LinkedIn, and TikTok using OpusClip free trials or CapCut." 
  },
  {
    label: "Outbound",
    description:
      "Personalized Loom breakdowns for 10 prospects/day sourced from Apollo free credits or manual scraping. Use ChatGPT to script and Notion to manage pipeline." 
  },
  {
    label: "Authority assets",
    description:
      "Publish weekly case study landing pages via Framer (free) or typedream and collect leads with Tally forms feeding Airtable." 
  }
];

const timeline = [
  {
    phase: "Week 1: Foundation & positioning",
    actions: [
      "Define niche: choose vertical (e.g., fitness coaches, local agencies, Amazon sellers) where AI leverage is clear and competition thin.",
      "Create signature frameworks: e.g., '3-Step AI Content Engine' with visual explained using Canva.",
      "Spin up asset stack: Notion hub, Google Drive template folder, CRM spreadsheet, Portfolio landing page (Framer free tier).",
      "Publish 5 pillar posts outlining your approach; repurpose into 10 short-form clips." 
    ],
    metric: "Target: 50 engaged followers + 5 warm conversations scheduled"
  },
  {
    phase: "Week 2: Offer validation & lead gen",
    actions: [
      "Run 10 free discovery audits (30 minutes) to collect data and testimonials.",
      "Build swipe file of successful outcomes; craft case study using Gamma.app for interactive delivery.",
      "Set up Calendly + Zapier (free) to capture bookings and auto-send pre-call questionnaire.",
      "Begin outbound: personalized DM to 15 prospects/day referencing audit insights." 
    ],
    metric: "Target: 3 paid pilot deals ($200-$300 each)"
  },
  {
    phase: "Week 3: Fulfillment systems",
    actions: [
      "Document repeatable workflows in Notion with checklists triggered via Notion buttons.",
      "Create AI prompt library for research, outlining, editing, design instructions based on first pilots.",
      "Implement QA process: Grammarly, Hemingway, Quillbot (free) used sequentially for polish.",
      "Gather testimonials via VideoAsk free tier and embed on landing page." 
    ],
    metric: "Target: Complete 3 client wins + upsell 1 retainer"
  },
  {
    phase: "Week 4: Scale to $2k/m runway",
    actions: [
      "Convert pilots to retainers at $300-$400/month by packaging predictable deliverables.",
      "Launch referral program: offer clients 15% recurring credit for introductions.",
      "Automate weekly reporting dashboards shared with clients via Google Data Studio.",
      "Host live workshop (Zoom + StreamYard) showcasing processes to 30 attendees; pitch limited retainer slots." 
    ],
    metric: "Target: 5 retainer clients or mix of retainers + sprints totaling $2k MRR"
  }
];

const kpiChecklist = [
  "Daily: publish 1 audience-facing asset, send 5 outbound messages, update CRM",
  "Weekly: close at least 1 high-intent sales conversation, ship 3 client deliverables",
  "Monthly: onboard 2 net-new retainer clients or complete 8 sprint projects",
  "Track ARPU, churn, fulfillment hours to keep effective hourly rate above $60"
];

const toolStack = [
  {
    category: "Research & ideation",
    items: ["Perplexity", "ChatGPT Free", "You.com Playground", "Google Trends"]
  },
  {
    category: "Content & design",
    items: ["Canva", "Gamma", "CapCut", "ElevenLabs (free tier)"]
  },
  {
    category: "Automation & delivery",
    items: ["Make.com", "Zapier (single zap)", "Typedream / Framer", "Tally Forms", "Notion"]
  },
  {
    category: "Analytics & CRM",
    items: ["Airtable", "Google Sheets", "Notion Pipeline", "Bitly", "Google Looker Studio"]
  }
];

const executionRhythm = [
  {
    title: "Morning (90 minutes)",
    steps: [
      "Ship audience asset: write hook in Notes, expand with AI, schedule via Buffer",
      "Review pipeline: prioritize leads with highest buying signals, prep personalized outreach",
      "Fulfillment sprint: deliver high-impact piece before distractions"
    ]
  },
  {
    title: "Afternoon (120 minutes)",
    steps: [
      "Client calls or workshops; record insights to feed future content",
      "Build automation/content deliverables using saved prompt stack",
      "Request testimonials, referrals, or case study permissions immediately after wins"
    ]
  },
  {
    title: "Evening (45 minutes)",
    steps: [
      "Retro: update KPI dashboard, log lessons, refine prompts/templates",
      "Prep assets for tomorrow (hooks, scripts, checklists)",
      "Network in targeted communities (Slack, Discord, FB groups) with value-first posts"
    ]
  }
];

export default function Page() {
  return (
    <main>
      <header>
        <div className="badge">$2K/MONTH FREE-AI CHALLENGE</div>
        <h1>90-Day Plan to Earn $2,000/Month Using Only Free AI Tools</h1>
        <p className="tagline">
          Deploy AI-enhanced micro-agency offers, audience flywheel tactics, and lean fulfillment systems to reach $2k in monthly recurring revenue without paying for software.
        </p>
      </header>

      <section className="section">
        <h2>North Star Outcome</h2>
        <p>
          Hit $2,000/month within 90 days by closing five $400 retainers or an equivalent mix of automation sprints and knowledge-base builds. Maintain fulfillment time under 20 hours/week by recycling assets and automations across clients.
        </p>
      </section>

      <section className="section">
        <h2>Pillars & Principles</h2>
        <ul className="list">
          {principles.map((principle) => (
            <li key={principle.title} className="list-item">
              <strong>{principle.title}</strong>
              <span>{principle.detail}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>High-Leverage Service Offers</h2>
        <div className="grid">
          {offers.map((offer) => (
            <div key={offer.name} className="highlight">
              <strong>{offer.name}</strong>
              <span>{offer.price}</span>
              <ul className="list">
                {offer.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Revenue Math</h2>
        <div className="columns">
          <div className="highlight">
            <strong>Baseline Path</strong>
            <p>
              5 retainers × $400 = $2,000/month. Each retainer owns a weekly content drop + automation report. Delivery time: ~3.5 hours/client/month using AI templates.
            </p>
          </div>
          <div className="highlight">
            <strong>Hybrid Mix</strong>
            <p>
              3 retainers ($1,200) + 4 automation sprints ($1,000). Sprints act as paid discovery funnels; upsell 50% into retainers.
            </p>
          </div>
          <div className="highlight">
            <strong>Scale Lever</strong>
            <p>
              Ship cohort-based workshop at $97/student for 25 seats once per quarter to add $2,400 cash injections while seeding new retainer clients.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Lead Generation Systems</h2>
        <div className="grid">
          {marketingSystems.map((system) => (
            <div key={system.label} className="highlight">
              <strong>{system.label}</strong>
              <p>{system.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Execution Timeline (First 4 Weeks)</h2>
        <div className="timeline">
          {timeline.map((block) => (
            <div key={block.phase} className="timeline-block">
              <h3>{block.phase}</h3>
              <ul className="list">
                {block.actions.map((action) => (
                  <li key={action}>{action}</li>
                ))}
              </ul>
              <p><strong>Metric:</strong> {block.metric}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Operating Rhythm</h2>
        <div className="grid">
          {executionRhythm.map((block) => (
            <div key={block.title} className="highlight">
              <strong>{block.title}</strong>
              <ul className="list">
                {block.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>KPI Checklist</h2>
        <ul className="list">
          {kpiChecklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Zero-Cost Tool Stack</h2>
        <div className="columns">
          {toolStack.map((stack) => (
            <div key={stack.category} className="highlight">
              <strong>{stack.category}</strong>
              <p>{stack.items.join(", ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section callout">
        <h2>Accountability & Growth Loops</h2>
        <p>
          Document every win publicly, turn each client project into a before/after carousel, and share weekly dashboards via Loom recaps. Invite prospects to a free notion hub of resources gated by email to grow your list, then nurture with automated case-study sequences built in MailerLite (free up to 1k subs).
        </p>
        <p>
          Stay sharp by joining build-in-public communities (Indie Worldwide, Small Bets free channels) and scheduling weekly mastermind retros to ensure the playbook keeps evolving.
        </p>
      </section>

      <footer style={{ marginTop: "32px", color: "#64748b", fontSize: "0.9rem" }}>
        <p>
          Need to implement faster? Clone this plan, duplicate the templates, and track progress in Notion. Reinvest first $100 into premium automations only after revenue stabilizes.
        </p>
        <p>
          Built with love and free AI leverage. Questions? DM on <Link href="https://twitter.com" target="_blank">X</Link> with #FreeAI2K.
        </p>
      </footer>
    </main>
  );
}
