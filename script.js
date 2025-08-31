
  
 document.addEventListener("DOMContentLoaded", () => {
  const player = document.getElementById("lottie-transport");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        player.play();
      } else {
        player.pause(); // or player.stop(); if you want it to reset
      }
    });
  }, { threshold: 0.3 });

  observer.observe(player);
});



const track = document.querySelector('.carousel-track');
const cards = Array.from(track.children); // Get all cards (original + duplicates)

// Assuming you have exactly 6 unique cards in your original set,
// and you've duplicated them in the HTML, so total cards = 12.
const originalCardCount = 6; 

// Calculate dimensions from the first card (all cards should have the same dimensions)
const cardWidth = cards[0].offsetWidth;
const gap = parseInt(getComputedStyle(track).gap) || 0;

// Calculate the total width of ONE complete set of ORIGINAL cards including their gaps.
// This is the distance we need to scroll before resetting.
const distanceToScrollOneSet = (originalCardCount * cardWidth) + ((originalCardCount - 1) * gap);

let currentScrollOffset = 0; // Tracks how much we've scrolled the track to the left
let animationInterval; // To store the interval ID for clearing/pausing

function startCarousel() {
    // Set up the interval to trigger the animation
    animationInterval = setInterval(moveCarousel, 2000); // Move every 2 seconds (adjust as needed)
}

function moveCarousel() {
    // Increase the scroll offset by the width of one card + gap
    // This makes the carousel move one card at a time
    currentScrollOffset += (cardWidth + gap);

    // Apply the transition for smooth animation
    // Use 'ease-in-out' for Apple-like fluidity
    track.style.transition = 'transform 0.8s ease-in-out'; // Animation duration (e.g., 0.8s)
    track.style.transform = `translateX(-${currentScrollOffset}px)`;

    // Listen for the 'transitionend' event to know when the current animation step is complete.
    track.addEventListener('transitionend', function handler() {
        // Remove the event listener to prevent multiple calls
        track.removeEventListener('transitionend', handler);

        // Check if we have scrolled past the equivalent of one full original set of cards.
        // We use a small epsilon (1px) for floating point comparison robustness
        if (currentScrollOffset >= distanceToScrollOneSet - 1) { 
            // If we've scrolled one full set, instantly reset the track's position
            // back to 0. This is where the seamless loop happens because
            // the duplicated content is now at the 'start' visually.
            track.style.transition = 'none'; // Disable transition for instant snap
            track.style.transform = 'translateX(0)'; // Snap back to initial position

            // Reset the scroll offset tracker
            currentScrollOffset = 0;

            // Optional: Re-enable transition with a tiny delay to ensure it's ready for the next animation
            setTimeout(() => {
                track.style.transition = 'transform 0.8s ease-in-out'; 
            }, 50); 
        }
    }, { once: true }); // The { once: true } option ensures the listener is removed after it's called once
}

// Start the carousel when the script loads
startCarousel();

// Optional: Pause carousel on hover for better user experience
const carouselWrapper = document.querySelector('.carousel-wrapper');

carouselWrapper.addEventListener('mouseenter', () => {
    clearInterval(animationInterval); // Stop the automatic movement
});

carouselWrapper.addEventListener('mouseleave', () => {
    startCarousel(); // Restart the automatic movement
});

      function redirectToProduct(name, image, type) {
            // Create URL parameters
            const params = new URLSearchParams({
                name: name,
                image: image,
                type: type
            });
            
            // Redirect to products.html with parameters
            window.location.href = `products.html?${params.toString()}`;
        }
    // ANIMATION 
    
// Lightweight scroll animation script
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve after animation to improve performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left');
    animatedElements.forEach(el => observer.observe(el));
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', initScrollAnimations);

