document.addEventListener('DOMContentLoaded', () => {

    const quoteButton = document.getElementById('quote-btn');
    const quoteDisplay = document.getElementById('quote-display');

    const quotes = [
        '"I\'m ready! I\'m ready! I\'m ready!" — SpongeBob',
        '"Is mayonnaise an instrument?" — Patrick Star',
        '"F is for friends who do stuff together!" — SpongeBob',
        '"I order the food, you cook the food. The customer gets the food." — Squidward',
        '"Knowledge can never replace friendship." — Patrick Star',
        '"Ripped... HAD TO BE THERE!" — SpongeBob'
    ];

    let currentQuoteIndex = 0;

    quoteButton.addEventListener('click', () => {
        currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
        
        quoteDisplay.textContent = quotes[currentQuoteIndex];
    });


    const colorPickerInput = document.getElementById('color-picker');
    const styleCard = document.getElementById('style-card');

    colorPickerInput.addEventListener('input', (event) => {
        const userInputValue = event.target.value.trim();

        if (userInputValue === '') {
            styleCard.style.backgroundColor = '#fffde7';
            styleCard.style.borderColor = '#fbc02d';
        } else {
            styleCard.style.backgroundColor = userInputValue;
            styleCard.style.borderColor = '#0077b6';
        }
    });


    const toppingInput = document.getElementById('topping-input');
    const addToppingButton = document.getElementById('add-topping-btn');
    const toppingList = document.getElementById('topping-list');

    function addTopping() {
        const toppingText = toppingInput.value.trim();

        if (toppingText === '') {
            alert('Please enter a topping name first!');
            return;
        }

        const newListItem = document.createElement('li');
        newListItem.className = 'topping-item';

        const textSpan = document.createElement('span');
        textSpan.textContent = toppingText;

        const removeButton = document.createElement('button');
        removeButton.textContent = '❌ Remove';
        removeButton.className = 'delete-btn';
        removeButton.type = 'button';

        removeButton.addEventListener('click', () => {
            newListItem.remove();
        });

        newListItem.appendChild(textSpan);
        newListItem.appendChild(removeButton);
        toppingList.appendChild(newListItem);

        toppingInput.value = '';
        toppingInput.focus();
    }

    addToppingButton.addEventListener('click', addTopping);

    toppingInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTopping();
        }
    });

});