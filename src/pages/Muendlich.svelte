<script>
  import Plus from '@lucide/svelte/icons/plus';
  import Check from '@lucide/svelte/icons/check';
  import { app } from '../lib/store.svelte.js';
  import { currentClass, studentsOf } from '../lib/classes.js';
  import Keyboard from '@lucide/svelte/icons/keyboard';
  import { tick } from 'svelte';
  import { entriesOf, entriesOfClass, entryLabel, quickMark, markAllTransferred, KINDS, commitQuick, quickText } from '../lib/oral.js';
  import { today } from '../lib/dates.js';
  import { fmtShort } from '../lib/dates.js';
  import ClassPicker from '../components/ClassPicker.svelte';
  import OralDialog from '../components/OralDialog.svelte';
  import Modal from '../components/Modal.svelte';
  import TransferDialog from '../components/TransferDialog.svelte';
  import ListChecks from '@lucide/svelte/icons/list-checks';

  let dialog = $state(null);
  let onlyOpen = $state(false);

  const klass = $derived(currentClass());
  const students = $derived(klass ? studentsOf(klass.id) : []);
  const open = $derived(klass ? entriesOfClass(klass.id).filter((o) => !o.transferred).length : 0);

  // Schnelleingabe: Art einmal wählen, dann Note tippen und mit Tab weiter.
  let round = $state(null); // { kind, label, date, ids: { studentId → Eintrag } }
  let inputs = $state({});
  let invalid = $state({});

  async function startRound() {
    round = { kind: 'RF', label: '', date: today(), ids: {} };
    inputs = {};
    invalid = {};
    await tick();
    document.querySelector('.qin')?.focus();
  }

  function commit(s) {
    invalid[s.id] = !commitQuick(round, s, inputs[s.id] ?? '');
  }

  function onQuickKey(e, i) {
    if (e.key === 'Enter') {
      e.preventDefault();
      const all = [...document.querySelectorAll('.qin')];
      (all[i + 1] ?? all[i]).focus();
    } else if (e.key === 'Escape') round = null;
  }

  const roundEntry = (s) => app.data.oral.find((o) => o.id === round?.ids[s.id]);

</script>

{#if !klass}
  <h1>Mündlich</h1>
  <div class="empty first">
    <p>Lege zuerst unter „Klasse“ eine Klasse mit Schülern an.</p>
    <button class="btn" onclick={() => (app.page = 'klasse')}>Zu den Klassen</button>
  </div>
{:else}
  <header>
    <div>
      <h1>Mündlich</h1>
      <p class="muted">
        {#if open}{open} {open === 1 ? 'Eintrag' : 'Einträge'} noch nicht in den Notenmanager übertragen{:else}Alles übertragen{/if}
      </p>
    </div>
    <div class="tools">
      <ClassPicker />
    </div>
  </header>

  {#if round}
    <div class="roundbar">
      <strong>Schnelleingabe</strong>
      <div class="seg">
        {#each KINDS as k}
          <button class:on={round.kind === k.id} title={k.hint} onclick={() => (round.kind = k.id)}>{k.label}</button>
        {/each}
      </div>
      {#if round.kind === 'Frei'}<input class="lbl" type="text" aria-label="Bezeichnung" placeholder="Bezeichnung" bind:value={round.label} />{/if}
      <input class="date" type="date" aria-label="Datum" bind:value={round.date} />
      <span class="muted small hint">Note eintippen (z. B. 3, 2+, 4−), mit Tab oder Enter weiter</span>
      <button class="btn primary" onclick={() => (round = null)}>Fertig</button>
    </div>
  {/if}

  <div class="toolbar">
    <label class="check"><input type="checkbox" bind:checked={onlyOpen} /> Nur nicht übertragene zeigen</label>
    <span class="tb">
      {#if !round}<button class="btn" onclick={startRound} title="Für die ganze Klasse: Art einmal wählen, dann Noten per Tastatur"><Keyboard size={17} /> Schnelleingabe</button>{/if}
    {#if open}
      <button class="btn primary" onclick={() => (dialog = { kind: 'transfer' })}><ListChecks size={17} /> Übertragen …</button>
      <button class="btn" onclick={() => (dialog = { kind: 'all' })}><Check size={17} /> Alle als übertragen markieren</button>
    {/if}
    </span>
  </div>

  {#if students.length === 0}
    <div class="empty"><p>In {klass.name} sind noch keine Schüler eingetragen.</p></div>
  {:else}
    <ul class="rows">
      {#each students as s, i (s.id)}
        {@const list = entriesOf(s.id).filter((o) => !onlyOpen || !o.transferred).filter((o) => o.id !== round?.ids[s.id])}
        <li class:quickrow={round}>
          {#if round}
            <input
              class="qin"
              class:bad={invalid[s.id]}
              type="text"
              maxlength="3"
              aria-label="Note für {s.firstName} {s.lastName}"
              value={inputs[s.id] ?? quickText(roundEntry(s))}
              oninput={(e) => (inputs[s.id] = e.currentTarget.value)}
              onchange={() => commit(s)}
              onkeydown={(e) => onQuickKey(e, i)}
              onfocus={(e) => e.currentTarget.select()}
            />
          {/if}
          <button class="name" tabindex={round ? -1 : 0} onclick={(e) => (round ? e.currentTarget.parentElement.querySelector('.qin').focus() : (dialog = { kind: 'entry', student: s }))}>
            <strong>{s.lastName}</strong>{s.firstName ? `, ${s.firstName}` : ''}
          </button>
          <div class="chips">
            {#each list as o (o.id)}
              <button
                tabindex={round ? -1 : 0}
                class="chip"
                class:done={o.transferred}
                title="{fmtShort(o.date)}{o.note ? ' · ' + o.note : ''}{o.transferred ? ' · übertragen' : ''}"
                onclick={() => (dialog = { kind: 'entry', student: s, entry: $state.snapshot(o) })}
              >
                {entryLabel(o)}{#if o.note && !o.grade && !o.mark}…{/if}
              </button>
            {/each}
          </div>
          <div class="quick" class:hidden={round}>
            <button class="btn icon q" title="Mitarbeit +" onclick={() => quickMark(s, '+')}>+</button>
            <button class="btn icon q" title="Mitarbeit −" onclick={() => quickMark(s, '−')}>−</button>
            <button class="btn small-btn" title="Eintrag mit Note oder Bemerkung" aria-label="Eintrag hinzufügen" onclick={() => (dialog = { kind: 'entry', student: s })}>
              <Plus size={15} /> Note
            </button>
          </div>
        </li>
      {/each}
    </ul>
  {/if}
{/if}

{#if dialog?.kind === 'entry'}
  <OralDialog student={dialog.student} entry={dialog.entry ?? null} onclose={() => (dialog = null)} />
{:else if dialog?.kind === 'transfer'}
  <TransferDialog {klass} onclose={() => (dialog = null)} />
{:else if dialog?.kind === 'all'}
  <Modal title="Alle als übertragen markieren?" onclose={() => (dialog = null)}>
    <p class="muted">Alle {open} offenen Einträge der Klasse {klass.name} werden als in den Notenmanager übertragen markiert.</p>
    {#snippet actions()}
      <button class="btn ghost" onclick={() => (dialog = null)}>Abbrechen</button>
      <button class="btn primary" onclick={() => (markAllTransferred(klass.id), (dialog = null))}>Markieren</button>
    {/snippet}
  </Modal>
{/if}

<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 1.2rem;
  }
  header p {
    margin-top: 0.2rem;
  }
  .first {
    margin-top: 1.6rem;
    max-width: 640px;
  }
  .toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 0.8rem;
    max-width: 1000px;
    min-height: 2.4rem;
  }
  .roundbar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.7rem;
    padding: 0.7rem 0.9rem;
    margin-bottom: 0.9rem;
    max-width: 1000px;
    border-radius: var(--radius);
    background: var(--accent-soft);
    border: 1px solid color-mix(in srgb, var(--accent) 30%, white);
  }
  .roundbar .seg {
    display: flex;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-sm);
    overflow: hidden;
  }
  .roundbar .seg button {
    border: none;
    background: #fff;
    padding: 0.35rem 0.75rem;
    font-weight: 600;
  }
  .roundbar .seg button + button {
    border-left: 1px solid var(--line-strong);
  }
  .roundbar .seg button.on {
    background: var(--accent);
    color: #fff;
  }
  .roundbar .lbl {
    width: 160px;
    padding: 0.35rem 0.6rem;
  }
  .roundbar .date {
    font: inherit;
    padding: 0.3rem 0.5rem;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-sm);
  }
  .roundbar .hint {
    margin-right: auto;
  }
  .rows li.quickrow {
    grid-template-columns: 64px 230px 1fr auto;
  }
  .qin {
    width: 52px;
    text-align: center;
    font-weight: 700;
    font-size: 1.05rem;
    padding: 0.3rem;
  }
  .qin:focus {
    background: var(--accent-soft);
  }
  .qin.bad {
    border-color: var(--danger);
    background: var(--danger-soft);
  }
  .quick.hidden {
    visibility: hidden;
  }
  .tb {
    display: flex;
    gap: 0.5rem;
  }
  .check {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .rows {
    list-style: none;
    margin: 0;
    padding: 0;
    max-width: 1000px;
    border-top: 1px solid var(--line);
  }
  .rows li {
    display: grid;
    grid-template-columns: 230px 1fr auto;
    align-items: center;
    gap: 0.8rem;
    padding: 0.35rem 0.2rem;
    border-bottom: 1px solid var(--line);
  }
  .name {
    border: none;
    background: none;
    text-align: left;
    padding: 0.3rem 0.4rem;
    border-radius: var(--radius-sm);
    color: var(--text);
  }
  .name:hover {
    background: var(--bg-soft);
  }
  .name strong {
    font-weight: 600;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem;
  }
  .chip {
    border: 1px solid color-mix(in srgb, var(--accent) 35%, white);
    background: var(--accent-soft);
    color: var(--accent);
    border-radius: 999px;
    padding: 0.1rem 0.6rem;
    font-size: 0.85rem;
    font-weight: 600;
  }
  .chip.done {
    background: #fff;
    border-color: var(--line);
    color: var(--muted);
    font-weight: 500;
  }
  .quick {
    display: flex;
    gap: 0.3rem;
    opacity: 0.55;
  }
  .rows li:hover .quick {
    opacity: 1;
  }
  .small-btn {
    padding: 0.3rem 0.6rem;
    font-size: 0.88rem;
  }
  .q {
    width: 2.1rem;
    justify-content: center;
    font-weight: 700;
  }
</style>
