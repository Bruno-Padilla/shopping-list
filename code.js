// HTML elements
const addItemBtn = document.querySelector(".addItem");
const inputBox = document.querySelector(".box");
const list = document.querySelector(".list");


// Listener "click" for the "Add item" button
addItemBtn.addEventListener("click", () => {
    addItemToList();
});


// Listener for the "Enter" button
inputBox.addEventListener("keydown", (event) => {
	if (event.key === "Enter") {
        addItemToList();
    }
});


// Function to add a new item to the list
function addItemToList () {

    // Get the input text
    const text = inputBox.value;
    inputBox.value = "";

    // Return if its a blank space
    if (text.trim().length === 0) return;
    
    // Create the item text
    const itemText = document.createElement("li");
    itemText.textContent = text;

    // Create the item button
    const itemButton = document.createElement("button");
    itemButton.classList.add("deleteItemBtn");
    itemButton.addEventListener("click", () => removeItemFromList(itemButton));
    itemButton.textContent = "Delete";
    
    // Create the item container
    const divItem = document.createElement("div");
    divItem.setAttribute("style", "display: flex; gap: 20px; align-items: center; margin: 10px")
    divItem.appendChild(itemText);
    divItem.appendChild(itemButton);
    
    // Add the new item to the list
    list.appendChild(divItem);
    
}


// Function to remove the selected item from the list
function removeItemFromList(selectedButton) {
    selectedButton.parentNode.remove();
}