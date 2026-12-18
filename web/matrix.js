// Enhance the server-rendered matrix. Its capability and client links also work without JS.
(() => {
  const { revision, definitions, clients, observedSources } = JSON.parse(document.querySelector('#matrix-data').textContent);
  const tools = document.querySelector('#matrix-tools');
  const grid = tools.nextElementSibling;
  const table = grid.querySelector('table');
  const rows = [...table.tBodies[0].rows];
  const heads = [...table.tHead.rows[0].cells];
  const idOf = (row) => row.cells[0].textContent.trim();
  const statuses = { '●': 'Full', '◐': 'Partial', '◇': 'Opt-in', '○': 'Unsupported', '·': 'Untested', '□': 'Evidence, no status' };
  const statusClass = { '●': 'full', '◐': 'partial', '◇': 'opt-in', '○': 'unsupported', '·': 'untested', '□': 'none' };
  const tierNames = { R: 'source read', V: 'verified', O: 'observed', D: 'declared' };
  const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const statusOf = (value) => statuses[value[0]] ?? (value ? 'Evidence, no status' : 'Not recorded');
  const tiersOf = (value) => [...value].filter((c) => c in tierNames);
  const query = new URL(location.href).searchParams;
  let selected = new Set(query.getAll('compare').filter((id) => clients.some((c) => c.id === id)));
  let request;
  let activeButton;

  tools.innerHTML = `<div class="matrix-filters"><label>Find a capability<input type="search" id="matrix-search" placeholder="e.g. sampling or structured content"></label>
    <label>Compare clients<select id="matrix-clients"></select></label><button id="matrix-groups" type="button"></button></div>
    <div id="matrix-chips"></div><p id="matrix-count" role="status"></p>
    <section id="pocket" hidden aria-labelledby="pocket-name"><div class="pocket-top"><h2 id="pocket-name" tabindex="-1">Pocket tester</h2><button id="back-matrix" type="button">Back to matrix</button></div>
    <div id="pocket-content" aria-live="polite"></div></section>`;
  grid.classList.add('matrix-scroll');
  const search = tools.querySelector('#matrix-search');
  const picker = tools.querySelector('#matrix-clients');
  const chips = tools.querySelector('#matrix-chips');
  const panel = tools.querySelector('#pocket');
  const content = tools.querySelector('#pocket-content');
  function add(parent, tag, text) {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    parent.append(el);
    return el;
  }
  function link(parent, label, href) {
    const a = add(parent, 'a', label);
    a.href = href;
    return a;
  }
  function updateUrl(edit) {
    const url = new URL(location.href);
    edit(url.searchParams);
    history.replaceState(null, '', url);
  }
  function closePanel(focus = false) {
    request?.abort();
    panel.hidden = true;
    activeButton?.removeAttribute('aria-pressed');
    updateUrl((p) => ['client','capability','run'].forEach((key) => p.delete(key)));
    if (focus) (activeButton?.offsetParent ? activeButton : search).focus();
    activeButton = undefined;
  }
  function tabStop() {
    const current = table.querySelector('button[tabindex="0"]');
    if (current && !current.closest('tr').hidden && !current.closest('td').hidden) return;
    if (current) current.tabIndex=-1;
    const first=table.querySelector('tbody tr:not([hidden]) td:not([hidden]) button');
    if (first) first.tabIndex=0;
  }
  table.addEventListener('focusin',(e) => {
    if (!e.target.matches('td button')) return;
    const previous=table.querySelector('button[tabindex="0"]');
    if (previous) previous.tabIndex=-1;
    e.target.tabIndex=0;
  });
  table.addEventListener('keydown',(e) => {
    if (!e.target.matches('td button') || !['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return;
    const td=e.target.closest('td'), row=td.parentElement;
    const vertical=e.key === 'ArrowUp' || e.key === 'ArrowDown';
    const siblings=vertical ? rows.filter((r) => !r.hidden) : [...row.cells].slice(2).filter((cell) => !cell.hidden);
    const next=siblings[siblings.indexOf(vertical ? row : td) + (['ArrowUp','ArrowLeft'].includes(e.key) ? -1 : 1)];
    e.preventDefault();
    if (next) (vertical ? next.cells[td.cellIndex] : next).firstElementChild.focus();
  });
  // One tbody per top-level capability, in the table's order, under a heading that collapses it.
  const collapsed = new Set();
  const groups = new Map();
  const toggleAll = tools.querySelector('#matrix-groups');
  for (const row of rows) {
    const key = idOf(row).split('.')[0];
    if (!groups.has(key)) {
      const body = add(table, 'tbody');
      const head = add(body, 'tr'); head.className = 'group-row';
      const th = add(head, 'th'); th.scope = 'rowgroup';
      const button = add(th, 'button', key[0].toUpperCase() + key.slice(1).replace(/[A-Z]/g, (c) => ' ' + c.toLowerCase()) + ' ');
      button.type = 'button';
      button.onclick = () => { if (!collapsed.delete(key)) collapsed.add(key); filter(); };
      groups.set(key, { key, head, th, button, count: add(button, 'span'), rows: [] });
    }
    groups.get(key).rows.push(row);
    groups.get(key).head.parentElement.append(row);
    row.dataset.group = key;
  }
  table.tBodies[0].remove();
  toggleAll.onclick = () => {
    if (collapsed.size === groups.size) collapsed.clear(); else for (const key of groups.keys()) collapsed.add(key);
    filter();
  };
  function filter() {
    const q = normalize(search.value);
    grid.classList.toggle('shortlist', selected.size > 0 && selected.size <= 4);
    const visible = clients.map((c) => !selected.size || selected.has(c.id));
    visible.forEach((show, i) => { heads[i + 2].hidden = !show; });
    let count = 0;
    // A search shows every matching row, whatever its group's state.
    for (const row of rows) {
      const match = row.dataset.search.includes(q);
      row.hidden = !match || (!q && collapsed.has(row.dataset.group));
      if (match) count++;
      visible.forEach((show, i) => { row.cells[i + 2].hidden = !show; });
    }
    for (const g of groups.values()) {
      const matches = g.rows.filter((row) => row.dataset.search.includes(q)).length;
      g.head.hidden = !matches;
      g.th.colSpan = 2 + visible.filter(Boolean).length;
      g.count.textContent = matches;
      g.button.setAttribute('aria-expanded', String(Boolean(q) || !collapsed.has(g.key)));
      g.button.disabled = Boolean(q);
    }
    toggleAll.textContent = collapsed.size === groups.size ? 'Expand all groups' : 'Collapse all groups';
    toggleAll.hidden = Boolean(q);
    tabStop();
    if (activeButton && (activeButton.closest('tr').hidden || activeButton.closest('td').hidden)) closePanel();
    tools.querySelector('#matrix-count').textContent = count
      ? count + ' capabilities · ' + visible.filter(Boolean).length + ' clients'
      : 'No matching capabilities. Try a shorter search.';
    picker.replaceChildren(new Option(selected.size ? 'Add another client…' : 'All clients · choose to narrow', ''));
    for (const c of clients) if (!selected.has(c.id)) picker.add(new Option(c.title, c.id));
    chips.replaceChildren();
    for (const id of selected) {
      const title = clients.find((c) => c.id === id).title;
      const b = add(chips, 'button', title + ' ×');
      b.type = 'button'; b.setAttribute('aria-label', 'Remove ' + title);
      b.onclick = () => { selected.delete(id); filter(); picker.focus(); };
    }
    if (selected.size) {
      const all = add(chips,'button','Show all clients');
      all.type = 'button'; all.onclick = () => { selected.clear(); filter(); picker.focus(); };
    }
    updateUrl((p) => {
      if (search.value) p.set('q',search.value); else p.delete('q');
      p.delete('compare'); for (const id of selected) p.append('compare',id);
    });
  }
  search.addEventListener('input',filter);
  picker.addEventListener('change',() => { if (picker.value) selected.add(picker.value); filter(); });
  tools.querySelector('#back-matrix').onclick = () => closePanel(true);

  // Use the same scoped lookup as an agent and load runs only for verified cells.
  async function call(name, args, signal) {
    const res = await fetch('/mcp', { method:'POST', signal,
      headers:{'Content-Type':'application/json', Accept:'application/json, text/event-stream', 'MCP-Protocol-Version':'2025-11-25'},
      body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name,arguments:args}}) });
    if (!res.ok) throw Error('Lookup unavailable');
    const text = await res.text();
    const message = res.headers.get('content-type')?.includes('text/event-stream')
      ? text.split(/\r?\n\r?\n/).map((event) => event.split(/\r?\n/).filter((l) => l.startsWith('data:')).map((l) => l.slice(5).trimStart()).join('\n')).filter(Boolean).map((data) => JSON.parse(data)).find((m) => m.id === 1)
      : JSON.parse(text);
    if (!message?.result?.structuredContent || message.result.isError) throw Error('No structured result');
    return message.result.structuredContent;
  }
  function renderRuns(box, runs, preferred) {
    if (!runs.length) { box.textContent = 'No matching run on this revision.'; return; }
    box.replaceChildren();
    const groups = new Map();
    for (const r of runs) {
      const label = [r.scenario ?? r.capability, r.clientVersion, r.platform, r.transport, r.modelApi, r.source].filter(Boolean).join(' · ');
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(r);
    }
    // The source file identifies a run across site rebuilds. Keep the git revision on its citation.
    const key = (r) => {
      const path = (r.record ?? r.captures ?? '').replace(/^https:\/\/github\.com\/[^/]+\/[^/]+\/(blob|tree)\/[^/]+\//, '');
      return [path, r.scenario, r.config, r.date].join('|');
    };
    const options = [...groups.keys()];
    const label = add(box,'label','Recorded run');
    const select = add(label,'select');
    for (const name of options) select.add(new Option(name, name));
    const requested = runs.find((r) => key(r) === preferred);
    const first = requested ?? runs.find((r) => r.scenario === 'tools.result.summary_and_data' && r.config === 'default' && r.transport === 'stdio') ?? runs.find((r) => r.configKind === 'default') ?? runs[0];
    select.value = options.find((name) => groups.get(name).includes(first));
    const config = add(box,'div'); config.className='pocket-keys';
    const display = add(box,'div'); display.className='pocket-display';
    function choose(run) {
      const peers = groups.get(select.value);
      for (const [i,b] of [...config.children].entries()) b.setAttribute('aria-pressed',String(peers[i] === run));
      display.replaceChildren();
      add(display,'strong',run.verdict || (run.checks ? run.checks.passed + ' of ' + run.checks.total + ' checks passed' : 'No verdict recorded'));
      add(display,'small',[run.configKind,run.date,run.revision].filter(Boolean).join(' · '));
      if (run.record || run.captures) link(display,'Open source record ↗',run.record || run.captures);
      updateUrl((p) => p.set('run', key(run)));
    }
    function controls(preselect) {
      config.replaceChildren();
      const peers = groups.get(select.value);
      for (const r of peers) {
        const duplicate = peers.filter((p) => p.config === r.config).length > 1;
        const b = add(config,'button',(r.config ?? 'Recorded config') + (duplicate ? ' · ' + (r.date ?? 'undated') : ''));
        b.type='button'; b.onclick=() => choose(r);
      }
      choose(preselect ?? peers.find((r) => r.configKind === 'default') ?? peers[0]);
    }
    select.onchange = () => controls();
    if (preferred && !requested) { add(box,'p','The linked run is absent from this build. Choose a recorded run below.'); select.selectedIndex=-1; }
    else controls(first);
  }
  async function inspect(row, i, button, preferred) {
    request?.abort();
    const controller = new AbortController(); request = controller;
    const client=clients[i], capability=idOf(row), raw=button.dataset.mark;
    activeButton?.removeAttribute('aria-pressed'); activeButton=button;
    button.setAttribute('aria-pressed','true');
    panel.hidden=false; content.replaceChildren();
    tools.querySelector('#pocket-name').focus();
    add(content,'h3',client.title + ' · ' + capability);
    add(content,'p',definitions[capability]);
    const tierList = tiersOf(raw).map((c) => tierNames[c]);
    add(content,'p',[statusOf(raw),'MCP '+client.revision,...tierList].join(' · '));
    const details = add(content,'div');
    const refs = add(content,'p'); refs.className='pocket-refs';
    link(refs,'Capability evidence',row.cells[0].querySelector('a').href);
    link(refs,'Client profile',heads[i+2].querySelector('a').href);
    if (raw.includes('O')) {
      for (const source of observedSources) {
        if (source.capabilitiesByClient[client.id]?.includes(capability)) {
          const author = source.source === 'evalstate/mcp-clients' ? 'evalstate' : source.source;
          link(refs,'Traffic report by ' + author,source.url);
        }
      }
    }
    updateUrl((p) => { p.set('client',client.id); p.set('capability',capability); if (!preferred) p.delete('run'); });
    if (raw) {
      call('get_client',{id:client.id,capability,view:'summary',revision},controller.signal).then(({answer}) => {
        if (controller.signal.aborted) return;
        const citations = new Map((answer.evidence ?? []).filter((e) => e.source === 'apify/mcp-client-capabilities' && e.url).map((e) => [e.url,e]));
        for (const [url,e] of citations) link(refs,'Apify’s declaration' + (e.at ? ' · ' + e.at : ''),url);
        if (answer.notes) add(details,'p',answer.notes);
        for (const ctx of answer.context ?? []) add(details,'p',ctx.notes);
        for (const n of answer.research ?? []) link(add(details,'p'),n.summary,n.page);
      }).catch(() => { if (!controller.signal.aborted) add(details,'p','Lookup unavailable. Open the capability evidence for details.'); });
    }
    if (raw.includes('V')) {
      const box = add(content,'div'); box.className='pocket-runs'; box.textContent='Loading recorded runs…';
      try {
        const {results} = await call('get_probe_results',{client:client.id,capability,revision:client.revision},controller.signal);
        if (!controller.signal.aborted) renderRuns(box, results.filter((r) => r.capability === capability), preferred);
      } catch { if (!controller.signal.aborted) box.textContent='Could not load runs. The capability evidence links to the captures.'; }
    } else if (!raw) add(details,'p','This client has no recorded evidence for this capability.');
  }
  for (const row of rows) {
    const id = idOf(row);
    row.dataset.search = normalize(id) + ' ' + normalize(definitions[id]);
    row.cells[0].querySelector('a').title = definitions[id];
    for (const [i,client] of clients.entries()) {
      const td=row.cells[i+2]; const mark=td.textContent.trim(); td.replaceChildren();
      const tiers=tiersOf(mark), kind=mark ? statusClass[mark[0]] ?? 'none' : 'empty';
      td.className='s-' + kind;
      const b=add(td,'button'); b.type='button'; b.tabIndex=-1; b.dataset.mark=mark;
      // The status is the main mark. The tier letters and the revision dagger follow it, smaller.
      add(b,'span',mark ? mark[0] : '—').className = 'mark';
      add(b,'span',' ' + statusOf(mark)).className = 'status-word';
      if (tiers.length) add(b,'span',tiers.join('')).className = 'tiers';
      if (mark.includes('†')) add(b,'span','†').className = 'tiers';
      b.setAttribute('aria-label',client.title+', '+idOf(row)+': '+statusOf(mark)
        +(tiers.length ? '. Known from: '+tiers.map((c) => tierNames[c]).join(', ') : '')
        +(mark.includes('†') ? ". From the client's record for this revision" : '')+'.');
      b.title=b.getAttribute('aria-label');
      b.onclick=() => inspect(row,i,b);
    }
  }
  search.value=query.get('q') ?? '';
  filter();
  const i=clients.findIndex((c) => c.id===query.get('client'));
  const row=rows.find((r) => idOf(r)===query.get('capability'));
  if (i>=0 && row && !row.hidden && !row.cells[i+2].hidden) inspect(row,i,row.cells[i+2].firstElementChild,query.get('run'));
})();
