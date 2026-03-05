document.addEventListener('DOMContentLoaded', () => {
    const addButtons = document.querySelectorAll('.add-btn');

    addButtons.forEach(button => {
        button.addEventListener('click', () => {
            const productName = button.parentElement.querySelector('.product-name').textContent;
            button.textContent = 'Added!';
            button.style.backgroundColor = '#28a745'; // Green for success
            
            setTimeout(() => {
                button.textContent = 'Add to Bag';
                button.style.backgroundColor = ''; // Revert to CSS default
            }, 2000);
            
            console.log(`${productName} added to bag!`);
        });
    });

    // Simple sticky header background change on scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        }
    });
});
