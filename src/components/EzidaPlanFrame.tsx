import { ezidaPlan } from "@/data/ezidaPlan";
import { heroDetails } from "@/data/hero";

// De salonpagina's tonen het gegenereerde basispakket. De proefperiode staat bij de eigen aanvraag.
export default function EzidaPlanFrame() {
  const { marker, name, price, period, included } = ezidaPlan;
  return (
    <section data-ezida-plan={marker} id="pakket" className="py-12 px-4 scroll-mt-20">
      <div className="max-w-4xl mx-auto rounded-3xl border border-gray-200 dark:border-[var(--card-border)] bg-white dark:bg-[var(--card-background)] p-6 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wide mb-2">{name}</p>
        <h2 className="text-2xl md:text-3xl font-bold mb-3">{`Wat je krijgt voor €${price} ${period}`}</h2>
        <p className="mb-5">Je salonwebsite met chatbot. {heroDetails.phoneOffer}</p>
        <ul className="space-y-2">
          {included.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden="true">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
