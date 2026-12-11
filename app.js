const startButton = document.getElementById('startButton');
const welcomeScreen = document.getElementById('welcomeScreen');
const checklistScreen = document.getElementById('checklistScreen');

startButton.addEventListener('click', function () {
    welcomeScreen.hidden = true;
    checklistScreen.hidden = false;
});

const addForm = document.getElementById('addForm'); // these establish that this file should access those elements from index
const itemInput = document.getElementById('itemInput');
const checklist = document.getElementById('checklist');
addForm.addEventListener('submit', function (event) { // i believe this is waiting for input to be submitted
    event.preventDefault(); // Prevent form submission and subsequent page reload

    const itemText = itemInput.value.trim(); // cuts off spaces on either end of input

    if (itemText !== '') {  // checks if input is empty or not, and adds it to list below the field.
        const listItem = document.createElement('li'); // a new item in list is created
        listItem.textContent = itemText;
        checklist.appendChild(listItem); // adds the new item

        itemInput.value = ''; // Clear the input field
    }
});

/*

const 

*/