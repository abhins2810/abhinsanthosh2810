console.log('Portfolio loaded');

// Text-to-Speech Function
function speakText(text) {
    if ('speechSynthesis' in window) {
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US'; // Set language
        utterance.rate = 0.9; // Slightly slower for clarity
        utterance.pitch = 1;
        
        // Get robot text element and add visual feedback
        const robotText = document.querySelector('.robot-text');
        if (robotText) {
            robotText.style.animationPlayState = 'paused';
        }
        
        utterance.onend = function() {
            // Resume text animation when speech ends
            if (robotText) {
                robotText.style.animationPlayState = 'running';
            }
        };
        
        window.speechSynthesis.speak(utterance);
    } else {
        console.log('Text-to-speech not supported in this browser');
    }
}

// Get robot text content
function getRobotText() {
    const robotTextElement = document.querySelector('.robot-text');
    return robotTextElement ? robotTextElement.textContent.trim() : '';
}

// Welcome Modal Functionality
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('welcomeModal');
    const continueBtn = document.getElementById('continueBtn');
    
    // Show modal on page load
    if (modal) {
        modal.classList.add('show');
    }
    
    // Hide modal when continue button is clicked and speak the robot text
    if (continueBtn) {
        continueBtn.addEventListener('click', function() {
            modal.classList.remove('show');
            
            // Speak the robot text after modal is closed
            setTimeout(() => {
                const robotText = getRobotText();
                if (robotText) {
                    speakText(robotText);
                }
            }, 500);
        });
    }
    
    // Also try to speak on page load if no modal (fallback)
    if (!modal || !continueBtn) {
        setTimeout(() => {
            const robotText = getRobotText();
            if (robotText) {
                speakText(robotText);
            }
        }, 1000);
    }
    
    // Robot drag functionality
    const robot = document.getElementById('robot');
    let isDragging = false;
    let startX, startY, initialLeft, initialTop;
    
    if (robot) {
        // Mouse down - start dragging
        robot.addEventListener('mousedown', function(e) {
            isDragging = true;
            robot.style.cursor = 'grabbing';
            robot.classList.remove('jump');
            
            startX = e.clientX;
            startY = e.clientY;
            
            // Get current position
            const rect = robot.getBoundingClientRect();
            initialLeft = rect.left;
            initialTop = rect.top;
            
            e.preventDefault();
        });
        
        // Mouse move - drag
        document.addEventListener('mousemove', function(e) {
            if (!isDragging) return;
            
            const deltaX = e.clientX - startX;
            const deltaY = e.clientY - startY;
            
            robot.style.left = (initialLeft + deltaX) + 'px';
            robot.style.top = (initialTop + deltaY) + 'px';
            robot.style.bottom = 'auto';
        });
        
        // Mouse up - stop dragging
        document.addEventListener('mouseup', function() {
            if (isDragging) {
                isDragging = false;
                robot.style.cursor = 'grab';
            }
        });
        
        // Touch support for mobile
        robot.addEventListener('touchstart', function(e) {
            isDragging = true;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            
            const rect = robot.getBoundingClientRect();
            initialLeft = rect.left;
            initialTop = rect.top;
            
            e.preventDefault();
        });
        
        document.addEventListener('touchmove', function(e) {
            if (!isDragging) return;
            
            const deltaX = e.touches[0].clientX - startX;
            const deltaY = e.touches[0].clientY - startY;
            
            robot.style.left = (initialLeft + deltaX) + 'px';
            robot.style.top = (initialTop + deltaY) + 'px';
            robot.style.bottom = 'auto';
        });
        
        document.addEventListener('touchend', function() {
            isDragging = false;
        });
    }
});

// Typing Effect
const textElement = document.querySelector('.type-effect');
const texts = ['Developer', 'Designer', 'Coder'];
let count = 0;
let index = 0;
let currentText = '';
let letter = '';

(function type() {
    if (count === texts.length) {
        count = 0;
    }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    if(textElement) {
        textElement.textContent = letter;
    }

    if (letter.length === currentText.length) {
        count++;
        index = 0;
        setTimeout(type, 2000); // Wait before typing next word
    } else {
        setTimeout(type, 200);
    }
}());

// Active Link Switching
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Close button functionality for mobile menu
const navClose = document.querySelector('.nav-close');
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
}

window.onscroll = () => {
    // Logic to highlight nav links based on scroll position can go here
    // For simplicity, we keep the sticky header behavior handled by CSS
};
