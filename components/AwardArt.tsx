export function AwardArt({ index }: { index: number }) {
  return (
    <svg className="award-art" aria-hidden viewBox="0 0 180 150" fill="none" stroke="#413553" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="90" cy="75" r="64" fill="#fffcf2" opacity=".6" stroke="none" />
      {index === 0 && <>
        <path d="M56 39H26q-4 44 47 44m51-44h30q4 44-47 44" strokeWidth="6" />
        <path d="M49 26h82q-3 57-34 63v19l19 8H64l19-8V89Q52 83 49 26Z" fill="#ffe096" />
        <path d="M64 41q0 19 12 29" stroke="#fffcf2" strokeWidth="6" />
        <path d="M53 116h74v16H53Z" fill="#ae95e6" />
        <path d="M90 41l5 10 11 2-8 8 2 12-10-6-10 6 2-12-8-8 11-2z" fill="#ffa483" />
      </>}
      {index === 1 && <>
        <rect x="32" y="35" width="116" height="79" rx="9" fill="#b8a5ed" />
        <rect x="41" y="44" width="98" height="60" rx="4" fill="#fffef8" />
        <path d="M21 114h138l-10 12H31Z" fill="#a9e5d3" />
        <path d="M72 61 57 74l15 12m36-25 15 13-15 12M96 58 84 91" strokeWidth="5" />
      </>}
      {index === 2 && <>
        <path d="M60 81 43 134l23-8 11 14 17-54m27-5 17 53-23-8-11 14-17-54" fill="#bfade8" />
        <circle cx="90" cy="60" r="43" fill="#ffcc89" />
        <circle cx="90" cy="60" r="34" fill="#fff1b9" />
        <path d="M68 61h12l7-17 8 32 7-15h10" stroke="#a34b6b" strokeWidth="5" />
      </>}
      {index === 3 && <>
        <path d="M44 68v33q45 32 92 0V68" fill="#b6a1e6" />
        <path d="M14 61 89 28l77 33-77 33Z" fill="#c5b7f6" />
        <path d="m88 59 59 7v36" />
        <path d="m147 95-7 21h14Z" fill="#ffd891" />
      </>}
      <path d="M28 14v14m-7-7h14m107-9v9m-5-5h10" />
    </svg>
  );
}
