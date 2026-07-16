import { ReactNode } from "react";

type Props = {
  step: number;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
};

const StepSection = ({ step, title, aside, children }: Props) => (
  <div>
    <div className="flex items-center gap-3">
      <div className="grid h-7 w-7 shrink-0 place-items-center rounded-pill bg-primary text-sm font-bold text-primary-foreground">
        {step}
      </div>
      <h3 className="text-[19px] font-bold">{title}</h3>
      {aside && (
        <span className="ml-auto text-[13.5px] text-muted">{aside}</span>
      )}
    </div>
    <div className="mt-3.5">{children}</div>
  </div>
);

export default StepSection;
