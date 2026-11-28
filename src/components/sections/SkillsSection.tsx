import { loadPortfolioData } from "@/lib/portfolio";
import type { Skill } from "@/lib/portfolio-types";
import SkillCards from "./SkillCards";

export default async function Skill() {
  const data = await loadPortfolioData();
  const skills: Skill[] = data?.skills || [];

  return <SkillCards skills={skills} />;
}
