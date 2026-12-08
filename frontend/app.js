// temporary button to toggle light/dark mode, note it is Ai generated but I will learn how to actaully code it myself later on:
const toggleBtn = document.getElementById('theme-toggle');

toggleBtn.addEventListener('click', () => {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';

  if (isDark) {
    html.removeAttribute('data-theme');
    toggleBtn.textContent = '🌙 Toggle Dark Mode';
  } else {
    html.setAttribute('data-theme', 'dark');
    toggleBtn.textContent = '☀️ Toggle Light Mode';
  }
});
