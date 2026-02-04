const body = document.getElementsByTagName('body')[0];
const toggle = document.getElementById('toggle');

toggleModes();

function toggleModes() {
    toggle.textContent = body.classList.toggle('dark-mode') ? 'Light Mode' : 'Dark Mode';
}