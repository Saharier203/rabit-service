interface Step {
  num: string;
  title: string;
  description: string;
}

const STEPS: Step[] = [
  { num: "01", title: "Brief", description: "Goals, audience & scope locked in one call." },
  { num: "02", title: "Wireframe", description: "Structure & user journey before pixels." },
  { num: "03", title: "Design", description: "High-fidelity UI you review & approve." },
  { num: "04", title: "Build", description: "Clean code, tested on real devices." },
  { num: "05", title: "Launch", description: "Go live, measure, then optimize." },
];

export function ProcessTimeline() {
  return (
    <section id="process" className="bg-white py-16 md:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <p className="text-sm font-bold tracking-[0.14em] text-electric uppercase">How we work</p>
        <h2 className="mt-2 max-w-[620px] text-[32px] leading-[1.15] font-bold tracking-tight text-coal sm:text-[42px]">
          From brief to launch in <span className="text-electric">5 steps</span>
        </h2>

        <div className="relative mt-14">
          {/* Connecting line (desktop) */}
          <div aria-hidden="true" className="absolute top-7 right-[10%] left-[10%] hidden border-t-2 border-dashed border-electric/25 lg:block" />

          <ol className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
            {STEPS.map((step) => (
              <li key={step.num} className="group relative text-center lg:text-left">
                <span
                  className={`relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-full border-2 text-base font-bold transition-all duration-300 group-hover:-translate-y-1 lg:mx-0 ${
                    step.num === "05"
                      ? "border-electric bg-electric text-white shadow-[0_10px_24px_rgba(124,0,255,0.35)]"
                      : "border-[#E5E7EB] bg-white text-electric group-hover:border-electric"
                  }`}
                >
                  {step.num}
                </span>
                <h3 className="mt-4 text-lg font-bold text-coal">{step.title}</h3>
                <p className="mx-auto mt-1.5 max-w-[220px] text-sm leading-6 text-coal/60 lg:mx-0">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
