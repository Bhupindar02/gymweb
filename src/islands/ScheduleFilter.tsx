import { useState } from 'preact/hooks';

interface Session {
  id: string;
  time: string;
  title: string;
  category: 'Strength' | 'Conditioning' | 'Open Floor' | 'Coaching';
  trainer: string;
  intensity: 'Medium' | 'High' | 'Extreme';
}

const scheduleData: Record<string, Session[]> = {
  'Mon / Wed / Fri': [
    { id: '1', time: '06:00 AM - 07:15 AM', title: 'Heavy Lower Body & Squat Mechanics', category: 'Strength', trainer: 'Subrat Mohanty', intensity: 'Extreme' },
    { id: '2', time: '08:00 AM - 09:00 AM', title: 'Metabolic Conditioning & Core', category: 'Conditioning', trainer: 'Priyanka Das', intensity: 'High' },
    { id: '3', time: '10:00 AM - 05:00 PM', title: 'Student & Open Floor Access Window', category: 'Open Floor', trainer: 'Floor Marshals', intensity: 'Medium' },
    { id: '4', time: '05:30 PM - 07:00 PM', title: 'Hypertrophy: Push & Chest Specialization', category: 'Strength', trainer: 'Subrat Mohanty', intensity: 'High' },
    { id: '5', time: '07:30 PM - 08:30 PM', title: 'HIIT & Functional Circuit Conditioning', category: 'Conditioning', trainer: 'Rakesh Pattnaik', intensity: 'Extreme' },
  ],
  'Tue / Thu / Sat': [
    { id: '6', time: '06:00 AM - 07:15 AM', title: 'Upper Body Power & Bench Form', category: 'Strength', trainer: 'Subrat Mohanty', intensity: 'High' },
    { id: '7', time: '08:00 AM - 09:00 AM', title: 'Mobility, Hip Opening & Kinetic Rehab', category: 'Coaching', trainer: 'Rakesh Pattnaik', intensity: 'Medium' },
    { id: '8', time: '10:00 AM - 05:00 PM', title: 'Student & Open Floor Access Window', category: 'Open Floor', trainer: 'Floor Marshals', intensity: 'Medium' },
    { id: '9', time: '05:30 PM - 07:00 PM', title: 'Posterior Chain & Deadlift Laboratory', category: 'Strength', trainer: 'Subrat Mohanty', intensity: 'Extreme' },
    { id: '10', time: '07:30 PM - 08:30 PM', title: 'High-Paced Athletic Endurance Circuit', category: 'Conditioning', trainer: 'Priyanka Das', intensity: 'High' },
  ],
  'Sunday': [
    { id: '11', time: '06:30 AM - 08:00 AM', title: 'Open Calibrated Platform Lifting', category: 'Open Floor', trainer: 'Subrat Mohanty', intensity: 'High' },
    { id: '12', time: '08:30 AM - 10:00 AM', title: 'Mobility Flow & Active Recovery Clinic', category: 'Coaching', trainer: 'Rakesh Pattnaik', intensity: 'Medium' },
    { id: '13', time: '10:00 AM - 12:00 PM', title: 'Free Member Assessment & Body Scans', category: 'Coaching', trainer: 'Priyanka Das', intensity: 'Medium' },
  ],
};

const days = ['Mon / Wed / Fri', 'Tue / Thu / Sat', 'Sunday'] as const;
type DayKey = (typeof days)[number];

export default function ScheduleFilter() {
  const [selectedDay, setSelectedDay] = useState<DayKey>('Mon / Wed / Fri');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const sessions = scheduleData[selectedDay] || [];
  const filteredSessions =
    selectedCategory === 'All'
      ? sessions
      : sessions.filter((s) => s.category === selectedCategory);

  return (
    <div className="w-full card-surface rounded-xl p-6 sm:p-8 border border-border">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-border">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold block mb-1">
            Weekly Class & Floor Timetable
          </span>
          <h3 className="font-headline font-bold text-2xl uppercase tracking-tight text-white">
            Daily Training Schedule
          </h3>
        </div>

        {/* Day Selector Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Schedule Day Selector">
          {days.map((day) => (
            <button
              key={day}
              type="button"
              role="tab"
              aria-selected={selectedDay === day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2 rounded-md text-xs font-headline font-bold uppercase tracking-wider transition-all ${selectedDay === day
                ? 'bg-gradient-to-r from-[#E51924] to-[#C4121D] text-white shadow-md shadow-accent/25'
                : 'bg-card text-titanium hover:text-white border border-border'
                }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="text-xs font-mono text-muted mr-2">Discipline:</span>
        {['All', 'Strength', 'Conditioning', 'Open Floor', 'Coaching'].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 rounded text-xs font-mono transition-colors ${selectedCategory === cat
              ? 'bg-white/10 text-white font-bold border border-white/20'
              : 'text-muted hover:text-white border border-border/60'
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Schedule Table / Grid */}
      <div className="space-y-3" role="tabpanel">
        {filteredSessions.length === 0 ? (
          <div className="py-8 text-center text-sm text-muted">
            No scheduled sessions found for this discipline filter.
          </div>
        ) : (
          filteredSessions.map((session) => (
            <div
              key={session.id}
              className="p-4 rounded-lg bg-bg/80 border border-border/70 hover:border-accent/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-accent font-semibold px-2 py-1 rounded bg-accent/10 border border-accent/20">
                  {session.time}
                </span>
                <div>
                  <h4 className="font-headline font-bold text-sm text-white uppercase tracking-tight">
                    {session.title}
                  </h4>
                  <span className="text-xs text-muted font-body">
                    Coach: <strong className="text-titanium font-medium">{session.trainer}</strong>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-center">
                <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-card border border-border text-titanium">
                  {session.category}
                </span>
                <span
                  className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${session.intensity === 'Extreme'
                    ? 'bg-accent/20 text-accent font-bold'
                    : session.intensity === 'High'
                      ? 'bg-amber-500/20 text-amber-400 font-semibold'
                      : 'bg-emerald-500/20 text-emerald-400'
                    }`}
                >
                  {session.intensity}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
