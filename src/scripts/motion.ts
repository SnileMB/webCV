/** One switch for all movement. Follows the system setting until the visitor chooses. */
const root = document.documentElement, mq = matchMedia('(prefers-reduced-motion: reduce)');
const button = document.querySelector<HTMLButtonElement>('[data-motion-toggle]');
let choice: string | null = null;
try { choice = localStorage.getItem('motion'); } catch { /* storage blocked: the choice lasts for this page */ }

function apply() {
  const off = (choice ?? (mq.matches ? 'off' : 'on')) === 'off';
  root.dataset.motion = off ? 'off' : 'on';
  if (button) { button.textContent = off ? 'Play motion' : 'Pause motion'; button.hidden = false; }
  document.dispatchEvent(new Event('motionchange'));
}
button?.addEventListener('click', () => {
  choice = root.dataset.motion === 'off' ? 'on' : 'off';
  try { localStorage.setItem('motion', choice); } catch { /* see above */ }
  apply();
});
mq.addEventListener('change', apply);
apply();
