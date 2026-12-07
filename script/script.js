// Select all elements to be tracked
const revealElements = document.querySelectorAll('.revealStep');

// Set up the Intersection Observer
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // If the element is visible in the viewport
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Un-observe it if you only want the animation to happen once
            observer.unobserve(entry.target);
        }
    });
}, {
    root: null, // use the document's viewport
    rootMargin: '0px',
    threshold: 0.2 // trigger when 20% of the element is visible
});

// Start observing each element
revealElements.forEach(el => observer.observe(el));
console.log("ok");