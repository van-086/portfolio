/* =========================================================
   Project mockups: illustrative UI drawn with HTML + CSS.
   Each entry returns the markup shown in a project's card and
   popup. All numbers and names inside are sample data.
   Sizes use cqw units (styled in style.css, "Project mockups"),
   so every mockup scales with its card.
   To use one, set  mock: 'key'  on a project in script.js.
   ========================================================= */
window.MOCKUPS = (() => {
  const bar = (title, right = '•••') =>
    `<div class="mk-bar"><span class="mk-dots"><i></i><i></i><i></i></span><span>${title}</span><span>${right}</span></div>`;
  const ICON = {
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    chat: '<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>'
  };

  return {
    /* PasteHub: protected paste with password prompt */
    pastehub: () => `
      <div class="mk-win mk-tilt" style="left:9%;top:11%;width:82%;height:74%">
        ${bar('pastehub / p/8f2k', 'Raw')}
        <div class="mk-pad">
          <div class="mk-over">Paste / plain text</div>
          <div class="mk-h">deploy-notes.txt <span class="mk-badge">● IP allowed</span></div>
          <div class="mk-code">
            ${[62, 40, 78, 30, 55, 70, 25, 48].map((w, i) => `<p><b>${String(i + 1).padStart(2, '0')}</b><i style="width:${w}%"></i></p>`).join('')}
          </div>
        </div>
        <div class="mk-lock">
          <span class="mk-lock__icon">${ICON.lock}</span>
          <strong>Password required</strong>
          <span class="mk-input">••••••••</span>
          <span class="mk-btn">Unlock</span>
        </div>
      </div>`,

    /* Formule: prompt marketplace with creator earnings */
    formule: () => `
      <div class="mk-win mk-tilt" style="left:8%;top:13%;width:84%;height:68%">
        ${bar('formule / explore', '⌘ K')}
        <div class="mk-pad">
          <div class="mk-over">Prompt library / trending</div>
          <div class="mk-h">Trending prompts <span class="mk-badge">Rewarded ads · 60 / 40</span></div>
          <div class="mk-grid3">
            ${[['Writing', 'Cold email that gets replies', '1.2k'], ['Code', 'Explain this SQL query', '860'], ['Design', 'Landing page hero copy', '640']].map(([tag, t, n]) => `
              <div class="mk-box mk-prompt"><span class="mk-chip">${tag}</span><b>${t}</b><i class="mk-line" style="width:90%"></i><i class="mk-line" style="width:65%"></i><em>▲ ${n} uses</em></div>`).join('')}
          </div>
          <div class="mk-box mk-earn">
            <div><small>Creator earnings · this month</small><strong>$412.80</strong></div>
            <div class="mk-split"><span style="width:60%">Platform 60%</span><span>Creator 40%</span></div>
          </div>
        </div>
      </div>`,

    /* Support chatbot: a site with the chat widget open */
    chatbot: () => `
      <div class="mk-win mk-tilt mk-site" style="left:6%;top:9%;width:70%;height:72%">
        ${bar('yourshop.com / help', '↻')}
        <div class="mk-pad">
          <div class="mk-over">Help center</div>
          <div class="mk-hero-bars"><i style="width:72%"></i><i style="width:50%"></i></div>
          <i class="mk-line" style="width:88%"></i><i class="mk-line" style="width:74%"></i><i class="mk-line" style="width:81%"></i>
          <div class="mk-grid3"><div class="mk-box mk-ph"></div><div class="mk-box mk-ph"></div><div class="mk-box mk-ph"></div></div>
        </div>
      </div>
      <div class="mk-chat" style="right:9%;bottom:15%">
        <div class="mk-chat__head"><span class="mk-av">✦</span><div><b>Site assistant</b><small>● Online · answers from this site</small></div></div>
        <div class="mk-chat__body">
          <p class="mk-msg mk-msg--me">Do you ship to Cambodia?</p>
          <p class="mk-msg">Yes. Standard delivery to Cambodia takes 3–5 business days.<span>Source · Shipping FAQ</span></p>
          <p class="mk-msg mk-msg--me">Can I return a sale item?</p>
          <p class="mk-typing"><i></i><i></i><i></i></p>
        </div>
        <div class="mk-chat__input">Ask a question…<span>➤</span></div>
      </div>
      <span class="mk-bubble" style="right:3%;bottom:3%">${ICON.chat}</span>`,

    /* Dusk Dash: level menu + gameplay phones */
    duskdash: () => `
      <div class="mk-phone mk-phone--back" style="left:21%;top:15%">
        <div class="mk-screen mk-screen--menu">
          <small class="mk-app">Dusk Dash</small>
          <b class="mk-ptitle">Levels</b>
          <span class="mk-row">Canyon run <i>★★★</i></span>
          <span class="mk-row">Neon city <i>★★☆</i></span>
          <span class="mk-row">Night desert <i>★☆☆</i></span>
          <span class="mk-row is-locked">Sky bridge <i>Locked</i></span>
          <span class="mk-btn">Play</span>
        </div>
      </div>
      <div class="mk-phone mk-phone--front" style="left:47%;top:11%">
        <div class="mk-screen mk-game">
          <span class="mk-sun"></span><span class="mk-hills"></span><span class="mk-road"></span><span class="mk-lane"></span>
          <span class="mk-obst" style="left:30%;top:66%"></span>
          <span class="mk-obst" style="left:57%;top:55%;scale:.65"></span>
          <span class="mk-player"></span>
          <div class="mk-hud"><span>Score<b>12,480</b></span><span>Best<b>18,920</b></span></div>
        </div>
      </div>`,

    /* Site cloner: Next.js UI in front, Python worker log behind */
    cloner: () => `
      <div class="mk-win mk-term mk-tilt" style="left:33%;top:7%;width:60%;height:58%">
        ${bar('worker — python', 'docker')}
        <div class="mk-pad mk-log">
          <p><em>$</em> clone https://example.com</p>
          <p class="dim">→ fetching page…</p>
          <p><em>✓</em> index.html <span>24 KB</span></p>
          <p><em>✓</em> assets/main.css <span>58 KB</span></p>
          <p><em>✓</em> assets/app.js <span>112 KB</span></p>
          <p class="dim">→ packaging output.zip</p>
        </div>
      </div>
      <div class="mk-win mk-tilt" style="left:7%;top:33%;width:56%;height:56%">
        ${bar('site-cloner.local', '↻')}
        <div class="mk-pad">
          <div class="mk-over">Capture / front-end files</div>
          <div class="mk-h">Clone a site</div>
          <div class="mk-url"><span>https://</span>example.com<i class="mk-btn">Clone →</i></div>
          <div class="mk-prog"><span style="width:72%"></span></div>
          <div class="mk-files"><span>HTML<b>1</b></span><span>CSS<b>4</b></span><span>JS<b>6</b></span></div>
        </div>
      </div>`,

    /* AI video generator: prompt + rendering preview */
    video: () => `
      <div class="mk-win mk-tilt" style="left:7%;top:12%;width:86%;height:70%">
        ${bar('studio / new video', 'Credits · 240')}
        <div class="mk-pad mk-video">
          <div class="mk-vleft">
            <div class="mk-over">Text to video</div>
            <div class="mk-h">New generation</div>
            <div class="mk-prompt-box">A slow drone shot over a misty rice field at sunrise, warm light, cinematic.</div>
            <div class="mk-opts"><span>5 s</span><span>16:9</span><span>Luma</span></div>
            <span class="mk-btn">Generate · 10 credits</span>
          </div>
          <div class="mk-vright">
            <div class="mk-frame"><span class="mk-field"></span><span class="mk-play">${ICON.play}</span><span class="mk-rec">● Rendering 64%</span></div>
            <div class="mk-prog"><span style="width:64%"></span></div>
            <div class="mk-thumbs"><i></i><i></i><i></i></div>
          </div>
        </div>
      </div>`,

    /* Sales manager: POS dashboard */
    sales: () => `
      <div class="mk-win mk-tilt" style="left:8%;top:12%;width:84%;height:72%">
        ${bar('sales / overview')}
        <div class="mk-pad">
          <div class="mk-over">Point of sale / today</div>
          <div class="mk-h">Today's sales <span class="mk-badge">● Register open</span></div>
          <div class="mk-grid3">
            <div class="mk-box"><small>Orders</small><strong>142</strong></div>
            <div class="mk-box"><small>Revenue</small><strong>$3,280</strong></div>
            <div class="mk-box"><small>Low stock</small><strong>7</strong></div>
          </div>
          <div class="mk-panels">
            <div class="mk-box mk-chart"><b>Sales this week</b>
              <svg viewBox="0 0 300 100" preserveAspectRatio="none">
                <path d="M0 25H300M0 50H300M0 75H300" style="stroke:#26262D;stroke-width:1"/>
                <path d="M0 82L25 74L50 78L75 56L100 62L125 40L150 50L175 34L200 42L225 22L250 30L275 12L300 18V100H0Z" style="fill:var(--hi);opacity:.18;stroke:none"/>
                <path d="M0 82L25 74L50 78L75 56L100 62L125 40L150 50L175 34L200 42L225 22L250 30L275 12L300 18" style="stroke:var(--hi);stroke-width:2;vector-effect:non-scaling-stroke"/>
              </svg>
            </div>
            <div class="mk-box mk-list"><b>Top products</b>
              <span>Coffee beans 1 kg<i>38</i></span><span>Oat milk<i>26</i></span><span>Paper cups<i>21</i></span><span>Croissant<i>17</i></span>
            </div>
          </div>
        </div>
      </div>`,

    /* Task & ticket desk: kanban board */
    desk: () => {
      const card = (t, label, ticket, on) => `<span class="mk-card${on ? ' is-on' : ''}"><b>${t}</b><small${ticket ? ' class="k"' : ''}>${label}</small></span>`;
      return `
      <div class="mk-win mk-tilt" style="left:7%;top:10%;width:86%;height:76%">
        ${bar('desk / board', '⌘ K')}
        <div class="mk-cols">
          <div class="mk-side"><b>◈ Desk</b><span class="on">Board</span><span>Tasks</span><span>Tickets <i>4</i></span><span>Reports</span></div>
          <div class="mk-pad">
            <div class="mk-over">Workspace / this week</div>
            <div class="mk-h">Team board <span class="mk-btn">+ New</span></div>
            <div class="mk-board">
              <div><p>To do <i>3</i></p>${card('Update pricing page', 'Task')}${card('Login fails on Safari', 'Ticket #142', true)}</div>
              <div><p>Doing <i>2</i></p>${card('Monthly report export', 'Task', false, true)}${card('Add invoice PDF', 'Ticket #139', true)}</div>
              <div><p>Done <i>4</i></p>${card('Database backup job', 'Task ✓')}${card('Reset client password', 'Ticket #131', true)}</div>
            </div>
          </div>
        </div>
      </div>`;
    }
  };
})();
