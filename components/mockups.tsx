/* =========================================================
   Project mockups: illustrative UI drawn with HTML + CSS.
   All numbers and names inside are sample data. Sizes use cqw
   units (app/mockups.css), so every mockup scales with its card.
   To use one, set  mock: 'key'  on a project in lib/projects.ts.
   ========================================================= */
import type { CSSProperties, ReactNode } from 'react';

const Bar = ({ title, right = '•••' }: { title: string; right?: string }) => (
  <div className="mk-bar">
    <span className="mk-dots"><i /><i /><i /></span>
    <span>{title}</span>
    <span>{right}</span>
  </div>
);

const Win = ({ className = '', style, children }: { className?: string; style: CSSProperties; children: ReactNode }) => (
  <div className={`mk-win mk-tilt ${className}`} style={style}>{children}</div>
);

const LockIcon = () => <svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>;
const ChatIcon = () => <svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg>;

/* PasteHub: protected paste with password prompt */
function PasteHub() {
  return (
    <Win style={{ left: '9%', top: '11%', width: '82%', height: '74%' }}>
      <Bar title="pastehub / p/8f2k" right="Raw" />
      <div className="mk-pad">
        <div className="mk-over">Paste / plain text</div>
        <div className="mk-h">deploy-notes.txt <span className="mk-badge">● IP allowed</span></div>
        <div className="mk-code">
          {[62, 40, 78, 30, 55, 70, 25, 48].map((w, i) => (
            <p key={i}><b>{String(i + 1).padStart(2, '0')}</b><i style={{ width: `${w}%` }} /></p>
          ))}
        </div>
      </div>
      <div className="mk-lock">
        <span className="mk-lock__icon"><LockIcon /></span>
        <strong>Password required</strong>
        <span className="mk-input">••••••••</span>
        <span className="mk-btn">Unlock</span>
      </div>
    </Win>
  );
}

/* Formule: prompt marketplace with creator earnings */
function Formule() {
  const prompts = [['Writing', 'Cold email that gets replies', '1.2k'], ['Code', 'Explain this SQL query', '860'], ['Design', 'Landing page hero copy', '640']];
  return (
    <Win style={{ left: '8%', top: '13%', width: '84%', height: '68%' }}>
      <Bar title="formule / explore" right="⌘ K" />
      <div className="mk-pad">
        <div className="mk-over">Prompt library / trending</div>
        <div className="mk-h">Trending prompts <span className="mk-badge">Rewarded ads · 60 / 40</span></div>
        <div className="mk-grid3">
          {prompts.map(([tag, t, n]) => (
            <div key={t} className="mk-box mk-prompt">
              <span className="mk-chip">{tag}</span><b>{t}</b>
              <i className="mk-line" style={{ width: '90%' }} /><i className="mk-line" style={{ width: '65%' }} />
              <em>▲ {n} uses</em>
            </div>
          ))}
        </div>
        <div className="mk-box mk-earn">
          <div><small>Creator earnings · this month</small><strong>$412.80</strong></div>
          <div className="mk-split"><span style={{ width: '60%' }}>Platform 60%</span><span>Creator 40%</span></div>
        </div>
      </div>
    </Win>
  );
}

/* Support chatbot: a site with the chat widget open */
function Chatbot() {
  return (
    <>
      <Win className="mk-site" style={{ left: '6%', top: '9%', width: '70%', height: '72%' }}>
        <Bar title="yourshop.com / help" right="↻" />
        <div className="mk-pad">
          <div className="mk-over">Help center</div>
          <div className="mk-hero-bars"><i style={{ width: '72%' }} /><i style={{ width: '50%' }} /></div>
          <i className="mk-line" style={{ width: '88%' }} /><i className="mk-line" style={{ width: '74%' }} /><i className="mk-line" style={{ width: '81%' }} />
          <div className="mk-grid3"><div className="mk-box mk-ph" /><div className="mk-box mk-ph" /><div className="mk-box mk-ph" /></div>
        </div>
      </Win>
      <div className="mk-chat" style={{ right: '9%', bottom: '15%' }}>
        <div className="mk-chat__head">
          <span className="mk-av">✦</span>
          <div><b>Site assistant</b><small>● Online · answers from this site</small></div>
        </div>
        <div className="mk-chat__body">
          <p className="mk-msg mk-msg--me">Do you ship to Cambodia?</p>
          <p className="mk-msg">Yes. Standard delivery to Cambodia takes 3–5 business days.<span>Source · Shipping FAQ</span></p>
          <p className="mk-msg mk-msg--me">Can I return a sale item?</p>
          <p className="mk-typing"><i /><i /><i /></p>
        </div>
        <div className="mk-chat__input">Ask a question…<span>➤</span></div>
      </div>
      <span className="mk-bubble" style={{ right: '3%', bottom: '3%' }}><ChatIcon /></span>
    </>
  );
}

/* Site cloner: Next.js UI in front, Python worker log behind */
function Cloner() {
  return (
    <>
      <Win className="mk-term" style={{ left: '33%', top: '7%', width: '60%', height: '58%' }}>
        <Bar title="worker — python" right="docker" />
        <div className="mk-pad mk-log">
          <p><em>$</em> clone https://example.com</p>
          <p className="dim">→ fetching page…</p>
          <p><em>✓</em> index.html <span>24 KB</span></p>
          <p><em>✓</em> assets/main.css <span>58 KB</span></p>
          <p><em>✓</em> assets/app.js <span>112 KB</span></p>
          <p className="dim">→ packaging output.zip</p>
        </div>
      </Win>
      <Win style={{ left: '7%', top: '33%', width: '56%', height: '56%' }}>
        <Bar title="site-cloner.local" right="↻" />
        <div className="mk-pad">
          <div className="mk-over">Capture / front-end files</div>
          <div className="mk-h">Clone a site</div>
          <div className="mk-url"><span>https://</span>example.com<i className="mk-btn">Clone →</i></div>
          <div className="mk-prog"><span style={{ width: '72%' }} /></div>
          <div className="mk-files"><span>HTML<b>1</b></span><span>CSS<b>4</b></span><span>JS<b>6</b></span></div>
        </div>
      </Win>
    </>
  );
}

/* Mini Shop: Telegram Mini App on a phone, admin orders behind */
function Shop() {
  const items = [['Iced latte', '$2.50', '#C98A5B'], ['Matcha', '$3.00', '#7FB069'], ['Croissant', '$1.80', '#E0B15C'], ['Cheesecake', '$3.50', '#E8C4A8']];
  return (
    <>
      <Win style={{ left: '6%', top: '12%', width: '60%', height: '66%' }}>
        <Bar title="minishop / admin / orders" />
        <div className="mk-pad">
          <div className="mk-over">Orders / today</div>
          <div className="mk-h">New orders <span className="mk-badge">● 3 via Telegram</span></div>
          <div className="mk-orders">
            <span className="is-new"><b>#1042</b>Dara · 3 items<i>$7.80</i></span>
            <span><b>#1041</b>Sreyneang · 2 items<i>$5.50</i></span>
            <span><b>#1040</b>Vibol · 1 item<i>$3.00</i></span>
            <span><b>#1039</b>Chantha · 4 items<i>$11.10</i></span>
          </div>
        </div>
      </Win>
      <div className="mk-tg">
        <div className="mk-tg__head"><span>✕ Close</span><b>Mini Shop<small>bot</small></b><span>⋯</span></div>
        <div className="mk-tg__body">
          <div className="mk-tg__cats"><span className="on">All</span><span>Coffee</span><span>Bakery</span></div>
          <div className="mk-tg__grid">
            {items.map(([name, price, c], i) => (
              <div key={name} className="mk-tg__item">
                <i style={{ background: c }} />
                <b>{name}</b>
                <small>{price}<em>{i === 0 ? '1' : '+'}</em></small>
              </div>
            ))}
          </div>
        </div>
        <span className="mk-tg__main">View cart · $7.80</span>
      </div>
    </>
  );
}

/* Sales manager: POS dashboard */
function Sales() {
  const line = 'M0 82L25 74L50 78L75 56L100 62L125 40L150 50L175 34L200 42L225 22L250 30L275 12L300 18';
  return (
    <Win style={{ left: '8%', top: '12%', width: '84%', height: '72%' }}>
      <Bar title="sales / overview" />
      <div className="mk-pad">
        <div className="mk-over">Point of sale / today</div>
        <div className="mk-h">Today&apos;s sales <span className="mk-badge">● Register open</span></div>
        <div className="mk-grid3">
          <div className="mk-box"><small>Orders</small><strong>142</strong></div>
          <div className="mk-box"><small>Revenue</small><strong>$3,280</strong></div>
          <div className="mk-box"><small>Low stock</small><strong>7</strong></div>
        </div>
        <div className="mk-panels">
          <div className="mk-box mk-chart">
            <b>Sales this week</b>
            <svg viewBox="0 0 300 100" preserveAspectRatio="none">
              <path d="M0 25H300M0 50H300M0 75H300" style={{ stroke: '#26262D', strokeWidth: 1 }} />
              <path d={`${line}V100H0Z`} style={{ fill: 'var(--hi)', opacity: 0.18, stroke: 'none' }} />
              <path d={line} style={{ stroke: 'var(--hi)', strokeWidth: 2, vectorEffect: 'non-scaling-stroke' }} />
            </svg>
          </div>
          <div className="mk-box mk-list">
            <b>Top products</b>
            <span>Coffee beans 1 kg<i>38</i></span><span>Oat milk<i>26</i></span><span>Paper cups<i>21</i></span><span>Croissant<i>17</i></span>
          </div>
        </div>
      </div>
    </Win>
  );
}

/* Task & ticket desk: kanban board */
function Desk() {
  const Card = ({ t, label, ticket, on }: { t: string; label: string; ticket?: boolean; on?: boolean }) => (
    <span className={`mk-card${on ? ' is-on' : ''}`}><b>{t}</b><small className={ticket ? 'k' : undefined}>{label}</small></span>
  );
  return (
    <Win style={{ left: '7%', top: '10%', width: '86%', height: '76%' }}>
      <Bar title="desk / board" right="⌘ K" />
      <div className="mk-cols">
        <div className="mk-side"><b>◈ Desk</b><span className="on">Board</span><span>Tasks</span><span>Tickets <i>4</i></span><span>Reports</span></div>
        <div className="mk-pad">
          <div className="mk-over">Workspace / this week</div>
          <div className="mk-h">Team board <span className="mk-btn">+ New</span></div>
          <div className="mk-board">
            <div><p>To do <i>3</i></p><Card t="Update pricing page" label="Task" /><Card t="Login fails on Safari" label="Ticket #142" ticket /></div>
            <div><p>Doing <i>2</i></p><Card t="Monthly report export" label="Task" on /><Card t="Add invoice PDF" label="Ticket #139" ticket /></div>
            <div><p>Done <i>4</i></p><Card t="Database backup job" label="Task ✓" /><Card t="Reset client password" label="Ticket #131" ticket /></div>
          </div>
        </div>
      </div>
    </Win>
  );
}

/* School management: dashboard with class attendance */
function School() {
  const students: [string, 'P' | 'A' | 'L'][] = [['Sok Dara', 'P'], ['Chan Sreyneang', 'P'], ['Kim Vibol', 'L'], ['Heng Chantha', 'A'], ['Lim Sophea', 'P']];
  return (
    <Win style={{ left: '7%', top: '10%', width: '86%', height: '76%' }}>
      <Bar title="school / dashboard" right="Term 1" />
      <div className="mk-cols">
        <div className="mk-side"><b>◈ School</b><span className="on">Dashboard</span><span>Students</span><span>Classes</span><span>Attendance</span><span>Grades</span><span>Fees <i>12</i></span></div>
        <div className="mk-pad">
          <div className="mk-over">Overview / today</div>
          <div className="mk-h">Dashboard <span className="mk-badge">● Attendance 94%</span></div>
          <div className="mk-grid3">
            <div className="mk-box"><small>Students</small><strong>1,240</strong></div>
            <div className="mk-box"><small>Teachers</small><strong>68</strong></div>
            <div className="mk-box"><small>Classes</small><strong>42</strong></div>
          </div>
          <div className="mk-box mk-att">
            <b>Class 10A · attendance</b>
            {students.map(([name, s]) => (
              <span key={name}>{name}<em className={`s-${s}`}>{s === 'P' ? 'Present' : s === 'A' ? 'Absent' : 'Late'}</em></span>
            ))}
          </div>
        </div>
      </div>
    </Win>
  );
}

export const MOCKUPS = {
  pastehub: PasteHub,
  formule: Formule,
  chatbot: Chatbot,
  cloner: Cloner,
  shop: Shop,
  sales: Sales,
  desk: Desk,
  school: School,
};

export type MockupKey = keyof typeof MOCKUPS;
