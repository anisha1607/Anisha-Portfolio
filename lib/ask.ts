// A small retrieval engine that runs in the browser: BM25 over everything written on this site.
// No model and no network. It can only quote what is here, with a link to where it came from.
import { achievements, education, site, skills } from "@/content/site";
import { entries } from "@/content/work";

export type Doc = { text: string; from: string; href: string; tokens: string[]; boost: number };
export type Hit = { doc: Doc; score: number; matched: string[] };

const stop = new Set(
  "a an and are as at be but by did do does for from has have her how i in is it its me my of on or she that the their there this to was what when where which who why will with you your about any can tell show give know much many used use using work worked working experience anisha gupta".split(" "),
);

// query word -> words that should count as the same thing
const synonyms: Record<string, string[]> = {
  llm: ["llms", "genai", "generative", "gemini", "llama"],
  evaluate: ["evaluation", "judge", "jury", "eval"],
  build: ["built", "engineered", "developed"],
  built: ["build", "engineered", "developed"],
  research: ["nacct", "accepted", "study"],
  email: ["contact"],
  platform: ["aws", "azure", "databricks"],
  genai: ["generative", "llm"],
  eval: ["evaluation", "judge", "jury", "evaluate"],
  evaluation: ["judge", "jury", "eval"],
  agent: ["agents", "agentic", "multi-agent"],
  rag: ["retrieval", "retrieval-augmented", "reranker", "search"],
  retrieval: ["rag", "search", "reranker"],
  aws: ["amazon", "bedrock", "cloudwatch"],
  cloud: ["aws", "azure", "gcp", "databricks"],
  ml: ["machine", "xgboost", "model"],
  school: ["education", "university", "degree", "columbia"],
  study: ["education", "degree", "coursework"],
  degree: ["education", "master", "bachelor"],
  grade: ["gpa"],
  award: ["achievement", "winner", "runner-up", "scholarship"],
  prize: ["achievement", "winner", "runner-up"],
  contact: ["email", "linkedin"],
  reach: ["email", "contact"],
  hire: ["roles", "open", "looking"],
  job: ["roles", "role"],
  graduate: ["graduating", "december", "degree"],
  paper: ["research", "nacct", "accepted"],
  publication: ["research", "nacct", "accepted"],
  health: ["medical", "emergency", "hospitalization"],
  memory: ["personalization", "preferences"],
  monitoring: ["cloudwatch", "alarms", "dashboard"],
  explainable: ["shap", "interpretable"],
  opensource: ["open-source", "superagi", "pull"],
  consulting: ["case", "strategy"],
  located: ["location", "york", "based"],
};

const stem = (w: string) =>
  w.length > 4 ? w.replace(/(ations?|ates?|ating|ated)$/, "at").replace(/(ing|ed|es|s)$/, "") : w;

export function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9][a-z0-9+#./%-]*[a-z0-9+#%]|[a-z0-9]/g) ?? []).filter((w) => !stop.has(w)).map(stem);
}

function build(): Doc[] {
  // boost: summaries and site facts rank above tool lists and pipeline steps; extra: unseen words that help matching
  const docs: (Omit<Doc, "tokens" | "boost"> & { boost?: number; extra?: string })[] = [];
  for (const e of entries) {
    const from = e.kind === "project" ? e.name : `${e.name}, ${e.role}`;
    const href = `/work/${e.slug}/`;
    const extra = e.kind === "research" ? "research study paper publication" : e.kind === "project" ? "project" : "job company";
    const add = (text: string, boost = 1) => docs.push({ text, from, href, boost, extra });
    add(`${e.what} (${e.period}${e.place ? `, ${e.place}` : ""})`, 1.5);
    e.did.forEach((d) => add(d, 1.4));
    [...(e.bullets ?? []), ...(e.results ?? [])].forEach((b) => add(b));
    e.parts?.forEach((p) => add(`${p.title.replace(/^\d\. /, "")}: ${p.body}`));
    e.pipeline?.forEach((p) => add(`${p.title}: ${p.note}`, 0.8));
    e.decisions?.forEach((d) => add(`${d.choice}. ${d.why}`));
    e.hard?.forEach((h) => add(`${h.title}: ${h.body}`));
    e.metrics.forEach((m) => add(`${m.value} ${m.label}. ${m.source}`));
    add(`Tools used: ${e.stack.join(", ")}.`, 0.7);
  }
  for (const s of education)
    docs.push({
      text: `Education: ${s.degree} at ${s.school}, ${s.place}, ${s.period}. GPA ${s.gpa}. Coursework: ${s.coursework.join(", ")}.`,
      from: "Education",
      href: "/education/",
      boost: 1.4,
    });
  for (const a of achievements)
    docs.push({ text: `Achievement: ${a.badge}, ${a.title}. ${a.note} ${a.detail?.join(" ") ?? ""}`, from: "Achievements", href: "/skills/#awards", boost: 1.4 });
  for (const g of skills) docs.push({ text: `Skills, ${g.group}: ${g.items.map((i) => i.name).join(", ")}.`, from: "Skills", href: "/skills/", boost: 0.8 });
  docs.push({ text: `Contact: email ${site.email}. LinkedIn and GitHub links are at the bottom of every page.`, from: "Contact", href: "/about/" });
  docs.push({ text: `${site.openTo}. Based in ${site.location}. Graduating from Columbia in December 2026.`, from: "Availability", href: "/about/" });
  return docs.map(({ extra, ...d }) => ({
    ...d,
    boost: d.boost ?? (d.href === "/about/" ? 1.4 : 1),
    tokens: tokenize(`${d.text} ${d.from} ${extra ?? ""}`),
  }));
}

export const corpus = build();

const avgLen = corpus.reduce((n, d) => n + d.tokens.length, 0) / corpus.length;
const df = new Map<string, number>();
for (const d of corpus) for (const t of new Set(d.tokens)) df.set(t, (df.get(t) ?? 0) + 1);

/** The query's own terms plus their synonyms (synonyms count for less). */
export function expand(query: string): { term: string; weight: number }[] {
  const out = new Map<string, number>();
  for (const t of tokenize(query)) {
    out.set(t, 1);
    for (const s of synonyms[t] ?? []) for (const x of tokenize(s)) if (!out.has(x)) out.set(x, 0.5);
  }
  return [...out].map(([term, weight]) => ({ term, weight }));
}

// words that name one job or project, so "at Amazon" favours the Amazon page over a passing mention elsewhere
const generic = new Set(tokenize("research assistant ai doctor medical center university data scientist intern engineer associate software nlp"));
const names = entries.map((e) => ({
  href: `/work/${e.slug}/`,
  words: tokenize(`${e.name} ${e.slug.replace(/-/g, " ")}`).filter((w) => !generic.has(w)),
}));

export function search(query: string, limit = 5): Hit[] {
  const terms = expand(query);
  const asked = new Set(tokenize(query));
  const named = new Set(names.filter((n) => n.words.some((w) => asked.has(w))).map((n) => n.href));
  const hits: Hit[] = [];
  for (const doc of corpus) {
    let score = 0;
    const matched: string[] = [];
    for (const { term, weight } of terms) {
      const tf = doc.tokens.filter((t) => t === term).length;
      if (!tf) continue;
      const idf = Math.log(1 + (corpus.length - (df.get(term) ?? 0) + 0.5) / ((df.get(term) ?? 0) + 0.5));
      score += weight * idf * ((tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * (doc.tokens.length / avgLen))));
      matched.push(term);
    }
    score *= doc.boost * (named.has(doc.href) ? 2.5 : 1);
    if (score > 0) hits.push({ doc, score, matched });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
