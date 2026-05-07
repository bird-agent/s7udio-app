import { CaseCard } from "@/components/CaseCard";
import { cases } from "@/data/cases";

export const metadata = {
  title: "Method — S7UDIO",
};

export default function WorkPage() {
  return (
    // Grid edge-to-edge, padding mínimo só pra não colar nas bordas
    // Top padding suficiente pra nav pill flutuante não cobrir
    <div className="pt-24 px-2 md:px-3 pb-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">
        {cases.map((c, i) => (
          <CaseCard key={c.slug} item={c} priority={i < 2} />
        ))}
      </div>
    </div>
  );
}
