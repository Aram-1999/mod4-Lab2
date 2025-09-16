const shoppingList = [];

function addItem(item) {
  if (!shoppingList.includes(item)) {
    shoppingList.push(item);
  }
}

function removeLastItem() {
  shoppingList.pop();
}

function displayList() {
  shoppingList.forEach((item) => console.log(item));
}

function filterItems(searchTerm) {
  return shoppingList.filter(
    item => item.toLowerCase().includes(searchTerm.toLowerCase()));
}

const list = document.getElementById("unordered-list");
const input = document.getElementById("item");
const addButton = document.getElementById("btn-add");
const removeButton = document.getElementById("btn-remove");

function addItemAndUpdateDisplay() {
  list.textContent = "";
  addItem(input.value);
  input.value = "";
  shoppingList.forEach((item) => {
    const element = document.createElement("li");
    element.classList.add("outline-dashed", "m-3");
    element.textContent = item;
    list.appendChild(element);
  });
}

function removeLastItemAndUpdate() {
  list.textContent = "";
  removeLastItem();
  shoppingList.forEach((item) => {
    const element = document.createElement("li");
    element.classList.add("outline-dashed", "m-3");
    element.textContent = item;
    list.appendChild(element);
  });
}

addButton.addEventListener("click", addItemAndUpdateDisplay);
removeButton.addEventListener("click", removeLastItemAndUpdate);