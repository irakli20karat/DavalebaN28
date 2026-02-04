const body = document.getElementsByTagName('body')[0];

function toggleModes() {
    body.classList.contains('dark-mode') ? body.classList.remove('dark-mode') : body.classList.add('dark-mode');
}