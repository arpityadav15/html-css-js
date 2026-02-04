// Get the input and paragraph elements
const textInput = document.getElementById('textInput');
const textOutput = document.getElementById('textOutput');

// Listen for input events on the text field
textInput.addEventListener('input', function() {
    // Update the paragraph text to match the input value
    textOutput.textContent = textInput.value;
});
