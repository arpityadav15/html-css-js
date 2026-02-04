// Get elements
const counterDisplay = document.getElementById('counter');
const incrementButton = document.getElementById('increment');
const decrementButton = document.getElementById('decrement');

// Initialize counter value
let counter = 0;

// Update the displayed number
function updateCounter() {
    counterDisplay.textContent = counter;
}

// Increment button functionality
incrementButton.addEventListener('click', () => {
    counter++;
    updateCounter();
});

// Decrement button functionality (with check to avoid going below 0)
decrementButton.addEventListener('click', () => {
    if (counter > 0) {
        counter--;
    }
    updateCounter();
});
