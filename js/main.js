// Responsive nav toggle
document.querySelector('.nav-toggle').onclick = function () {
  document.querySelector('nav').classList.toggle('open');
};

// HERO Slider and Typewriter Effect - TAB SWITCH SAFE VERSION
document.addEventListener('DOMContentLoaded', function() {
  const typedTexts = [
    "Incredible trails await you",
    "Wonders of the Ancient World", 
    "Your island escape begins"
  ];
  
  let currentSlide = 0;
  let typingTimeout;
  let isTyping = false;
  const heroSlides = document.querySelectorAll(".hero-slide");
  const heroDots = document.querySelectorAll(".slider-dots .dot");
  
  // Get typed elements correctly
  const typedElements = [
    document.querySelector("#typed-text"),
    document.querySelector("#typed-text2"), 
    document.querySelector("#typed-text3")
  ];

  function clearAllTyping() {
    // Clear any existing timeouts
    if (typingTimeout) {
      clearTimeout(typingTimeout);
    }
    isTyping = false;
    
    // Clear all typed elements
    typedElements.forEach(el => {
      if (el) el.textContent = "";
    });
  }

  function showSlide(n) {
    // Stop any current typing
    clearAllTyping();
    
    heroSlides.forEach((slide, i) => {
      slide.classList.toggle("active", i === n);
      heroDots[i].classList.toggle("active", i === n);
    });
    
    // Start fresh typewriter after a short delay
    setTimeout(() => {
      typeForward(typedElements[n], typedTexts[n]);
    }, 100);
  }

  function typeForward(element, text) {
    if (!element || isTyping) return;
    
    isTyping = true;
    element.textContent = "";
    let index = 0;
    
    function typeChar() {
      // Safety check - stop if we switched slides
      if (!isTyping) return;
      
      if (index < text.length) {
        element.textContent += text.charAt(index);
        index++;
        typingTimeout = setTimeout(typeChar, 80);
      } else {
        isTyping = false;
      }
    }
    
    typeChar();
  }

  // Initialize first slide
  showSlide(currentSlide);
  
  // Dot click handlers
  heroDots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      currentSlide = i;
      showSlide(currentSlide);
    });
  });

  // Auto slider with proper cleanup
  let slideInterval = setInterval(() => {
    currentSlide = (currentSlide + 1) % heroSlides.length;
    showSlide(currentSlide);
  }, 6000);

  // Handle tab visibility changes - THIS FIXES THE BUG
  document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
      // Tab is hidden - stop typing
      clearAllTyping();
      clearInterval(slideInterval);
    } else {
      // Tab is visible again - restart everything clean
      clearAllTyping();
      
      // Restart slider
      slideInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % heroSlides.length;
        showSlide(currentSlide);
      }, 6000);
      
      // Restart current slide typing
      setTimeout(() => {
        showSlide(currentSlide);
      }, 200);
    }
  });

  // Testimonials carousel
  const testis = document.querySelectorAll(".testimonial-card");
  let testiIndex = 0;
  
  function setTestimonial(index) {
    testis.forEach((t, i) => t.classList.toggle("active", i === index));
  }
  
  const leftArrow = document.querySelector(".testimonial-arrow.left");
  const rightArrow = document.querySelector(".testimonial-arrow.right");
  
  if (leftArrow) {
    leftArrow.onclick = () => {
      testiIndex = (testiIndex - 1 + testis.length) % testis.length;
      setTestimonial(testiIndex);
    };
  }
  
  if (rightArrow) {
    rightArrow.onclick = () => {
      testiIndex = (testiIndex + 1) % testis.length;
      setTestimonial(testiIndex);
    };
  }
  
  setTestimonial(0);
  setInterval(() => {
    testiIndex = (testiIndex + 1) % testis.length;
    setTestimonial(testiIndex);
  }, 7000);
});
