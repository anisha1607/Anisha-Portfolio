export const demos = [
  { slug: "buywise", name: "BuyWise", title: "Would you buy these?" },
  { slug: "urbanspot-ai", name: "UrbanSpot AI", title: "Where would you set up shop?" },
  { slug: "scriptsim", name: "ScriptSim", title: "Can you find your ticket?" },
] as const;

export const buyWiseExample = {
  sound: "The sound is crystal clear,",
  comfort: "but they pinch my ears.",
  question: "What's non-negotiable for you?",
  match: "The sound passes your test. Comfort still affects the score, but there's no extra penalty.",
  miss: "The fit fails your test. Great sound can't cancel the penalty for a missed deal breaker.",
  penalty: {
    value: "\u221220 points",
    label: "from the Fit Score",
    source: "The BuyWise README specifies a 20-point deduction for each failed deal breaker. This example shows just that deduction, not a full product score.",
  },
};

export const cityExample = {
  goal: "Find a bakery site near the train, but not next door to another bakery.",
  question: "Where should the train stop?",
  stops: [
    { name: "West", reason: "The closest shop has a bakery next door. The critic flags the competition, so the next block wins." },
    { name: "Central", reason: "Commuters step off the train right by this storefront. No bakery next door, either." },
    { name: "East", reason: "The train now drops commuters by the park. The east storefront gets that foot traffic without a direct rival." },
  ],
};

export const ticketExample = {
  event: "Garden concert",
  actions: ["Save date", "View ticket", "Share"],
  feedback: ["That's the calendar. Your ticket is still hidden.", "Ticket found!", "That's the share menu. Your ticket is still hidden."],
  before: "In this mock replay, visitors choose different icons. Which one opens the ticket?",
  found: "You found it, but some simulated visitors took a wrong turn. Add labels to see what changes.",
  after: "The labels give each action a name. In this replay, every path now leads to the ticket.",
};
