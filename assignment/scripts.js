const myForm = document.querySelector('form');
const itemInput = document.querySelector('#item-input');
const shoppingList = document.querySelector("#shopping-list");

myForm.addEventListener("submit", (event)=> {
    event.preventDefault();

    const newItem = document.createElement("li");
    newItem.innerText = itemInput.value;
    shoppingList.appendChild(newItem);

    itemInput.value = "";
})