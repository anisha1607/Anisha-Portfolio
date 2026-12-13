import { Activity, Building2, Cpu, MessagesSquare, ScanEye, Search, ShoppingCart } from "lucide-react";
import { asset } from "@/content/site";
import type { Entry } from "@/content/work";

const symbols: Record<string, typeof Cpu> = {
  "vllm-int8": Cpu,
  "steel-slag": Search,
  scriptsim: ScanEye,
  "churn-doctor": Activity,
  "urbanspot-ai": Building2,
  buywise: ShoppingCart,
  pace: MessagesSquare,
};

export function Mark({ entry, big = false, className = "" }: { entry: Entry; big?: boolean; className?: string }) {
  const box = big ? "h-10 sm:h-16" : "h-12";
  const Icon = symbols[entry.slug] || Cpu;
  if (!entry.logo)
    return (
      <span
        aria-hidden
        className={`grid aspect-square shrink-0 place-items-center rounded-xl bg-card text-acc ${box} ${className}`}
      >
        <Icon size={24} strokeWidth={1.6} />
      </span>
    );
  return (
    <span className={`inline-grid shrink-0 place-items-center rounded-xl bg-white px-3.5 ${box} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(entry.logo)} alt={`${entry.name} logo`} className={`w-auto object-contain ${big ? "h-6 max-w-[85px] sm:h-10 sm:max-w-[125px]" : "h-8 max-w-[110px]"}`} />
    </span>
  );
}
