const list = document.getElementById(`list`);

for(let i = 0; i < 5; i++){
    let li = document.createElement("li");
    li.innerText = `Item ${i+1}`;
    list.appendChild(li);
}