import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

document.addEventListener('DOMContentLoaded', () => {
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        if (kidsLink) kidsLink.textContent = nomePerfil;
        if (profileIcon) profileIcon.src = imagemPerfil;
    }

    const container = document.getElementById('main-content');
    
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }

    // Menu toggle removido - funcionalidade desabilitada
    // const menuToggle = document.querySelector('.menu-toggle');
    // const navbarLeft = document.querySelector('.navbar-left');

    // if (menuToggle && navbarLeft) {
    //     menuToggle.addEventListener('click', () => {
    //         navbarLeft.classList.toggle('menu-open');
    //     });
    // }
});
