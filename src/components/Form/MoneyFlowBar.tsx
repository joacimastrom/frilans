import { addThousandSeparator } from "@/lib/helpers";

type Props = {
  resultBeforeSalary: number;
  salaryInHand: number;
  dividend: number;
  taxes: number;
  pension: number;
  retained: number;
};

const MoneyFlowBar = ({
  resultBeforeSalary,
  salaryInHand,
  dividend,
  taxes,
  pension,
  retained,
}: Props) => {
  const segments = [
    {
      label: "Lön i handen",
      value: salaryInHand,
      barClass: "bg-primary text-primary-foreground",
      swatchClass: "bg-primary",
    },
    {
      label: "Utdelning",
      value: dividend,
      barClass: "bg-accent text-ink",
      swatchClass: "bg-accent",
    },
    {
      label: "Skatter & avgifter",
      value: taxes,
      barClass: "bg-flow-tax text-ink",
      swatchClass: "bg-flow-tax",
    },
    {
      label: "Pension",
      value: pension,
      barClass: "bg-flow-pension text-ink",
      swatchClass: "bg-flow-pension",
    },
    {
      label: "Kvar i bolaget",
      value: retained,
      barClass: "bg-flow-retained text-ink",
      swatchClass: "bg-flow-retained",
    },
  ];

  const visibleSegments = segments.filter(({ value }) => value > 0);
  const total = visibleSegments.reduce((sum, { value }) => sum + value, 0);

  if (resultBeforeSalary <= 0 || total <= 0) return null;

  return (
    <div className="mt-10 border-t border-border pt-8">
      <h3 className="mb-1.5 text-[19px] font-bold">Vart tar pengarna vägen?</h3>
      <p className="mb-[18px] text-sm text-muted">
        Ditt resultat före lön, {addThousandSeparator(resultBeforeSalary)} kr,
        fördelas så här.
      </p>
      <div className="flex h-[52px] overflow-hidden rounded-[14px]">
        {visibleSegments.map(({ label, value, barClass }) => {
          const width = (value / total) * 100;
          return (
            <div
              key={label}
              style={{ width: `${width}%` }}
              className={`grid place-items-center transition-all duration-200 ${barClass}`}
            >
              {width >= 12 && (
                <span className="hidden overflow-hidden whitespace-nowrap px-1 text-[13px] font-bold sm:inline-block">
                  {label}
                </span>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-[26px] gap-y-1.5 text-[13px] text-secondary-foreground">
        {visibleSegments.map(({ label, value, swatchClass }) => (
          <span key={label}>
            <span
              className={`mr-1.5 inline-block h-[9px] w-[9px] rounded-[3px] ${swatchClass}`}
            />
            {label} {addThousandSeparator(value)} kr
          </span>
        ))}
      </div>
    </div>
  );
};

export default MoneyFlowBar;
