<script>
  import Maximize from '@lucide/svelte/icons/maximize';
  import Minimize from '@lucide/svelte/icons/minimize';
  import Pencil from '@lucide/svelte/icons/pencil';
  import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
  import { onDestroy } from 'svelte';
  import { app } from '../../lib/store.svelte.js';
  import { api } from '../../lib/api.js';
  import { chime } from '../../lib/session.svelte.js';
  import { mmss } from '../../lib/timer.svelte.js';
  import { slides, saveSlideText, resetSlideText, fmtSecs } from '../../lib/slides.js';
  import SlideArt from './SlideArt.svelte';
  import Modal from '../Modal.svelte';

  let lang = $state(app.data.settings.slideLang ?? 'de');
  let current = $state('start');
  const all = $derived(slides());
  const slide = $derived(all.find((s) => s.id === current));
  const text = $derived(slide[lang]);

  // Eigener Countdown der Folie
  let total = $state(0);
  let remaining = $state(0);
  let running = $state(false);
  let done = $state(false);
  let endAt = 0;
  let tick = null;

  function stopTimer() {
    clearInterval(tick);
    if (running) api.keepAwake?.(false);
    running = false;
  }

  function startTimer(secs) {
    stopTimer();
    total = remaining = secs;
    done = false;
    endAt = Date.now() + secs * 1000;
    running = true;
    api.keepAwake?.(true);
    tick = setInterval(() => {
      remaining = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      if (remaining === 0) {
        stopTimer();
        done = true;
        chime();
      }
    }, 200);
  }

  function resetTimer() {
    stopTimer();
    total = remaining = 0;
    done = false;
  }

  function pick(id) {
    current = id;
    resetTimer();
  }

  function setLang(l) {
    lang = l;
    app.data.settings.slideLang = l;
  }

  onDestroy(stopTimer);

  // Vollbild
  let stage = $state();
  let full = $state(false);
  const toggleFull = () => (document.fullscreenElement ? document.exitFullscreen() : stage.requestFullscreen());

  // Ring: Umfang eines Kreises mit r = 54
  const C = 2 * Math.PI * 54;
  const ratio = $derived(total ? remaining / total : 0);

  // Texte bearbeiten
  let editing = $state(null);
  function openEdit() {
    editing = { title: text.title, items: text.items.join('\n') };
  }
  function saveEdit() {
    saveSlideText(slide.id, lang, { title: editing.title.trim(), items: editing.items.split('\n').map((x) => x.trim()).filter(Boolean) });
    editing = null;
  }
  const isDefault = $derived(!app.data.settings.slides?.[current]?.[lang]);
</script>

<svelte:document onfullscreenchange={() => (full = document.fullscreenElement === stage)} />

<div class="bar">
  <div class="pills">
    {#each all as s (s.id)}
      <button class:on={s.id === current} onclick={() => pick(s.id)}>{s.name}</button>
    {/each}
  </div>
  <div class="right">
    <div class="seg">
      <button class:on={lang === 'de'} onclick={() => setLang('de')}>Deutsch</button>
      <button class:on={lang === 'en'} onclick={() => setLang('en')}>Englisch</button>
    </div>
    <button class="btn ghost" onclick={openEdit}><Pencil size={16} /> Texte</button>
    <button class="btn primary" onclick={toggleFull}><Maximize size={17} /> Starten</button>
  </div>
</div>

<div class="slide" class:full bind:this={stage}>
  {#if full}
    <button class="exit" onclick={toggleFull} title="Beenden (Esc)"><Minimize size={18} /></button>
  {/if}
  <div class="art"><SlideArt kind={slide.id} /></div>
  <div class="content">
    <h2>{text.title}</h2>
    <ul>
      {#each text.items as item, i}
        <li><span class="nr">{i + 1}</span>{item}</li>
      {/each}
    </ul>
    <div class="timer">
      {#if total || done}
        <div class="ring" class:done>
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" class="track" />
            <circle cx="60" cy="60" r="54" class="progress" stroke-dasharray={C} stroke-dashoffset={C * (1 - ratio)} />
          </svg>
          <span class="time">{done ? (lang === 'de' ? 'Los!' : 'Go!') : mmss(remaining)}</span>
        </div>
      {/if}
      <div class="presets">
        {#each slide.presets as secs}
          <button onclick={() => startTimer(secs)}>{fmtSecs(secs)}</button>
        {/each}
        {#if total || done}<button class="reset" title="Timer zurücksetzen" aria-label="Timer zurücksetzen" onclick={resetTimer}><RotateCcw size={16} /></button>{/if}
      </div>
    </div>
  </div>
</div>

{#if editing}
  <Modal title="Texte: {slide.name} ({lang === 'de' ? 'Deutsch' : 'Englisch'})" onclose={() => (editing = null)}>
    <label class="field">Überschrift<input type="text" bind:value={editing.title} /></label>
    <label class="field">Punkte, einer pro Zeile<textarea rows="5" bind:value={editing.items}></textarea></label>
    {#snippet actions()}
      {#if !isDefault}<button class="btn ghost left" onclick={() => (resetSlideText(slide.id, lang), (editing = null))}>Vorgabe wiederherstellen</button>{/if}
      <button class="btn ghost" onclick={() => (editing = null)}>Abbrechen</button>
      <button class="btn primary" onclick={saveEdit}>Speichern</button>
    {/snippet}
  </Modal>
{/if}

<style>
  .bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
    margin-bottom: 1rem;
  }
  .pills,
  .right {
    display: flex;
    gap: 0.4rem;
    align-items: center;
    flex-wrap: wrap;
  }
  .pills button {
    border: 1px solid var(--line-strong);
    background: #fff;
    border-radius: 999px;
    padding: 0.3rem 0.9rem;
    font-weight: 500;
  }
  .pills button.on {
    background: var(--accent-soft);
    border-color: var(--accent);
    color: var(--accent);
  }
  .seg {
    display: flex;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-sm);
    overflow: hidden;
  }
  .seg button {
    border: none;
    background: #fff;
    padding: 0.4rem 0.8rem;
    font-weight: 500;
  }
  .seg button + button {
    border-left: 1px solid var(--line-strong);
  }
  .seg button.on {
    background: var(--accent-soft);
    color: var(--accent);
  }

  /* Folie im Format 16:9 */
  .slide {
    position: relative;
    aspect-ratio: 16 / 9;
    max-height: calc(100vh - 14rem);
    border-radius: 16px;
    background: linear-gradient(160deg, var(--bg) 0%, var(--bg-side) 100%);
    border: 1px solid var(--line);
    display: grid;
    grid-template-columns: 1.05fr 1fr;
    align-items: center;
    gap: 4%;
    padding: 4% 5%;
    container-type: size;
    overflow: hidden;
  }
  .slide.full {
    max-height: none;
    border: none;
    border-radius: 0;
  }
  .exit {
    position: absolute;
    top: 1rem;
    right: 1rem;
    border: none;
    background: transparent;
    color: var(--muted);
    opacity: 0.4;
    padding: 0.4rem;
  }
  .exit:hover {
    opacity: 1;
  }
  .art {
    align-self: center;
  }
  .content {
    display: grid;
    gap: 4.5cqh;
    align-content: center;
  }
  h2 {
    font-size: 7cqh;
    line-height: 1.15;
    letter-spacing: -0.01em;
    color: var(--text);
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 2.4cqh;
  }
  li {
    display: flex;
    align-items: center;
    gap: 1.4cqw;
    font-size: 4.2cqh;
    line-height: 1.25;
  }
  .nr {
    flex: none;
    display: grid;
    place-items: center;
    width: 6.4cqh;
    height: 6.4cqh;
    border-radius: 50%;
    background: var(--accent-soft);
    color: var(--accent);
    font-weight: 700;
    font-size: 3.4cqh;
  }
  .timer {
    display: flex;
    align-items: center;
    gap: 2cqw;
    min-height: 20cqh;
  }
  .ring {
    position: relative;
    width: 20cqh;
    height: 20cqh;
    flex: none;
  }
  .ring svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }
  .track {
    fill: none;
    stroke: var(--accent-soft);
    stroke-width: 10;
  }
  .progress {
    fill: none;
    stroke: var(--accent);
    stroke-width: 10;
    stroke-linecap: round;
    transition: stroke-dashoffset 0.25s linear;
  }
  .ring.done .track {
    stroke: var(--accent-2-soft);
  }
  .time {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    font-size: 5cqh;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  .ring.done .time {
    color: var(--accent);
  }
  .presets {
    display: flex;
    gap: 0.6cqw;
    flex-wrap: wrap;
    opacity: 0.8;
    transition: opacity 0.2s;
  }
  .slide:hover .presets,
  .presets:focus-within {
    opacity: 1;
  }
  .presets button {
    border: 1px solid var(--line-strong);
    background: #fff;
    border-radius: 999px;
    padding: 0.6cqh 1.3cqw;
    font-size: 2.4cqh;
    font-weight: 500;
    color: var(--text);
  }
  .presets button:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
  .reset {
    display: grid;
    place-items: center;
  }
  .left {
    margin-right: auto;
  }
  textarea {
    resize: vertical;
  }
</style>
