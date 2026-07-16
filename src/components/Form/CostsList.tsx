import { FinancialPost } from "@/lib/types";
import { TrashIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

const periodOptions = [
  { value: "hourly", label: "per timme" },
  { value: "weekly", label: "per vecka" },
  { value: "monthly", label: "per månad" },
  { value: "yearly", label: "per år" },
];

type Props = {
  costs: FinancialPost[];
  setCosts: (costs: FinancialPost[]) => void;
};

const CostsList = ({ costs, setCosts }: Props) => {
  const onCostChange = (
    id: number,
    name: keyof FinancialPost,
    value: string | number
  ) =>
    setCosts(
      costs.map((cost) =>
        cost.id === id
          ? {
              ...cost,
              [name]: value,
            }
          : cost
      )
    );

  const shouldAutoFocus = useRef(false);
  const refToLast = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (costs.length > 0 && shouldAutoFocus.current && refToLast.current) {
      refToLast.current?.focus();
      shouldAutoFocus.current = false;
    }
  }, [costs.length]);

  return (
    <div className="flex flex-col gap-2">
      {costs.map((cost) => (
        <div
          key={cost.id}
          className="flex items-center gap-3 rounded-md border-[1.5px] border-border-strong bg-surface-subtle py-[11px] pl-4 pr-3 transition-colors focus-within:border-primary"
        >
          <input
            type="text"
            name="description"
            placeholder="Beskrivning"
            value={cost.description}
            ref={refToLast}
            onChange={(e) =>
              onCostChange(cost.id, "description", e.target.value)
            }
            className="w-full min-w-0 flex-1 bg-transparent text-[15px] font-semibold outline-none placeholder:text-faint"
          />
          <div className="flex shrink-0 items-baseline gap-1">
            <input
              type="number"
              name="amount"
              placeholder="Belopp"
              defaultValue={cost.amount}
              onBlur={(e) => onCostChange(cost.id, "amount", e.target.value)}
              className="w-20 bg-transparent text-right text-[15px] font-bold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
            <span className="text-[13px] text-muted">kr</span>
          </div>
          <Select
            value={cost.period}
            name="period"
            onValueChange={(value) => onCostChange(cost.id, "period", value)}
          >
            <SelectTrigger className="h-auto w-auto shrink-0 gap-1 rounded-pill border-0 bg-chip px-2.5 py-[3px] text-[12.5px] text-muted focus:ring-0 focus:ring-offset-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {periodOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <button
            type="button"
            aria-label={`Ta bort ${cost.description || "kostnad"}`}
            onClick={() =>
              setCosts(costs.filter((prevCost) => prevCost.id !== cost.id))
            }
            className="shrink-0 text-faint transition-colors hover:text-warning"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => {
          shouldAutoFocus.current = true;
          setCosts([
            ...costs,
            { id: Date.now(), description: "", amount: 0, period: "monthly" },
          ]);
        }}
        className="rounded-md border-[1.5px] border-dashed border-border-dashed px-4 py-[11px] text-center text-sm font-semibold text-muted transition-colors hover:border-border-strong hover:bg-surface-subtle"
      >
        + Lägg till kostnad
      </button>
    </div>
  );
};

export default CostsList;
