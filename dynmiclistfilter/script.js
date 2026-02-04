// Array of fruits
const fruits = [
    'Apple',
    'Banana',
    'Grapes',
    'Orange',
    'Pineapple',
    'Mango',
    'Strawberry',
    'Blueberry',
    'Peach',
    'Watermelon',
    'Kiwi',
    'Lemon',
    'Plum'
];

// Get DOM elements
const searchInput = document.getElementById('searchInput');
const fruitsList = document.getElementById('fruitsList');

// Function to render the list of fruits
function renderList(items) {
    fruitsList.innerHTML = ''; // Clear existing list
    items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        fruitsList.appendChild(li);
    });
}

// Filter function
function filterList() {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredFruits = fruits.filter(fruit =>
        fruit.toLowerCase().includes(searchTerm)
    );
    renderList(filteredFruits);
}

// Initial render
renderList(fruits);

// Event listener for input change
searchInput.addEventListener('input', filterList);
