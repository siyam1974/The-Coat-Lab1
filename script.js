// Image URLs for different fabric colors (Using high-quality placeholders)
// In a real website, you would put your own photo paths here like 'images/coat-black.jpg'
const coatImages = {
    camel: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop",
    charcoal: "https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=1000&auto=format&fit=crop", // Placeholder for grey
    black: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1000&auto=format&fit=crop" // Placeholder for dark
};

function selectOption(type, value, price, element) {
    // 1. Logic to change the active CSS class
    // Get the parent container of the clicked button
    let parent = element.parentElement;
    
    // Remove 'active' class from all siblings
    let siblings = parent.getElementsByClassName('option-btn');
    for (let btn of siblings) {
        btn.classList.remove('active');
    }

    // Add 'active' class to the clicked button
    element.classList.add('active');

    // 2. Logic to change the main image
    if (type === 'fabric') {
        const mainImage = document.getElementById('main-coat-image');
        
        // Add a fade effect
        mainImage.style.opacity = 0;
        
        setTimeout(() => {
            mainImage.src = coatImages[value];
            mainImage.style.opacity = 1;
        }, 200);
    }
}

// Function for simple text buttons (like Length)
function selectTextOption(element) {
    let parent = element.parentElement;
    let siblings = parent.getElementsByClassName('size-btn');
    for (let btn of siblings) {
        btn.classList.remove('active');
    }
    element.classList.add('active');
}

// Smooth scroll implementation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});