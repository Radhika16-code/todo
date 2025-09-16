document.addEventListener('DOMContentLoaded', () => {
    const nameForm = document.getElementById('nameForm');
    const userNameInput = document.getElementById('userName');
    const displayMessage = document.getElementById('displayMessage');

    nameForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent default form submission

        const userName = userNameInput.value;
        if (userName) {
            displayMessage.textContent = `Hello, ${userName}! Welcome to the site.`;
            userNameInput.value = ''; // Clear the input field
        } else {
            displayMessage.textContent = 'Please enter your name.';
        }
    });
});