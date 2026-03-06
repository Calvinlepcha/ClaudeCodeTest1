document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('.glass-card');
    const heroVisual = document.querySelector('.hero-visual');

    if (heroVisual && card) {
        // 3D Parallax effect on mouse move
        heroVisual.addEventListener('mousemove', (e) => {
            const rect = heroVisual.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const rotateX = (-y / 20) + 5; // Base rotation X
            const rotateY = (x / 20) - 15; // Base rotation Y

            card.style.transform = `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
        });

        // Reset rotation on mouse leave
        heroVisual.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateY(-15deg) rotateX(5deg)';
            // Add transition for smooth reset
            card.style.transition = 'transform 0.5s ease-out';

            // Remove transition after it completes to allow instant rotation on mousemove again
            setTimeout(() => {
                card.style.transition = 'none';
            }, 500);
        });

        // Initial setup
        card.style.transition = 'none';
    }
});
