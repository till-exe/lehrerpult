<script>
  // Schlichte Illustrationen für die Folien, in den Farben des Farbschemas.
  let { kind } = $props();
</script>

<svg viewBox="30 20 350 265" role="img" aria-hidden="true">
  <!-- Boden -->
  <ellipse cx="200" cy="268" rx="170" ry="16" fill="var(--accent-soft)" />

  {#if kind === 'start'}
    <!-- Schreibtisch -->
    <rect x="50" y="150" width="300" height="18" rx="7" fill="var(--accent)" />
    <rect x="72" y="168" width="14" height="96" rx="5" fill="var(--accent)" opacity="0.85" />
    <rect x="314" y="168" width="14" height="96" rx="5" fill="var(--accent)" opacity="0.85" />
    <!-- Bücherstapel -->
    <rect x="78" y="128" width="96" height="22" rx="4" fill="var(--accent-2)" />
    <rect x="84" y="108" width="86" height="20" rx="4" fill="var(--wheel-4)" />
    <rect x="90" y="134" width="70" height="3" rx="1.5" fill="#fff" opacity="0.6" />
    <rect x="96" y="113" width="62" height="3" rx="1.5" fill="#fff" opacity="0.6" />
    <!-- Heft, aufgeschlagen -->
    <path d="M186 148 L192 120 Q212 114 232 122 L232 148 Z" fill="#fff" stroke="var(--line-strong)" stroke-width="2.5" stroke-linejoin="round" />
    <path d="M278 148 L272 120 Q252 114 232 122 L232 148 Z" fill="#fff" stroke="var(--line-strong)" stroke-width="2.5" stroke-linejoin="round" />
    <path d="M198 130 h26 M197 138 h27 M240 130 h26 M240 138 h27" stroke="var(--accent-soft)" stroke-width="3" stroke-linecap="round" />
    <!-- Stift -->
    <rect x="200" y="140" width="62" height="7" rx="3.5" fill="var(--accent-2)" transform="rotate(-14 231 143)" />
    <path d="M258 128 l10 -3 -6 8 z" fill="var(--text)" transform="rotate(-14 231 143)" opacity="0.8" />
    <!-- Stiftebecher -->
    <rect x="292" y="106" width="20" height="58" rx="2" fill="var(--accent-2)" transform="rotate(-8 302 135)" />
    <rect x="304" y="100" width="6" height="58" rx="2" fill="var(--wheel-4)" transform="rotate(10 307 130)" />
    <rect x="290" y="114" width="40" height="36" rx="8" fill="var(--accent-2-soft)" stroke="var(--accent-2)" stroke-width="3" />
    <!-- kleiner Stern -->
    <path d="M335 60 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z" fill="var(--accent-2)" opacity="0.8" />
    <circle cx="70" cy="70" r="6" fill="var(--accent)" opacity="0.25" />
    <circle cx="100" cy="48" r="4" fill="var(--accent-2)" opacity="0.5" />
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
    <!-- Fenster, geöffnet -->
    <rect x="70" y="30" width="170" height="170" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="5" />
    <circle cx="190" cy="78" r="20" fill="var(--accent-2)" />
    <path d="M86 170 q30 -34 64 -10 q28 -30 74 4 v26 h-138 z" fill="var(--accent)" opacity="0.35" />
    <path d="M100 66 q14 -10 28 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" />
    <path d="M240 34 l60 24 v130 l-60 12 z" fill="#fff" stroke="var(--accent)" stroke-width="5" stroke-linejoin="round" />
    <rect x="56" y="200" width="200" height="12" rx="5" fill="var(--accent)" />
    <!-- Wasserglas -->
    <path d="M292 152 h40 l-6 58 h-28 z" fill="var(--accent-soft)" stroke="var(--wheel-4)" stroke-width="3.5" stroke-linejoin="round" />
    <path d="M296 176 h32 l-3 32 h-26 z" fill="var(--wheel-4)" opacity="0.35" />
    <rect x="318" y="128" width="5" height="50" rx="2" fill="var(--accent-2)" transform="rotate(12 320 150)" />
    <!-- Pflanze -->
    <rect x="96" y="178" width="30" height="24" rx="5" fill="var(--accent-2)" />
    <path d="M111 178 q-22 -18 -10 -36 q8 16 10 36 q2 -28 18 -34 q4 20 -18 34" fill="var(--accent)" />
    <!-- Luft -->
    <path d="M330 70 q14 -8 28 0 t28 0" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" opacity="0.5" />
    <path d="M318 96 q14 -8 28 0 t28 0" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" opacity="0.35" />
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
