const plus = document.getElementById(`plus`);
const minus = document.getElementById(`minus`);
const counter = document.getElementById(`counter`);

plus.addEventListener("click", () => {
    counter.innerHTML = parseInt(counter.innerHTML) + 1;
});
minus.addEventListener("click", () => {
    counter.innerHTML = parseInt(counter.innerHTML) - 1;
});