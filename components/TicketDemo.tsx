import { useState } from "react";
import { CalendarPlus, Check, RotateCcw, ScanLine, Share2, Tags } from "lucide-react";
import { ticketExample as example } from "@/content/demos";

export function Concert({ admitted }: { admitted: boolean }) {
  return (
    <div className="concert" data-admitted={admitted}>
      <svg viewBox="0 0 360 96" preserveAspectRatio="xMidYMax slice" aria-hidden>
        <circle fill="#fff3c1" cx="263" cy="50" r="35" />
        <path fill="#b7a3da" d="M0 69Q60 38 159 67T360 42V96H0" />
        <path fill="#6d5b9d" d="M0 89Q80 55 165 80T360 52V96H0" />
        <path fill="#3c3869" d="M360 96H132Q197 76 276 78T360 63" />
        <g fill="#473c6d" stroke="#473c6d" strokeWidth="3" strokeLinecap="round">
          <path d="M255 55V30l27-6v26m-27-13 27-6" fill="none" />
          <ellipse cx="250" cy="55" rx="6" ry="4" /><ellipse cx="277" cy="50" rx="6" ry="4" />
        </g>
        {[3, 309, 342].map((x, i) => (
          <g key={x} transform={`translate(${x} 98) rotate(${[8, -15, 10][i]})`} fill="#30645d">
            <path d="M0 0v-48" stroke="#30645d" strokeWidth="3" />
            <path d="M0-12Q-21-13-19-33Q-2-28 0-12M0-22Q19-25 18-42Q0-37 0-22" />
            {[0, 60, 120].map(r => <ellipse key={r} cy="-55" ry="14" rx="6" fill="#fff1d2" transform={`rotate(${r} 0 -55)`} />)}
            <circle cy="-55" r="6" fill="#e98b5e" />
          </g>
        ))}
      </svg>
      <div className="concert-copy" key={String(admitted)}>
        <small>{admitted ? "Sample pass" : "Upcoming event"}</small>
        <span className="font-display">{example.event}</span>
        {admitted && <div className="concert-code" aria-hidden />}
      </div>
    </div>
  );
}

export function Paths({ labels }: { labels: boolean }) {
  return (
    <svg className="ticket-paths" aria-hidden viewBox="0 0 360 68" preserveAspectRatio="none">
      {["#c95638", "#5547ac", "#237d67", "#a73772"].map((color, i) => {
        const from = 45 + i * 90;
        const to = (labels ? [138, 166, 194, 222] : [54, 88, 175, 296])[i];
        return (
          <g key={color} fill={color} style={{ animationDelay: `${i * 80}ms` }}>
            <circle cx={from} cy="60" r="4" />
            <path stroke={color} fill="none" strokeWidth="2.5" pathLength="1"
              d={`M${from} 60C${from} 32 ${to} 48 ${to} 17`} />
            <path className="ticket-cursor" d={`M${to} 2l-9 19 9-4 9 4Z`} />
          </g>
        );
      })}
    </svg>
  );
}

export function TicketDemo() {
  const [labels, setLabels] = useState(false);
  const [action, setAction] = useState<number | null>(null);
  const [run, setRun] = useState(0);
  return (
    <div>
      <div className="ticket-screen">
        <Concert admitted={action === 1} />
        <div role="group" aria-label="Concert actions" className="ticket-actions">
          {[CalendarPlus, ScanLine, Share2].map((Icon, i) => (
            <button key={i} type="button" aria-label={example.actions[i]} data-selected={action === i}
              onClick={() => setAction(i)}>
              {action === i && i === 1 ? <Check size={20} /> : <Icon size={20} />}
              {labels && <span>{example.actions[i]}</span>}
            </button>
          ))}
        </div>
        <Paths key={`${labels}-${run}`} labels={labels} />
        <p className="text-center text-xs font-semibold">Illustrative visitor paths</p>
      </div>
      <div className="flex gap-2">
        <button type="button" aria-pressed={labels} className="demo-choice flex-1"
          onClick={() => { setLabels(!labels); setAction(null); }}>
          <Tags size={16} /> {labels ? "Hide labels" : "Add labels"}
        </button>
        <button type="button" className="demo-choice flex-1" onClick={() => { setRun(run + 1); setAction(null); }}>
          <RotateCcw size={16} /> <span className="motion-reduce:hidden">Replay</span><span className="motion-safe:hidden">Reset</span>
        </button>
      </div>
      <div className="demo-result" aria-live="polite" aria-atomic="true">
        <strong>{action === null ? (labels ? "With labels" : "Icons only") : example.feedback[action]}</strong>
        <p>{action === 1 && !labels ? example.found : labels ? example.after : example.before}</p>
      </div>
    </div>
  );
}
