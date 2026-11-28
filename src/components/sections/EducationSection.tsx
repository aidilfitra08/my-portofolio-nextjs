import { loadPortfolioData } from "@/lib/portfolio";
import type { Education } from "@/lib/portfolio-types";
import EducationCards from "./EducationCards";

export default async function Education() {
  const data = await loadPortfolioData();
  const educationList: Education[] = Array.isArray(data?.education)
    ? data.education
    : data?.education
    ? [data.education]
    : [];

  return <EducationCards educationList={educationList} />;
}
