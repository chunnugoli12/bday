// Application Data
const appData = {
  compliments: [
    "You make life magical just by being in it ✨",
    "Your smile is brighter than 1000 suns ☀️", 
    "Sanskriti = sunshine with extra glitter 🌸✨",
    "You have the kindest heart in the universe 💖",
    "Your laughter is the most beautiful music 🎵",
    "You're a walking ray of sunshine ☀️",
    "Your presence makes everything better ✨",
    "You're as amazing as a unicorn riding a rainbow 🦄🌈",
    "Your kindness creates ripples of joy everywhere 💕",
    "You're the definition of pure magic ✨",
    "Your spirit shines brighter than all the stars 🌟",
    "You make ordinary moments extraordinary 🌸",
    "Your friendship is life's greatest gift 🎁",
    "You're beautiful inside and out, always 💖",
    "The world is better because you're in it 🌍✨"
  ],
  fortuneCookieMessages: [
    "This year will bring you incredible adventures! 🌈",
    "Amazing surprises are coming your way! ✨", 
    "Your dreams are about to unfold beautifully 🌸",
    "Love and laughter will fill your days ahead 💕",
    "Magic moments await you at every turn 🌟",
    "Your kindness will return to you tenfold 💖"
  ],
  birthdayMessage: `Dear Beautiful Sanskriti,

On this special day, I wanted to create something magical just for you - a little corner of the internet filled with all the joy, love, and celebration you deserve.

You are such an incredible person, Sanskriti. Your kindness touches everyone around you, your smile lights up every room you enter, and your spirit brings so much happiness to this world.

As you celebrate another year of being absolutely amazing, I hope this year brings you:
✨ Adventures that make your heart sing
🌸 Moments that take your breath away
💕 Love that surrounds you always
🌟 Dreams that come true in the most beautiful ways

This little website is my gift to you, Sanskriti. A reminder that you're loved, cherished, and celebrated today & always 💖

Happy Birthday to the most wonderful person! 🎂✨`
};

// Global state
let musicPlaying = false;
let currentComplimentIndex = -1;
let candlesBlown = false;
let fortuneCookiesOpened = [];

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    initializeApp();
});

function initializeApp() {
    console.log('Initializing birthday app...');
    
    // Setup event listeners with error handling
    setupEventListeners();
    
    // Initialize animations
    initializeAnimations();
    setupIntersectionObserver();
    
    console.log('App initialized successfully!');
}

function setupEventListeners() {
    // Music toggle
    const musicToggle = document.getElementById('musicToggle');
    if (musicToggle) {
        musicToggle.addEventListener('click', toggleMusic);
        console.log('Music toggle listener added');
    }
    
    // Celebrate button
    const celebrateBtn = document.getElementById('celebrateBtn');
    if (celebrateBtn) {
        celebrateBtn.addEventListener('click', startCelebration);
        console.log('Celebrate button listener added');
    }
    
    // Compliment button
    const complimentBtn = document.getElementById('complimentBtn');
    if (complimentBtn) {
        complimentBtn.addEventListener('click', generateCompliment);
        console.log('Compliment button listener added');
    } else {
        console.error('Compliment button not found!');
    }
    
    // Cake interaction
    const cakeContainer = document.getElementById('cakeContainer');
    if (cakeContainer) {
        cakeContainer.addEventListener('click', blowCandles);
        console.log('Cake container listener added');
    }
    
    // Relight button
    const relightBtn = document.getElementById('relightBtn');
    if (relightBtn) {
        relightBtn.addEventListener('click', relightCandles);
        console.log('Relight button listener added');
    }
    
    // Magic button
    const magicBtn = document.getElementById('magicBtn');
    if (magicBtn) {
        magicBtn.addEventListener('click', triggerMagic);
        console.log('Magic button listener added');
    }
    
    // Fortune cookies - ensure all work
    const fortuneCookies = document.querySelectorAll('.fortune-cookie');
    console.log(`Found ${fortuneCookies.length} fortune cookies`);
    
    fortuneCookies.forEach((cookie, index) => {
        cookie.addEventListener('click', () => {
            console.log(`Clicking fortune cookie ${index}`);
            openFortuneCookie(index);
        });
    });
    
    if (fortuneCookies.length === 0) {
        console.error('No fortune cookies found!');
    }
}

// Music functionality
function toggleMusic() {
    console.log('Music toggle clicked');
    const musicToggle = document.getElementById('musicToggle');
    
    if (musicPlaying) {
        musicToggle.textContent = '🎵';
        musicToggle.style.opacity = '0.7';
        musicPlaying = false;
        console.log('Music turned off');
    } else {
        playHappyTune();
        musicToggle.textContent = '🔇';
        musicToggle.style.opacity = '1';
        musicPlaying = true;
        console.log('Music turned on');
    }
}

function playHappyTune() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const notes = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88];
        const melody = [0, 2, 4, 2, 0, 2, 4, 2, 4, 5, 6, 4, 5, 6];
        
        melody.forEach((noteIndex, i) => {
            setTimeout(() => {
                playNote(audioContext, notes[noteIndex], 0.3);
            }, i * 300);
        });
    } catch (error) {
        console.log('Audio not available:', error);
    }
}

function playNote(audioContext, frequency, duration) {
    try {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    } catch (error) {
        console.log('Error playing note:', error);
    }
}

// Celebration functionality
function startCelebration() {
    console.log('Starting celebration!');
    
    // Trigger intense confetti
    createConfettiBurst();
    
    // Play celebration sound
    if (musicPlaying) {
        playHappyTune();
    }
    
    // Add celebration class for extra effects
    document.body.classList.add('celebrating');
    
    // Smooth scroll to compliments section
    setTimeout(() => {
        const complimentsSection = document.getElementById('compliments');
        if (complimentsSection) {
            complimentsSection.scrollIntoView({ behavior: 'smooth' });
        }
        document.body.classList.remove('celebrating');
    }, 2000);
}

// Compliment generator - Fixed with better error handling
function generateCompliment() {
    console.log('Generating compliment...');
    
    try {
        // Get the next compliment
        currentComplimentIndex = (currentComplimentIndex + 1) % appData.compliments.length;
        const compliment = appData.compliments[currentComplimentIndex];
        
        console.log('Selected compliment:', compliment);
        
        // Find elements
        const complimentDisplay = document.getElementById('complimentDisplay');
        if (!complimentDisplay) {
            console.error('Compliment display element not found');
            return;
        }
        
        let complimentTextElement = complimentDisplay.querySelector('.compliment-text');
        if (!complimentTextElement) {
            // Create the element if it doesn't exist
            complimentTextElement = document.createElement('p');
            complimentTextElement.className = 'compliment-text';
            complimentDisplay.innerHTML = '';
            complimentDisplay.appendChild(complimentTextElement);
            console.log('Created compliment text element');
        }
        
        // Animation: fade out
        complimentTextElement.style.opacity = '0';
        complimentTextElement.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            complimentTextElement.textContent = compliment;
            complimentTextElement.style.opacity = '1';
            complimentTextElement.style.transform = 'translateY(0)';
            
            // Add sparkle effect
            createSparkleEffect(complimentDisplay);
            console.log('Compliment displayed successfully');
        }, 300);
        
        // Animate button
        const complimentBtn = document.getElementById('complimentBtn');
        if (complimentBtn) {
            complimentBtn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                complimentBtn.style.transform = 'scale(1)';
            }, 150);
        }
        
    } catch (error) {
        console.error('Error generating compliment:', error);
    }
}

// Cake functionality
function blowCandles() {
    console.log('Blowing candles...');
    
    if (candlesBlown) {
        console.log('Candles already blown');
        return;
    }
    
    try {
        const flames = document.querySelectorAll('.flame');
        const cake = document.querySelector('.cake');
        const relightBtn = document.getElementById('relightBtn');
        
        console.log(`Found ${flames.length} flames`);
        
        // Blow out animation
        flames.forEach((flame, index) => {
            setTimeout(() => {
                flame.style.opacity = '0';
                flame.style.transform = 'translateX(-50%) scale(0)';
            }, index * 100);
        });
        
        // Cake celebrate effect
        if (cake) {
            cake.style.transform = 'scale(1.1)';
            setTimeout(() => {
                cake.style.transform = 'scale(1)';
            }, 300);
        }
        
        // Show wish text and relight button
        setTimeout(() => {
            const instruction = document.querySelector('.cake-instruction');
            if (instruction) {
                instruction.textContent = 'Make a wish! Your dreams are coming true! 🌟';
                instruction.style.color = 'var(--birthday-gold)';
                instruction.style.fontWeight = 'bold';
            }
            
            if (relightBtn) {
                relightBtn.classList.remove('hidden');
            }
            
            // Create confetti burst
            createConfettiBurst();
            
            // Play happy birthday melody
            if (musicPlaying) {
                playHappyBirthdayMelody();
            }
        }, 500);
        
        candlesBlown = true;
        console.log('Candles blown successfully');
        
    } catch (error) {
        console.error('Error blowing candles:', error);
    }
}

function relightCandles() {
    console.log('Relighting candles...');
    
    try {
        const flames = document.querySelectorAll('.flame');
        const instruction = document.querySelector('.cake-instruction');
        const relightBtn = document.getElementById('relightBtn');
        
        // Relight flames
        flames.forEach((flame, index) => {
            setTimeout(() => {
                flame.style.opacity = '1';
                flame.style.transform = 'translateX(-50%) scale(1)';
            }, index * 100);
        });
        
        // Reset instruction
        if (instruction) {
            instruction.textContent = 'Click the cake to blow out the candles! 💨';
            instruction.style.color = '';
            instruction.style.fontWeight = '';
        }
        
        // Hide relight button
        if (relightBtn) {
            relightBtn.classList.add('hidden');
        }
        
        candlesBlown = false;
        console.log('Candles relit successfully');
        
    } catch (error) {
        console.error('Error relighting candles:', error);
    }
}

function playHappyBirthdayMelody() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const notes = [
            261.63, 261.63, 293.66, 261.63, 349.23, 329.63,
            261.63, 261.63, 293.66, 261.63, 392.00, 349.23,
            261.63, 261.63, 523.25, 440.00, 349.23, 329.63, 293.66,
            466.16, 466.16, 440.00, 349.23, 392.00, 349.23
        ];
        
        notes.forEach((frequency, i) => {
            setTimeout(() => {
                playNote(audioContext, frequency, 0.4);
            }, i * 400);
        });
    } catch (error) {
        console.log('Error playing birthday melody:', error);
    }
}

// Fortune cookie functionality - Fixed to ensure all cookies work
function openFortuneCookie(index) {
    console.log(`Opening fortune cookie ${index}`);
    
    if (fortuneCookiesOpened.includes(index)) {
        console.log(`Cookie ${index} already opened`);
        return;
    }
    
    try {
        const cookie = document.querySelector(`.fortune-cookie[data-index="${index}"]`);
        if (!cookie) {
            console.error(`Cookie element ${index} not found`);
            return;
        }
        
        const shell = cookie.querySelector('.cookie-shell');
        const message = cookie.querySelector('.fortune-message');
        
        if (!shell || !message) {
            console.error(`Cookie ${index} shell or message not found`);
            return;
        }
        
        // Break animation
        shell.style.transform = 'scale(0.8) rotate(15deg)';
        shell.textContent = '💥';
        
        setTimeout(() => {
            shell.style.transform = 'scale(1) rotate(0deg)';
            shell.textContent = '🍪';
            
            // Show fortune message - ensure we have enough messages
            const fortuneIndex = index % appData.fortuneCookieMessages.length;
            const fortuneText = appData.fortuneCookieMessages[fortuneIndex];
            
            message.textContent = fortuneText;
            message.classList.remove('hidden');
            message.classList.add('show');
            
            fortuneCookiesOpened.push(index);
            console.log(`Fortune ${index} revealed:`, fortuneText);
        }, 300);
        
    } catch (error) {
        console.error(`Error opening fortune cookie ${index}:`, error);
    }
}

// Magic button functionality
function triggerMagic() {
    console.log('Triggering magic!');
    
    try {
        const effectsContainer = document.querySelector('.magic-effects-container');
        if (!effectsContainer) {
            console.error('Magic effects container not found');
            return;
        }
        
        // Random magic effect
        const effects = ['hearts', 'stars', 'rainbow', 'sparkles'];
        const randomEffect = effects[Math.floor(Math.random() * effects.length)];
        
        console.log('Creating magic effect:', randomEffect);
        
        switch(randomEffect) {
            case 'hearts':
                createFloatingHearts(effectsContainer);
                break;
            case 'stars':
                createStarBurst(effectsContainer);
                break;
            case 'rainbow':
                createRainbowEffect(effectsContainer);
                break;
            case 'sparkles':
                createSparkleEffect(effectsContainer);
                break;
        }
        
        // Button animation
        const magicBtn = document.getElementById('magicBtn');
        if (magicBtn) {
            magicBtn.style.transform = 'scale(0.9) rotate(180deg)';
            setTimeout(() => {
                magicBtn.style.transform = 'scale(1) rotate(0deg)';
            }, 300);
        }
        
    } catch (error) {
        console.error('Error triggering magic:', error);
    }
}

// Letter typing effect
function typeLetterText() {
    console.log('Starting letter typing effect');
    
    try {
        const letterText = document.getElementById('letterText');
        if (!letterText) {
            console.error('Letter text element not found');
            return;
        }
        
        const text = appData.birthdayMessage;
        let index = 0;
        
        letterText.textContent = '';
        
        function typeCharacter() {
            if (index < text.length) {
                letterText.textContent += text.charAt(index);
                index++;
                setTimeout(typeCharacter, 30);
            } else {
                console.log('Letter typing complete');
                createFloatingHearts();
            }
        }
        
        typeCharacter();
        
    } catch (error) {
        console.error('Error typing letter:', error);
    }
}

// Animation functions
function createFloatingElements() {
    createBalloons();
    createConfetti();
    createSparkles();
}

function createBalloons() {
    const container = document.querySelector('.balloons-container');
    if (!container) return;
    
    const balloonEmojis = ['🎈', '🎀', '🎁', '🌈', '⭐', '💖'];
    
    for (let i = 0; i < 6; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        balloon.textContent = balloonEmojis[i % balloonEmojis.length];
        balloon.style.left = Math.random() * 80 + 10 + '%';
        balloon.style.animationDelay = Math.random() * 2 + 's';
        balloon.style.animationDuration = (Math.random() * 2 + 4) + 's';
        container.appendChild(balloon);
    }
}

function createConfetti() {
    const container = document.querySelector('.confetti-container');
    if (!container) return;
    
    const confettiEmojis = ['💖', '⭐', '🌟'];
    
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti heart';
        confetti.textContent = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        container.appendChild(confetti);
    }
}

function createConfettiBurst() {
    const container = document.querySelector('.confetti-container');
    if (!container) return;
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti heart';
        confetti.textContent = ['💖', '⭐', '🌟', '🎉', '✨'][Math.floor(Math.random() * 5)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDuration = (Math.random() * 1 + 1.5) + 's';
        container.appendChild(confetti);
        
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 3000);
    }
}

function createSparkles() {
    const container = document.querySelector('.sparkles-container');
    if (!container) return;
    
    for (let i = 0; i < 10; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.textContent = '✨';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        sparkle.style.animationDuration = (Math.random() * 1 + 1) + 's';
        container.appendChild(sparkle);
    }
}

function createSparkleEffect(container) {
    if (!container) return;
    
    for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.position = 'absolute';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '10';
        sparkle.style.fontSize = '1.5rem';
        container.style.position = 'relative';
        container.appendChild(sparkle);
        
        sparkle.animate([
            { opacity: '0', transform: 'scale(0)' },
            { opacity: '1', transform: 'scale(1)' },
            { opacity: '0', transform: 'scale(0)' }
        ], {
            duration: 1500,
            easing: 'ease-in-out'
        });
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1500);
    }
}

function createFloatingHearts(container = null) {
    const target = container || document.querySelector('.floating-hearts');
    if (!target) return;
    
    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('div');
        heart.textContent = '💕';
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '100%';
        heart.style.pointerEvents = 'none';
        heart.style.fontSize = '1.5rem';
        target.style.position = 'relative';
        target.appendChild(heart);
        
        heart.animate([
            { transform: 'translateY(0)', opacity: '1' },
            { transform: 'translateY(-100px)', opacity: '0' }
        ], {
            duration: 2000,
            easing: 'ease-out',
            delay: i * 200
        });
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 3000);
    }
}

function createStarBurst(container) {
    if (!container) return;
    
    for (let i = 0; i < 8; i++) {
        const star = document.createElement('div');
        star.textContent = '⭐';
        star.style.position = 'absolute';
        star.style.left = '50%';
        star.style.top = '50%';
        star.style.transform = 'translate(-50%, -50%)';
        star.style.fontSize = '2rem';
        star.style.pointerEvents = 'none';
        
        const angle = (i / 8) * 2 * Math.PI;
        const distance = 80;
        const endX = Math.cos(angle) * distance;
        const endY = Math.sin(angle) * distance;
        
        container.appendChild(star);
        
        star.animate([
            { transform: 'translate(-50%, -50%) scale(0)' },
            { transform: `translate(calc(-50% + ${endX}px), calc(-50% + ${endY}px)) scale(1)` },
            { transform: `translate(calc(-50% + ${endX}px), calc(-50% + ${endY}px)) scale(0)` }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });
        
        setTimeout(() => {
            if (star.parentNode) {
                star.parentNode.removeChild(star);
            }
        }, 1000);
    }
}

function createRainbowEffect(container) {
    if (!container) return;
    
    const rainbow = document.createElement('div');
    rainbow.style.position = 'absolute';
    rainbow.style.top = '0';
    rainbow.style.left = '0';
    rainbow.style.width = '100%';
    rainbow.style.height = '100%';
    rainbow.style.background = 'linear-gradient(90deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #9400d3)';
    rainbow.style.opacity = '0';
    rainbow.style.borderRadius = '15px';
    rainbow.style.pointerEvents = 'none';
    
    container.appendChild(rainbow);
    
    rainbow.animate([
        { opacity: '0', transform: 'scale(0.5)' },
        { opacity: '0.7', transform: 'scale(1)' },
        { opacity: '0', transform: 'scale(1.2)' }
    ], {
        duration: 2000,
        easing: 'ease-in-out'
    });
    
    setTimeout(() => {
        if (rainbow.parentNode) {
            rainbow.parentNode.removeChild(rainbow);
        }
    }, 2000);
}

function createFireworks() {
    const container = document.querySelector('.fireworks-container');
    if (!container) return;
    
    const fireworkInterval = setInterval(() => {
        const firework = document.createElement('div');
        firework.className = 'firework';
        firework.style.left = Math.random() * 100 + '%';
        firework.style.top = Math.random() * 100 + '%';
        firework.style.background = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7'][Math.floor(Math.random() * 7)];
        container.appendChild(firework);
        
        setTimeout(() => {
            if (firework.parentNode) {
                firework.parentNode.removeChild(firework);
            }
        }, 1500);
    }, 800);
    
    // Stop fireworks after 10 seconds
    setTimeout(() => {
        clearInterval(fireworkInterval);
    }, 10000);
}

function createFloatingBirthdayElements() {
    const container = document.querySelector('.floating-elements');
    if (!container) return;
    
    const elements = ['🎂', '🎈', '🎁', '🌟', '💖', '🎉'];
    
    const elementInterval = setInterval(() => {
        const element = document.createElement('div');
        element.textContent = elements[Math.floor(Math.random() * elements.length)];
        element.style.position = 'absolute';
        element.style.fontSize = '2rem';
        element.style.left = Math.random() * 100 + '%';
        element.style.bottom = '0';
        element.style.pointerEvents = 'none';
        element.style.opacity = '0.8';
        
        container.appendChild(element);
        
        element.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: '0.8' },
            { transform: 'translateY(-300px) rotate(360deg)', opacity: '0' }
        ], {
            duration: 4000,
            easing: 'ease-out'
        });
        
        setTimeout(() => {
            if (element.parentNode) {
                element.parentNode.removeChild(element);
            }
        }, 4000);
    }, 1000);
    
    // Stop floating elements after 15 seconds
    setTimeout(() => {
        clearInterval(elementInterval);
    }, 15000);
}

// Intersection Observer for animations
function setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const section = entry.target;
                console.log('Section in view:', section.id);
                
                switch(section.id) {
                    case 'letter':
                        typeLetterText();
                        break;
                    case 'ending':
                        createFireworks();
                        createFloatingBirthdayElements();
                        break;
                }
            }
        });
    }, {
        threshold: 0.5
    });
    
    // Observe sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    console.log(`Observing ${sections.length} sections`);
}

// Initialize animations
function initializeAnimations() {
    console.log('Initializing animations...');
    
    // Create initial floating elements
    createFloatingElements();
    
    // Start continuous background animations
    setTimeout(() => {
        setInterval(() => {
            createConfetti();
        }, 10000);
        
        setInterval(() => {
            createSparkles();
        }, 8000);
    }, 1000);
}

// Touch device optimizations
if ('ontouchstart' in window) {
    document.addEventListener('touchstart', function() {}, {passive: true});
    document.body.classList.add('touch-device');
}

// Preload audio context for iOS
document.addEventListener('touchstart', function() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        audioContext.resume();
    } catch (error) {
        console.log('Audio context not available:', error);
    }
}, {once: true});

// Error handling
window.addEventListener('error', function(e) {
    console.error('Birthday app error:', e.error);
});

// Additional debug logging
console.log('Birthday celebration app loaded successfully! 🎉');