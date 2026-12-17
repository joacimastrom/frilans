import {
  DIVIDEND_TAX,
  EMPLOYER_TAX,
  RESULT_TAX,
  TAX_LIMIT,
} from "@/lib/constants";
import {
  addThousandSeparator,
  getIncomeTax,
  getMaxSalary,
  getRevenueData,
  getSalaryData,
  getTaxBracket,
  getTaxData,
} from "@/lib/helpers";
import { FinancialPost } from "@/lib/types";
import { useEffect, useMemo, useState } from "react";
import Hero from "../Hero";
import { Slider } from "../ui/slider";
import CostsList from "./CostsList";
import IncomeCurveCard, { NetIncomePoint } from "./charts/IncomeCurveCard";
import MoneyFlowBar from "./MoneyFlowBar";
import NumberField from "./NumberField";
import { IncomeCard, RetainedCard, TaxesCard } from "./ResultCards";
import StepSection from "./StepSection";

export type Benefits = {
  salary: number;
  vacation: number;
  pension: number;
};
export type Revenue = {
  hourlyRate: number;
  scope: number;
};

type FormData = {
  revenue: Revenue;
  benefits: Benefits;
  costs: FinancialPost[];
};

const initialState: FormData = {
  revenue: {
    hourlyRate: 1000,
    scope: 100,
  },
  benefits: {
    salary: 45000,
    vacation: 25,
    pension: 10,
  },
  costs: [
    {
      id: 1738783675953,
      description: "Telefon",
      amount: 450,
      period: "monthly",
    },
    {
      id: 1738783727097,
      description: "Bil",
      amount: 2500,
      period: "monthly",
    },
    {
      id: 1738783731573,
      description: "Försäkring",
      amount: 5000,
      period: "yearly",
    },
    {
      id: 1738783731574,
      description: "Övrigt",
      amount: 30000,
      period: "yearly",
    },
  ],
};

const Form = () => {
  const savedData = localStorage.getItem("formData");
  const jsonData = savedData && JSON.parse(savedData);
  const [formData, setFormData] = useState<FormData>(jsonData || initialState);

  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(formData));
  }, [formData]);

  const { revenue, benefits, costs } = formData;

  const {
    totalRevenue,
    lostRevenue,
    totalAdditionalCosts,
    resultBeforeSalary,
  } = getRevenueData(revenue, benefits, costs);

  const maxSalary = getMaxSalary(resultBeforeSalary, benefits.pension);

  // Clamp the salary for calculations without modifying the user's selected value
  const effectiveSalary = Math.min(Math.max(0, benefits.salary), maxSalary);

  const { incomeChartData, netIncomeChartData } = useMemo(() => {
    const incomeChartData = [];
    const netIncomeChartData: NetIncomePoint[] = [];
    let currentIncomeTaxData = getIncomeTax(0);

    for (let i = 0; i <= maxSalary; i++) {
      const salaryObj = getSalaryData(i, resultBeforeSalary, benefits.pension);
      incomeChartData.push(salaryObj);
      if (i > currentIncomeTaxData?.maxSalary) {
        currentIncomeTaxData = getIncomeTax(i);
      }
      const taxObj = getTaxData(
        i,
        salaryObj.maxDividend,
        salaryObj.resultAfterSalary,
        currentIncomeTaxData
      );
      netIncomeChartData.push({
        salary: i,
        netMonthly:
          i -
          taxObj.monthlyIncomeTax +
          (salaryObj.maxDividend - taxObj.dividendTax) / 12,
      });
    }

    return {
      incomeChartData,
      netIncomeChartData,
    };
  }, [resultBeforeSalary, maxSalary, benefits.pension]);

  // Salary that maximizes the monthly net income ("optimal punkt")
  const optimum = useMemo(
    () =>
      netIncomeChartData.reduce(
        (acc, curr) => (curr.netMonthly > acc.netMonthly ? curr : acc),
        netIncomeChartData[0]
      ),
    [netIncomeChartData]
  );

  const curveData = useMemo(() => {
    const sampled = netIncomeChartData.filter(
      ({ salary }) => salary % 500 === 0
    );
    const last = netIncomeChartData[netIncomeChartData.length - 1];
    if (last && sampled[sampled.length - 1] !== last) sampled.push(last);
    return sampled;
  }, [netIncomeChartData]);

  const { maxDividend, balancedResult } = incomeChartData.find(
    ({ salary }) => salary === effectiveSalary
  ) || { maxDividend: 0, balancedResult: 0 };

  // Tax calculations
  const totalSalary = effectiveSalary * 12;
  const employerFee = totalSalary * EMPLOYER_TAX;
  const totalSalaryCost =
    totalSalary * (1 + benefits.pension / 100) + employerFee;

  const resultBeforeTax = resultBeforeSalary - totalSalaryCost;
  const resultTax = resultBeforeTax * RESULT_TAX;

  // Dividend calculations
  const dividendTax = maxDividend * DIVIDEND_TAX;

  // Income calculations
  const { monthlyIncomeTax, yearlyIncomeTax } = getIncomeTax(effectiveSalary);

  const salaryAfterTax = effectiveSalary - monthlyIncomeTax;
  const dividendAfterTax = maxDividend - dividendTax;
  const dividendAfterTaxMonthly = dividendAfterTax / 12;
  const totalInHand = salaryAfterTax + dividendAfterTaxMonthly;

  const { referenceSalary } = getTaxBracket(totalInHand);

  const totalTax = employerFee + yearlyIncomeTax + resultTax + dividendTax;
  const taxPercentage =
    resultBeforeSalary > 0 ? (totalTax / resultBeforeSalary) * 100 : 0;

  const pensionMonthly = (effectiveSalary * benefits.pension) / 100;
  const pensionYearly = pensionMonthly * 12;

  const isOptimized = !optimum || totalInHand >= optimum.netMonthly * 0.995;

  const setSalary = (salary: number) =>
    setFormData({
      ...formData,
      benefits: {
        ...benefits,
        salary,
      },
    });

  return (
    <>
      <Hero
        salaryAfterTax={salaryAfterTax}
        dividendAfterTax={dividendAfterTaxMonthly}
        totalInHand={totalInHand}
        referenceSalary={referenceSalary}
        isOptimized={isOptimized}
        onOptimize={() => optimum && setSalary(optimum.salary)}
      />
      <section
        id="calculator"
        className="mx-auto w-full max-w-[1240px] px-5 pb-12 sm:px-12"
      >
        <div className="rounded-xl border border-border bg-surface p-6 sm:p-10 sm:pb-11">
          <div className="grid grid-cols-1 gap-11 lg:grid-cols-[1fr_400px]">
            <div className="flex flex-col gap-8">
              <StepSection step={1} title="Ditt uppdrag">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <NumberField
                    id="hourly-rate"
                    label="Timpris"
                    suffix="kr/tim"
                    value={revenue.hourlyRate}
                    min={0}
                    onChange={(hourlyRate) =>
                      setFormData({
                        ...formData,
                        revenue: { ...revenue, hourlyRate },
                      })
                    }
                  />
                  <NumberField
                    id="scope"
                    label="Omfattning"
                    suffix="%"
                    value={revenue.scope}
                    min={0}
                    max={150}
                    onChange={(scope) =>
                      setFormData({
                        ...formData,
                        revenue: { ...revenue, scope },
                      })
                    }
                  />
                </div>
                <div className="mt-2.5 inline-block rounded-sm bg-success-bg px-3.5 py-[9px] text-[13.5px] text-success-text">
                  = <b>{addThousandSeparator(totalRevenue)} kr</b> i intäkter
                  per år (249 arbetsdagar
                  {benefits.vacation > 0 &&
                    `, varav ${benefits.vacation} semesterdagar dras av`}
                  )
                </div>
              </StepSection>

              <StepSection step={2} title="Lön, semester & pension">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="salary"
                    className="text-[13px] font-semibold text-muted"
                  >
                    Månadslön
                  </label>
                  <button
                    type="button"
                    disabled={maxSalary * 12 < TAX_LIMIT}
                    onClick={() => setSalary(Math.round(TAX_LIMIT / 12))}
                    className="rounded-pill border border-primary-on-muted px-2.5 py-[3px] text-[12.5px] font-semibold text-primary transition-colors hover:bg-primary-tint disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent"
                  >
                    Skiktgränsen · {addThousandSeparator(TAX_LIMIT / 12)} kr
                  </button>
                </div>
                <div className="mt-1.5 flex items-baseline gap-1.5">
                  <input
                    id="salary"
                    type="number"
                    min={0}
                    max={maxSalary}
                    value={effectiveSalary.toString()}
                    onChange={(e) => setSalary(Number(e.target.value))}
                    style={{
                      width: `calc(${Math.max(
                        effectiveSalary.toString().length,
                        1
                      )}ch + 6px)`,
                    }}
                    className="bg-transparent text-[26px] font-extrabold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <span className="text-[26px] font-extrabold">kr</span>
                </div>
                <Slider
                  min={0}
                  max={maxSalary}
                  step={1}
                  value={[effectiveSalary]}
                  onValueChange={([value]) => setSalary(Number(value))}
                  className="mt-3.5"
                />
                <div className="mt-2 flex justify-between text-[11.5px] text-faint">
                  <span>0 kr</span>
                  <span>Max {addThousandSeparator(maxSalary)} kr</span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <NumberField
                    id="vacation"
                    label="Semesterdagar"
                    suffix="dagar"
                    value={benefits.vacation}
                    min={0}
                    onChange={(vacation) =>
                      setFormData({
                        ...formData,
                        benefits: { ...benefits, vacation },
                      })
                    }
                    hint={`Ej fakturerbara dagar · indirekt kostnad ${addThousandSeparator(
                      lostRevenue
                    )} kr`}
                  />
                  <NumberField
                    id="pension"
                    label="Pension"
                    suffix="% av lön"
                    value={benefits.pension}
                    min={0}
                    max={100}
                    step={0.5}
                    onChange={(pension) =>
                      setFormData({
                        ...formData,
                        benefits: { ...benefits, pension },
                      })
                    }
                    hint={`${addThousandSeparator(pensionMonthly)} kr/mån`}
                  />
                </div>
              </StepSection>

              <StepSection
                step={3}
                title="Kostnader"
                aside={`${addThousandSeparator(totalAdditionalCosts)} kr/år`}
              >
                <CostsList
                  costs={costs}
                  setCosts={(costs) => setFormData({ ...formData, costs })}
                />
              </StepSection>
            </div>

            <div className="flex flex-col gap-3.5 lg:sticky lg:top-24 lg:self-start">
              <IncomeCard
                salaryAfterTax={salaryAfterTax}
                dividendAfterTax={dividendAfterTaxMonthly}
                totalInHand={totalInHand}
              />
              {optimum && (
                <IncomeCurveCard
                  data={curveData}
                  maxSalary={maxSalary}
                  salary={effectiveSalary}
                  currentNet={totalInHand}
                  optimum={optimum}
                  taxBracketSalary={Math.round(TAX_LIMIT / 12)}
                  onSelectSalary={setSalary}
                />
              )}
              <TaxesCard
                employerFee={employerFee}
                incomeTax={yearlyIncomeTax}
                resultTax={resultTax}
                dividendTax={dividendTax}
                totalTax={totalTax}
                taxPercentage={taxPercentage}
              />
              <RetainedCard value={balancedResult} />
            </div>
          </div>

          <MoneyFlowBar
            resultBeforeSalary={resultBeforeSalary}
            salaryInHand={salaryAfterTax * 12}
            dividend={dividendAfterTax}
            taxes={totalTax}
            pension={pensionYearly}
            retained={balancedResult}
          />
        </div>
      </section>
    </>
  );
};

export default Form;
