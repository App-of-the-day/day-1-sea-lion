const seaLion = document.getElementById('seaLion');
let rotationSpeed = 2; // Degrees per frame (approx)
let currentRotation = 0;
let isFlyingAway = false;
let animationFrameId;

function animate() {
    if (isFlyingAway) return;

    currentRotation += rotationSpeed;

    // Calculate orbit/wobble offset based on speed
    // Use a power function to make the distance grow faster than the speed
    const wobbleRadius = Math.pow(rotationSpeed, 1.3) * 0.5; 
    const wobbleAngle = Date.now() / 50; 
    
    const offsetX = Math.cos(wobbleAngle) * wobbleRadius;
    const offsetY = Math.sin(wobbleAngle) * wobbleRadius;

    seaLion.style.transform = `translate(${offsetX}px, ${offsetY}px) rotate(${currentRotation}deg)`;
    
    animationFrameId = requestAnimationFrame(animate);
}

// Start the initial rotation
animate();

seaLion.addEventListener('click', () => {
    if (isFlyingAway) return;

    // Increase speed exponentially
    rotationSpeed *= 1.5;
    
    // Check if speed is fast enough to fly away
    // Threshold chosen arbitrarily, adjust as needed
    if (rotationSpeed > 50) {
        flyAway();
    }
});

function flyAway() {
    isFlyingAway = true;
    cancelAnimationFrame(animationFrameId);
    
    // Calculate fly-out direction based on current wobble position (centrifugal force)
    const wobbleAngle = Date.now() / 50;
    
    // Fly off screen in the direction of the current wobble
    const flyDistance = Math.max(window.innerWidth, window.innerHeight) * 1.5;
    const destX = Math.cos(wobbleAngle) * flyDistance;
    const destY = Math.sin(wobbleAngle) * flyDistance;
    
    seaLion.style.transition = 'transform 1.0s ease-out';
    // Maintain rotation momentum while flying out
    seaLion.style.transform = `translate(${destX}px, ${destY}px) rotate(${currentRotation + 1000}deg)`;

    // Change background and text style
    setTimeout(() => {
        document.body.classList.add('game-over');
        document.querySelector('p').textContent = "GONE.";
    }, 200); // Small delay to start as it flies
}
