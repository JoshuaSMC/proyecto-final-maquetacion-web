const menu=document.querySelector('#menu-icon');
const navbar=document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('open');
}

const sr = ScrollReveal({
    distance: '65px',
    duration: 2000,
    delay: 200,
    reset: true
})

sr.reveal('.hero-content', { delay: 200, origin: 'top' })
sr.reveal('.hero-image', { delay: 450, origin: 'top' })
sr.reveal('.scroll-down', { delay: 500, origin: 'right' })
sr.reveal('.social-media', { delay: 500, origin: 'left' })