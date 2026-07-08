/* 
   PREMIUM HOSPITAL & DIAGNOSTIC CENTER SLIDERS
   Author: Antigravity AI
   Version: 1.0.0
*/

document.addEventListener('DOMContentLoaded', () => {
    // 1. Horizontal Scroll Sliders (Packages & Doctors)
    initScrollSliders();

    // 2. Testimonials Fade/Slide Slider
    initTestimonialsSlider();
});

function initScrollSliders() {
    const scrollContainers = document.querySelectorAll('.slider-container');
    
    scrollContainers.forEach(container => {
        const wrapper = container.querySelector('.slider-wrapper');
        const prevBtn = container.querySelector('.slider-btn-prev');
        const nextBtn = container.querySelector('.slider-btn-next');
        
        if (!wrapper || !prevBtn || !nextBtn) return;
        
        // Scroll amount: scroll by width of one card + gap
        const getScrollAmount = () => {
            const firstCard = wrapper.querySelector('.slider-card');
            if (!firstCard) return 300;
            return firstCard.offsetWidth + 24; // Card width + gap
        };
        
        nextBtn.addEventListener('click', () => {
            wrapper.scrollBy({
                left: getScrollAmount(),
                behavior: 'smooth'
            });
        });
        
        prevBtn.addEventListener('click', () => {
            wrapper.scrollBy({
                left: -getScrollAmount(),
                behavior: 'smooth'
            });
        });

        // Hide/Show navigation buttons based on scroll position
        const toggleButtons = () => {
            const scrollLeft = wrapper.scrollLeft;
            const maxScroll = wrapper.scrollWidth - wrapper.clientWidth;
            
            if (scrollLeft <= 5) {
                prevBtn.classList.add('disabled');
            } else {
                prevBtn.classList.remove('disabled');
            }
            
            if (scrollLeft >= maxScroll - 5) {
                nextBtn.classList.add('disabled');
            } else {
                nextBtn.classList.remove('disabled');
            }
        };

        wrapper.addEventListener('scroll', toggleButtons);
        window.addEventListener('resize', toggleButtons);
        // Run once on load
        setTimeout(toggleButtons, 100);
    });
}

function initTestimonialsSlider() {
    const testimonialSlider = document.querySelector('.testimonial-slider');
    if (!testimonialSlider) return;

    const slides = testimonialSlider.querySelectorAll('.testimonial-slide');
    const dotsContainer = testimonialSlider.querySelector('.testimonial-dots');
    
    if (slides.length === 0) return;

    let currentSlide = 0;
    let slideInterval;
    const intervalTime = 6000;

    // Create Dots
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        slides.forEach((_, idx) => {
            const dot = document.createElement('span');
            dot.className = `testimonial-dot ${idx === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => {
                goToSlide(idx);
                resetTimer();
            });
            dotsContainer.appendChild(dot);
        });
    }

    const dots = testimonialSlider.querySelectorAll('.testimonial-dot');

    function goToSlide(n) {
        slides[currentSlide].classList.remove('active');
        if (dots.length > 0) dots[currentSlide].classList.remove('active');
        
        currentSlide = (n + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        if (dots.length > 0) dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function startTimer() {
        slideInterval = setInterval(nextSlide, intervalTime);
    }

    function resetTimer() {
        clearInterval(slideInterval);
        startTimer();
    }

    // Initialize first active
    slides[0].classList.add('active');
    startTimer();
}
