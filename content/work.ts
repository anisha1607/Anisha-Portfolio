import type { Role } from "./site";

export type Tint = "lav" | "peach" | "mint" | "butter" | "sky" | "rose";

export type Metric = { value: string; label: string; source: string };

export type Entry = {
  slug: string;
  kind: "experience" | "research" | "project";
  /** Company for experience, project name for projects. */
  name: string;
  role?: string;
  period: string;
  /** For jobs, follows the first metric value in the portrait. For projects, a one-line preview. */
  focus: string;
  place?: string;
  tint: Tint;
  emoji: string;
  /** Jobs only: a logo file in public/logos, shown instead of the emoji. */
  logo?: string;
  /** The question behind the work, and its impact. `what` gives the overview. */
  eli: { question: string; recruiter: string; answer?: string };
  image?: { src: string; alt: string; caption: string };
  /** Projects: the problem it solves. */
  why?: string;
  /** One plain sentence: what this is. */
  what: string;
  /** Two or three short lines shown on cards: what she did (jobs) or what the project does (projects). */
  did: string[];
  team?: string;
  lens: Role[];
  metrics: Metric[];
  parts?: { title: string; body: string }[];
  pipelineTitle?: string;
  pipelineNote?: string;
  pipeline?: { title: string; note: string }[];
  /** Full detail, shown on the page. */
  bullets?: string[];
  results?: string[];
  hard?: { title: string; body: string }[];
  decisions?: { choice: string; why: string }[];
  prs?: { n: number; title: string; merged: string }[];
  stack: string[];
  links?: { label: string; href: string }[];
};

export const entries: Entry[] = [
  {
    slug: "amazon",
    kind: "experience",
    name: "Amazon",
    role: "Data Scientist Intern",
    period: "May to Aug 2026",
    focus: "sessions scored without waiting for users to rate the AI's answers.",
    place: "Bellevue, WA",
    tint: "lav",
    emoji: "⚖️",
    logo: "/logos/amazon.svg",
    eli: {
      question: "If a query fails but the AI still gives a confident answer, how can we catch the mistake without waiting for a user to report it?",
      recruiter: "Built the automated quality system for a production analytics agent: 25,000+ sessions evaluated, about 5 hours of manual review saved each week, and a framework other teams can reuse.",
    },
    what: "Made a production analytics agent measurable: every answer is checked automatically, and the agent remembers what users tell it.",
    did: [
      "Built a system to check every answer from an AI analytics agent.",
      "Made the checks reusable across agents through configuration.",
      "Added memory for user corrections and preferences.",
    ],
    lens: ["ds", "mle", "aie"],
    metrics: [
      {
        value: "25,000+",
        label: "agent sessions evaluated",
        source: "Sessions of the analytics agent (built on AWS Strands) scored by the evaluation pipeline. From my resume.",
      },
      {
        value: "99.6%",
        label: "of messages had no user feedback",
        source: "Share of agent messages that users never rated. The pipeline was built to cover this gap. From my resume.",
      },
      {
        value: "~5 hrs",
        label: "of manual review saved per week",
        source: "Manual sampling took hours each week. It was replaced by an event-triggered pipeline that scores every answer.",
      },
      {
        value: "~3,000",
        label: "sessions where users repeated themselves",
        source: "Sessions where users had to restate corrections, preferences or context. This is what the memory layer addresses. From my resume.",
      },
    ],
    parts: [
      {
        title: "1. Evaluation system",
        body: "Users ask business questions in plain language, and the agent writes SQL, runs it and answers with charts. When it is wrong it sounds exactly as confident as when it is right. I built a pipeline that monitors every response and produces a structured, verifiable verdict, so failures are caught automatically and not by manual review.",
      },
      {
        title: "2. Reusable evaluation framework",
        body: "I moved everything specific to one agent out of code and into configuration. A versioned configuration profile sets the evaluation parameters, a capability registry lets each check declare its inputs and outputs (a compiler orders them with a topological sort), and a data adapter maps an agent's own fields to a common schema. A new agent onboards once, with no custom engineering.",
      },
      {
        title: "3. Memory and personalization",
        body: "Built on Amazon Bedrock AgentCore Memory, with tools the agent calls during a conversation. It separates corrections, standing preferences and facts the user stated. An exact store keyed by subject removes duplicates on write, and a semantic store uses Titan embeddings for similarity search. Something the agent inferred never overwrites something the user said.",
      },
    ],
    pipelineTitle: "The five-stage evaluation pipeline",
    pipelineNote: "Cheap, deterministic checks run first. The expensive model judgments run later, with verified facts in hand.",
    pipeline: [
      { title: "Programmatic checks", note: "Did the SQL run? Which tools failed? Not a score, so silent failures are caught before any model is asked" },
      { title: "Behavioral signals", note: "Latency against comparable runs, number of successful steps, user feedback, return rate and abandonment" },
      { title: "LLM jury", note: "1 to 3 Bedrock judges depending on complexity. Reasoning before each score. Mean when they agree, the strongest model when they diverge" },
      { title: "Self-audit", note: "Re-scores a 10% sample and raises a flag if fewer than 85% of scores reproduce, to separate judge drift from real change" },
      { title: "Aggregate and act", note: "CloudWatch metrics and alarms, plus weekly tickets on fixed criteria with a recommended fix" },
    ],
    results: [
      "Silent failures are caught with reasons. Deterministic checks flag confident answers built on failed queries and name the tool that failed.",
      "Evaluation is continuous. Hours of manual sampling each week became an event-triggered pipeline that scores every answer and opens tickets on fixed thresholds.",
      "The jury is held accountable. Re-scoring and cross-checks against user feedback detect a drifting judge instead of trusting it.",
      "The framework is reusable. The full evaluation was expressed as one configuration profile, which shows a new agent can onboard without rebuilding the engine.",
      "Memory was validated on real traffic. Replaying real conversations confirmed that capture follows what the user means, not surface cue words.",
    ],
    hard: [
      { title: "Judge noise", body: "Several judges plus a self-audit reduce single-model error, but correlated mistakes are still possible." },
      { title: "Concurrency", body: "Coordinating several judges with retries exposed idempotency edge cases. I enforced id-keyed conditional writes." },
      { title: "Cold start", body: "The latency score is suppressed until enough comparable runs exist, so rare kinds of question get no signal at first." },
      { title: "Cost against quality", body: "A full panel plus re-scoring costs more than one pass. Routing high-volume runs to batch inference offsets part of it." },
    ],
    decisions: [
      {
        choice: "Built a custom jury instead of using the managed evaluator",
        why: "I evaluated Amazon Bedrock AgentCore Evaluations first. It is capable, but we needed to give judges the full execution context (steps, tools, SQL), score every dimension in one pass, reconcile several judge models and send high-volume runs to cheaper batch inference.",
      },
      {
        choice: "Facts before opinions",
        why: "Execution facts are verified by code before any model is asked for a judgment, so a judge never has to guess whether the query actually ran.",
      },
    ],
    stack: ["AWS Strands", "Amazon Bedrock", "Bedrock AgentCore Memory", "Titan embeddings", "CloudWatch", "LLM-as-a-jury", "SQL", "Python"],
  },
  {
    slug: "shell",
    kind: "experience",
    name: "Shell",
    role: "Associate Data Scientist",
    period: "Aug 2023 to Jul 2025",
    focus: "less manual QA after I automated checks on safety reports.",
    place: "Bangalore, India",
    tint: "butter",
    emoji: "🦺",
    logo: "/logos/shell.svg",
    eli: {
      question: "Can we catch inconsistent incident reports before they reach the people making safety decisions?",
      recruiter: "Two years shipping GenAI to production at Shell: 65% less manual QA effort, safety preparedness scores up to 80%+, and a company hackathon win.",
    },
    what: "Two years taking generative AI and ML from research to production for safety and asset data.",
    did: [
      "Automated checks on safety incident reports using LLMs.",
      "Deployed a safety app on Databricks with Power BI dashboards.",
      "Prototyped a way to reorganize legacy asset records with RAG.",
    ],
    lens: ["ds", "mle", "aie"],
    metrics: [
      {
        value: "65%",
        label: "less manual QA effort",
        source: "Reduction in manual Quality Assurance effort after the LLM validation pipeline on Azure ML began checking incident data from SQL. From my resume.",
      },
      {
        value: "80%+",
        label: "safety preparedness scores",
        source: "Level that safety preparedness scores improved to after the production GenAI application and its Power BI dashboards. From my resume.",
      },
      {
        value: "30%",
        label: "reduction in VGG16 complexity",
        source: "Result of internal applied ML research on compressing VGG16 for enterprise image processing pipelines. From my resume.",
      },
    ],
    parts: [
      {
        title: "LLM data validation",
        body: "Implemented an LLM-powered data validation pipeline on Azure ML to detect inconsistencies in incident data from SQL. It reduced manual Quality Assurance effort by 65% and made downstream reporting more reliable.",
      },
      {
        title: "Production GenAI application",
        body: "Deployed a production Generative AI application on Databricks and translated its outputs into Power BI dashboards. Stakeholders could track key metrics, and safety preparedness scores improved to 80%+.",
      },
      {
        title: "RAG for asset hierarchies",
        body: "Built a successful proof of concept using Retrieval-Augmented Generation (a search plus LLM reasoning pipeline) to automatically analyze and restructure legacy asset hierarchies.",
      },
      {
        title: "Model compression research",
        body: "Conducted internal applied ML research on VGG16 compression, achieving a 30% reduction in model complexity to evaluate feasibility for enterprise image processing pipelines.",
      },
    ],
    stack: ["Azure ML", "Databricks", "RAG", "LLMs", "SQL", "Power BI", "Python"],
  },
  {
    slug: "contlo",
    kind: "experience",
    name: "Contlo",
    role: "Software Engineer Intern",
    period: "Apr to Jul 2023",
    focus: "pull requests merged into SuperAGI. One lets agents run on a schedule.",
    place: "Bangalore, India",
    tint: "sky",
    emoji: "⏰",
    logo: "/logos/contlo.svg",
    eli: {
      question: "How can an AI agent run a task on schedule without someone having to start it each time?",
      recruiter: "Shipped 9 merged pull requests to SuperAGI, an open-source agent framework with 17k+ GitHub stars, including its agent scheduling feature.",
    },
    what: "Worked on SuperAGI, an open-source framework for autonomous AI agents, and on AI features for Contlo's marketing product.",
    did: [
      "Built task scheduling for SuperAGI's open-source agents.",
      "Added Stable Diffusion and editable agent templates.",
      "Designed tools for campaign timing and email generation.",
    ],
    lens: ["mle", "aie"],
    metrics: [
      {
        value: "9",
        label: "merged pull requests to SuperAGI",
        source: "Pull requests I authored that were merged into TransformerOptimus/SuperAGI in June and July 2023. Each is linked on this page.",
      },
      {
        value: "17k+",
        label: "GitHub stars on SuperAGI",
        source: "Star count of the public TransformerOptimus/SuperAGI repository.",
      },
    ],
    bullets: [
      "Engineered the agent scheduling mechanism, implemented tool enhancements and integrated performance monitoring in Python for SuperAGI, boosting the scalability and execution efficiency of autonomous agents.",
      "Designed AI capabilities for Contlo, optimizing campaign timing, multimedia email generation and blog post generation using Python, Generative AI, SQL, Ruby on Rails and Vue.js.",
    ],
    prs: [
      { n: 562, title: "Agent scheduling", merged: "Jul 2023" },
      { n: 666, title: "Fixed Agent Scheduling Bug", merged: "Jul 2023" },
      { n: 682, title: "Minor Change in response for Agent Scheduling Endpoint", merged: "Jul 2023" },
      { n: 400, title: "Stable diffusion tool", merged: "Jun 2023" },
      { n: 793, title: "Edit agent templates", merged: "Jul 2023" },
      { n: 838, title: "Edit agent templates fix", merged: "Jul 2023" },
      { n: 900, title: "Save Agent Template Fix", merged: "Jul 2023" },
      { n: 830, title: "Fixed Delete Agent Bug", merged: "Jul 2023" },
      { n: 671, title: "Updating gitignore", merged: "Jul 2023" },
    ],
    stack: ["Python", "Generative AI", "SQL", "Ruby on Rails", "Vue.js"],
    links: [{ label: "SuperAGI on GitHub", href: "https://github.com/TransformerOptimus/SuperAGI" }],
  },
  {
    slug: "jio",
    kind: "experience",
    name: "Jio Platforms",
    role: "Data Science Intern",
    period: "Dec 2022 to Jun 2023",
    focus: "test R² for my model predicting catalyst deposits",
    place: "Remote",
    tint: "peach",
    emoji: "⚗️",
    logo: "/logos/jio.svg",
    eli: {
      question: "Which operating conditions best predict when deposits build up on a catalyst and reduce its performance?",
      recruiter: "Modeled coke build-up on industrial catalysts (R² 0.88 on test data), identified what drives it, and recommended operating ranges to reduce it and cut costs.",
    },
    what: "Applied regression and prescriptive analytics to measure coke build-up on catalysts and reduce operating costs.",
    why: "In a platforming unit, which turns paraffins and naphthenes into valuable aromatics, coke slowly builds up on the catalyst and has to be burned off. The air needed to burn it shows how much coke there is. Less coke means a healthier catalyst and lower operating costs, so the question was: which operating conditions keep it low?",
    did: [
      "Predicted coke buildup on industrial catalysts.",
      "Compared regression models and identified the strongest predictors.",
      "Recommended operating changes to limit deposits.",
    ],
    lens: ["ds"],
    metrics: [
      {
        value: "0.88",
        label: "R² on held-out test data",
        source: "R-squared of the best model (Extra Trees Regressor) on the 20% test split. From my internship assignment document.",
      },
      {
        value: "9",
        label: "regression models compared",
        source: "Linear regression with backward elimination, Random Forest, Gradient Boosting, SVR, Extra Trees, Decision Tree, KNN, Lasso and Ridge, tuned with grid search and k-fold cross-validation.",
      },
      {
        value: "0.116",
        label: "mean absolute error on test data",
        source: "MAE of the Extra Trees Regressor on the test split. Training MAE was 0.153. From my internship assignment document.",
      },
    ],
    pipelineTitle: "From plant data to operating advice",
    pipeline: [
      { title: "Clean", note: "Removed shutdown periods and outliers (IQR), filled missing dates by interpolation" },
      { title: "Line up the timing", note: "Catalyst spends about 3 days in the reactors, so inputs are averaged over that residence time" },
      { title: "Trim the inputs", note: "Dropped overlapping variables step by step until every VIF was under 10" },
      { title: "Model", note: "Nine regressors, grid search with k-fold cross-validation. Extra Trees won" },
      { title: "Explain", note: "Feature importance for what matters, partial dependence plots for which direction" },
      { title: "Prescribe", note: "A constrained grid search for the temperature, pressure and chloride ranges that minimize coke" },
    ],
    bullets: [
      "Applied regression analysis and prescriptive analytics to optimize catalyst performance and reduce operational costs by quantifying coke deposits on catalysts.",
      "Conducted feature importance analysis on air demand for coke deposition, driving improvements in coke production and supporting data-driven decision-making.",
      "Explored the data first: summary statistics, histograms, a correlation matrix and line plots against the target.",
      "Standardized the features and used an 80:20 train and test split, evaluating with MAE, RMSE and R².",
    ],
    decisions: [
      {
        choice: "Lag the inputs by residence time",
        why: "Coke measured today was caused by conditions over the previous days the catalyst spent in the reactors. Averaging inputs over that window matches cause to effect.",
      },
      {
        choice: "Remove multicollinearity before modeling",
        why: "Many process variables move together. Dropping any with a VIF above 10, one at a time, keeps the individual effects distinguishable.",
      },
      {
        choice: "Partial dependence, not just feature importance",
        why: "Feature importance says a variable matters but not whether raising it helps or hurts. Partial dependence plots show the direction.",
      },
      {
        choice: "Constraints in the search",
        why: "The recommended ranges had to be physically sensible, so temperature and pressure were bounded and spent chloride had to stay below regenerated chloride.",
      },
    ],
    stack: ["Python", "scikit-learn", "Extra Trees", "Regression", "Feature importance", "Partial dependence", "Grid search"],
  },
  {
    slug: "schneider-electric",
    kind: "experience",
    name: "Schneider Electric",
    role: "Application Developer Intern",
    period: "May to Jul 2022",
    focus: "pages in E-Hub, the store our team built",
    place: "Bengaluru, India · Hybrid",
    tint: "rose",
    emoji: "🛍️",
    logo: "/logos/schneider-electric.svg",
    eli: {
      question: "What would an online store for Schneider look like, from the first product search to reviewing a past order?",
      recruiter: "Built a full working online store (13 pages, an 11-route API, accounts, cart and checkout) with the web development team, as a proof of concept for improving the company website.",
    },
    what: "Built E-Hub, a working MERN-stack online store, with the web development team as a proof of concept for improving the company website.",
    why: "The team wanted to show potential improvements for the company website. The way to make that convincing was a working proof of concept: a store you can actually register on, browse, search and buy from.",
    did: [
      "Built E-Hub, a MERN store prototype, with the web team.",
      "The store supports live product search and saved carts.",
      "Customers can check out and review past orders.",
    ],
    lens: ["mle"],
    metrics: [
      {
        value: "13",
        label: "pages in the store",
        source: "Routes defined in the React app: home, register, login, product ranges for laptops, phones and TVs, product, cart, order success, profile, profile edit and more. Counted from frontend/src/App.js in the E-Hub repository.",
      },
      {
        value: "11",
        label: "API routes behind it",
        source: "Express routes for login, register, profile edit, cart, cart display, cart item delete, cart clear, home carousel, search, order and order history. Counted from backend/index.js in the E-Hub repository.",
      },
      {
        value: "4",
        label: "data models in MongoDB",
        source: "User, Product, Cart and Order schemas, defined with Mongoose in backend/index.js.",
      },
    ],
    pipelineTitle: "One purchase, start to finish",
    pipeline: [
      { title: "Sign up", note: "Register and log in. Passwords are salted and hashed with bcrypt before they are stored" },
      { title: "Browse", note: "A home carousel and product ranges for laptops, phones and TVs, each with a product page" },
      { title: "Search", note: "A search bar that filters products by name as you type" },
      { title: "Cart", note: "Add and remove items with quantities. The cart is saved per user in MongoDB" },
      { title: "Order", note: "Checkout turns the cart into orders, and the profile page shows order history" },
    ],
    bullets: [
      "Collaborated with the web development team to create a MERN Stack-based e-commerce website as a proof of concept, showcasing potential improvements for the company website.",
      "Frontend: React 18 with React Router for 13 pages, React-Bootstrap for layout, a product carousel and toast notifications.",
      "Backend: an Express API with 11 routes and four Mongoose models (User, Product, Cart, Order) on MongoDB.",
      "Accounts: registration, login and profile editing, with passwords hashed using bcrypt.",
      "Shopping: per-user carts with quantities, item removal, checkout and an order history.",
      "The repository has three contributors and about 100 commits.",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Mongoose", "bcrypt", "React Router", "Bootstrap"],
    links: [{ label: "Code on GitHub (E-Hub)", href: "https://github.com/anisha1607/E-Hub" }],
  },
  {
    slug: "cuimc-research",
    kind: "research",
    name: "Columbia Irving Medical Center",
    role: "NLP Research",
    period: "Published Oct 2026",
    focus: "ER notes screened with two language models to find vitamin exposures.",
    place: "New York, NY",
    tint: "mint",
    emoji: "💊",
    logo: "/logos/columbia-crown.svg",
    eli: {
      question: "How often do vitamin exposures lead to an emergency room visit, and has that changed over time?",
      recruiter: "Co-authored research published in Clinical Toxicology (NACCT 2026): LLMs classified 91,355 ER case narratives that no team could review by hand, for under $5 a run.",
    },
    what: "Published research with a medical toxicologist: we used two LLMs to read 20 years of emergency department notes and measure how often vitamin exposures send people to the ER.",
    why: "Vitamin exposures are a common reason for poisoning-related ER visits, especially children who get into a bottle. A national database (NEISS) records these visits, but the useful detail sits in short free-text notes, and reviewing about 350,000 new notes a year by hand is not practical.",
    did: [
      "Used two language models to classify emergency room notes.",
      "Tracked changes in ER visits linked to vitamin exposure.",
      "Co-authored a study published in Clinical Toxicology.",
    ],
    lens: ["ds", "aie"],
    metrics: [
      {
        value: "91,355",
        label: "ER case notes read by LLMs",
        source: "Poisoning diagnosis codes identified 91,355 ED visits out of 7,310,449 NEISS records from 2004 to 2023. Every one of their narratives was classified. From the NACCT 2026 poster.",
      },
      {
        value: "599",
        label: "isolated vitamin exposures found",
        source: "599 of the 91,355 visits were confirmed as isolated vitamin exposures after LLM-assisted narrative review. From the NACCT 2026 poster.",
      },
      {
        value: "<5%",
        label: "hospitalized, in most years",
        source: "Hospitalization rates were under 5% in most years, so these exposures are mostly low-acuity. From the NACCT 2026 poster.",
      },
      {
        value: "<$5",
        label: "per complete run of the dataset",
        source: "The entire dataset of 91,355 narratives was processed for under $5.00 per complete API run. From the NACCT 2026 poster.",
      },
    ],
    pipelineTitle: "From 7.3 million records to a finding",
    pipeline: [
      { title: "NEISS, 2004 to 2023", note: "7,310,449 emergency department records from a national sample of about 100 US hospitals" },
      { title: "Poisoning codes", note: "Diagnosis codes narrow it to 91,355 visits, each with a short free-text note" },
      { title: "Two LLMs", note: "Gemini 2.5 Flash Lite reads almost everything. A local Gemma model handles notes the API's safety filter blocks" },
      { title: "Toxicologist review", note: "The prompt was refined on batches of 200, 500 and 1,500 cases, each checked by a medical toxicologist" },
      { title: "Trends", note: "599 isolated vitamin exposures, weighted to national estimates and tested for a trend" },
    ],
    bullets: [
      "The model was told to include only harmless vitamins and to exclude other supplements, iron-containing products, medications and household chemicals.",
      "Each NEISS case carries a statistical weight, so the results are national estimates, not just counts from the sampled hospitals.",
      "Visits declined significantly from 2004 to 2023 (p = 0.0003). OLS, Poisson and negative binomial models all agreed.",
      "Age patterns shifted: infant exposures fell, while visits for children aged 4 and over rose at a steeper rate.",
      "An explainability check on word frequencies confirmed the model keyed on terms like \"multivitamins\" and \"niacin\" and correctly excluded \"iron\" and \"prenatal\".",
      "Topic modeling (LDA) showed one consistent story: young children getting into unsecured bottles at home.",
    ],
    results: [
      "Visits are going down. US emergency department visits for vitamin exposures fell significantly from 2004 to 2023 (p = 0.0003).",
      "Almost nobody is admitted. Hospitalization rates were under 5% in most years, so these are mostly low-risk cases.",
      "It is cheap to run. All 91,355 narratives were processed for under $5 per complete API run.",
      "Experts still matter. A toxicologist's review was needed to make the prompt clinically appropriate.",
    ],
    image: {
      src: "/nacct-poster.jpg",
      alt: "The research poster, number 109, at NACCT 2026",
      caption: "Poster 109 at NACCT 2026. Authors: Federico Giorgi, Anisha Gupta, Adam Blumenberg MD.",
    },
    decisions: [
      {
        choice: "Two LLMs, not one",
        why: "Commercial API safety filters blocked some notes because they describe graphic, unrelated injuries. A local model reads those, so no case is silently dropped.",
      },
      {
        choice: "A toxicologist in the loop",
        why: "The prompt was not trusted until a medical toxicologist had reviewed three growing batches of its output. Expert oversight decides what counts as a harmless vitamin.",
      },
      {
        choice: "Three statistical models for one trend",
        why: "OLS, Poisson and negative binomial regressions were all run. A decline that shows up under each of them is harder to argue with.",
      },
      {
        choice: "Check what the model looked at",
        why: "A word-level explainability analysis confirmed that inclusions and exclusions matched clinical sense, instead of assuming the labels were right.",
      },
    ],
    stack: ["Python", "Gemini 2.5 Flash Lite", "Gemma (Ollama)", "LLMs", "NLP", "OLS / Poisson regression", "LDA", "Explainable AI"],
    links: [
      { label: "Published abstract (Clinical Toxicology)", href: "https://doi.org/10.1080/15563650.2026.2719154" },
      { label: "Code on GitHub", href: "https://github.com/anisha1607/neiss-vitamin-exposure-analysis" },
    ],
  },
  {
    slug: "vllm-int8",
    focus: "Why combining two GPU operations made them slower.",
    kind: "project",
    name: "vLLM INT8 Kernel Study",
    period: "Fall 2026",
    tint: "lav",
    emoji: "🔬",
    eli: {
      question: "Why did combining two GPU operations make them slower, even though they moved less data?",
      answer: "With the data already in cache, moving fewer bytes mattered less. The combined kernel ran more instructions and spent time waiting for threads to catch up.",
      recruiter: "Diagnosed a real performance problem in vLLM, a widely used LLM serving engine, down to the hardware level, then wrote a kernel up to 5.3x faster.",
    },
    team: "Team of four, Columbia High-Performance ML",
    what: "A GPU performance investigation into why a fused kernel in vLLM, an open-source LLM inference engine, runs up to 2x slower than the two kernels it replaces.",
    why: "Quantized (INT8) LLMs run RMSNorm and then quantization in every transformer layer. Fusing the two into one GPU kernel should be faster, but vLLM's fused kernel was reported to be up to 2x slower at prefill sizes, and the open issue did not explain why.",
    did: [
      "Reproduced the slowdown on an NVIDIA L4 and showed it is a cache effect, not a large-input problem",
      "Profiled it with Nsight Compute: the kernel executes 2.3x the instructions, memory traffic is not the cause",
      "Wrote a fused Triton kernel up to 5.3x faster, then showed the end-to-end gain is only a few percent",
    ],
    lens: ["mle"],
    metrics: [
      {
        value: "2.1–2.3×",
        label: "slowdown of the fused kernel, reproduced",
        source: "Time of vLLM's fused CUDA kernel relative to the unfused pair at hidden size 2048 and 1,024 to 2,048 tokens with a warm L2 cache, on an NVIDIA L4. From the project README.",
      },
      {
        value: "5.3×",
        label: "faster: our Triton kernel vs vLLM's fused kernel",
        source: "Best case for the team's fused Triton kernel against vLLM's fused CUDA kernel. It is 1.3 to 2.0x faster than the unfused pair. From the project README.",
      },
      {
        value: "880/880",
        label: "correctness checks passed",
        source: "The Triton kernel passed 880 of 880 correctness checks and 364 of 364 edge-case checks. From the project README.",
      },
      {
        value: "1.7–3.9%",
        label: "estimated end-to-end gain at prefill",
        source: "An Amdahl's Law estimate in vLLM 0.34.0 with Qwen3-1.7B W8A8, where the fusable region is 7.6% of prefill time. The kernel is not yet integrated into vLLM, so this is an estimate. From the project README.",
      },
    ],
    pipelineTitle: "Benchmark, profile, change, re-benchmark",
    pipelineNote: "One change at a time, and kernel numbers are never reported as end-to-end numbers.",
    pipeline: [
      { title: "Reproduce", note: "Benchmark the unfused pair against vLLM's fused kernel on an NVIDIA L4, with warm and cold cache protocols" },
      { title: "Diagnose", note: "Nsight Compute and a roofline analysis: instructions, load width, occupancy and stalls" },
      { title: "Build", note: "A fused Triton kernel in seven configurations, checked against 880 correctness cases" },
      { title: "Bound", note: "Profile vLLM end to end and use Amdahl's Law to bound what fusion can gain" },
    ],
    bullets: [
      "The fused kernel is slow only while its data fits in the GPU's L2 cache. Once the working set passes the L4's 48 MB L2 it becomes faster than the unfused pair, and with a cold cache it is never meaningfully slower.",
      "The cause is execution overhead, not memory traffic. Where it is slow, the fused kernel moves about 35% fewer bytes but executes 2.3x the instructions, uses half-width loads, caps occupancy at 66.7% and stalls at block-wide barriers.",
      "On the roofline, the fused kernel reaches 20 to 31% of the L2 bandwidth where the unfused pair reaches 73 to 93%.",
      "A plain Triton kernel avoids the problem: 1.3 to 2.0x faster than the unfused pair and up to 5.3x faster than vLLM's fused kernel. The tuning the profile suggested made it 5 to 25% slower, so the simple version won.",
      "End to end, INT8 matrix multiplies take 74 to 91% of GPU time, so fusing RMSNorm and quantization can gain only about 1.7 to 3.9% at prefill and 0.7 to 1.4% at decode.",
      "W8A8 quantization itself pays off: 1.30 to 1.34x faster than BF16 at prefill and 1.20 to 1.42x at decode.",
    ],
    decisions: [
      {
        choice: "Profile first, then optimize",
        why: "The original hypothesis was that the kernel was limited by how it moves data. The profile contradicted it, which changed what was worth building.",
      },
      {
        choice: "Report kernel and end-to-end results separately",
        why: "A 2x kernel speedup sounds large. Amdahl's Law shows it is a few percent for a real model, and saying so is more useful than the headline number.",
      },
      {
        choice: "Warm and cold cache measured as two protocols",
        why: "The slowdown only exists with a warm L2. Mixing the two would have hidden the actual cause.",
      },
      {
        choice: "Keep the result that the tuning did not help",
        why: "Fewer warps per row, several rows per program and a persistent grid all made the kernel slower. That is reported as a finding, not left out.",
      },
    ],
    stack: ["CUDA", "Triton", "vLLM", "PyTorch", "Nsight Compute", "Nsight Systems", "INT8 quantization", "Google Cloud"],
    links: [{ label: "Code on GitHub", href: "https://github.com/HPML-PROJECT/HPML-INT8-PROJECT" }],
  },
  {
    slug: "steel-slag",
    focus: "Answers about low-carbon cement, traced back to the research.",
    kind: "project",
    name: "Steel Slag Research Assistant",
    period: "Fall 2026",
    tint: "mint",
    emoji: "🏗️",
    eli: {
      question: "Can a researcher trace an answer about steel slag in cement back to the exact passage, table or figure that supports it?",
      answer: "The assistant indexes all three, attaches citations to its claims and shows the search steps. We also measured how often the evidence made it into the top five results on unseen questions.",
      recruiter: "A sponsored project for a climate company: a research assistant over about 1,000 papers where every answer is cited. Finding the right passage went from 15% to 78% of test questions (62% on unseen ones).",
    },
    team: "Team of five, sponsored by Carbon Negative Solutions",
    what: "A research assistant that answers questions about using steel slag in cement, from about 1,000 scientific papers, with a citation for every claim.",
    why: "Cement causes about 8% of global CO2 emissions, and steel slag could replace part of it. The research on how is spread across thousands of papers, tables and figures that no one has time to read.",
    did: [
      "Finds open-access papers every night, screens them with Gemini and parses text, tables and figures",
      "Extracts every reported value into nine BigQuery tables and builds a search index over 963 papers",
      "Answers questions in a chat app, with a citation and a confidence level for every claim",
    ],
    bullets: [
      "Find: a nightly job searches OpenAlex for open-access steel slag papers, skips ones already collected and uploads new PDFs to a shared folder.",
      "Screen: Gemini judges each paper's relevance from its title, abstract and keywords, and the decision is stored in BigQuery.",
      "Parse: each PDF becomes text, tables and figure crops. Gemini reads the figures (axes, values, XRD phases) and the readings are checked against the text.",
      "Extract: Gemini reads each parsed paper and stores every reported value in nine BigQuery tables. Prompt versions are scored against 50 hand-extracted papers before they are promoted.",
      "Search: every passage, table and figure is embedded. Hybrid search (embeddings plus BM25) picks the 5 most likely papers, then a reranker orders their passages.",
      "Route: a small model reads each question into a structured form, and fixed rules decide whether to look up tables, find similar slags or search the papers.",
      "Answer: a chat app streams the answer with citations, and a Process tab shows how it was found, step by step.",
    ],
    lens: ["ds", "mle", "aie"],
    metrics: [
      {
        value: "963",
        label: "papers parsed and searchable",
        source: "Of 974 approved papers, 963 were parsed into text, tables and figure readings. From docs/retrieval_experiments.md in the project repository.",
      },
      {
        value: "15% → 78%",
        label: "answer found in the top 5 results",
        source: "Share of the 68 tuning questions where a passage containing the answer is in the top 5, from the original search to the final setup. From docs/retrieval_experiments.md.",
      },
      {
        value: "62%",
        label: "on held-out questions",
        source: "The same measure on 32 held-out questions never used for tuning. It is the more honest estimate, and the project target is 85%. From docs/retrieval_experiments.md.",
      },
      {
        value: "90.3%",
        label: "of questions read correctly",
        source: "A small local model (Qwen3-8B, prompt v5) turned 121 of 134 test questions into the right structured form. From the question routing decision record in the repository.",
      },
    ],
    pipelineTitle: "How a question gets answered",
    pipeline: [
      { title: "Read the question", note: "A small model fills in a form: what is asked, which columns, which filters" },
      { title: "Route with code", note: "Fixed rules, not the model, decide which tools run" },
      { title: "Tables first", note: "Look up values extracted from the papers, and find similar slags" },
      { title: "Search the papers", note: "Hybrid search picks 5 papers, a reranker orders their passages" },
      { title: "Answer with citations", note: "Tool results are packaged as cited evidence for the answer model" },
    ],
    decisions: [
      {
        choice: "A small model reads, code routes",
        why: "Small models are unreliable at planning tool calls, and every answer must be traceable. The model only fills in a form, and fixed rules choose the tools.",
      },
      {
        choice: "Report the held-out score, not the best one",
        why: "About 30 setups were compared on the same 68 questions, which flatters the winner. A separate set of 32 questions gave 62% instead of 78%.",
      },
      {
        choice: "Pick the papers first, then rerank",
        why: "A stronger reranker only helped once it was restricted to the top papers. Across the whole corpus it mixed studies up.",
      },
      {
        choice: "Tables before papers",
        why: "Extracted values are queried first. The papers are searched for what tables cannot answer, like mechanisms, phases and recommendations.",
      },
    ],
    stack: ["Python", "RAG", "FAISS", "BM25", "bge reranker", "Gemini", "Qwen3", "BigQuery", "FastAPI", "React"],
    links: [{ label: "Code on GitHub", href: "https://github.com/DivyaK751/Steel-Slag-SLM" }],
  },
  {
    slug: "scriptsim",
    focus: "AI personas explore a site and document where they get stuck.",
    kind: "project",
    name: "ScriptSim",
    period: "Spring 2026",
    tint: "peach",
    emoji: "🧓",
    eli: {
      question: "How can a developer see where different users get stuck?",
      answer: "Each simulated user browses independently. ScriptSim combines their screenshots and actions into a ranked list of issues, including which users were affected and how to reproduce each problem.",
      recruiter: "Four AI personas test a site in parallel and produce ranked issue reports in under 12 minutes for about 3 cents per scan.",
    },
    team: "Team of three",
    what: "An accessibility testing tool where AI agents browse a website as different kinds of people and report where they get stuck.",
    why: "Accessibility scanners check rules, like missing labels or low contrast. A page can pass every rule and still be impossible for a child or an older person to use, and finding that out normally takes a usability study costing thousands of dollars.",
    did: [
      "Four AI personas (a child, an older user, a cautious user, a power user) browse a real site in parallel",
      "Report agents turn what went wrong into ranked, ticket-ready bug reports with screenshots",
      "A full scan runs in under 12 minutes for about $0.03",
    ],
    bullets: [
      "Each persona agent runs a loop: look at the page, decide what a person like that would do next, then click, type or go back in a real Chromium browser through Playwright.",
      "The four personas run at the same time, each in its own isolated browser, already logged in.",
      "Report agents convert the raw action logs into structured bug reports with severity, steps to reproduce and the personas affected.",
      "A synthesis agent removes duplicates, and an eval agent re-ranks the bugs and adds a friction score, time on task and the points of confusion.",
      "A Next.js dashboard shows the agents' reasoning live while the scan runs, with a screenshot for every failure.",
      "On four confirmed scans, including two public sites it had never seen, it found 2 to 4 real issues per scan.",
    ],
    lens: ["mle", "aie"],
    metrics: [
      {
        value: "<12 min",
        label: "per full scan",
        source: "The four confirmed scans in the project README ran in 618 to 708 seconds.",
      },
      {
        value: "~$0.03",
        label: "per scan",
        source: "The four confirmed scans in the project README cost between $0.016 and $0.028 each.",
      },
      {
        value: "4",
        label: "personas in parallel",
        source: "An elderly user (67), a young child (8), a cautious user (45) and a power user (22), each in its own isolated browser.",
      },
    ],
    pipelineTitle: "The scan pipeline",
    pipeline: [
      { title: "Setup", note: "Log in once and capture the session" },
      { title: "Parallel personas", note: "Four agents browse with Playwright in isolated browsers" },
      { title: "Report agents", note: "Turn raw action logs into structured bug reports" },
      { title: "Synthesis", note: "Remove duplicates across personas" },
      { title: "Eval agent", note: "Re-rank the bugs and score friction" },
    ],
    decisions: [
      {
        choice: "Personas over static scanners",
        why: "Tools like axe and Lighthouse check rules. A compliant page can still fail an 8-year-old or a 67-year-old, so the agents test whether a real kind of user can finish a task.",
      },
      {
        choice: "Two models at different price tiers",
        why: "Persona agents browse on Gemini 2.5 Flash-Lite. Report and eval agents use Gemini 2.5 Flash only where structured reasoning matters. That keeps a scan near three cents.",
      },
      {
        choice: "Report agents run one after another",
        why: "Running four report agents right after four parallel personas hit Vertex AI rate limits. Sequential runs cost about 30 extra seconds and keep the cost predictable.",
      },
    ],
    stack: ["Google ADK", "Gemini 2.5 Flash", "Vertex AI", "Playwright", "FastAPI", "Firestore", "Cloud Run", "Next.js"],
    links: [{ label: "Code on GitHub", href: "https://github.com/anisha1607/scriptsim" }],
  },
  {
    slug: "churn-doctor",
    focus: "From a customer churn prediction to a retention plan.",
    kind: "project",
    name: "Churn Doctor",
    period: "Fall 2025",
    tint: "rose",
    emoji: "🩺",
    eli: {
      question: "Once a model flags a customer as likely to leave, can it explain why and suggest what the team should do next?",
      answer: "SHAP identifies the factors behind the score. A separate model reads the tone of complaint text, and a language model drafts a retention plan.",
      recruiter: "An end-to-end churn system: a prediction (0.85 AUC-ROC), an explanation for every score, and an automatically drafted retention plan.",
    },
    team: "Team project",
    what: "A system that predicts which customers will leave, explains why, and drafts a retention plan for each one.",
    why: "Most churn models stop at a risk score. A business also needs to know why a customer is leaving and what to do about it.",
    did: [
      "Predicts which customers will churn with XGBoost, reaching 0.85 AUC-ROC",
      "Explains every prediction with SHAP and reads complaint text with RoBERTa",
      "Drafts a retention plan for each customer and emails a weekly report",
    ],
    bullets: [
      "Feature engineering turns orders, customers and interactions into recency, tenure, order frequency and complaint features.",
      "An XGBoost model scores each customer's churn probability, reaching 0.85 AUC-ROC.",
      "SHAP explains each prediction, so the dashboard shows why a specific customer is at risk.",
      "RoBERTa analyzes the sentiment of complaint text, and Flan-T5 generates personalized retention strategies and powers a chatbot.",
      "A Streamlit dashboard brings it together, and a scheduled job emails a summary report.",
    ],
    lens: ["ds", "mle"],
    metrics: [
      { value: "0.85", label: "AUC-ROC", source: "AUC-ROC of the XGBoost churn model, as reported on my resume." },
    ],
    pipelineTitle: "From raw data to a retention plan",
    pipeline: [
      { title: "Features", note: "Recency, tenure, order frequency, complaint counts" },
      { title: "XGBoost", note: "Churn probability for each customer" },
      { title: "SHAP", note: "Why this customer is at risk" },
      { title: "Text models", note: "RoBERTa reads complaint sentiment, Flan-T5 writes text" },
      { title: "Intervention", note: "Dashboard, insights and emailed reports" },
    ],
    stack: ["XGBoost", "SHAP", "RoBERTa", "Flan-T5", "Streamlit", "Python"],
    links: [{ label: "Code on GitHub", href: "https://github.com/anisha1607/AML-Churn-Doctor" }],
  },
  {
    slug: "urbanspot-ai",
    focus: "Choosing a business location with New York City data.",
    kind: "project",
    name: "UrbanSpot AI",
    period: "Spring 2026",
    tint: "sky",
    emoji: "🗽",
    eli: {
      question: "What if the recommended neighborhood looks promising but the numbers disagree?",
      answer: "A critic checks the recommendation against the underlying analysis. It can send the agents back to reassess a location before it appears in the report.",
      recruiter: "A live multi-agent app that turns NYC open data into a location recommendation, with a critic agent that rejects answers the data does not support.",
    },
    what: "A multi-agent analyst that recommends where in New York City to open a business, using live city data.",
    why: "Choosing where to open a business means weighing competition, demographics, foot traffic and rent across many neighborhoods, using data that sits in separate city, census and transit systems.",
    did: [
      "Five agents plan, collect live NYC, Census and MTA data, analyze it and recommend a location",
      "A critic agent checks each recommendation against the data and can send it back",
      "A Streamlit app with charts and a downloadable PDF report, live on Google Cloud Run",
    ],
    bullets: [
      "A planner agent turns a request like \"where should I open a coffee shop\" into a structured plan.",
      "A data collector pulls live data from NYC Open Data, the US Census and the MTA at run time.",
      "A market analyst agent runs statistical analysis through tool calls.",
      "A hypothesis agent researches specific neighborhoods over several turns before it commits to a recommendation.",
      "A critic agent compares the recommendation with the raw analysis and triggers a redo when the reasoning is weak.",
      "The result is a Streamlit dashboard with Plotly charts and an on-demand PDF report, deployed on Google Cloud Run.",
    ],
    lens: ["ds", "aie"],
    metrics: [
      { value: "5", label: "agents", source: "Planner, data collector, market analyst, hypothesis agent and critic, as described in the project README." },
      { value: "3", label: "live data sources", source: "NYC Open Data, US Census and MTA data, fetched through APIs at run time." },
    ],
    pipelineTitle: "Collect, explore, recommend, critique",
    pipeline: [
      { title: "Planner", note: "Turns the request into a structured plan" },
      { title: "Data collector", note: "NYC Open Data, Census and MTA APIs" },
      { title: "Market analyst", note: "Statistical analysis through tool calls" },
      { title: "Hypothesis agent", note: "Researches specific neighborhoods over several turns" },
      { title: "Critic", note: "Checks the answer against the data and can ask for a redo" },
    ],
    decisions: [
      {
        choice: "A critic agent instead of a single pass",
        why: "A one-shot answer can sound right and still contradict the data. The critic compares the recommendation with the raw analysis and asks for a redo when they disagree.",
      },
      {
        choice: "Plain-English output",
        why: "Z-scores and ridership figures are translated into business language so the result is usable by someone who is not an analyst.",
      },
    ],
    stack: ["Gemini 2.0 Flash", "Google GenAI SDK", "Streamlit", "Plotly", "Cloud Run"],
    links: [
      { label: "Live app", href: "https://urbanspot-ai-263893814921.us-central1.run.app/" },
      { label: "Code on GitHub", href: "https://github.com/anisha1607/UrbanSpot-AI" },
    ],
  },
  {
    slug: "buywise",
    focus: "A product score that respects your priorities and deal breakers.",
    kind: "project",
    name: "BuyWise",
    period: "Spring 2026",
    tint: "butter",
    emoji: "🛒",
    eli: {
      question: "If a product gets great reviews but misses your most important requirement, should it still rank highly?",
      answer: "BuyWise treats a missed deal breaker as a separate penalty. High ratings on less important features cannot simply average the problem away.",
      recruiter: "Review aggregation with an explainable, repeatable score: an LLM reads, a formula decides, and every claim links to its source.",
    },
    what: "A shopping assistant that turns scattered reviews and videos into one personalized score for a product.",
    why: "Before buying something, people read dozens of reviews and watch videos that disagree with each other. An LLM asked \"is this good?\" gives a different answer every time.",
    did: [
      "Three agents collect Amazon reviews, YouTube transcripts and web snippets for a product",
      "A fixed formula turns them into a Fit Score based on your priorities and deal breakers",
      "Every point is explained and every claim links back to its source",
    ],
    bullets: [
      "Three collection agents gather YouTube transcripts, Amazon reviews and web search snippets for a product.",
      "A cleaning agent removes duplicates and normalizes dates, and VADER scores sentiment for each feature (comfort, sound and so on).",
      "Llama 3.3 70B reads the evidence and writes the pros, cons and summary.",
      "The Fit Score is a formula: feature sentiment multiplied by your priority weights, minus 20 points for every failed deal breaker. The same input always gives the same score.",
      "It also reports value for your budget, whether recent reviews are getting better or worse, and whether a newer model exists.",
      "A Next.js dashboard explains how every point was earned, and a CSV export links each claim to its source.",
    ],
    lens: ["ds", "aie"],
    metrics: [
      { value: "3", label: "collection agents", source: "A YouTube transcript agent, an Amazon review scraper and a web search fallback agent, as described in the project README." },
    ],
    pipelineTitle: "From messy reviews to one score",
    pipeline: [
      { title: "Collect", note: "YouTube transcripts, Amazon reviews, web snippets" },
      { title: "Clean", note: "Remove duplicates, normalize dates" },
      { title: "Sentiment", note: "VADER scores each feature" },
      { title: "Synthesis", note: "Llama 3.3 70B reasons over the evidence" },
      { title: "Fit Score", note: "A weighted formula with your priorities and deal breakers" },
    ],
    decisions: [
      {
        choice: "A formula scores, the LLM only reads",
        why: "Asking an LLM whether a product is good gives a different answer each time. Sentiment per feature times your weights is repeatable and can be explained.",
      },
      {
        choice: "Deal breakers are a hard penalty",
        why: "One major flaw can ruin a product for a specific person, so a failed deal breaker costs 20 points instead of being averaged away.",
      },
    ],
    stack: ["FastAPI", "Llama 3.3 70B", "VADER", "Next.js", "TypeScript"],
    links: [{ label: "Code on GitHub", href: "https://github.com/anisha1607/BuyWise-Personalized-Buying-Recommender" }],
  },
  {
    slug: "pace",
    focus: "Helping parents write calmer messages in tense moments.",
    kind: "project",
    name: "PACE",
    period: "Spring 2026",
    tint: "rose",
    emoji: "💬",
    eli: {
      question: "When should a communication assistant help a parent draft a message, and when should it direct them to support instead?",
      answer: "PACE checks for signs of immediate distress before drafting a response. If it detects a crisis, it skips the writing step and offers support resources.",
      recruiter: "An LLM product with safety engineering around it: a guard before the model, a crisis backstop and a 30-case evaluation harness.",
    },
    team: "Team project",
    what: "A chatbot that helps parents turn a tense moment with their teen into a calm message, with safety checks around the LLM.",
    why: "When a parent is upset with their teen, the first message they write often makes things worse. A chatbot that helps has to be safe, because some of these conversations involve a real crisis.",
    did: [
      "Turns a tense situation into a calm, ready-to-send message using Non-Violent Communication",
      "A classifier screens every request first, and crisis signals get support resources instead",
      "Tested with a 30-case eval harness scored by a separate judge model",
    ],
    bullets: [
      "A parent describes a situation in a sentence or two. PACE acknowledges their feelings, infers what the teen needs and writes a de-escalated message they can send.",
      "A BART zero-shot classifier filters unsafe or out-of-scope requests before the LLM sees them: spying, legal advice, medical diagnosis and adversarial prompts are refused.",
      "A distress backstop detects crisis signals such as self-harm or threats, skips coaching and responds with support resources.",
      "A post-check blocks harmful output, and the generator can be any provider (Groq, OpenAI, Anthropic or a local model).",
      "An eval harness runs 30 cases (in-domain, out-of-scope, adversarial and rubric), with rubric scoring by an independent judge model.",
    ],
    lens: ["mle", "aie"],
    metrics: [
      { value: "30", label: "eval test cases", source: "10 in-domain, 5 out-of-scope, 5 adversarial and 10 rubric cases, as described in the project README." },
    ],
    pipelineTitle: "Guard, generate, check",
    pipeline: [
      { title: "BART guard", note: "A zero-shot classifier filters unsafe or out-of-scope requests" },
      { title: "Distress backstop", note: "Crisis signals are routed to support resources" },
      { title: "Generator LLM", note: "Writes the calm, de-escalated message" },
      { title: "Post-check", note: "Blocks harmful output" },
    ],
    stack: ["FastAPI", "BART MNLI", "LLM-as-judge", "Python"],
    links: [{ label: "Code on GitHub", href: "https://github.com/anisha1607/PACE-Parental-Assistance-Communication-Engine" }],
  },
];

export const bySlug = (slug: string) => entries.find((e) => e.slug === slug);
export const jobs = entries.filter((e) => e.kind !== "project");
export const projects = entries.filter((e) => e.kind === "project");

export const tintBg: Record<Tint, string> = {
  lav: "bg-lav",
  peach: "bg-peach",
  mint: "bg-mint",
  butter: "bg-butter",
  sky: "bg-sky",
  rose: "bg-rose",
};
