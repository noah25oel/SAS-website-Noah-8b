/* File: script.js */

document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.mobile-nav-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = mainNav.querySelectorAll('a');

    // 1. Toggle Navigasi Mobile
    navToggle.addEventListener('click', function() {
        mainNav.classList.toggle('active');
        const isExpanded = mainNav.classList.contains('active');
        this.setAttribute('aria-expanded', isExpanded);
        
        // Ganti ikon burger menjadi X
        const icon = this.querySelector('i');
        if (isExpanded) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // 2. Tutup Navigasi Mobile saat link diklik (pengalaman pengguna lebih baik)
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                mainNav.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                
                // Kembalikan ikon ke burger
                const icon = navToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // 3. Tambahkan animasi fade-in pada section saat di-scroll (Opsional, tapi menarik)
    const sections = document.querySelectorAll('.section');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        // Atur status awal untuk animasi
        section.style.opacity = 0;
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        
        sectionObserver.observe(section);
    });
});