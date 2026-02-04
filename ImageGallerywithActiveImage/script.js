// Get all thumbnail images and the main image container
const thumbnails = document.querySelectorAll('.thumbnail');
const mainImage = document.getElementById('mainImage');

// Function to change the main image when a thumbnail is clicked
function changeMainImage(event) {
    // Get the full-size image URL from the data attribute
    const fullImageUrl = event.target.getAttribute('data-full-image');
    
    // Update the main image source
    mainImage.src = fullImageUrl;

    // Remove the 'active' class from all thumbnails
    thumbnails.forEach(thumb => thumb.classList.remove('active'));

    // Add the 'active' class to the clicked thumbnail
    event.target.classList.add('active');
}

// Add event listeners to each thumbnail image
thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', changeMainImage);
});
