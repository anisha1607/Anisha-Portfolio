import type { Metadata } from "next";
import { RouteLink as Link } from "@/components/RouteLink";
import { NightSky } from "@/components/NightSky";
import { ArrowUpRight, MapPin } from "lucide-react";
import { education } from "@/content/site";

export const metadata: Metadata = {
  title: "Education",
  description: "Anisha Gupta's degrees, coursework and research at Columbia University and Vellore Institute of Technology.",
};

function Campus({ city }: { city: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 480 144" className="campus w-full text-ink/75" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <circle cx={city ? 343 : 130} cy="65" r="47" className={`day-sky ${city ? "fill-butter" : "fill-rose"}`} stroke="none" />
      <NightSky x={city ? 349 : 109} y={36} radius={24} />
      {city ? (
        <>
          <path d="M0 127V91H24V55H43V88H75V47H93V30H98V9H102V30H108V47H118V96H147V67H168V127M312 127V68H334V94H370V48H390V69H398V35H419V91H429V60H456V103H480" opacity=".4" />
          <path className="fill-sky" d="M120 138V90H178V71H184V58H193Q196 15 240 15Q284 15 287 58H296V71H302V90H360V138Z" />
          <path d="M196 58H284M184 71H296M178 90H302M209 58Q213 16 240 15Q267 16 271 58M240 15V58" />
          <path className="fill-card" d="M158 92L240 64L322 92V99H158Z" />
          {Array.from({ length: 10 }, (_, i) => <rect key={i} x={166 + i * 15.5} y="99" width="8" height="34" className="fill-card" />)}
          <path d="M154 138V133H326V138M141 100V121M338 100V121" />
          <g className="night-sky" stroke="#ffdc93" strokeDasharray="4 5" strokeWidth="4">
            <path d="M31 67v12m6-17v19m47-22v19m6-11v24m18-17v14m268-28v25m50-13v13m15-13v23m7-29v24" />
            <path d="M143 99v23m195-22v22M178 104h129" opacity=".8" />
          </g>
        </>
      ) : (
        <>
          <path d="M0 104Q34 73 81 93Q140 25 205 91Q241 53 271 84Q335 4 422 86Q460 70 480 93" opacity=".35" />
          <path className="fill-peach" d="M99 138V71H190V48H292V71H381V138Z" />
          <path d="M99 77H190V138M381 77H292V138M180 48H302M238 48V18" />
          <path d="M238 18L266 24L238 30" className="fill-lav" />
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="M0 84V131M7 84V131M-2 97H9M-2 113H9" transform={`translate(${113 + i * 19 + (i > 3 ? 115 : 0)} 0)`} />
          ))}
          {[205, 232, 259].map((x) => <path key={x} transform={`translate(${x} 0)`} d="M0 138V83Q9 60 18 83V138" className="lit-window fill-card" />)}
          <path className="night-sky" d="M116 89h62m136 0h62M116 105h62m136 0h62M116 121h62m136 0h62" stroke="#ffc783" strokeWidth="6" strokeDasharray="7 12" />
          {[62, 418].map((x) => (
            <path key={x} transform={`translate(${x} 0)`} d="M0 138Q8 90 0 60Q-27 54 -34 78Q-32 48 0 60Q-34 25 -37 54Q-34 24 0 60Q12 18 32 43Q11 35 0 60Q22 44 34 73Q15 56 0 60" />
          ))}
        </>
      )}
      <path d="M0 138H480" />
    </svg>
  );
}

export default function EducationPage() {
  return (
    <section className="wrap pt-7 sm:pt-10">
      <p className="kicker">Education</p>
      <h1 className="mt-3 text-4xl leading-[1.05] sm:text-6xl">
        From Vellore to <span className="grad-text italic">New York.</span>
      </h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {education.map((e, i) => (
          <article key={e.school} className={`campus-card flex flex-col overflow-hidden rounded-tile ${i ? "bg-peach" : "bg-sky"}`}>
            <div className="flex items-center justify-between gap-2 px-6 py-5 text-sm font-semibold">
              <span className="inline-flex items-center gap-1"><MapPin size={15} /> {e.place}</span>
              <span className="chip">GPA {e.gpa}</span>
            </div>
            <Campus city={!i} />
            <div className="flex flex-1 flex-col p-6">
              <p className="text-sm text-mut">{e.period}</p>
              <h2 className="mt-2 text-3xl tracking-tight">{e.school}</h2>
              <p className="mt-2 font-medium">{e.degree}</p>
              <h3 className="kicker mt-5">Coursework</h3>
              <ul className="mb-6 mt-2 flex flex-wrap gap-2">
                {e.coursework.map((course) => <li key={course} className="chip">{course}</li>)}
              </ul>
              <Link href={i ? "/skills/#awards" : "/work/cuimc-research/"} className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-acc hover:underline">
                {i ? "Merit scholarship & awards" : "My research at Columbia"} <ArrowUpRight size={16} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
