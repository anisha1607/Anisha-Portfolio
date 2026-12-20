// Short illustrated walkthroughs, not predictions or live model output.
export const scenes: Record<string, { label: string; note: string }[]> = {
  buywise: [
    { label: "Reviews", note: "An example: clear sound, but a tight fit. The same headphones get praise and complaints." },
    { label: "Priorities", note: "BuyWise weighs the sentiment for each feature. Great sound can offset a comfort complaint." },
    { label: "Deal breaker", note: "Make comfort essential and a missed requirement now costs extra points, regardless of the sound." },
  ],
  "urbanspot-ai": [
    { label: "Transit", note: "In this sample street, the train makes the west storefront look ideal for a bakery." },
    { label: "Competition", note: "The critic spots a bakery next door. The central storefront avoids that direct competition." },
    { label: "New stop", note: "Move the stop east and the recommendation shifts: access improves without a bakery next door." },
  ],
  scriptsim: [
    { label: "Browse", note: "A mock task: find a concert ticket. Each simulated visitor chooses a path through the same interface." },
    { label: "Friction", note: "Some paths lead to the calendar or share menu. ScriptSim groups repeated issues into a single report." },
    { label: "Clear labels", note: "A possible fix: name the buttons. In this illustration, every path now reaches the ticket." },
  ],
  "steel-slag": [
    { label: "Papers", note: "The search starts with scientific papers. A useful result might be in the text, a table or a figure." },
    { label: "Search", note: "Keyword and embedding searches find candidate papers. A reranker sorts their passages." },
    { label: "Citation", note: "Each claim links back to its supporting evidence so a researcher can check the answer." },
  ],
  "churn-doctor": [
    { label: "Predict", note: "Sample customer: orders have slowed and a complaint came in. XGBoost scores the risk of churn." },
    { label: "Explain", note: "SHAP shows which signals influenced the prediction. A separate model reads the complaint’s tone." },
    { label: "Respond", note: "A possible next step: follow up on the complaint. Flan-T5 drafts a retention plan for review." },
  ],
  "vllm-int8": [
    { label: "Separate", note: "First normalize the input, then quantize it. That means two separate GPU operations." },
    { label: "Fused", note: "Doing both at once moved less data but ran more instructions. With a warm cache, that was slower." },
    { label: "Whole model", note: "The new Triton kernel was faster, but it only touches a small fraction of the whole model’s work." },
  ],
  pace: [
    { label: "Conflict", note: "A disagreement about curfew can go through to the drafting step for a calmer response." },
    { label: "Out of scope", note: "A request for a diagnosis stops at the classifier. PACE does not give medical advice." },
    { label: "Distress", note: "A crisis signal takes a separate route to support resources instead of a generated message." },
  ],
};
