// Original line-up of simplified American landmarks for the homepage hero,
// left to right: Golden Gate Bridge, Space Needle, Gateway Arch, Empire State
// Building, US Capitol, plus plain filler blocks.
export default function UsaSkyline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 200" preserveAspectRatio="xMidYMax meet" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round">
        {/* Golden Gate Bridge */}
        <path d="M20 160H330M85 200V60M99 200V60M251 200V60M265 200V60M85 84H99M85 112H99M251 84H265M251 112H265" />
        <path d="M20 150Q60 120 92 62Q175 190 258 62Q290 120 330 150" />
        <path strokeWidth={1.6} d="M120 160V106M145 160V131M175 160V141M205 160V131M230 160V106M60 160V118M290 160V118" />
        {/* Gateway Arch */}
        <path strokeWidth={9} d="M520 198C526 20 634 20 640 198" />
      </g>
      <g fill="currentColor">
        {/* Space Needle */}
        <path d="M418 200L428 92H434L444 200H436L431 128L426 200Z" />
        <path d="M400 80Q431 62 462 80L446 92H416Z" />
        <rect x="429" y="34" width="4" height="34" />
        {/* Empire State Building */}
        <path d="M722 200V130H732V92H742V64H752V44H758V30H761V8H765V30H768V44H774V64H784V92H794V130H804V200Z" />
        {/* US Capitol */}
        <path d="M880 200V158H944V146H1056V158H1120V200Z" />
        <path d="M956 146V132H1044V146ZM964 132Q964 84 1000 80Q1036 84 1036 132Z" />
        <rect x="992" y="64" width="16" height="18" />
        <rect x="998" y="48" width="4" height="18" />
        {/* filler blocks */}
        <g opacity={0.45}>
          <rect x="350" y="150" width="26" height="50" />
          <rect x="470" y="140" width="30" height="60" />
          <rect x="664" y="118" width="28" height="82" />
          <rect x="694" y="146" width="22" height="54" />
          <rect x="814" y="112" width="24" height="88" />
          <rect x="842" y="140" width="30" height="60" />
          <rect x="1136" y="126" width="24" height="74" />
          <rect x="1164" y="152" width="28" height="48" />
        </g>
      </g>
    </svg>
  );
}
