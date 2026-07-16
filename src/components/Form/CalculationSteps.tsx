const CalculationSteps = () => {
  const steps = [
    {
      title: "Beräkna intäkter",
      description: "Timpris × Beläggningsgrad × 249 arbetsdagar.",
    },
    {
      title: "Dra av semester och pension",
      description: "Minskad intäkt baserat på valt antal semesterdagar.",
    },
    {
      title: "Dra av övriga kostnader",
      description: "Alla extra kostnader som påverkar resultatet.",
    },
    {
      title: "Beräkna lönekostnad",
      description: "Lön × Arbetsgivaravgift + Pensionskostnad dras av.",
    },
    {
      title: "Företagsskatt",
      description: "20,6% bolagsskatt dras av från vinsten.",
    },
    {
      title: "Dra av max utdelning",
      description: "Kvarvarande vinst efter utdelning.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="mx-auto w-full max-w-[1240px] px-5 pb-14 sm:px-12"
    >
      <div className="rounded-xl border border-border bg-surface p-6 sm:p-10">
        <h2 className="text-[26px] font-extrabold">Så görs beräkningen</h2>
        <p className="mt-1.5 max-w-[60ch] text-[15px] leading-[1.55] text-secondary-foreground">
          Vi går igenom varje steg för att ge dig en tydlig översikt över dina
          inkomster och skatter.
        </p>
        <div className="mt-8 grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-lg border border-border bg-surface-subtle p-5"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-7 w-7 shrink-0 place-items-center rounded-pill bg-primary-tint text-sm font-bold text-primary">
                  {index + 1}
                </div>
                <h3 className="text-base font-bold">{step.title}</h3>
              </div>
              <p className="mt-2.5 text-sm leading-[1.55] text-muted">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CalculationSteps;
