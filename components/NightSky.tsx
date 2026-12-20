export function NightSky({ x, y, radius }: { x: number; y: number; radius: number }) {
  return (
    <g className="night-sky" fill="#fff0bf" stroke="none">
      <g transform={`translate(${x} ${y}) scale(${radius / 20})`}>
        <path d="M6-19A20 20 0 1 0 19 6 17 17 0 0 1 6-19Z" />
      </g>
      {[[32, 10], [70, 31], [126, 15], [199, 24], [223, 8], [279, 19], [310, 6], [365, 22], [390, 10], [433, 32], [457, 9]].map(([cx, cy], i) => (
        <path key={cx} transform={`translate(${cx} ${cy}) scale(${i % 3 ? .58 : 1})`} d="M0-5Q0 0 4 0Q0 0 0 5Q0 0-4 0Q0 0 0-5" />
      ))}
    </g>
  );
}
