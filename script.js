// Wait for the entire webpage to load before running the script
document.addEventListener('DOMContentLoaded', () => {

    // 1. Select all elements we want to animate
    const hiddenElements = document.querySelectorAll('.hidden');

    // 2. Create an "observer"
    const observer = new IntersectionObserver((entries) => {
        
        // Loop over each element
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // If the element is on the screen, add the "show" class
                entry.target.classList.add('show');
            } 
            // (اختياري) إذا أردت أن تتكرر الحركة في كل مرة تصعد وتنزل
            // else {
            //    entry.target.classList.remove('show');
            // }
        });
    });

    // 3. Tell the observer to watch each of our hidden elements
    hiddenElements.forEach((el) => observer.observe(el));

});