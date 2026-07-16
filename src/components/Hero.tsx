import { addThousandSeparator } from "@/lib/helpers";

type Props = {
  salaryAfterTax: number;
  dividendAfterTax: number;
  totalInHand: number;
  referenceSalary: number;
  isOptimized: boolean;
  onOptimize: () => void;
};

const Hero = ({
  salaryAfterTax,
  dividendAfterTax,
  totalInHand,
  referenceSalary,
  isOptimized,
  onOptimize,
}: Props) => {
  const salaryShare =
    totalInHand > 0 ? Math.round((salaryAfterTax / totalInHand) * 100) : 0;

  return (
    <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-12 px-5 pb-12 pt-10 sm:px-12 sm:pt-14 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <div className="inline-block rounded-pill bg-primary-tint px-3 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.06em] text-primary">
          För dig med eget AB
        </div>
        <h1 className="mt-[18px] text-4xl font-extrabold leading-[1.08] tracking-[-0.01em] [text-wrap:pretty] sm:text-[46px]">
          Vad får du egentligen ut av ditt arvode?
        </h1>
        <p className="mt-4 max-w-[44ch] text-lg leading-[1.55] text-secondary-foreground">
          Fyll i timpris, semester och kostnader — vi räknar ut den smartaste
          mixen av lön och utdelning åt dig.
        </p>
        <div className="mt-[26px] flex flex-wrap gap-3">
          <a
            href="#calculator"
            className="rounded-[14px] bg-primary px-[26px] py-3.5 text-base font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Räkna på din ekonomi
          </a>
          <a
            href="#how-it-works"
            className="rounded-[14px] border-[1.5px] border-border-dashed px-[26px] py-3.5 text-base font-semibold text-secondary-foreground transition-colors hover:border-border-strong hover:bg-surface"
          >
            Så görs beräkningen
          </a>
        </div>
      </div>
      <div className="rounded-lg-plus border border-border bg-surface p-[26px] pb-7 shadow-float sm:px-7">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] font-bold uppercase tracking-[0.05em] text-muted">
            Din optimala inkomst
          </span>
          {isOptimized ? (
            <span className="rounded-pill bg-primary-tint px-2.5 py-1 text-xs font-semibold text-primary">
              Optimerad ✓
            </span>
          ) : (
            <button
              type="button"
              onClick={onOptimize}
              className="rounded-pill bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              Optimera inkomst
            </button>
          )}
        </div>
        <div className="mt-2.5 text-[44px] font-extrabold leading-tight tracking-[-0.02em]">
          {addThousandSeparator(totalInHand)}{" "}
          <span className="text-xl font-semibold text-muted">
            kr/mån i handen
          </span>
        </div>
        <div className="mt-[18px] flex h-3.5 overflow-hidden rounded-[7px] bg-track">
          <div
            className="bg-primary transition-all duration-200"
            style={{ width: `${salaryShare}%` }}
          />
          <div
            className="bg-accent transition-all duration-200"
            style={{ width: `${100 - salaryShare}%` }}
          />
        </div>
        <div className="mt-2.5 flex justify-between text-[13.5px] text-secondary-foreground">
          <span>
            <span className="mr-1.5 inline-block h-[9px] w-[9px] rounded-[3px] bg-primary" />
            Lön {addThousandSeparator(salaryAfterTax)} kr
          </span>
          <span>
            <span className="mr-1.5 inline-block h-[9px] w-[9px] rounded-[3px] bg-accent" />
            Utdelning {addThousandSeparator(dividendAfterTax)} kr
          </span>
        </div>
        <div className="mt-[18px] flex justify-between border-t border-dashed border-border pt-3.5 text-sm">
          <span className="text-muted">Motsvarande lön som anställd</span>
          <span className="font-bold">
            {addThousandSeparator(referenceSalary)} kr/mån
          </span>
        </div>
      </div>
    </div>
  );
};

export default Hero;
