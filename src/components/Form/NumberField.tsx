import { ReactNode } from "react";

type Props = {
  id: string;
  label: string;
  suffix: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  hint?: ReactNode;
};

const NumberField = ({
  id,
  label,
  suffix,
  value,
  onChange,
  min,
  max,
  step,
  hint,
}: Props) => (
  <div>
    <label
      htmlFor={id}
      className="mb-1.5 block text-[13px] font-semibold text-muted"
    >
      {label}
    </label>
    <div className="flex items-center justify-between gap-2 rounded-md border-[1.5px] border-border-strong bg-surface-subtle px-4 py-[13px] transition-colors focus-within:border-primary">
      <input
        id={id}
        type="number"
        min={min}
        max={max}
        step={step}
        value={value.toString()}
        onChange={(e) => {
          let next = Number(e.target.value);
          if (max !== undefined) next = Math.min(next, max);
          if (min !== undefined) next = Math.max(next, min);
          onChange(next);
        }}
        className="w-full min-w-0 bg-transparent text-lg font-bold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <span className="shrink-0 text-[13.5px] text-muted">{suffix}</span>
    </div>
    {hint && <div className="mt-1.5 text-[12.5px] text-faint">{hint}</div>}
  </div>
);

export default NumberField;
