// --- CENTRAL CONFIGURATION ---
const StoryConfig = {
    venue: {
        name: "Balai Cinco",
        address: "B21 L2, Duhat St., Greenfield Heights Subdivision",
        mapsLink: "https://maps.google.com" 
    },
    rsvp: {
        formLink: "https://forms.google.com" // Update with your actual RSVP link
    }
};

// Storybook Book Navigation Variables
const book = document.getElementById('storybook');
const pages = Array.from(document.querySelectorAll('.page'));
let currentPageIndex = 0;

// Central Audio Controller
const sounds = {
    'snd-flip': document.getElementById('snd-flip'),
    'snd-close': document.getElementById('snd-close'),
    'snd-sparkle': document.getElementById('snd-sparkle')
};

function playSound(id) {
    if (sounds[id]) {
        sounds[id].currentTime = 0;
        sounds[id].play().catch(() => {});
    }
}

// Dynamically Stack Pages and Handle Rotations
function updatePageStacking() {
    pages.forEach((page, index) => {
        if (index < currentPageIndex) {
            page.classList.add('flipped');
            page.style.zIndex = index;
        } else if (index === currentPageIndex) {
            page.classList.remove('flipped');
            page.style.zIndex = 100;
        } else {
            page.classList.remove('flipped');
            page.style.zIndex = pages.length - index;
        }
    });
}

function nextPage() {
    if (currentPageIndex < pages.length - 1) {
        playSound('snd-flip');
        currentPageIndex++;
        updatePageStacking();
    } else {
        playSound('snd-close');
    }
}

function prevPage() {
    if (currentPageIndex > 0) {
        playSound('snd-flip');
        currentPageIndex--;
        updatePageStacking();
    }
}

// Initialize Controls
function initNavigation() {
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    if (btnPrev && btnNext) {
        btnPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            prevPage();
        });
        btnNext.addEventListener('click', (e) => {
            e.stopPropagation();
            nextPage();
        });
    }

    // Touch Swipe Support
    let touchStartX = 0;
    let touchEndX = 0;

    book.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    book.addEventListener('touchend', (e) => {
        if (e.target.closest('#lior-character') || e.target.closest('button') || e.target.closest('canvas')) {
            return;
        }
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const threshold = 50;
        if (touchStartX - touchEndX > threshold) {
            nextPage();
        } else if (touchEndX - touchStartX > threshold) {
            prevPage();
        }
    }
}

// Scratch Card Logic for the Venue
function initScratchCard() {
    const canvas = document.getElementById('scratch-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Set matching dimensions
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
    
    // Fill Canvas with custom Gold Paint Scratch Coating
    ctx.fillStyle = '#d97706'; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    let isDrawing = false;

    function scratch(e) {
        if (!isDrawing) return;
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX || e.touches[0].clientX) - rect.left;
        const y = (e.clientY || e.touches[0].clientY) - rect.top;
        
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 28, 0, Math.PI * 2);
        ctx.fill();
        
        const prompt = document.getElementById('scratch-prompt');
        if (prompt) prompt.style.display = 'none';
    }

    canvas.addEventListener('mousedown', () => isDrawing = true);
    canvas.addEventListener('mouseup', () => isDrawing = false);
    canvas.addEventListener('mousemove', scratch);

    canvas.addEventListener('touchstart', () => isDrawing = true, { passive: true });
    canvas.addEventListener('touchend', () => isDrawing = false, { passive: true });
    canvas.addEventListener('touchmove', scratch, { passive: true });
}

// RSVP Button Actions
function initRSVP() {
    const btnYes = document.getElementById('btn-rsvp-yes');
    const btnNo = document.getElementById('btn-rsvp-no');

    if (btnYes) {
        btnYes.addEventListener('click', (e) => {
            e.stopPropagation();
            window.open(StoryConfig.rsvp.formLink, '_blank');
        });
    }

    if (btnNo) {
        btnNo.addEventListener('click', (e) => {
            e.stopPropagation();
            alert("We will miss you! Thank you for letting us know. ❤️");
        });
    }
}

// Drag-and-Drop physics engine for Lior
const lior = document.getElementById('lior-character');
function initLiorCharacter() {
    if (!lior) return;
    
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let initialLeft = 0;
    let initialTop = 0;
    
    const mapPage = document.getElementById('map-page');

    // Speech bubble interaction
    lior.addEventListener('click', (e) => {
        if (isDragging) return;
        e.stopPropagation();
        playSound('snd-sparkle');
        const bubble = document.getElementById('lior-bubble');
        if (bubble) {
            bubble.style.opacity = '1';
            setTimeout(() => bubble.style.opacity = '0', 2500);
        }
    });

    // Start Dragging
    const startDrag = (clientX, clientY) => {
        isDragging = true;
        lior.classList.remove('lior-idle');
        lior.classList.add('lior-walking');
        
        const rect = lior.getBoundingClientRect();
        const parentRect = mapPage.getBoundingClientRect();
        
        initialLeft = rect.left - parentRect.left;
        initialTop = rect.top - parentRect.top;
        
        startX = clientX;
        startY = clientY;
    };

    // While Dragging
    const moveDrag = (clientX, clientY) => {
        if (!isDragging) return;
        
        const dx = clientX - startX;
        const dy = clientY - startY;
        
        let newX = initialLeft + dx;
        let newY = initialTop + dy;
        
        const parentRect = mapPage.getBoundingClientRect();
        const liorRect = lior.getBoundingClientRect();
        
        // Retain Lior inside map boundaries
        newX = Math.max(0, Math.min(newX, parentRect.width - liorRect.width));
        newY = Math.max(0, Math.min(newY, parentRect.height - liorRect.height));
        
        lior.style.left = `${(newX / parentRect.width) * 100}%`;
        lior.style.top = `${(newY / parentRect.height) * 100}%`;
        lior.style.bottom = 'auto'; 
    };

    // End Dragging
    const endDrag = () => {
        if (!isDragging) return;
        isDragging = false;
        
        lior.classList.remove('lior-walking');
        lior.classList.add('lior-idle');
        
        checkCollisions();
    };

    // Detect Collisions with Church / Venue drop targets
    function checkCollisions() {
        const liorRect = lior.getBoundingClientRect();
        const church = document.getElementById('zone-church').getBoundingClientRect();
        const venue = document.getElementById('zone-venue').getBoundingClientRect();
        
        const isOverlapping = (rectA, rectB) => {
            return !(rectA.right < rectB.left - 40 || 
                     rectA.left > rectB.right + 40 || 
                     rectA.bottom < rectB.top - 40 || 
                     rectA.top > rectB.bottom + 40);
        };

        if (isOverlapping(liorRect, church)) {
            // Instantly transition to Venue/Church information pages
            nextPage(); 
        } else if (isOverlapping(liorRect, venue)) {
            nextPage();
        }
    }

    // Mouse Listeners
    lior.addEventListener('mousedown', (e) => {
        e.preventDefault();
        startDrag(e.clientX, e.clientY);
    });
    document.addEventListener('mousemove', (e) => moveDrag(e.clientX, e.clientY));
    document.addEventListener('mouseup', endDrag);

    // Touch Listeners
    lior.addEventListener('touchstart', (e) => {
        startDrag(e.touches[0].clientX, e.touches[0].clientY);
    });
    document.addEventListener('touchmove', (e) => {
        moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    document.addEventListener('touchend', endDrag);
}

// Initialize on Load
window.addEventListener('DOMContentLoaded', () => {
    updatePageStacking();
    initNavigation();
    initScratchCard();
    initRSVP();
    initLiorCharacter();
});