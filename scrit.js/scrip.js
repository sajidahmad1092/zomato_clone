// Wait for the DOM to fully load
document.addEventListener("DOMContentLoaded", () => {
    const mainContent = document.querySelector('main');
    const logo = mainContent.querySelector('img');
    const text = mainContent.querySelector('p');

    // Add our animation class
    logo.classList.add('reveal');
    text.classList.add('reveal');

    // Trigger the animation after a short delay
    setTimeout(() => {
        logo.classList.add('active');
    }, 300);

    setTimeout(() => {
        text.classList.add('active');
    }, 600);

    // Simple interaction: Alert when clicking a menu item
    const navLinks = document.querySelectorAll('header ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if(link.innerText.toLowerCase() === 'login') {
                console.log("Login clicked - opening modal...");
            }
        });
    });
});