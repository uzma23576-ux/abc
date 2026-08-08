const themeButton = document.getElementById('themeButton');
const timeDisplay = document.getElementById('timeDisplay');

function updateTime() {
  const now = new Date();
  timeDisplay.textContent = `Local time: ${now.toLocaleTimeString()} • ${now.toLocaleDateString()}`;
}

themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeButton.textContent = document.body.classList.contains('dark')
    ? 'Switch to light'
    : 'Switch theme';
});

updateTime();
setInterval(updateTime, 1000);
