import { useState } from 'preact/hooks';

export default function PricingCalculator() {
  const [isStudent, setIsStudent] = useState<boolean>(false);
  const [duration, setDuration] = useState<'1' | '3' | '12'>('3');
  const [includePT, setIncludePT] = useState<boolean>(false);

  // Base pricing logic
  let monthlyRate = 2800;
  if (isStudent && duration === '1') {
    monthlyRate = 2000;
  } else if (duration === '3') {
    monthlyRate = 2400; // 7,200 / 3
  } else if (duration === '12') {
    monthlyRate = 1833; // ~22,000 / 12
  }

  const baseTotal =
    duration === '1'
      ? isStudent ? 2000 : 2800
      : duration === '3'
        ? 7200
        : 22000;

  const ptAddon = includePT ? (duration === '1' ? 3000 : duration === '3' ? 7500 : 20000) : 0;
  const grandTotal = baseTotal + ptAddon;

  const standardMonthlyEquivalent = 2800 * (duration === '1' ? 1 : duration === '3' ? 3 : 12);
  const totalSavings = Math.max(0, standardMonthlyEquivalent - baseTotal);

  return (
    <div className="card-surface rounded-xl p-6 sm:p-8 border border-border">
      <div className="mb-6 pb-6 border-b border-border">
        <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold block mb-1">
          Interactive Cost & Plan Estimator
        </span>
        <h3 className="font-headline font-bold text-2xl uppercase tracking-tight text-white">
          Estimate Your Investment
        </h3>
        <p className="text-xs text-muted mt-1">
          Select your profile and commitment duration to calculate your exact pricing with instant student discounts applied.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Input Controls */}
        <div className="space-y-6">
          {/* Student Toggle */}
          <div>
            <label className="text-xs font-mono uppercase text-muted block mb-2">
              Member Category:
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setIsStudent(false)}
                className={`flex-1 py-3 px-4 rounded-lg text-xs font-headline font-bold uppercase transition-all duration-200 cursor-pointer ${!isStudent
                  ? 'bg-card border-accent border-2 text-white shadow-md shadow-accent/20'
                  : 'bg-bg text-secondary border border-border hover:border-white/20'
                  }`}
              >
                General Athlete
              </button>
              <button
                type="button"
                onClick={() => setIsStudent(true)}
                className={`flex-1 py-3 px-4 rounded-lg text-xs font-headline font-bold uppercase transition-all duration-200 cursor-pointer ${isStudent
                  ? 'bg-card border-accent border-2 text-accent shadow-md shadow-accent/25'
                  : 'bg-bg text-secondary border border-border hover:border-white/20'
                  }`}
              >
                Student (₹2,000/mo)
              </button>
            </div>
          </div>

          {/* Duration Selector */}
          <div>
            <label className="text-xs font-mono uppercase text-muted block mb-2">
              Commitment Period:
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { id: '1', label: '1 Month' },
                { id: '3', label: '3 Months' },
                { id: '12', label: '12 Months' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDuration(item.id as '1' | '3' | '12')}
                  className={`py-2.5 px-2 rounded-lg text-xs font-headline font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${duration === item.id
                    ? 'bg-gradient-to-r from-[#FF1E2D] via-[#E51924] to-[#C4121D] text-white shadow-md shadow-accent/30'
                    : 'bg-card text-titanium border border-border hover:text-white hover:border-white/20'
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Personal Training Add-on */}
          <div className="pt-2">
            <label className="flex items-center gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={includePT}
                onChange={(e) => setIncludePT((e.target as HTMLInputElement).checked)}
                className="w-4 h-4 rounded border-border text-accent focus:ring-accent bg-bg accent-accent cursor-pointer"
              />
              <span className="text-xs text-secondary font-medium">
                Include 1-on-1 Personal Coaching package
              </span>
            </label>
          </div>
        </div>

        {/* Dynamic Calculation Output */}
        <div className="card-surface rounded-xl p-6 sm:p-7 border border-border/90 flex flex-col justify-between shadow-xl relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-36 h-36 bg-accent/15 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>

          <div className="relative z-10">
            <div className="flex justify-between items-center text-xs text-muted font-mono mb-2">
              <span>Effective Monthly Rate:</span>
              <span className="text-accent font-bold text-sm tabular-nums">
                ₹{monthlyRate.toLocaleString('en-IN')}/mo
              </span>
            </div>

            <div className="py-4 my-2 border-y border-border/80">
              <span className="text-xs font-mono uppercase text-muted block">Total Investment</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-sm font-mono text-muted">₹</span>
                <span className="font-mono font-bold text-4xl text-white tracking-tight tabular-nums">
                  {grandTotal.toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-mono text-muted ml-1">
                  for {duration === '1' ? '1 month' : `${duration} months`}
                </span>
              </div>
            </div>

            {totalSavings > 0 && (
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono text-emerald-400 mb-4 flex items-center gap-2">
                <span>🎉</span>
                <span>You save ₹{totalSavings.toLocaleString('en-IN')} compared to standard monthly rate!</span>
              </div>
            )}

            <div className="text-xs text-secondary space-y-2 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-accent font-bold">✓</span>
                <span>Full gym floor & Olympic platform access</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-accent font-bold">✓</span>
                <span>Locker, shower & steam room included</span>
              </div>
              {includePT && (
                <div className="flex items-center gap-2 text-accent font-medium">
                  <span className="font-bold">✓</span>
                  <span>Dedicated certified coach & customized macro roadmap</span>
                </div>
              )}
            </div>
          </div>

          <a
            href="tel:+917381131212"
            className="w-full text-center py-3.5 px-4 rounded-md bg-gradient-to-r from-[#FF1E2D] via-[#E51924] to-[#C4121D] text-white text-xs font-headline font-bold uppercase tracking-wider shadow-lg shadow-accent/25 hover:shadow-accent/40 hover:-translate-y-0.5 active:translate-y-0 transition-all relative z-10"
          >
            Lock In This Rate (+91 73811 31212)
          </a>
        </div>
      </div>
    </div>
  );
}
