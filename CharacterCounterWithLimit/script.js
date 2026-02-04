// Get elements
const textArea = document.getElementById('textArea');
const charCounter = document.getElementById('charCounter');
const warningMessage = document.getElementById('warningMessage');

// Define the character limit
const charLimit = 100;

// Function to update the character counter
function updateCharCounter() {
    const currentLength = textArea.value.length;
    
    // Update the character counter text
    charCounter.textContent = `${currentLength}/${charLimit} characters`;

    // Show warning message if character limit is exceeded
    if (currentLength > charLimit) {
        warningMessage.classList.remove('hidden');
        textArea.disabled = true;  // Disable further typing
    } else {
        warningMessage.classList.add('hidden');
        textArea.disabled = false;  // Allow typing again if under the limit
    }
}

// Add event listener to textarea for input changes
textArea.addEventListener('input', updateCharCounter);

// Initial call to set up the counter
updateCharCounter();
