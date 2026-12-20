"use client";

import type { demos } from "@/content/demos";
import { BuyWiseDemo } from "./BuyWiseDemo";
import { CityDemo } from "./CityDemo";
import { TicketDemo } from "./TicketDemo";
import "./demos.css";

export function ProjectDemo({ slug }: { slug: typeof demos[number]["slug"] }) {
  if (slug === "urbanspot-ai") return <CityDemo />;
  if (slug === "scriptsim") return <TicketDemo />;
  return <BuyWiseDemo />;
}
