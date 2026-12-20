function ClinicalNote() {
  return (
    <>
      <g transform="rotate(-9 104 108)">
        <rect x="31" y="30" width="131" height="157" rx="9" fill="#a99ae6" />
        <rect x="38" y="25" width="131" height="157" rx="9" fill="url(#paper)" />
        <path d="M52 47h19m-9.5-9.5v19" stroke="#b25075" strokeWidth="6" strokeLinecap="butt" />
        <path d="M87 44h65M87 52h40" strokeWidth="3" />
        <path className="scene-trace" pathLength="1" d="M52 77h18l7-11 8 23 8-38 8 26h52" stroke="#7454bf" />
        <path d="M52 100h92M52 109h101M52 130h66M52 139h80M52 148h48" opacity=".45" />
        <path className="scene-trace" style={{ animationDelay: ".45s" }} pathLength="1" d="M52 119h73" stroke="#ffbf83" strokeWidth="6" />
      </g>
      <g className="scene-lens">
        <path d="m177 138 38 33q6 6-1 13t-13 1l-35-37" fill="#695399" />
        <path d="m187 151 22 20" stroke="#d0bcff" />
        <circle cx="145" cy="113" r="47" fill="#a595df" />
        <circle cx="144" cy="110" r="46" fill="#f0e8ff" />
        <circle cx="144" cy="110" r="39" fill="url(#glass)" />
        <g transform="rotate(-40 144 110)">
          <g className="scene-vitamin">
            <rect x="116" y="98" width="56" height="24" rx="12" fill="#fffaf6" />
            <path d="M144 98h16a12 12 0 0 1 0 24h-16Z" fill="#ed986f" />
            <path d="M152 103h8" stroke="white" strokeWidth="3" />
          </g>
        </g>
        <path d="M113 105q4-22 28-26" stroke="white" strokeWidth="4" />
      </g>
    </>
  );
}

function AnswerCheck() {
  return (
    <>
      <g transform="rotate(6 135 72)">
        <path d="M87 26h109q14 0 14 14v43q0 14-14 14h-5v20l-28-20H87Q73 97 73 83V40q0-14 14-14Z" fill="#ffcfac" />
        <path d="M95 47h92M95 59h63" />
      </g>
      <g transform="rotate(-6 106 114)">
        <path d="M23 82q0-15 15-15h118q15 0 15 15v62q0 15-15 15H76l-33 22v-22h-5q-15 0-15-15Z" fill="#ab95df" />
        <path d="M28 77q0-15 15-15h118q15 0 15 15v62q0 15-15 15H81l-33 22v-22h-5q-15 0-15-15Z" fill="url(#paper)" />
        <path d="m45 81 6 5-6 5m13 0h10" stroke="#7751b6" strokeWidth="3" />
        <path className="scene-trace" pathLength="1" d="M45 108h106M45 120h71M45 132h51" opacity=".6" />
      </g>
      <g className="scene-shield">
        <path d="M170 97q17 12 39 12v25q0 31-39 48-39-17-39-48v-25q23 0 39-12Z" fill="url(#green)" />
        <path className="scene-trace" pathLength="1" d="m151 137 13 13 25-28" strokeWidth="6" />
      </g>
    </>
  );
}

function SafetyReport() {
  return (
    <>
      <g transform="rotate(-10 98 104)">
        <rect x="34" y="28" width="125" height="154" rx="9" fill="#7bbbaa" />
        <rect x="43" y="36" width="107" height="136" rx="4" fill="url(#paper)" />
        <path d="M68 46V31q0-5 5-5h13a10 10 0 0 1 20 0h13q5 0 5 5v15Z" fill="#c2b8ea" />
        <circle cx="96" cy="26" r="3" fill="#fff" />
        {[65, 92, 119].map((y, i) => (
          <g key={y} transform={`translate(55 ${y})`}>
            <rect width="14" height="14" rx="3" fill="#d6f5e8" />
            <path d="M28 3h51M28 11h35" />
            <path className="scene-trace" style={{ animationDelay: `${.2 + i * .27}s` }} pathLength="1" d="m3 6 5 5L18-2" />
          </g>
        ))}
      </g>
      <path d="M99 151q0-49 50-55 47 0 52 54Z" fill="#ffcc76" />
      <path d="m140 134-7-37q19-10 33 0l-6 37m27 5-4-17m-63 17 3-17" fill="#ffdf97" />
      <path d="M91 148q59-8 116 0l12 14q-44 22-128 0Z" fill="#f2a55c" />
      <path className="scene-trace" style={{ animationDelay: ".95s" }} pathLength="1" d="M98 152q62 9 104 2" stroke="#fff1c7" strokeWidth="3" />
    </>
  );
}

export function WorkIllustration({ slug }: { slug: string }) {
  return (
    <svg aria-hidden className="work-illustration" viewBox="0 0 240 210" fill="none"
      stroke="#38304d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="paper" x2=".3" y2="1">
          <stop stopColor="#fffefa" /><stop offset="1" stopColor="#efeaff" />
        </linearGradient>
        <linearGradient id="glass" x2=".8" y2="1">
          <stop stopColor="#d4f8ff" /><stop offset="1" stopColor="#aec3f5" />
        </linearGradient>
        <linearGradient id="green" x2=".3" y2="1">
          <stop stopColor="#b9f2d9" /><stop offset="1" stopColor="#76c8b1" />
        </linearGradient>
      </defs>
      {slug === "cuimc-research" ? <ClinicalNote /> : slug === "amazon" ? <AnswerCheck /> : <SafetyReport />}
    </svg>
  );
}
