/* Original NextStep line illustrations. Decorative, local and resolution-independent. */
'use strict';
window.NEXTSTEP_ART = kind => {
 const scenes = {
  home: '<path d="M36 64 76 30l40 34M45 58v46h62V58M69 104V78h18v26M53 68h10v12H53"/><path d="M122 104V78m0 13c-14 0-16-12-16-12 14-2 16 12 16 12Zm0-6c15-2 18-16 18-16-16 0-18 16-18 16Z"/>',
  path: '<path d="M48 108c-30-24 4-37 28-42s36-21 11-34M68 108c-25-19 9-29 31-35s36-25 10-41M37 89V46m0 22c-19 0-22-18-22-18 19-1 22 18 22 18Zm0-10c17-1 23-20 23-20-20 0-23 20-23 20Z"/><circle cx="107" cy="24" r="7"/>',
  people: '<circle cx="60" cy="48" r="12"/><circle cx="98" cy="54" r="10"/><path d="M36 102V88c0-29 48-29 48 0v14M89 76c20-8 32 5 32 21v5M49 88v14m23-14v14M36 106h87"/>',
  folder: '<path d="M37 98V48h32l10 12h48l-9 38H37Zm0-38h90M51 49V28h48l14 14v18M99 28v15h14M63 41h22M63 51h26"/><path d="m77 80 7 7 15-16"/>',
  growth: '<path d="M64 109h38l6-30H58l6 30Zm19-31V30m0 31c-27 1-34-25-34-25 30-2 34 25 34 25Zm0-14c25 0 33-25 33-25-27-2-33 25-33 25ZM49 109h66"/>',
 };
 return '<svg class="crimson-illustration" data-illustration="'+(scenes[kind]?kind:'path')+'" aria-hidden="true" focusable="false" viewBox="0 0 160 128" fill="none"><path d="M21 100V64a59 59 0 0 1 118 0v36Z" fill="#eee2d0"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(scenes[kind]||scenes.path)+'<path d="M20 112h119" opacity=".35"/></g></svg>';
};
