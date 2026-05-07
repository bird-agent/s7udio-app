export type Case = {
  slug: string;
  client: string;        // big title on hover
  tagline: string;       // small line above
  cover: string;         // REQUIRED — the card IS the image
  body?: string[];       // detail page paragraphs (optional)
};

// Each card represents a pillar of the S7UDIO method — not a one-off client.
// The full grid is the thesis: how we build SaaS with experts.
export const cases: Case[] = [
  {
    slug: "especialistas",
    client: "Experts",
    tagline: "Niche authority is the starting point — not the idea.",
    cover:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1600&q=85&auto=format&fit=crop",
    body: [
      "It all starts with someone who lives a problem. Someone who already knows the market, speaks the customer's language, and sees the friction no outsider can spot.",
      "That authority is what reduces the risk of building. We're not chasing loose ideas — we're looking for people who already have the answers and need to turn them into product.",
    ],
  },
  {
    slug: "produto",
    client: "Product",
    tagline: "Vertical SaaS, deep, designed to retain.",
    cover:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=85&auto=format&fit=crop",
    body: [
      "We build vertical software — focused on a specific niche, not generic platforms. Depth in the problem is what sustains retention.",
      "Every product decision starts in the field. The expert validates what makes sense. The build responds with speed.",
    ],
  },
  {
    slug: "validacao",
    client: "Validation",
    tagline: "We build on problems already proven in the market.",
    cover:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600&q=85&auto=format&fit=crop",
    body: [
      "Nothing goes into the backlog before there's a real problem, with a customer willing to pay and a channel available to reach them.",
      "Validation here isn't just research — it's having the people who live the problem designing the product alongside the people who'll build it.",
    ],
  },
  {
    slug: "distribuicao",
    client: "Distribution",
    tagline: "Audience access before the first line of code.",
    cover:
      "https://images.unsplash.com/photo-1556155092-490a1ba16284?w=1600&q=85&auto=format&fit=crop",
    body: [
      "Experts bring more than knowledge: they bring an audience. Community, list, direct contacts with decision makers in the niche.",
      "Distribution baked into the partnership cuts acquisition cost and shortens the path to first MRR.",
    ],
  },
  {
    slug: "mrr",
    client: "MRR",
    tagline: "Recurring revenue, shared with whoever builds alongside us.",
    cover:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600&q=85&auto=format&fit=crop",
    body: [
      "Recurring revenue is the game. We build to retain, not to ship and walk away.",
      "The split model is set at the start of the partnership — clear, fair, and proportional to what each side brings.",
    ],
  },
  {
    slug: "parceria",
    client: "Partnership",
    tagline: "Co-builders. Not service vendors.",
    cover:
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1600&q=85&auto=format&fit=crop",
    body: [
      "We're not an agency. We're not a freelancer. We share risk, decisions and growth from day one.",
      "Whoever brings the market knowledge and whoever brings the build join the same operation. The product is ours. So is the revenue.",
    ],
  },
  {
    slug: "tecnologia",
    client: "Technology",
    tagline: "Modern stack, pragmatic decisions, a base that scales.",
    cover:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=85&auto=format&fit=crop",
    body: [
      "A stack chosen to iterate fast without compromising the foundation. No rewrites in three years.",
      "Engineering serves validation. Every technical decision is judged by its impact on time-to-next-market-signal.",
    ],
  },
  {
    slug: "design",
    client: "Design",
    tagline: "Interfaces that strip friction out of adoption.",
    cover:
      "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1600&q=85&auto=format&fit=crop",
    body: [
      "In vertical SaaS, design is onboarding. And onboarding is retention. The product communicates value on the first screen, or the user doesn't come back.",
      "No flourish, no noise. Every element answers a concrete decision about how the user moves forward.",
    ],
  },
  {
    slug: "go-to-market",
    client: "Go-to-market",
    tagline: "Launch designed around the expert's channel.",
    cover:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1600&q=85&auto=format&fit=crop",
    body: [
      "Instead of burning capital on ads to an audience that doesn't know the product, we activate the audience that already exists.",
      "The first cohort confirms the model. From there, growth becomes a function of what's already been validated.",
    ],
  },
  {
    slug: "iteracao",
    client: "Iteration",
    tagline: "Short cycles, decisions grounded in real usage.",
    cover:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1600&q=85&auto=format&fit=crop",
    body: [
      "Every release is an answer to a concrete question. No big bets, no rigid roadmaps.",
      "Speed isn't improvisation — it's the effect of knowing exactly what the next question to answer is.",
    ],
  },
  {
    slug: "crescimento",
    client: "Growth",
    tagline: "Every release moves the MRR needle.",
    cover:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=85&auto=format&fit=crop",
    body: [
      "Output metrics are what sustain every product decision. Engagement, conversion and retention are read together.",
      "Sustainable growth comes from depth, not promotion. The niche sets the pace.",
    ],
  },
  {
    slug: "ativos-digitais",
    client: "Digital assets",
    tagline: "From validated problem to scalable business.",
    cover:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1600&q=85&auto=format&fit=crop",
    body: [
      "We don't build projects. We build businesses — software operations with recurring revenue, operational autonomy, and scale potential.",
      "The result is a digital asset that lives beyond delivery. For the expert, recurring income. For S7UDIO, a long-term operation.",
    ],
  },
];
