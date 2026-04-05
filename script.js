// ========== SLIDE MANAGEMENT ==========
let currentSlide = 0;
let totalSlides = 6;
let messageLineIndex = 0;

const slides = document.querySelectorAll('.slide');

function goToSlide(n) {
    slides.forEach(slide => slide.classList.remove('active', 'prev'));
    
    slides[n].classList.add('active');
    currentSlide = n;
}

function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        slides[currentSlide].classList.add('prev');
        currentSlide++;
        slides[currentSlide].classList.add('active');
    }
}

function restart() {
    currentSlide = 0;
    messageLineIndex = 0;
    goToSlide(0);
    playMusic();
}

// ========== TYPEWRITER EFFECT ==========
function typewriterEffect(text, element, speed = 100) {
    element.textContent = '';
    let index = 0;

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }

    type();
}

// ========== INIT TYPEWRITER ==========
window.addEventListener('DOMContentLoaded', () => {
    const typewriterElement = document.getElementById('typewriterText');
    typewriterEffect('Happy Birthday 💜', typewriterElement, 80);
    playMusic();
    createFloatingHearts();
    goToSlide(0);
});

// ========== MESSAGE SEQUENCE ==========
const messageLines = [
    'Do you remember December 25, 2025?',
    'The day we met...',
    'From that moment, you changed everything.',
    '💜'
];

function showNextMessage() {
    if (messageLineIndex < messageLines.length) {
        const element = document.getElementById(`messageLine${messageLineIndex + 1}`);
        if (element) {
            element.style.display = 'block';
            messageLineIndex++;
        }

        if (messageLineIndex >= messageLines.length) {
            document.getElementById('messageBtn').textContent = 'Continue';
            document.getElementById('messageBtn').onclick = nextSlide;
        }
    }
}

// ========== PHOTO GALLERY ==========
let currentPhoto = 0;
const totalPhotos = 4;

function nextPhoto() {
    const items = document.querySelectorAll('.gallery-item');
    items[currentPhoto].classList.remove('active');
    currentPhoto = (currentPhoto + 1) % totalPhotos;
    items[currentPhoto].classList.add('active');
    updatePhotoCount();
}

function prevPhoto() {
    const items = document.querySelectorAll('.gallery-item');
    items[currentPhoto].classList.remove('active');
    currentPhoto = (currentPhoto - 1 + totalPhotos) % totalPhotos;
    items[currentPhoto].classList.add('active');
    updatePhotoCount();
}

function updatePhotoCount() {
    document.getElementById('photoCount').textContent = `${currentPhoto + 1} / ${totalPhotos}`;
}

// ========== INTERACTIVE BUTTONS ==========
function revealAnswer(index) {
    const button = document.querySelectorAll('.interactive-btn')[index];
    const answer = button.querySelector('.answer');
    
    if (answer.style.display === 'none') {
        answer.style.display = 'block';
    } else {
        answer.style.display = 'none';
    }
}

// ========== PLAYFUL GAME ==========
function yesClick() {
    document.getElementById('gameMessage').style.display = 'block';
    document.getElementById('noBtn').style.display = 'none';
    document.querySelector('.btn-yes').textContent = 'I Love You Too! 💜💜';
}

function moveButton() {
    const noBtn = document.getElementById('noBtn');
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;
    
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

// ========== BACKGROUND MUSIC ==========
function playMusic() {
    const audio = document.getElementById('bgMusic');
    audio.volume = 0.3;
    
    // Attempt to autoplay
    audio.play().catch(() => {
        console.log('Autoplay prevented. User interaction required.');
    });
}

// Allow music to play on first user interaction if autoplay fails
document.addEventListener('click', () => {
    playMusic();
}, { once: true });

// ========== FLOATING HEARTS ==========
function createFloatingHearts() {
    const heartsContainer = document.querySelector('.floating-hearts');
    
    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '💜';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heart.style.animationDelay = Math.random() * 0.5 + 's';
        
        heartsContainer.appendChild(heart);
        
        setTimeout(() => heart.remove(), 5000);
    }
    
    // Create hearts periodically
    setInterval(createHeart, 1000);
}

// ========== TOUCH SWIPE SUPPORT ==========
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (touchStartX - touchEndX > 50) {
        // Swiped left
        nextSlide();
    } else if (touchEndX - touchStartX > 50) {
        // Swiped right
        if (currentSlide > 0) {
            slides[currentSlide].classList.remove('active');
            currentSlide--;
            slides[currentSlide].classList.add('active');
        }
    }
}

// ========== PREVENT DOUBLE TAP ZOOM ==========
document.addEventListener('touchend', (e) => {
    if (e.touches.length < 2) {
        e.preventDefault();
    }
}, false);