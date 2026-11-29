<script>
  // Schlichte Illustrationen für die Folien, in den Farben des Farbschemas.
  let { kind } = $props();
</script>

<svg viewBox="30 20 350 265" role="img" aria-hidden="true">
  <!-- Boden -->
  <ellipse cx="200" cy="268" rx="170" ry="16" fill="var(--accent-soft)" />

  {#if kind === 'start'}
    <!-- Schreibtisch, leicht von oben gesehen -->
    <path d="M78 150 H322 L356 214 H44 Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="4" stroke-linejoin="round" />
    <rect x="40" y="212" width="320" height="16" rx="5" fill="var(--accent)" />
    <rect x="60" y="228" width="14" height="40" rx="4" fill="var(--accent)" opacity="0.85" />
    <rect x="326" y="228" width="14" height="40" rx="4" fill="var(--accent)" opacity="0.85" />

    <!-- Buch, geschlossen -->
    <g transform="rotate(-7 118 182)">
      <rect x="82" y="160" width="72" height="46" rx="4" fill="var(--accent-2)" />
      <rect x="82" y="160" width="12" height="46" rx="3" fill="var(--text)" opacity="0.18" />
      <rect x="102" y="170" width="40" height="5" rx="2.5" fill="#fff" opacity="0.75" />
      <rect x="102" y="180" width="28" height="4" rx="2" fill="#fff" opacity="0.55" />
    </g>

    <!-- Heft, aufgeschlagen -->
    <g transform="rotate(3 212 182)">
      <rect x="168" y="160" width="88" height="46" rx="3" fill="#fff" stroke="var(--line-strong)" stroke-width="2" />
      <line x1="212" y1="160" x2="212" y2="206" stroke="var(--line-strong)" stroke-width="2" />
      <path d="M176 172 h28 M176 181 h28 M176 190 h20 M220 172 h28 M220 181 h22" stroke="var(--wheel-4)" stroke-width="2.5" stroke-linecap="round" opacity="0.45" />
    </g>

    <!-- Zwei Stifte -->
    <g transform="rotate(-18 300 178)">
      <rect x="272" y="170" width="50" height="8" rx="2" fill="var(--wheel-4)" />
      <rect x="266" y="170" width="8" height="8" rx="2" fill="var(--accent-2-soft)" stroke="var(--accent-2)" stroke-width="1.5" />
      <path d="M322 170 L334 174 L322 178 Z" fill="#f1dcc0" />
      <path d="M330 172.7 L334 174 L330 175.3 Z" fill="var(--text)" />
    </g>
    <g transform="rotate(-6 300 196)">
      <rect x="276" y="192" width="46" height="8" rx="2" fill="var(--accent)" />
      <rect x="270" y="192" width="8" height="8" rx="2" fill="var(--accent-2-soft)" stroke="var(--accent-2)" stroke-width="1.5" />
      <path d="M322 192 L334 196 L322 200 Z" fill="#f1dcc0" />
      <path d="M330 194.7 L334 196 L330 197.3 Z" fill="var(--text)" />
    </g>

    <!-- Kleine Akzente -->
    <path d="M318 74 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z" fill="var(--accent-2)" opacity="0.8" />
    <circle cx="84" cy="96" r="7" fill="var(--accent)" opacity="0.2" />
    <circle cx="112" cy="72" r="4" fill="var(--accent-2)" opacity="0.5" />
  {:else if kind === 'group'}
    <!-- Personen -->
    {#each [[110, 'var(--accent)'], [200, 'var(--accent-2)'], [290, 'var(--wheel-4)']] as [x, c]}
      <circle cx={x} cy="108" r="24" fill={c} opacity="0.9" />
      <path d="M{x - 40} 196 q0 -54 40 -54 q40 0 40 54 z" fill={c} opacity="0.75" />
    {/each}
    <!-- Tisch -->
    <ellipse cx="200" cy="208" rx="150" ry="34" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="3" />
    <rect x="150" y="194" width="58" height="24" rx="4" fill="#fff" stroke="var(--line-strong)" stroke-width="2" transform="rotate(-6 179 206)" />
    <rect x="216" y="196" width="46" height="18" rx="4" fill="var(--accent-2)" transform="rotate(8 239 205)" />
    <!-- Sprechblasen -->
    <rect x="128" y="34" width="56" height="34" rx="12" fill="#fff" stroke="var(--line-strong)" stroke-width="2.5" />
    <path d="M146 68 l-4 12 14 -12" fill="#fff" stroke="var(--line-strong)" stroke-width="2.5" stroke-linejoin="round" />
    <circle cx="144" cy="51" r="3.5" fill="var(--muted)" /><circle cx="156" cy="51" r="3.5" fill="var(--muted)" /><circle cx="168" cy="51" r="3.5" fill="var(--muted)" />
    <rect x="236" y="24" width="64" height="38" rx="12" fill="var(--accent-2-soft)" stroke="var(--accent-2)" stroke-width="2.5" />
    <path d="M262 62 l6 12 6 -12" fill="var(--accent-2-soft)" stroke="var(--accent-2)" stroke-width="2.5" stroke-linejoin="round" />
    <path d="M252 43 l8 8 16 -16" fill="none" stroke="var(--accent-2)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
  {:else if kind === 'break'}
    <!-- Fenster mit geöffnetem Flügel -->
    <rect x="70" y="30" width="170" height="170" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="5" />
    <circle cx="190" cy="78" r="20" fill="var(--accent-2)" />
    <path d="M86 170 q30 -34 64 -10 q28 -30 74 4 v26 h-138 z" fill="var(--accent)" opacity="0.35" />
    <path d="M100 66 q14 -10 28 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" />
    <path d="M240 36 L284 54 V180 L240 196 Z" fill="#fff" stroke="var(--accent)" stroke-width="5" stroke-linejoin="round" />
    <!-- Fensterbank -->
    <rect x="56" y="200" width="300" height="12" rx="5" fill="var(--accent)" />
    <!-- Pflanze -->
    <rect x="96" y="176" width="30" height="24" rx="5" fill="var(--accent-2)" />
    <path d="M111 176 q-22 -18 -10 -36 q8 16 10 36 q2 -28 18 -34 q4 20 -18 34" fill="var(--accent)" />
    <!-- Wasserglas auf der Fensterbank -->
    <rect x="324" y="122" width="5" height="54" rx="2" fill="var(--accent-2)" transform="rotate(12 326 150)" />
    <path d="M300 144 h40 l-6 56 h-28 z" fill="var(--accent-soft)" stroke="var(--wheel-4)" stroke-width="3.5" stroke-linejoin="round" />
    <path d="M304 166 h32 l-3.5 32 h-25 z" fill="var(--wheel-4)" opacity="0.35" />
    <!-- frische Luft -->
    <path d="M300 74 q12 -8 24 0 t24 0" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" opacity="0.5" />
    <path d="M296 100 q12 -8 24 0 t24 0" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" opacity="0.35" />
  {:else}
    <!-- Rucksack -->
    <rect x="80" y="96" width="110" height="140" rx="30" fill="var(--accent)" />
    <path d="M110 96 v-14 a25 25 0 0 1 50 0 v14" fill="none" stroke="var(--accent)" stroke-width="10" />
    <rect x="100" y="166" width="70" height="52" rx="12" fill="#fff" opacity="0.25" />
    <rect x="100" y="166" width="70" height="10" rx="5" fill="#fff" opacity="0.35" />
    <!-- Bücherstapel, geschlossen -->
    <rect x="214" y="214" width="120" height="24" rx="4" fill="var(--accent-2)" />
    <rect x="222" y="190" width="104" height="24" rx="4" fill="var(--wheel-4)" />
    <rect x="230" y="168" width="88" height="22" rx="4" fill="var(--accent-2)" opacity="0.7" />
    <rect x="226" y="222" width="90" height="3" rx="1.5" fill="#fff" opacity="0.6" />
    <rect x="234" y="198" width="80" height="3" rx="1.5" fill="#fff" opacity="0.6" />
    <!-- Haken -->
    <circle cx="300" cy="96" r="38" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="4" />
    <path d="M282 96 l12 12 24 -24" fill="none" stroke="var(--accent)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
  {/if}
</svg>

<style>
  svg {
    width: 100%;
    height: auto;
    display: block;
  }
</style>
