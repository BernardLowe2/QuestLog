const startButton = document.getElementById('startButton');
const welcomeScreen = document.getElementById('welcomeScreen');
const checklistScreen = document.getElementById('checklistScreen');

startButton.addEventListener('click', function () {
    welcomeScreen.hidden = true;
    checklistScreen.hidden = false;
});

const addForm = document.getElementById('addQuest'); // these establish that this file should access those elements from index
const itemInput = document.getElementById('itemInput');
const checklist = document.getElementById('checklist');
addForm.addEventListener('submit', function (event) { // i believe this is waiting for input to be submitted
    event.preventDefault(); // Prevent form submission and subsequent page reload

    const itemText = itemInput.value.trim(); // cuts off spaces on either end of input

    if (itemText !== '') {
        createQuest(itemText);
        itemInput.value = '';
    }
});

function createQuest(itemText) { //creates quest
    const listItem = document.createElement('li');
    listItem.textContent = itemText; // assigns textcontent as the input parameter
    listItem.style.display = 'flex';
    listItem.style.alignItems = 'center';
    listItem.style.gap = '12px';

    const removeQuest = document.createElement('button'); // creates a button to remove the quest
    removeQuest.textContent = 'Abandon';
    removeQuest.className = 'abandonButton';

    removeQuest.addEventListener('click', function () { //creates a listener to remove an item
        listItem.remove();
    });

    listItem.appendChild(removeQuest);
    checklist.appendChild(listItem);

}



/*

const removeQuest = document.getElementById('removeQuest');
const questComplete = document.getElementById('questComplete');

*/