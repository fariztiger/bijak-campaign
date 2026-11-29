"use client";
import { SectionHead } from "@/components/common/ui";
import { useT } from "@/lib/i18n";
import { LearningCycle, Roadmap } from "./Roadmap";
import { FeaturedRow } from "./Sections";

export function FeaturedMathSection() {
  const t = useT();
  return <FeaturedRow bg="bg-gradient-to-b from-[#fff4d6] to-cream" eyebrow="BIJAK Math" title={t("Featured Mathematics publications", "Penerbitan Matematik pilihan")} slugs={["math-standard-1", "math-standard-5", "math-form-1", "math-form-3"]} to="/shop?stream=math" />;
}
export function FeaturedScienceSection() {
  const t = useT();
  return <FeaturedRow bg="bg-gradient-to-b from-[#dcfce7] to-cream" eyebrow="BIJAK Sains" title={t("Featured Science publications", "Penerbitan Sains pilihan")} slugs={["sains-standard-1", "sains-standard-4", "sains-form-2", "sains-form-4"]} to="/shop?stream=sains" />;
}
export function RoadmapSection() {
  const t = useT();
  return (
    <section className="section-pad container-x" id="roadmap">
      <SectionHead eyebrow={t("The BIJAK Generational Blueprint", "Pelan Induk Generasi BIJAK")} title={t("From curiosity to innovation: four phases of intellectual growth", "Dari rasa ingin tahu kepada inovasi: empat fasa pertumbuhan intelek")} sub={t("Choose a phase to explore its focus, examples and collections.", "Pilih satu fasa untuk meneroka fokus, contoh dan koleksinya.")} />
      <Roadmap />
    </section>
  );
}
export function LearningCycleSection() {
  const t = useT();
  return (
    <section className="on-dark section-pad bg-gradient-to-br from-[#150b52] to-[#3b1aa8] text-white" id="cycle">
      <div className="container-x">
        <SectionHead dark eyebrow={t("The BIJAK Six-Step Learning Cycle", "Kitaran Pembelajaran Enam Langkah BIJAK")} title={t("Explore. Visualize. Understand. Practice. Apply. Create.", "Teroka. Visualkan. Fahami. Latih. Aplikasi. Cipta.")} sub={t("Learn the concept. Understand the connection. Apply it to life.", "Pelajari konsep. Fahami hubungan. Aplikasikan dalam hidup.")} />
        <LearningCycle dark />
      </div>
    </section>
  );
}
