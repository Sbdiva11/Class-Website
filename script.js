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

document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('portfolio-contact-form');
    const summaryError = document.getElementById('form-summary-error');
    const successBanner = document.getElementById('form-success-banner');

    const fields = [
        { 
            input: document.getElementById('contact-name'), 
            errorEl: document.getElementById('error-name'), 
            group: document.getElementById('group-name'), 
            labelName: 'Full Name' 
        },
        { 
            input: document.getElementById('contact-email'), 
            errorEl: document.getElementById('error-email'), 
            group: document.getElementById('group-email'), 
            labelName: 'Email Address' 
        },
        { 
            input: document.getElementById('contact-subject'), 
            errorEl: document.getElementById('error-subject'), 
            group: document.getElementById('group-subject'), 
            labelName: 'Subject' 
        },
        { 
            input: document.getElementById('contact-message'), 
            errorEl: document.getElementById('error-message'), 
            group: document.getElementById('group-message'), 
            labelName: 'Message' 
        }
    ];

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email.trim());
    }

    function showError(field, message) {
        field.errorEl.textContent = message;
        field.input.setAttribute('aria-invalid', 'true');
        field.group.classList.add('has-error');
    }

    function clearError(field) {
        field.errorEl.textContent = '';
        field.input.removeAttribute('aria-invalid');
        field.group.classList.remove('has-error');

        const remainingErrors = fields.some(f => f.errorEl.textContent !== '');
        if (!remainingErrors) {
            summaryError.style.display = 'none';
        }
    }

    fields.forEach(field => {
        const eventType = field.input.tagName === 'SELECT' ? 'change' : 'input';
        
        field.input.addEventListener(eventType, () => {
            clearError(field);
        });
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        let hasErrors = false;
        successBanner.style.display = 'none';

        fields.forEach(field => {
            const fieldValue = field.input.value.trim();

            if (fieldValue === '') {
                showError(field, `${field.labelName} cannot be empty.`);
                hasErrors = true;
            } 
            else if (field.input.id === 'contact-email' && !isValidEmail(fieldValue)) {
                showError(field, 'Please enter a valid email address containing "@" and a domain (e.g., name@example.com).');
                hasErrors = true;
            } 
            else {
                clearError(field);
            }
        });

        if (hasErrors) {
            summaryError.style.display = 'block';
            summaryError.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            summaryError.style.display = 'none';
            successBanner.style.display = 'block';
            form.reset();
        }
    });

});