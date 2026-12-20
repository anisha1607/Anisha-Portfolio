/** Generative line studies used as decorative section marks, not data plots. */
export function Linework({ shape }: { shape: "contours" | "signal" | "orbit" }) {
  return (
    <svg aria-hidden viewBox="0 0 200 180" fill="none" stroke="currentColor" strokeWidth="1.2" className={`linework ${shape}`}>
      {Array.from({ length: 25 }, (_, i) => {
        const style = { transitionDelay: `${i * 14}ms` };
        if (shape === "contours") {
          return <path key={i} style={style} transform={`translate(${i * 4} ${i * -3})`} d="M-22 260C-30 127 103 240 73 105S201 90 201 -12" />;
        }
        if (shape === "signal") {
          return <path key={i} style={style} d={`M0 ${132 + i * 2} C90 ${180 - i * 6} 86 ${-60 + i * 10} 144 90 S178 ${100 - 6 * i} 230 25`} />;
        }
        return <ellipse key={i} style={style} cx="127" cy="114" rx="81" ry="39" transform={`rotate(${i * 7.2} 127 114)`} />;
      })}
    </svg>
  );
}
