document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('welcome-modal');
    const startBtn = document.getElementById('start-btn');
    const follower = document.getElementById('follower');

    // Posición inicial del 100 (centro de la pantalla)
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;

    // Actualizar posición del mouse
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Animación suave para seguir al mouse
    function animate() {
        // Interpolación suave (efecto de "seguimiento" con delay)
        const ease = 0.15;
        currentX += (mouseX - currentX) * ease;
        currentY += (mouseY - currentY) * ease;

        follower.style.left = currentX + 'px';
        follower.style.top = currentY + 'px';

        requestAnimationFrame(animate);
    }

    // Iniciar animación
    animate();

    // Botón para cerrar la ventana de bienvenida
    startBtn.addEventListener('click', function() {
        modal.classList.add('hidden');
    });

    // También cerrar al hacer click fuera del modal
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });
});
