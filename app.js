const startButton = document.getElementById('startButton');
const welcomeScreen = document.getElementById('welcomeScreen');
const checklistScreen = document.getElementById('checklistScreen');

startButton.addEventListener('click', function () {
    welcomeScreen.hidden = true;
    checklistScreen.hidden = false;
});