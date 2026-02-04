// Select all the accordion headers
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
  header.addEventListener('click', function() {
    // Close all other panels
    const allContents = document.querySelectorAll('.accordion-content');
    allContents.forEach(content => {
      // Only collapse the content if it's not the one that was clicked
      if (content !== header.nextElementSibling) {
        content.style.display = 'none';
      }
    });

    // Toggle the clicked panel's content
    const content = header.nextElementSibling;
    if (content.style.display === 'block') {
      content.style.display = 'none';
    } else {
      content.style.display = 'block';
    }
  });
});
