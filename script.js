document.addEventListener('DOMContentLoaded', function () {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeBtn = document.getElementById('close-btn');

    // Open menu when hamburger is clicked
    hamburgerBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
    });

    // Close menu when the close button is clicked
    closeBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});