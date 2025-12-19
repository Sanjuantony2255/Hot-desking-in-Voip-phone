document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links with offset for fixed header
    const navLinks = document.querySelectorAll('a[href^="#"]');
    const headerOffset = 80; // Height of the fixed navbar

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Optional: Add simple reveal animation on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });

    // Visual Guide Animation Logic
    const monitor = document.querySelector('.monitor');
    const steps = document.querySelectorAll('.step');

    if (monitor) {
        // Start animation
        monitor.classList.add('playing');

        // Sync steps
        const totalDuration = 8000; // 8s matches CSS animation duration
        let startTime = Date.now();

        function updateSteps() {
            const elapsed = (Date.now() - startTime) % totalDuration;
            const progress = elapsed / totalDuration;

            steps.forEach(s => s.classList.remove('active'));

            if (progress < 0.10) steps[0].classList.add('active'); // Step 1
            else if (progress < 0.35) steps[1].classList.add('active'); // Step 2
            else if (progress < 0.60) steps[2].classList.add('active'); // Step 3
            else steps[3].classList.add('active'); // Step 4

            requestAnimationFrame(updateSteps);
        }

        updateSteps();
    }
});
