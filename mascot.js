// Basis the bull: an original inline-SVG mascot. Moods: idle, cheer, wince, boss, sleepy, think.
(function (root) {
  const eyes = {
    idle: `<circle cx="44" cy="52" r="6" fill="#2a1a12"/><circle cx="76" cy="52" r="6" fill="#2a1a12"/><circle cx="46" cy="50" r="2" fill="#fff"/><circle cx="78" cy="50" r="2" fill="#fff"/>`,
    think: `<circle cx="46" cy="50" r="6" fill="#2a1a12"/><circle cx="78" cy="50" r="6" fill="#2a1a12"/><circle cx="48" cy="48" r="2" fill="#fff"/><circle cx="80" cy="48" r="2" fill="#fff"/><path d="M36 40 L52 42" stroke="#2a1a12" stroke-width="3" stroke-linecap="round"/>`,
    cheer: `<path d="M37 54 Q44 44 51 54" stroke="#2a1a12" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M69 54 Q76 44 83 54" stroke="#2a1a12" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    wince: `<path d="M37 47 L51 55 M37 55 L51 47" stroke="#2a1a12" stroke-width="4" stroke-linecap="round"/><path d="M69 55 L83 47 M69 47 L83 55" stroke="#2a1a12" stroke-width="4" stroke-linecap="round"/>`,
    boss: `<rect x="32" y="44" width="24" height="13" rx="4" fill="#111"/><rect x="64" y="44" width="24" height="13" rx="4" fill="#111"/><path d="M56 49 H64" stroke="#111" stroke-width="3"/><path d="M36 47 L44 47" stroke="#fff" stroke-width="2" opacity=".6"/>`,
    sleepy: `<path d="M37 53 Q44 58 51 53" stroke="#2a1a12" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M69 53 Q76 58 83 53" stroke="#2a1a12" stroke-width="4" fill="none" stroke-linecap="round"/><text x="92" y="30" font-size="14" font-weight="800" fill="#8b7cf6">z</text><text x="102" y="20" font-size="10" font-weight="800" fill="#8b7cf6">z</text>`,
  };
  const mouths = {
    idle: `<path d="M54 88 Q60 92 66 88" stroke="#2a1a12" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    think: `<path d="M54 90 H66" stroke="#2a1a12" stroke-width="3" stroke-linecap="round"/>`,
    cheer: `<path d="M50 86 Q60 100 70 86 Z" fill="#7a2e2e"/>`,
    wince: `<path d="M52 92 Q56 86 60 92 Q64 86 68 92" stroke="#2a1a12" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    boss: `<path d="M52 88 Q62 94 70 85" stroke="#2a1a12" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    sleepy: `<ellipse cx="60" cy="90" rx="4" ry="3" fill="#7a2e2e"/>`,
  };

  function basis(mood = "idle", size = 120) {
    const m = eyes[mood] ? mood : "idle";
    return `<svg class="basis basis-${m}" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="Basis the bull, ${m}">
  <path d="M22 38 Q4 30 8 10 Q16 26 32 28 Z" fill="#f4e9d8" stroke="#c9b89c" stroke-width="2"/>
  <path d="M98 38 Q116 30 112 10 Q104 26 88 28 Z" fill="#f4e9d8" stroke="#c9b89c" stroke-width="2"/>
  <ellipse cx="16" cy="56" rx="12" ry="7" fill="#c8743a" transform="rotate(-20 16 56)"/>
  <ellipse cx="104" cy="56" rx="12" ry="7" fill="#c8743a" transform="rotate(20 104 56)"/>
  <rect x="20" y="24" width="80" height="80" rx="36" fill="#e08a46"/>
  <path d="M48 26 Q60 16 72 26 Q66 34 60 30 Q54 34 48 26 Z" fill="#b8642c"/>
  ${eyes[m]}
  <ellipse cx="60" cy="82" rx="26" ry="18" fill="#f7b7a3"/>
  <ellipse cx="51" cy="79" rx="4" ry="5" fill="#b56b5c"/><ellipse cx="69" cy="79" rx="4" ry="5" fill="#b56b5c"/>
  ${mouths[m]}
  <circle cx="60" cy="100" r="5" fill="none" stroke="#ffd43b" stroke-width="3"/>
</svg>`;
  }
  root.Basis = basis;
})(self);
