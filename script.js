// Portfolio Website JavaScript
// Interactive features and game functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive features
    initializeNavigation();
    initializeGame();
    initializeAnimations();
});

// Navigation functionality
function initializeNavigation() {
    // Add active class to current page navigation
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
    
    // Mobile menu toggle (if needed for smaller screens)
    const nav = document.querySelector('nav');
    if (nav) {
        // Add mobile menu functionality if needed
        console.log('Navigation initialized');
    }
}

// Game functionality
function initializeGame() {
    const startButton = document.getElementById('start-game');
    const gameScore = document.getElementById('game-score');
    
    if (startButton && gameScore) {
        let score = 0;
        let gameActive = false;
        
        startButton.addEventListener('click', function() {
            if (!gameActive) {
                startGame();
                gameActive = true;
            }
        });
        
        function startGame() {
            // Simple interactive game - can be expanded
            startButton.textContent = 'Game Active!';
            startButton.style.backgroundColor = '#e74c3c';
            
            // Create a simple click game
            const gameArea = document.getElementById('game-board');
            
            // Add game instructions
            const instructions = document.createElement('p');
            instructions.textContent = 'Click the target to score points!';
            instructions.style.marginTop = '1rem';
            instructions.style.color = '#2c3e50';
            gameArea.appendChild(instructions);
            
            // Create target
            const target = document.createElement('div');
            target.style.width = '50px';
            target.style.height = '50px';
            target.style.backgroundColor = '#e74c3c';
            target.style.borderRadius = '50%';
            target.style.margin = '1rem auto';
            target.style.cursor = 'pointer';
            target.style.transition = 'all 0.3s';
            target.style.position = 'relative';
            
            target.addEventListener('click', function() {
                score += 10;
                gameScore.textContent = `Score: ${score}`;
                
                // Move target to random position
                const maxX = gameArea.offsetWidth - 50;
                const maxY = gameArea.offsetHeight - 50;
                const randomX = Math.random() * maxX;
                const randomY = Math.random() * maxY;
                
                target.style.left = randomX + 'px';
                target.style.top = randomY + 'px';
                
                // Change color briefly
                target.style.backgroundColor = '#27ae60';
                setTimeout(() => {
                    target.style.backgroundColor = '#e74c3c';
                }, 100);
            });
            
            target.addEventListener('mouseenter', function() {
                target.style.transform = 'scale(1.1)';
            });
            
            target.addEventListener('mouseleave', function() {
                target.style.transform = 'scale(1)';
            });
            
            gameArea.appendChild(target);
            
            // Add timer (optional)
            let timeLeft = 30;
            const timer = document.createElement('div');
            timer.textContent = `Time: ${timeLeft}s`;
            timer.style.fontSize = '1.2rem';
            timer.style.fontWeight = 'bold';
            timer.style.color = '#e74c3c';
            timer.style.marginTop = '1rem';
            gameArea.appendChild(timer);
            
            const countdown = setInterval(() => {
                timeLeft--;
                timer.textContent = `Time: ${timeLeft}s`;
                
                if (timeLeft <= 0) {
                    clearInterval(countdown);
                    endGame();
                }
            }, 1000);
            
            function endGame() {
                gameActive = false;
                startButton.textContent = 'Play Again';
                startButton.style.backgroundColor = '#27ae60';
                
                const finalScore = document.createElement('div');
                finalScore.innerHTML = `<h3>Game Over!</h3><p>Final Score: ${score}</p>`;
                finalScore.style.marginTop = '1rem';
                finalScore.style.color = '#2c3e50';
                gameArea.appendChild(finalScore);
                
                // Reset for new game
                startButton.addEventListener('click', function() {
                    location.reload(); // Simple reset - can be improved
                });
            }
        }
    }
}

// Animation and visual effects
function initializeAnimations() {
    // Smooth scroll for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Fade in animation for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Apply fade-in animation to sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Utility functions
function showMessage(message, type = 'info') {
    const messageDiv = document.createElement('div');
    messageDiv.textContent = message;
    messageDiv.style.position = 'fixed';
    messageDiv.style.top = '20px';
    messageDiv.style.right = '20px';
    messageDiv.style.padding = '1rem';
    messageDiv.style.borderRadius = '5px';
    messageDiv.style.color = 'white';
    messageDiv.style.zIndex = '1000';
    
    switch(type) {
        case 'success':
            messageDiv.style.backgroundColor = '#27ae60';
            break;
        case 'error':
            messageDiv.style.backgroundColor = '#e74c3c';
            break;
        default:
            messageDiv.style.backgroundColor = '#3498db';
    }
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// Form validation (if forms are added later)
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#e74c3c';
        } else {
            input.style.borderColor = '#27ae60';
        }
    });
    
    return isValid;
}

// Console log for debugging
console.log('Portfolio website JavaScript loaded successfully!');



