/*!
* Start Bootstrap - New Age v6.0.7 (https://startbootstrap.com/theme/new-age)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-new-age/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            offset: 74,
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    const featureCarouselImage = document.querySelector('.feature-carousel-image');
    const featureCarouselImages = [
        'file:///C:/Users/lucas/Downloads/JanSport-JS0A4QVA-Original-Right-Pack-100-Authentic-School-Backpack-Black_a5f528af-7639-4b34-b9c4-7760a82d2f80.dbd8fa9b0c9c26a88c3f681f6d6d744f.avif',
        'file:///C:/Users/lucas/Downloads/TYP7-9ZE-1.jpg',
        'file:///C:/Users/lucas/Downloads/JS0A4QVA_04S_1032x.jpg',
        'file:///C:/Users/lucas/Downloads/JS0A4QVBAI0.webp',
    ];

    if (featureCarouselImage) {
        let currentFeatureImage = 0;
        featureCarouselImage.style.borderRadius = '2rem';
        featureCarouselImage.style.clipPath = 'inset(0 round 2rem)';

        setInterval(() => {
            currentFeatureImage = (currentFeatureImage + 1) % featureCarouselImages.length;
            featureCarouselImage.src = featureCarouselImages[currentFeatureImage];
            featureCarouselImage.style.borderRadius = '2rem';
            featureCarouselImage.style.clipPath = 'inset(0 round 2rem)';
        }, 2000);
    }

});
