import { addThousandSeparator } from "@/lib/helpers";
import { useRef } from "react";

export type NetIncomePoint = {
  salary: number;
  netMonthly: number;
};

type Props = {
  data: NetIncomePoint[];
  maxSalary: number;
  salary: number;
  currentNet: number;
  optimum: NetIncomePoint;
  taxBracketSalary: number;
  onSelectSalary: (salary: number) => void;
};

const VIEW_W = 340;
const VIEW_H = 158;
const PAD_L = 14;
const PAD_R = 10;
const BASE_Y = 130;
const TOP_Y = 26;
const PLOT_W = VIEW_W - PAD_L - PAD_R;

export const IncomeCurveCard = ({
  data,
  maxSalary,
  salary,
  currentNet,
  optimum,
  taxBracketSalary,
  onSelectSalary,
}: Props) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);

  if (maxSalary <= 0 || data.length < 2) return null;

  const values = data.map(({ netMonthly }) => netMonthly);
  const vMin = Math.min(...values);
  const vMax = Math.max(...values);

  const x = (s: number) => PAD_L + (s / maxSalary) * PLOT_W;
  const y = (v: number) => {
    if (vMax === vMin) return BASE_Y;
    const clamped = Math.min(Math.max(v, vMin), vMax);
    return BASE_Y - ((clamped - vMin) / (vMax - vMin)) * (BASE_Y - TOP_Y);
  };

  const linePath = data
    .map(
      (point, i) =>
        `${i === 0 ? "M" : "L"}${x(point.salary).toFixed(1)},${y(
          point.netMonthly
        ).toFixed(1)}`
    )
    .join(" ");
  const areaPath = `${linePath} L${x(
    data[data.length - 1].salary
  ).toFixed(1)},${BASE_Y} L${x(data[0].salary).toFixed(1)},${BASE_Y} Z`;

  const currentX = x(Math.min(salary, maxSalary));
  const currentY = y(currentNet);
  const optimumX = x(optimum.salary);
  const optimumY = y(optimum.netMonthly);
  const bracketX = taxBracketSalary <= maxSalary ? x(taxBracketSalary) : null;

  const salaryFromPointer = (clientX: number) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return salary;
    const viewX = ((clientX - rect.left) / rect.width) * VIEW_W;
    const fraction = Math.min(Math.max((viewX - PAD_L) / PLOT_W, 0), 1);
    return Math.min(maxSalary, Math.round((fraction * maxSalary) / 100) * 100);
  };

  return (
    <div className="rounded-lg border border-border bg-surface-subtle px-[22px] py-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[12.5px] font-bold uppercase tracking-[0.05em] text-muted">
          Inkomst per vald lön
        </span>
        <button
          type="button"
          onClick={() => onSelectSalary(optimum.salary)}
          className="rounded-pill bg-primary-tint px-[9px] py-[3px] text-[11.5px] font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Max vid {addThousandSeparator(optimum.salary)} kr
        </button>
      </div>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="mt-2.5 block w-full cursor-ew-resize touch-none select-none"
        role="slider"
        aria-label="Välj månadslön i kurvan"
        aria-valuemin={0}
        aria-valuemax={maxSalary}
        aria-valuenow={salary}
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          onSelectSalary(salaryFromPointer(e.clientX));
        }}
        onPointerMove={(e) => {
          if (dragging.current) onSelectSalary(salaryFromPointer(e.clientX));
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
        onPointerCancel={() => {
          dragging.current = false;
        }}
      >
        <line
          x1={PAD_L}
          y1={BASE_Y}
          x2={VIEW_W - PAD_R}
          y2={BASE_Y}
          className="stroke-track"
          strokeWidth="1"
        />
        <path d={areaPath} className="fill-primary" opacity="0.1" />
        <path
          d={linePath}
          fill="none"
          className="stroke-ink"
          strokeWidth="2"
        />
        {bracketX !== null && (
          <>
            <line
              x1={bracketX}
              y1={18}
              x2={bracketX}
              y2={BASE_Y}
              className="stroke-warning"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <text
              x={bracketX > VIEW_W - 90 ? bracketX - 6 : bracketX + 6}
              y={26}
              textAnchor={bracketX > VIEW_W - 90 ? "end" : "start"}
              fontSize="9.5"
              className="fill-warning"
            >
              Skiktgränsen
            </text>
          </>
        )}
        <g
          style={{
            transform: `translate(${currentX}px, ${currentY}px)`,
            transition: dragging.current
              ? "none"
              : "transform 200ms ease-out",
          }}
        >
          <line
            x1={0}
            y1={0}
            x2={0}
            y2={BASE_Y - currentY}
            className="stroke-muted"
            strokeWidth="1"
            strokeDasharray="2 3"
          />
          <circle r="5.5" className="fill-primary" />
          <circle r="2" className="fill-surface" />
        </g>
        <circle
          cx={optimumX}
          cy={optimumY}
          r="4.5"
          fill="none"
          className="stroke-accent"
          strokeWidth="2"
        />
        <text x={PAD_L} y={152} fontSize="9.5" className="fill-faint">
          0 kr
        </text>
        <text
          x={VIEW_W - PAD_R}
          y={152}
          textAnchor="end"
          fontSize="9.5"
          className="fill-faint"
        >
          {addThousandSeparator(maxSalary)} kr månadslön
        </text>
      </svg>
      <div className="mt-1.5 flex justify-between gap-2 text-[11.5px] text-faint">
        <span>
          <span className="mr-[5px] inline-block h-2 w-2 rounded-pill bg-primary" />
          Din lön {addThousandSeparator(salary)} kr
        </span>
        <span>
          <span className="mr-[5px] inline-block h-2 w-2 -translate-y-px rounded-pill border-2 border-accent" />
          Optimal punkt
        </span>
      </div>
    </div>
  );
};

export default IncomeCurveCard;
