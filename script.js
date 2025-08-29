function toggleMenu() {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.toggle('show-menu');
}

document.getElementById('submit-btn').addEventListener('click', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const query = document.getElementById('query').value;
    if (name && email && query) {
        const popupMessage = document.getElementById('popup-message');
        popupMessage.style.display = 'block';
        popupMessage.style.background = '#ffa07a';
        popupMessage.style.color = '#fff';
        popupMessage.style.padding = '10px';
        popupMessage.style.borderRadius = '5px';
        popupMessage.style.position = 'fixed';
        popupMessage.style.top = '50%';
        popupMessage.style.left = '50%';
        popupMessage.style.transform = 'translate(-50%, -50%)';
        popupMessage.innerHTML = 'Thank you for contacting me!';
        setTimeout(() => {
            popupMessage.style.display = 'none';
        }, 3000);
    }
});