// Get DOM elements
const titleElement = document.getElementById('songTitle');
const animateButton = document.getElementById('animateButton');

// Array of colors for title animation
const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
let currentColorIndex = 0;

// Function to change title color
function changeTitleColor() {
    titleElement.style.color = colors[currentColorIndex];
    titleElement.style.textShadow = `2px 2px 4px ${colors[currentColorIndex]}50`;
    currentColorIndex = (currentColorIndex + 1) % colors.length;
}

// Function for button click animation
function triggerAnimation() {
    // Add bounce animation to button
    animateButton.classList.add('animate');
    
    // Change background color temporarily
    document.body.style.background = 'linear-gradient(135deg, #ff6b6b 0%, #45b7d1 100%)';
    
    // Create floating hearts animation
    createHearts();
    
    // Reset after animation
    setTimeout(() => {
        animateButton.classList.remove('animate');
        document.body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }, 1000);
}

// Function to create floating hearts
function createHearts() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
            heart.style.opacity = '0.8';
            heart.style.zIndex = '1000';
            heart.style.animation = `floatUp ${Math.random() * 2 + 2}s ease-in forwards`;
            
            document.body.appendChild(heart);
            
            // Remove heart after animation
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 200);
    }
}

// Add CSS for floating animation
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.8;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Event listeners
animateButton.addEventListener('click', triggerAnimation);

// Start color animation on page load
window.onload = function() {
    // Start title color animation
    setInterval(changeTitleColor, 1500);
    
    // Initial color change
    changeTitleColor();
};