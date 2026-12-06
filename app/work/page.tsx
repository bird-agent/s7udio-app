import { CaseCard } from "@/components/CaseCard";
import { getCases, getSite } from "@/lib/content";

export const metadata = {
  title: getSite().work.metaTitle,
};

export default function WorkPage() {
  const cases = getCases();
  return (
    <div className="pt-[60px] md:pt-24 px-2 md:px-3 pb-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">
        {cases.map((c, i) => (
          <CaseCard key={c.slug} item={c} priority={i < 2} />
        ))}
      </div>
    </div>
  );
}
