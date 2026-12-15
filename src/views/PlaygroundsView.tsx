import { useMemo, useState } from 'react';
import LiquidGauge from '@/components/kokonutui/liquid-gauge';
import SpendingRing, {
  type SpendingCategory,
} from '@/components/kokonutui/spending-ring';
import { soundEngine } from '@/lib/audio';
import { useMintLab } from '@/lib/state';
import { cn } from '@/lib/utils';

interface GoalPreset {
  label: string;
  target: number;
  start: number;
  monthly: number;
  years: number;
  rate: number;
}

const PRESETS: Record<'kids' | 'teens', GoalPreset[]> = {
  kids: [
    {
      label: 'New Bike ($180)',
      target: 180,
      start: 20,
      monthly: 15,
      years: 1,
      rate: 4,
    },
    {
      label: 'Gaming Console ($450)',
      target: 450,
      start: 50,
      monthly: 25,
      years: 2,
      rate: 5,
    },
    {
      label: 'Future Teen Fund ($2,500)',
      target: 2500,
      start: 100,
      monthly: 30,
      years: 6,
      rate: 8,
    },
  ],
  teens: [
    {
      label: 'First Car ($4,500)',
      target: 4500,
      start: 500,
      monthly: 150,
      years: 2,
      rate: 4.5,
    },
    {
      label: 'College Tech & Buffer ($3,000)',
      target: 3000,
      start: 300,
      monthly: 100,
      years: 2,
      rate: 4.5,
    },
    {
      label: 'Early Roth IRA ($25,000)',
      target: 25000,
      start: 500,
      monthly: 150,
      years: 10,
      rate: 8,
    },
  ],
};

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function PlaygroundsView() {
  const { state } = useMintLab();
  const trackPresets = PRESETS[state.ageTrack];

  const [goalTarget, setGoalTarget] = useState(trackPresets[0].target);
  const [startAmount, setStartAmount] = useState(trackPresets[0].start);
  const [monthlyAdd, setMonthlyAdd] = useState(trackPresets[0].monthly);
  const [years, setYears] = useState(trackPresets[0].years);
  const [annualRate, setAnnualRate] = useState(trackPresets[0].rate);

  const [income, setIncome] = useState(state.ageTrack === 'kids' ? 40 : 300);
  const [needsPct, setNeedsPct] = useState(40);
  const [wantsPct, setWantsPct] = useState(25);
  const [savePct, setSavePct] = useState(20);
  const [investPct, setInvestPct] = useState(15);

  const projection = useMemo(() => {
    const r = annualRate / 100 / 12;
    const points: { year: number; cash: number; invested: number }[] = [];
    let balance = startAmount;
    let cashTotal = startAmount;
    points.push({ year: 0, cash: cashTotal, invested: balance });

    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) {
        cashTotal += monthlyAdd;
        balance = balance * (1 + r) + monthlyAdd;
      }
      points.push({
        year: y,
        cash: Math.round(cashTotal),
        invested: Math.round(balance),
      });
    }

    const finalPoint = points[points.length - 1];
    return {
      points,
      totalContributed: finalPoint.cash,
      finalBalance: finalPoint.invested,
      growthEarned: Math.max(0, finalPoint.invested - finalPoint.cash),
    };
  }, [startAmount, monthlyAdd, years, annualRate]);

  const goalFillPct = Math.min(
    100,
    Math.round((projection.finalBalance / Math.max(1, goalTarget)) * 100)
  );

  const chartGeometry = useMemo(() => {
    const w = 520;
    const h = 190;
    const pad = 16;
    const maxVal = Math.max(
      100,
      ...projection.points.map((p) => Math.max(p.invested, p.cash))
    );
    const xStep =
      projection.points.length > 1
        ? (w - pad * 2) / (projection.points.length - 1)
        : 0;

    const toY = (val: number) => h - pad - (val / maxVal) * (h - pad * 2);

    const investedPath = projection.points
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${pad + idx * xStep} ${toY(p.invested)}`)
      .join(' ');
    const cashPath = projection.points
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${pad + idx * xStep} ${toY(p.cash)}`)
      .join(' ');

    return { w, h, investedPath, cashPath };
  }, [projection.points]);

  const totalPct = needsPct + wantsPct + savePct + investPct;

  const spendingCategories: SpendingCategory[] = useMemo(
    () => [
      {
        name: 'Needs',
        amount: Math.round((income * needsPct) / 100),
        stroke: 'stroke-sky-600',
        dot: 'bg-sky-600',
      },
      {
        name: 'Wants',
        amount: Math.round((income * wantsPct) / 100),
        stroke: 'stroke-amber-600',
        dot: 'bg-amber-600',
      },
      {
        name: 'Save',
        amount: Math.round((income * savePct) / 100),
        stroke: 'stroke-emerald-600',
        dot: 'bg-emerald-600',
      },
      {
        name: 'Invest',
        amount: Math.round((income * investPct) / 100),
        stroke: 'stroke-indigo-600',
        dot: 'bg-indigo-600',
      },
    ],
    [income, needsPct, wantsPct, savePct, investPct]
  );

  const applyPreset = (preset: GoalPreset) => {
    soundEngine.playTick();
    setGoalTarget(preset.target);
    setStartAmount(preset.start);
    setMonthlyAdd(preset.monthly);
    setYears(preset.years);
    setAnnualRate(preset.rate);
  };

  return (
    <section className="space-y-8">
      <div className="rounded-2xl border border-[#E5E0D8] bg-white p-6">
        <h1 className="font-extrabold text-2xl text-[#14181F] sm:text-3xl">
          Interactive Money Playgrounds
        </h1>
        <p className="mt-1 text-sm text-[#525866]">
          Move the sliders to see how time, compound growth, and smart budget
          splits change your future balance.
        </p>
      </div>

      {/* Compound Growth Playground */}
      <div className="rounded-2xl border border-[#E5E0D8] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-xl text-[#14181F]">
              Compound Growth &amp; Goal Simulator
            </h2>
            <p className="text-sm text-[#525866]">
              Compare plain cash saving against compounded growth.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {trackPresets.map((preset) => (
              <button
                className="rounded-lg border border-[#DCD6CC] bg-[#FAF8F4] px-3 py-1.5 font-medium text-xs text-[#14181F] transition-colors hover:bg-[#EEEAE2]"
                key={preset.label}
                onClick={() => applyPreset(preset)}
                type="button"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <SliderField
              label="Starting Amount"
              max={2000}
              min={0}
              onChange={(v) => setStartAmount(v)}
              step={10}
              value={startAmount}
              valueText={formatCurrency(startAmount)}
            />
            <SliderField
              label="Monthly Addition"
              max={400}
              min={5}
              onChange={(v) => setMonthlyAdd(v)}
              step={5}
              value={monthlyAdd}
              valueText={`${formatCurrency(monthlyAdd)}/mo`}
            />
            <SliderField
              label="Time Horizon"
              max={30}
              min={1}
              onChange={(v) => setYears(v)}
              step={1}
              value={years}
              valueText={`${years} ${years === 1 ? 'year' : 'years'}`}
            />
            <SliderField
              label="Expected Annual Return"
              max={12}
              min={0}
              onChange={(v) => setAnnualRate(v)}
              step={0.5}
              value={annualRate}
              valueText={`${annualRate}%`}
            />
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-[#FAF8F4] p-3.5">
                <span className="block text-xs text-[#525866]">Cash Put In</span>
                <span className="mt-1 block font-mono font-bold text-lg tabular-nums text-[#14181F]">
                  {formatCurrency(projection.totalContributed)}
                </span>
              </div>
              <div className="rounded-xl bg-[#ECFDF5] p-3.5">
                <span className="block text-xs text-[#15803D]">
                  Growth Earned
                </span>
                <span className="mt-1 block font-mono font-bold text-lg tabular-nums text-[#15803D]">
                  +{formatCurrency(projection.growthEarned)}
                </span>
              </div>
              <div className="rounded-xl bg-[#14181F] p-3.5 text-white">
                <span className="block text-xs text-[#D4CEC4]">
                  Final Balance
                </span>
                <span className="mt-1 block font-mono font-bold text-lg tabular-nums">
                  {formatCurrency(projection.finalBalance)}
                </span>
              </div>
            </div>

            <div className="grid items-center gap-6 rounded-2xl border border-[#EEEAE2] bg-[#FAF8F4] p-4 md:grid-cols-12">
              <div className="min-w-0 md:col-span-7">
                <div className="mb-2 flex items-center justify-between text-xs text-[#525866]">
                  <span>Green: Compounded Value</span>
                  <span>Gray: Cash Saved</span>
                </div>
                <svg
                  aria-label="Compound growth projection chart"
                  className="h-44 w-full overflow-visible"
                  viewBox={`0 0 ${chartGeometry.w} ${chartGeometry.h}`}
                >
                  <path
                    d={chartGeometry.cashPath}
                    fill="none"
                    stroke="#9CA3AF"
                    strokeDasharray="5 5"
                    strokeWidth="2.5"
                  />
                  <path
                    d={chartGeometry.investedPath}
                    fill="none"
                    stroke="#15803D"
                    strokeLinecap="round"
                    strokeWidth="3.5"
                  />
                </svg>
              </div>

              <div className="flex flex-col items-center overflow-hidden md:col-span-5">
                <LiquidGauge
                  className="w-full max-w-[220px]"
                  label="Goal Progress"
                  readOnly
                  total={goalTarget}
                  unit="$"
                  value={goalFillPct}
                  warnAt={101}
                />
                <span className="mt-2 font-mono text-xs text-[#525866]">
                  Target: {formatCurrency(goalTarget)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Budget / Allowance Allocator */}
      <div className="rounded-2xl border border-[#E5E0D8] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-xl text-[#14181F]">
              Allowance &amp; Paycheck Allocator
            </h2>
            <p className="text-sm text-[#525866]">
              Spin the ring or tune your percentages to balance Needs, Wants,
              Saving, and Investing.
            </p>
          </div>
          <span
            className={cn(
              'rounded-lg px-3 py-1.5 font-mono font-semibold text-xs tabular-nums',
              totalPct === 100
                ? 'bg-[#ECFDF5] text-[#15803D]'
                : 'bg-[#FEF2F2] text-[#B91C1C]'
            )}
          >
            Total Allocated: {totalPct}% {totalPct === 100 ? '✓' : '(Aim for 100%)'}
          </span>
        </div>

        <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <SliderField
              label="Total Allowance / Paycheck"
              max={1000}
              min={10}
              onChange={(v) => setIncome(v)}
              step={10}
              value={income}
              valueText={formatCurrency(income)}
            />
            <SliderField
              label="Needs (Essentials)"
              max={80}
              min={0}
              onChange={(v) => setNeedsPct(v)}
              step={5}
              value={needsPct}
              valueText={`${needsPct}% (${formatCurrency((income * needsPct) / 100)})`}
            />
            <SliderField
              label="Wants (Fun & Extras)"
              max={80}
              min={0}
              onChange={(v) => setWantsPct(v)}
              step={5}
              value={wantsPct}
              valueText={`${wantsPct}% (${formatCurrency((income * wantsPct) / 100)})`}
            />
            <SliderField
              label="Save (Short-Term Goals)"
              max={80}
              min={0}
              onChange={(v) => setSavePct(v)}
              step={5}
              value={savePct}
              valueText={`${savePct}% (${formatCurrency((income * savePct) / 100)})`}
            />
            <SliderField
              label="Invest (Long-Term Growth)"
              max={80}
              min={0}
              onChange={(v) => setInvestPct(v)}
              step={5}
              value={investPct}
              valueText={`${investPct}% (${formatCurrency((income * investPct) / 100)})`}
            />
          </div>

          <div className="flex flex-col items-center justify-center lg:col-span-6">
            <SpendingRing
              categories={spendingCategories}
              currency="USD"
              title="Your Split"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

interface SliderFieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  valueText: string;
  onChange: (value: number) => void;
}

function SliderField({
  label,
  value,
  min,
  max,
  step,
  valueText,
  onChange,
}: SliderFieldProps) {
  return (
    <label className="block space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-[#14181F]">{label}</span>
        <span className="font-mono font-semibold tabular-nums text-[#15803D]">
          {valueText}
        </span>
      </div>
      <input
        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E5E0D8] accent-[#15803D]"
        max={max}
        min={min}
        onChange={(e) => onChange(Number(e.target.value))}
        step={step}
        type="range"
        value={value}
      />
    </label>
  );
}
