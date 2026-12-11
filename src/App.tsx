import { useEffect, useMemo, useState } from 'react';
import {
  RotateCcw,
  Copy,
  Check,
  Briefcase,
  Handshake,
  AlertCircle,
  Receipt,
  Download,
} from 'lucide-react';
import { BeeLogo } from '@/components/BeeLogo';
import { useCountUp } from '@/hooks/useCountUp';
import {
  BENEFIT_DEDUCTION,
  MIN_RATE,
  computeRates,
  formatUSD,
  sanitizeRateInput,
  type RateResults,
} from '@/lib/rates';

type InputState = 'empty' | 'tooLow' | 'valid';

export default function App() {
  const [rateInput, setRateInput] = useState('');
  const [copied, setCopied] = useState(false);

  const parsed = parseFloat(rateInput);
  const state: InputState =
    rateInput.trim() === '' ? 'empty' : !Number.isFinite(parsed) ? 'empty' : parsed <= MIN_RATE ? 'tooLow' : 'valid';

  const results: RateResults | null = useMemo(
    () => (state === 'valid' ? computeRates(parsed) : null),
    [state, parsed],
  );

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  function buildSummary(results: RateResults): string {
    return [
      'Bee Data Billing Calculator',
      '',
      `Billing Rate (Y): ${formatUSD(results.y)}/hr`,
      `Entellects Billing to Beaconhills (X): ${formatUSD(results.x)}/hr`,
      `W2 High: ${formatUSD(results.w2High)}/hr`,
      `W2 Low: ${formatUSD(results.w2Low)}/hr`,
      `C2C High: ${formatUSD(results.c2cHigh)}/hr`,
      `C2C Low: ${formatUSD(results.c2cLow)}/hr`,
    ].join('\n');
  }

  async function copySummary() {
    if (!results) return;
    try {
      await navigator.clipboard.writeText(buildSummary(results));
      setCopied(true);
    } catch {
      // clipboard unavailable (e.g. insecure context)
    }
  }

  function downloadSummary() {
    if (!results) return;
    const blob = new Blob([buildSummary(results)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `billing-rates-y${results.y.toFixed(2)}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-900 font-sans text-slate-100">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-4 sm:px-6">
        <header className="mb-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 shadow-lg shadow-amber-400/30">
              <BeeLogo className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                Bee Data Billing Calculator
              </h1>
              <p className="text-xs text-slate-400 sm:text-sm">Enter one rate, see every pay option</p>
            </div>
          </div>
          <button
            onClick={() => setRateInput('')}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-3 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-500 hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </header>

        <main className="grid flex-1 items-stretch gap-4 lg:grid-cols-[380px_1fr]">
          <section className="flex flex-col gap-4">
            <InputCard
              rateInput={rateInput}
              onRateChange={(value) => setRateInput(sanitizeRateInput(value))}
              state={state}
            />
            {state === 'tooLow' && (
              <div className="flex items-center gap-2 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                Rate must be greater than $30
              </div>
            )}
            <div className="hidden lg:block lg:flex-1" />
            <div className="hidden lg:flex lg:items-end">
              <div className="grid w-full grid-cols-2 gap-2">
                <button
                  onClick={copySummary}
                  disabled={!results}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-teal-500 px-4 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-teal-500/25 transition hover:bg-teal-400 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
                <button
                  onClick={downloadSummary}
                  disabled={!results}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-600 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-400 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Download className="h-4 w-4" />
                  Download
                </button>
              </div>
            </div>
          </section>

          <section className="flex flex-col gap-4">
            {results ? (
              <ResultsGrid results={results} />
            ) : (
              <EmptyState tooLow={state === 'tooLow'} />
            )}
            <div className="grid grid-cols-2 gap-2 lg:hidden">
              <button
                onClick={copySummary}
                disabled={!results}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-teal-500 px-4 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-teal-500/25 transition hover:bg-teal-400 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
              <button
                onClick={downloadSummary}
                disabled={!results}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-600 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-400 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Download className="h-4 w-4" />
                Download
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

function InputCard({
  rateInput,
  onRateChange,
  state,
}: {
  rateInput: string;
  onRateChange: (value: string) => void;
  state: InputState;
}) {
  return (
    <div className="rounded-3xl bg-white p-4 shadow-2xl shadow-black/30 sm:p-5">
      <label htmlFor="billing-rate" className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <Receipt className="h-4 w-4 text-teal-600" />
        Beaconhills Billing Rate (Y)
      </label>
      <div className="mt-2 flex items-center rounded-2xl border-2 border-slate-200 bg-slate-50 transition focus-within:border-teal-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-teal-100">
        <span className="pl-4 text-2xl font-semibold text-slate-400">$</span>
        <input
          id="billing-rate"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={rateInput}
          onChange={(e) => onRateChange(e.target.value)}
          placeholder="0.00"
          className="w-full bg-transparent px-2 py-3 text-3xl font-bold tabular-nums text-slate-900 outline-none placeholder:text-slate-300"
        />
        <span className="pr-4 text-base font-medium text-slate-400">/hr</span>
      </div>
      <p className="mt-2 min-h-[1.25rem] text-xs text-slate-500">
        {state === 'empty' && 'Enter a billing rate to begin'}
        {state === 'tooLow' && 'The billing rate must be above $30.00/hr'}
        {state === 'valid' && 'Results update instantly as you type'}
      </p>
    </div>
  );
}

function ResultsGrid({ results }: { results: RateResults }) {
  const animatedY = useCountUp(results.y);
  const animatedX = useCountUp(results.x);

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <ValueTile label="Billing Rate (Y)" value={animatedY} badge="Y" />
        <ValueTile label="Entellects Billing to Beaconhills (X)" value={animatedX} badge="X" accent />
      </div>

      <div className="grid flex-1 gap-4 md:grid-cols-2">
        <CandidateCard
          icon={<Briefcase className="h-5 w-5" />}
          title="W2 Candidate Rate"
          high={results.w2High}
          low={results.w2Low}
        />
        <CandidateCard
          icon={<Handshake className="h-5 w-5" />}
          title="C2C Candidate Rate"
          high={results.c2cHigh}
          low={results.c2cLow}
        />
      </div>
    </div>
  );
}

function ValueTile({
  label,
  value,
  badge,
  accent = false,
}: {
  label: string;
  value: number;
  badge: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl p-4 shadow-xl shadow-black/20 ${
        accent ? 'bg-teal-500' : 'bg-white'
      }`}
    >
      <div className="flex items-center justify-between">
        <p
          className={`text-xs font-semibold uppercase tracking-wide ${
            accent ? 'text-teal-900' : 'text-slate-500'
          }`}
        >
          {label}
        </p>
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-lg text-xs font-bold ${
            accent ? 'bg-teal-700 text-white' : 'bg-slate-900 text-white'
          }`}
        >
          {badge}
        </span>
      </div>
      <p
        className={`mt-1.5 text-2xl font-bold tabular-nums ${accent ? 'text-slate-900' : 'text-slate-900'}`}
      >
        {formatUSD(value)}
        <span className={`ml-1 text-sm font-medium ${accent ? 'text-teal-900' : 'text-slate-400'}`}>/hr</span>
      </p>
    </div>
  );
}

function CandidateCard({
  icon,
  title,
  high,
  low,
}: {
  icon: React.ReactNode;
  title: string;
  high: number;
  low: number;
}) {
  const animatedHigh = useCountUp(high);
  const animatedLow = useCountUp(low);

  return (
    <div className="flex flex-col rounded-2xl bg-white p-4 shadow-xl shadow-black/20">
      <div className="mb-3 flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-teal-400">
          {icon}
        </div>
        <h2 className="text-sm font-bold text-slate-900 sm:text-base">{title}</h2>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-3">
        <div className="flex flex-col rounded-2xl bg-teal-50 p-3.5">
          <div className="mb-1 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-teal-500" />
            <span className="text-[11px] font-bold uppercase tracking-wide text-teal-700">High</span>
          </div>
          <p className="text-lg font-bold tabular-nums text-teal-700 sm:text-xl">
            {formatUSD(animatedHigh)}
          </p>
        </div>
        <div className="flex flex-col rounded-2xl bg-amber-50 p-3.5">
          <div className="mb-1 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            <span className="text-[11px] font-bold uppercase tracking-wide text-amber-700">Low</span>
          </div>
          <p className="text-lg font-bold tabular-nums text-amber-700 sm:text-xl">
            {formatUSD(animatedLow)}
          </p>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ tooLow }: { tooLow: boolean }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-700 p-10 text-center">
      {tooLow ? (
        <>
          <AlertCircle className="mb-3 h-10 w-10 text-red-400" />
          <p className="text-lg font-semibold text-red-300">Rate must be greater than $30</p>
          <p className="mt-1 text-sm text-slate-400">Try a billing rate above $30.00/hr</p>
        </>
      ) : (
        <>
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/20">
            <BeeLogo className="h-9 w-9" />
          </div>
          <p className="text-lg font-semibold text-white">Enter a billing rate to begin</p>
          <p className="mt-1 max-w-xs text-sm text-slate-400">
            Type a rate on the left and every pay option will appear here instantly
          </p>
        </>
      )}
    </div>
  );
}
