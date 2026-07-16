import { addThousandSeparator } from "@/lib/helpers";

const Overline = ({ children }: { children: React.ReactNode }) => (
  <span className="text-[12.5px] font-bold uppercase tracking-[0.05em] text-muted">
    {children}
  </span>
);

type IncomeCardProps = {
  salaryAfterTax: number;
  dividendAfterTax: number;
  totalInHand: number;
};

export const IncomeCard = ({
  salaryAfterTax,
  dividendAfterTax,
  totalInHand,
}: IncomeCardProps) => (
  <div className="rounded-lg bg-primary px-[26px] py-6 text-primary-foreground">
    <span className="text-[12.5px] font-bold uppercase tracking-[0.05em] text-primary-on-label">
      Din inkomst
    </span>
    <div className="mt-3.5 flex flex-col gap-[9px] text-[14.5px]">
      <div className="flex justify-between gap-2">
        <span className="text-primary-on-muted">Lön efter skatt</span>
        <span className="font-bold">
          {addThousandSeparator(salaryAfterTax)} kr/mån
        </span>
      </div>
      <div className="flex justify-between gap-2">
        <span className="text-primary-on-muted">Utdelning efter skatt</span>
        <span className="font-bold">
          {addThousandSeparator(dividendAfterTax)} kr/mån
        </span>
      </div>
      <div className="flex justify-between gap-2 border-t border-white/[0.18] pt-2.5 text-base">
        <span className="font-semibold">I handen totalt</span>
        <span className="font-extrabold">
          {addThousandSeparator(totalInHand)} kr/mån
        </span>
      </div>
    </div>
  </div>
);

type TaxesCardProps = {
  employerFee: number;
  incomeTax: number;
  resultTax: number;
  dividendTax: number;
  totalTax: number;
  taxPercentage: number;
};

export const TaxesCard = ({
  employerFee,
  incomeTax,
  resultTax,
  dividendTax,
  totalTax,
  taxPercentage,
}: TaxesCardProps) => {
  const rows = [
    { label: "Arbetsgivaravgift", value: employerFee },
    { label: "Inkomstskatt", value: incomeTax },
    { label: "Bolagsskatt", value: resultTax },
    { label: "Utdelningsskatt", value: dividendTax },
  ];

  return (
    <div className="rounded-lg border border-border bg-surface-subtle px-[26px] py-[22px]">
      <div className="flex items-center justify-between gap-2">
        <Overline>Skatter &amp; avgifter</Overline>
        <span className="text-xs font-bold text-warning">
          {taxPercentage.toFixed(1).replace(".", ",")} % totalt
        </span>
      </div>
      <div className="mt-[13px] flex flex-col gap-2 text-sm">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-2">
            <span className="text-muted">{label}</span>
            <span className="font-semibold">
              {addThousandSeparator(value)} kr
            </span>
          </div>
        ))}
        <div className="flex justify-between gap-2 border-t border-dashed border-border pt-[9px]">
          <span className="font-semibold">Totalt per år</span>
          <span className="font-extrabold">
            {addThousandSeparator(totalTax)} kr
          </span>
        </div>
      </div>
    </div>
  );
};

export const RetainedCard = ({ value }: { value: number }) => (
  <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface-subtle px-[26px] py-5">
    <div>
      <Overline>Kvar i bolaget</Overline>
      <div className="mt-[3px] text-[12.5px] text-faint">
        Balanserad vinst efter utdelning
      </div>
    </div>
    <div className="text-[22px] font-extrabold">
      {addThousandSeparator(value)} kr
    </div>
  </div>
);
