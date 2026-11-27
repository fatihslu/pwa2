// Biomechanical SVG Exercise Diagrams (Offline-first, crisp at any resolution)
// Target muscles highlighted in #FF5A36, movement arrows in #10B981

function getExerciseSVG(key) {
  const wrap = (inner, label = '') => `
    <svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
      <defs>
        <linearGradient id="dbGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#E2E8F0"/>
          <stop offset="100%" stop-color="#64748B"/>
        </linearGradient>
        <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981"/>
        </marker>
      </defs>
      <rect width="220" height="150" rx="12" fill="#0B0E14"/>
      <line x1="16" y1="134" x2="204" y2="134" stroke="#1E293B" stroke-width="2" stroke-linecap="round"/>
      ${inner}
    </svg>`;

  const db = (x, y, rot = 0) => `
    <g transform="translate(${x},${y}) rotate(${rot})">
      <rect x="-11" y="-2.5" width="22" height="5" rx="2" fill="#94A3B8"/>
      <rect x="-14" y="-7" width="5" height="14" rx="2" fill="url(#dbGrad)"/>
      <rect x="9" y="-7" width="5" height="14" rx="2" fill="url(#dbGrad)"/>
    </g>`;

  const diagrams = {
    dumbbell_curl: wrap(`
      <!-- Standing Curl -->
      <circle cx="95" cy="28" r="10" fill="#475569"/>
      <path d="M95 38 L95 82 M95 82 L85 132 M95 82 L105 132" stroke="#64748B" stroke-width="8" stroke-linecap="round"/>
      <!-- Upper arm + Bicep highlight -->
      <line x1="95" y1="45" x2="95" y2="75" stroke="#FF5A36" stroke-width="9" stroke-linecap="round"/>
      <!-- Forearm start (ghost) & end -->
      <line x1="95" y1="75" x2="98" y2="104" stroke="#334155" stroke-width="6" stroke-dasharray="3 3" stroke-linecap="round"/>
      <line x1="95" y1="75" x2="122" y2="54" stroke="#94A3B8" stroke-width="7" stroke-linecap="round"/>
      ${db(124, 52, -25)}
      <path d="M112 102 Q132 82 126 62" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
      <text x="150" y="34" fill="#9CA3AF" font-size="10" font-weight="700">BICEPS</text>
    `, 'Ayakta Dambıl Curl'),

    hammer_curl: wrap(`
      <circle cx="95" cy="28" r="10" fill="#475569"/>
      <path d="M95 38 L95 82 M95 82 L85 132 M95 82 L105 132" stroke="#64748B" stroke-width="8" stroke-linecap="round"/>
      <line x1="95" y1="45" x2="95" y2="75" stroke="#FF5A36" stroke-width="9" stroke-linecap="round"/>
      <line x1="95" y1="75" x2="124" y2="56" stroke="#FF5A36" stroke-width="6" stroke-linecap="round"/>
      <!-- Vertical hammer dumbbell -->
      <g transform="translate(126,54) rotate(90)">
        <rect x="-11" y="-2.5" width="22" height="5" rx="2" fill="#94A3B8"/>
        <rect x="-14" y="-7" width="5" height="14" rx="2" fill="url(#dbGrad)"/>
        <rect x="9" y="-7" width="5" height="14" rx="2" fill="url(#dbGrad)"/>
      </g>
      <path d="M110 100 Q132 82 128 65" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
      <text x="144" y="34" fill="#9CA3AF" font-size="9.5" font-weight="700">BRACHIALIS</text>
    `, 'Hammer Curl'),

    concentration_curl: wrap(`
      <!-- Chair/Seat -->
      <path d="M55 92 L95 92 L95 132 M62 92 L62 132" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <circle cx="95" cy="36" r="10" fill="#475569"/>
      <path d="M92 46 L78 90 L114 92 L118 132" stroke="#64748B" stroke-width="8" stroke-linecap="round" fill="none"/>
      <!-- Brace arm -->
      <line x1="90" y1="52" x2="106" y2="82" stroke="#FF5A36" stroke-width="8" stroke-linecap="round"/>
      <line x1="106" y1="82" x2="122" y2="62" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      ${db(124, 60, -20)}
      <path d="M116 105 Q134 86 126 70" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
    `, 'Konsantrasyon Curl'),

    wrist_curl: wrap(`
      <path d="M45 96 L88 96 L88 132 M52 96 L52 132" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <circle cx="72" cy="40" r="9" fill="#475569"/>
      <path d="M72 50 L68 94 L106 94 L108 132" stroke="#64748B" stroke-width="8" stroke-linecap="round" fill="none"/>
      <!-- Forearm resting on knee -->
      <line x1="74" y1="56" x2="112" y2="90" stroke="#FF5A36" stroke-width="7" stroke-linecap="round"/>
      <line x1="112" y1="90" x2="132" y2="82" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/>
      ${db(134, 80, 15)}
      <path d="M132 96 Q142 88 136 74" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
      <text x="142" y="56" fill="#9CA3AF" font-size="9.5" font-weight="700">ÖN KOL</text>
    `, 'Ön Kol Bilek Curl'),

    bent_over_row: wrap(`
      <circle cx="136" cy="44" r="10" fill="#475569"/>
      <!-- Torso hinged forward + Back highlight -->
      <line x1="128" y1="52" x2="80" y2="76" stroke="#FF5A36" stroke-width="10" stroke-linecap="round"/>
      <path d="M80 76 L76 105 L82 132" stroke="#64748B" stroke-width="8" stroke-linecap="round" fill="none"/>
      <!-- Pulling arm -->
      <line x1="122" y1="56" x2="108" y2="82" stroke="#94A3B8" stroke-width="7" stroke-linecap="round"/>
      <line x1="108" y1="82" x2="122" y2="92" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      ${db(124, 96, 0)}
      <path d="M124 116 L112 92" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
      <text x="42" y="42" fill="#9CA3AF" font-size="9.5" font-weight="700">SIRT & BICEPS</text>
    `, 'Bent Over Row'),

    single_arm_row: wrap(`
      <!-- Bench/Chair support -->
      <path d="M126 78 L166 78 L166 132 M132 78 L132 132" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <circle cx="132" cy="44" r="9" fill="#475569"/>
      <line x1="124" y1="52" x2="78" y2="74" stroke="#FF5A36" stroke-width="10" stroke-linecap="round"/>
      <path d="M78 74 L74 104 L80 132" stroke="#64748B" stroke-width="8" stroke-linecap="round" fill="none"/>
      <line x1="122" y1="54" x2="136" y2="78" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
      <line x1="108" y1="60" x2="96" y2="92" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      ${db(96, 98, 0)}
      <path d="M96 116 L96 90" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
    `, 'Tek Kol Row'),

    floor_press: wrap(`
      <!-- Floor mat -->
      <rect x="34" y="124" width="152" height="6" rx="3" fill="#1E293B"/>
      <circle cx="62" cy="112" r="9" fill="#475569"/>
      <!-- Lying torso + Chest highlight -->
      <line x1="72" y1="116" x2="122" y2="116" stroke="#FF5A36" stroke-width="10" stroke-linecap="round"/>
      <path d="M122 116 L146 92 L166 122" stroke="#64748B" stroke-width="8" stroke-linecap="round" fill="none"/>
      <!-- Pressing arms -->
      <line x1="90" y1="114" x2="90" y2="66" stroke="#94A3B8" stroke-width="7" stroke-linecap="round"/>
      ${db(90, 62, 0)}
      <path d="M108 92 L108 62" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
      <text x="120" y="54" fill="#9CA3AF" font-size="9.5" font-weight="700">GÖĞÜS & TRICEPS</text>
    `, 'Zeminde Göğüs Press'),

    close_grip_floor_press: wrap(`
      <rect x="34" y="124" width="152" height="6" rx="3" fill="#1E293B"/>
      <circle cx="62" cy="112" r="9" fill="#475569"/>
      <line x1="72" y1="116" x2="122" y2="116" stroke="#64748B" stroke-width="10" stroke-linecap="round"/>
      <path d="M122 116 L146 92 L166 122" stroke="#64748B" stroke-width="8" stroke-linecap="round" fill="none"/>
      <!-- Triceps highlighted arm -->
      <line x1="90" y1="114" x2="90" y2="66" stroke="#FF5A36" stroke-width="7" stroke-linecap="round"/>
      ${db(90, 62, 90)}
      <path d="M108 94 L108 62" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
      <text x="118" y="52" fill="#9CA3AF" font-size="9.5" font-weight="700">DAR TUTUŞ TRICEPS</text>
    `, 'Dar Tutuş Zemin Press'),

    floor_fly: wrap(`
      <rect x="34" y="124" width="152" height="6" rx="3" fill="#1E293B"/>
      <circle cx="110" cy="40" r="9" fill="#475569"/>
      <ellipse cx="110" cy="64" rx="22" ry="12" fill="#FF5A36" opacity="0.85"/>
      <!-- Arms opening wide -->
      <path d="M90 60 L54 74" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      <path d="M130 60 L166 74" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      ${db(50, 76, 90)}
      ${db(170, 76, 90)}
      <path d="M56 62 Q82 34 102 44" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
      <path d="M164 62 Q138 34 118 44" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
    `, 'Zeminde Göğüs Açış'),

    lateral_raise: wrap(`
      <circle cx="110" cy="28" r="10" fill="#475569"/>
      <path d="M110 38 L110 84 M110 84 L98 132 M110 84 L122 132" stroke="#64748B" stroke-width="8" stroke-linecap="round"/>
      <!-- Shoulders highlight -->
      <circle cx="94" cy="46" r="7" fill="#FF5A36"/>
      <circle cx="126" cy="46" r="7" fill="#FF5A36"/>
      <!-- Arms out to sides -->
      <line x1="94" y1="46" x2="50" y2="52" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      <line x1="126" y1="46" x2="170" y2="52" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      ${db(46, 54, 0)}
      ${db(174, 54, 0)}
      <path d="M62 84 Q50 70 52 58" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
      <path d="M158 84 Q170 70 168 58" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
    `, 'Yana Omuz Açış'),

    overhead_triceps: wrap(`
      <circle cx="105" cy="38" r="10" fill="#475569"/>
      <path d="M105 48 L105 90 M105 90 L95 132 M105 90 L115 132" stroke="#64748B" stroke-width="8" stroke-linecap="round"/>
      <!-- Triceps upper arm vertical -->
      <line x1="102" y1="48" x2="98" y2="18" stroke="#FF5A36" stroke-width="8" stroke-linecap="round"/>
      <!-- Forearm behind head -> up -->
      <line x1="98" y1="18" x2="82" y2="34" stroke="#475569" stroke-width="5" stroke-dasharray="3 3" stroke-linecap="round"/>
      <line x1="98" y1="18" x2="118" y2="12" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      ${db(122, 12, 90)}
      <path d="M76 32 Q90 10 112 10" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
      <text x="136" y="42" fill="#9CA3AF" font-size="9.5" font-weight="700">TRICEPS</text>
    `, 'Baş Üstü Triceps Extension'),

    triceps_kickback: wrap(`
      <circle cx="136" cy="46" r="10" fill="#475569"/>
      <line x1="128" y1="54" x2="82" y2="76" stroke="#64748B" stroke-width="10" stroke-linecap="round"/>
      <path d="M82 76 L78 106 L84 132" stroke="#64748B" stroke-width="8" stroke-linecap="round" fill="none"/>
      <!-- Upper arm fixed parallel + Triceps highlight -->
      <line x1="122" y1="58" x2="96" y2="64" stroke="#FF5A36" stroke-width="7" stroke-linecap="round"/>
      <!-- Forearm kicked back -->
      <line x1="96" y1="64" x2="64" y2="62" stroke="#FF5A36" stroke-width="6" stroke-linecap="round"/>
      ${db(60, 62, 90)}
      <path d="M96 92 Q78 88 68 68" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
    `, 'Triceps Kickback'),

    floor_skull_crusher: wrap(`
      <rect x="34" y="124" width="152" height="6" rx="3" fill="#1E293B"/>
      <circle cx="64" cy="112" r="9" fill="#475569"/>
      <line x1="74" y1="116" x2="124" y2="116" stroke="#64748B" stroke-width="10" stroke-linecap="round"/>
      <path d="M124 116 L146 92 L166 122" stroke="#64748B" stroke-width="8" stroke-linecap="round" fill="none"/>
      <!-- Upper arm vertical, forearm hinged -->
      <line x1="88" y1="112" x2="88" y2="76" stroke="#FF5A36" stroke-width="7" stroke-linecap="round"/>
      <line x1="88" y1="76" x2="62" y2="86" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      ${db(58, 88, 20)}
      <path d="M62 76 Q74 58 90 56" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
    `, 'Zeminde Skull Crusher'),

    goblet_squat: wrap(`
      <circle cx="110" cy="36" r="10" fill="#475569"/>
      <!-- Squatting torso & legs -->
      <path d="M110 46 L100 84 L126 96 L112 132" stroke="#FF5A36" stroke-width="9" stroke-linecap="round" fill="none"/>
      <line x1="106" y1="54" x2="128" y2="62" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      ${db(132, 62, 90)}
      <path d="M80 62 L80 96" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
      <text x="144" y="42" fill="#9CA3AF" font-size="9.5" font-weight="700">BACAK & CORE</text>
    `, 'Goblet Squat'),

    dumbbell_rdl: wrap(`
      <circle cx="138" cy="48" r="10" fill="#475569"/>
      <line x1="130" y1="56" x2="86" y2="74" stroke="#64748B" stroke-width="10" stroke-linecap="round"/>
      <!-- Hamstring highlight -->
      <line x1="86" y1="74" x2="90" y2="132" stroke="#FF5A36" stroke-width="9" stroke-linecap="round"/>
      <line x1="124" y1="60" x2="112" y2="104" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      ${db(112, 108, 0)}
      <path d="M148 76 L148 48" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
    `, 'Dambıl RDL'),

    reverse_lunge: wrap(`
      <circle cx="112" cy="32" r="10" fill="#475569"/>
      <line x1="112" y1="42" x2="112" y2="82" stroke="#64748B" stroke-width="9" stroke-linecap="round"/>
      <!-- Front & Back bent legs -->
      <path d="M112 82 L140 94 L140 132" stroke="#FF5A36" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M112 82 L82 114 L62 128" stroke="#FF5A36" stroke-width="8" stroke-linecap="round" fill="none"/>
      <line x1="112" y1="50" x2="112" y2="88" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      ${db(112, 92, 0)}
    `, 'Geriye Adım Lunge'),

    plank: wrap(`
      <rect x="26" y="124" width="168" height="6" rx="3" fill="#1E293B"/>
      <circle cx="60" cy="86" r="9" fill="#475569"/>
      <line x1="68" y1="92" x2="168" y2="116" stroke="#FF5A36" stroke-width="9" stroke-linecap="round"/>
      <path d="M68 94 L66 122 L82 122" stroke="#94A3B8" stroke-width="6" stroke-linecap="round" fill="none"/>
      <text x="98" y="76" fill="#10B981" font-size="10" font-weight="700">DÜZ OMURGA • CORE</text>
    `, 'Plank'),

    superman_hold: wrap(`
      <rect x="26" y="124" width="168" height="6" rx="3" fill="#1E293B"/>
      <circle cx="68" cy="96" r="8" fill="#475569"/>
      <path d="M38 88 L74 108 L134 112 L176 96" stroke="#FF5A36" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M40 106 L40 84" fill="none" stroke="#10B981" stroke-width="2" marker-end="url(#arrow)"/>
      <path d="M174 114 L174 92" fill="none" stroke="#10B981" stroke-width="2" marker-end="url(#arrow)"/>
      <text x="86" y="76" fill="#9CA3AF" font-size="9.5" font-weight="700">POSTÜR & SIRT</text>
    `, 'Superman Postür'),

    arnold_press: wrap(`
      <circle cx="110" cy="36" r="10" fill="#475569"/>
      <path d="M110 46 L110 90 M110 90 L98 132 M110 90 L122 132" stroke="#64748B" stroke-width="8" stroke-linecap="round"/>
      <circle cx="94" cy="52" r="7" fill="#FF5A36"/>
      <circle cx="126" cy="52" r="7" fill="#FF5A36"/>
      <path d="M94 52 L82 28" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      <path d="M126 52 L138 28" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      ${db(80, 24, 0)}
      ${db(140, 24, 0)}
      <path d="M72 48 L72 24" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
      <path d="M148 48 L148 24" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
    `, 'Arnold Press'),

    rear_delt_fly: wrap(`
      <circle cx="136" cy="48" r="10" fill="#475569"/>
      <line x1="128" y1="56" x2="82" y2="76" stroke="#64748B" stroke-width="10" stroke-linecap="round"/>
      <path d="M82 76 L78 106 L84 132" stroke="#64748B" stroke-width="8" stroke-linecap="round" fill="none"/>
      <circle cx="120" cy="60" r="7" fill="#FF5A36"/>
      <line x1="120" y1="60" x2="148" y2="72" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      ${db(152, 74, 90)}
      <path d="M124 96 Q146 92 152 78" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
    `, 'Arka Omuz Açış'),

    dumbbell_shrug: wrap(`
      <circle cx="110" cy="28" r="10" fill="#475569"/>
      <!-- Traps highlight -->
      <path d="M92 44 L110 38 L128 44" stroke="#FF5A36" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path d="M110 42 L110 88 M110 88 L98 132 M110 88 L122 132" stroke="#64748B" stroke-width="8" stroke-linecap="round"/>
      <line x1="90" y1="46" x2="86" y2="88" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      <line x1="130" y1="46" x2="134" y2="88" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      ${db(86, 92, 0)}
      ${db(134, 92, 0)}
      <path d="M74 58 L74 38" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
      <path d="M146 58 L146 38" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
    `, 'Dambıl Shrug'),

    zottman_curl: wrap(`
      <circle cx="95" cy="28" r="10" fill="#475569"/>
      <path d="M95 38 L95 82 M95 82 L85 132 M95 82 L105 132" stroke="#64748B" stroke-width="8" stroke-linecap="round"/>
      <line x1="95" y1="45" x2="95" y2="75" stroke="#FF5A36" stroke-width="9" stroke-linecap="round"/>
      <line x1="95" y1="75" x2="124" y2="54" stroke="#FF5A36" stroke-width="6" stroke-linecap="round"/>
      ${db(126, 52, -20)}
      <path d="M138 42 A12 12 0 1 1 138 62" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
      <text x="150" y="54" fill="#9CA3AF" font-size="9" font-weight="700">ÇEVİR</text>
    `, 'Zottman Curl'),

    reverse_curl: wrap(`
      <circle cx="95" cy="28" r="10" fill="#475569"/>
      <path d="M95 38 L95 82 M95 82 L85 132 M95 82 L105 132" stroke="#64748B" stroke-width="8" stroke-linecap="round"/>
      <line x1="95" y1="45" x2="95" y2="75" stroke="#94A3B8" stroke-width="8" stroke-linecap="round"/>
      <line x1="95" y1="75" x2="124" y2="56" stroke="#FF5A36" stroke-width="7" stroke-linecap="round"/>
      ${db(126, 54, 0)}
      <path d="M112 100 Q132 82 126 64" fill="none" stroke="#10B981" stroke-width="2.5" marker-end="url(#arrow)"/>
      <text x="142" y="34" fill="#9CA3AF" font-size="9.5" font-weight="700">TERS ÖN KOL</text>
    `, 'Ters Tutuş Curl')
  };

  return diagrams[key] || diagrams.dumbbell_curl;
}
