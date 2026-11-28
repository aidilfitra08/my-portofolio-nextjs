import { loadPortfolioData } from "@/lib/portfolio";
import type { Experience } from "@/lib/portfolio-types";
import ExperienceCards from "./ExperienceCards";

export default async function Experience() {
  const data = await loadPortfolioData();
  const experiences: Experience[] = data?.experience || [];

  return <ExperienceCards experiences={experiences} />;
}
