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
                className={`flex-1 py-2.5 px-3 rounded-md text-xs font-headline font-bold uppercase transition-all ${!isStudent
                  ? 'bg-card border-accent border text-white'
                  : 'bg-bg text-secondary border border-border'
                  }`}
              >
                General Athlete
              </button>
              <button
                type="button"
                onClick={() => setIsStudent(true)}
                className={`flex-1 py-2.5 px-3 rounded-md text-xs font-headline font-bold uppercase transition-all ${isStudent
                  ? 'bg-card border-accent border text-accent shadow-md shadow-accent/15'
                  : 'bg-bg text-secondary border border-border'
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
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: '1', label: '1 Month' },
                { id: '3', label: '3 Months' },
                { id: '12', label: '12 Months' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDuration(item.id as '1' | '3' | '12')}
                  className={`py-2 px-2 rounded-md text-xs font-headline font-bold uppercase transition-all ${duration === item.id
                    ? 'bg-gradient-to-r from-[#E51924] to-[#C4121D] text-white shadow'
                    : 'bg-card text-titanium border border-border hover:text-white'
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
                className="w-4 h-4 rounded border-border text-accent focus:ring-accent bg-bg accent-accent"
              />
              <span className="text-xs text-secondary font-medium">
                Include 1-on-1 Personal Coaching package
              </span>
            </label>
          </div>
        </div>

        {/* Dynamic Calculation Output */}
        <div className="bg-bg/90 rounded-xl p-6 border border-border/80 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center text-xs text-muted font-mono mb-2">
              <span>Effective Monthly Rate:</span>
              <span className="text-accent font-bold text-sm">
                ₹{monthlyRate.toLocaleString('en-IN')}/mo
              </span>
            </div>

            <div className="py-4 my-2 border-y border-border">
              <span className="text-xs font-mono uppercase text-muted block">Total Investment</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-sm font-mono text-muted">₹</span>
                <span className="font-mono font-bold text-4xl text-white tracking-tight">
                  {grandTotal.toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-mono text-muted ml-1">
                  for {duration === '1' ? '1 month' : `${duration} months`}
                </span>
              </div>
            </div>

            {totalSavings > 0 && (
              <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-mono text-emerald-400 mb-4">
                🎉 You save ₹{totalSavings.toLocaleString('en-IN')} compared to standard monthly rate!
              </div>
            )}

            <div className="text-xs text-secondary space-y-1 mb-6">
              <div className="flex items-center gap-1.5">
                <span className="text-accent">✓</span>
                <span>Full gym floor & Olympic platform access</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-accent">✓</span>
                <span>Locker, shower & steam room included</span>
              </div>
              {includePT && (
                <div className="flex items-center gap-1.5 text-accent font-medium">
                  <span>✓</span>
                  <span>Dedicated certified coach & customized macro roadmap</span>
                </div>
              )}
            </div>
          </div>

          <a
            href="tel:+917381131212"
            className="w-full text-center py-3 px-4 rounded-md bg-gradient-to-r from-[#E51924] to-[#C4121D] text-white text-xs font-headline font-bold uppercase tracking-wider shadow-lg hover:from-[#FF1E2D] hover:to-[#D81320] transition-all"
          >
            Lock In This Rate (+91 73811 31212)
          </a>
        </div>
      </div>
    </div>
  );
}
