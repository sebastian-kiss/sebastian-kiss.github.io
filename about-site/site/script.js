// Nothing is stored or sent. The theme choice lasts until the page is closed or reloaded.
const root = document.documentElement;
const btn = document.getElementById('theme');
const system = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
const label = () => { btn.textContent = isDark() ? 'Light mode' : 'Dark mode'; };
btn.addEventListener('click', () => { root.dataset.theme = isDark() ? 'light' : 'dark'; label(); });
system.addEventListener('change', label);
label();

if ('IntersectionObserver' in window) {
  root.classList.add('js');
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

const bar = document.getElementById('bar');
const progress = () => {
  const max = root.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
};
addEventListener('scroll', progress, { passive: true });
addEventListener('resize', progress);
progress();
