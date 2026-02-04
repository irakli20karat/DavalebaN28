const enter = document.getElementById(`enter`);
const field = document.getElementById(`field`);
const result = document.getElementById(`result`);

enter.addEventListener(`click`, () => {
    field.value ? result.innerText = field.value : alert(`გთხოვთ, შეიყვანოთ ტექსტი`);
})