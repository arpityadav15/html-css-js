// Get the button element
const toggleButton = document.getElementById('darkModeToggle');

// Function to toggle dark mode
toggleButton.addEventListener('click', () => {
    // Toggle the 'dark-mode' class on the body element
    document.body.classList.toggle('dark-mode');

    // Update the button text based on the current theme
    if (document.body.classList.contains('dark-mode')) {
        toggleButton.textContent = 'Disable Dark Mode';
    } else {
        toggleButton.textContent = 'Enable Dark Mode';
    }
});
