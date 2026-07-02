// WanderLust Luxury Travel - Premium Interactivity Script

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initMobileMenu();
  initScrollReveal();
  initReviewsCarousel();
});

// 1. Sticky Navbar Transition
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// 2. Mobile Menu Toggle
function initMobileMenu() {
  const menuBtn = document.getElementById('menu-btn');
  const navLinks = document.getElementById('nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const icon = menuBtn.querySelector('i');
      if (navLinks.classList.contains('open')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });

    // Close menu when a link is clicked
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        navLinks.classList.remove('open');
        const icon = menuBtn.querySelector('i');
        icon.className = 'fa-solid fa-bars';
      });
    });
  }
}

// 3. Scroll Reveal Animations (Intersection Observer)
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once animated, no need to track it anymore
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
}


// 5. Reviews / Testimonials Carousel
function initReviewsCarousel() {
  const track = document.getElementById('reviews-track');
  const prevBtn = document.getElementById('rev-prev');
  const nextBtn = document.getElementById('rev-next');
  
  if (!track || !prevBtn || !nextBtn) return;
  
  let currentIndex = 0;
  let itemsPerScreen = window.innerWidth > 768 ? 2 : 1;
  const cards = track.querySelectorAll('.review-card');
  const maxIndex = cards.length - itemsPerScreen;
  
  // Resize handler to update items per screen
  window.addEventListener('resize', () => {
    itemsPerScreen = window.innerWidth > 768 ? 2 : 1;
    updateCarouselPosition();
  });
  
  function updateCarouselPosition() {
    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = 30; // standard css gap between review cards
    const offset = currentIndex * (cardWidth + gap);
    track.style.transform = `translateX(-${offset}px)`;
    
    // Disable/Enable nav buttons
    prevBtn.style.opacity = currentIndex === 0 ? '0.3' : '1';
    prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
    
    const limit = cards.length - itemsPerScreen;
    nextBtn.style.opacity = currentIndex >= limit ? '0.3' : '1';
    nextBtn.style.pointerEvents = currentIndex >= limit ? 'none' : 'auto';
  }
  
  nextBtn.addEventListener('click', () => {
    const limit = cards.length - itemsPerScreen;
    if (currentIndex < limit) {
      currentIndex++;
      updateCarouselPosition();
    }
  });
  
  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateCarouselPosition();
    }
  });
  
  // Initial draw
  updateCarouselPosition();
  
  // Auto loop slider every 6 seconds
  let autoSlide = setInterval(() => {
    const limit = cards.length - itemsPerScreen;
    if (currentIndex < limit) {
      currentIndex++;
    } else {
      currentIndex = 0;
    }
    updateCarouselPosition();
  }, 6000);
  
  // Clear auto loop when user manually clicks
  const stopAutoSlide = () => {
    clearInterval(autoSlide);
  };
  
  prevBtn.addEventListener('click', stopAutoSlide);
  nextBtn.addEventListener('click', stopAutoSlide);
}

// 6. Programmatic Luxury Toast Notifications
function showToast(message, title = 'Notification') {
  // Remove existing toast if any
  const existingToast = document.querySelector('.luxury-toast');
  if (existingToast) existingToast.remove();

  // Create toast structure
  const toast = document.createElement('div');
  toast.className = 'luxury-toast';
  
  // Style toast programmatically to keep files self-contained
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '40px',
    left: '40px',
    zIndex: '9999',
    background: 'rgba(12, 31, 61, 0.9)',
    backdropFilter: 'blur(15px)',
    border: '1.5px solid #d4af37',
    borderRadius: '12px',
    padding: '20px 25px',
    color: '#ffffff',
    boxShadow: '0 15px 35px rgba(0,0,0,0.5), 0 0 20px rgba(212, 175, 55, 0.2)',
    fontFamily: "'Inter', sans-serif",
    maxWidth: '380px',
    transform: 'translateX(-120%)',
    transition: 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.5s ease',
    opacity: '0',
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
  });

  toast.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <h4 style="color:#d4af37; font-family:'Playfair Display', serif; font-size:1.15rem; margin:0; font-weight:600; display:flex; align-items:center; gap:8px;">
        <i class="fa-solid fa-gem" style="font-size:0.9rem;"></i> ${title}
      </h4>
      <i class="fa-solid fa-xmark close-toast-btn" style="cursor:pointer; color:#8fa0bc; transition:color 0.3s;" onmouseover="this.style.color='#ffffff'" onmouseout="this.style.color='#8fa0bc'"></i>
    </div>
    <p style="margin:5px 0 0 0; font-size:0.9rem; color:#e6f1ff; line-height:1.4;">${message}</p>
  `;

  document.body.appendChild(toast);

  // Trigger Slide In
  setTimeout(() => {
    toast.style.transform = 'translateX(0)';
    toast.style.opacity = '1';
  }, 100);

  // Close button listener
  const closeBtn = toast.querySelector('.close-toast-btn');
  closeBtn.addEventListener('click', dismissToast);

  // Auto Dismiss after 4.5 seconds
  const autoDismiss = setTimeout(dismissToast, 4500);

  function dismissToast() {
    clearTimeout(autoDismiss);
    toast.style.transform = 'translateX(-120%)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 500);
  }
}

// 7. Form Handlers & Modals
function handleSearch(event) {
  event.preventDefault();
  const dest = document.getElementById('destination').value;
  const date = document.getElementById('travel-date').value;
  const type = document.getElementById('travel-type').options[document.getElementById('travel-type').selectedIndex].text;
  
  showToast(`Searching for bespoke ${type} packages to ${dest} around ${date}. Our concierge team is compiling custom options.`, 'Search Initiated');
}

function handleNewsletterSubmit(event) {
  event.preventDefault();
  const emailInput = event.target.querySelector('input[type="email"]');
  const email = emailInput.value;
  
  showToast(`Thank you! The exclusive Wanderer's Journal has been subscribed for ${email}. Check your inbox for our curated itineraries.`, 'Subscription Saved');
  emailInput.value = '';
}

function handleInquiry(event) {
  event.preventDefault();
  const inputs = event.target.querySelectorAll('.contact-input-field');
  const name = inputs[0].value;
  const destination = inputs[3].value;
  
  showToast(`Thank you, ${name}. Your custom travel inquiry for ${destination} has been sent directly to our Mayfair office. A personal concierge will contact you within 2 hours.`, 'Inquiry Received');
  
  // Reset form inputs
  event.target.reset();
}

// 8. Book Now Modal Utility
function openBookingModal(packageName = '') {
  // If user clicks generic "Book Now" or "View Details"
  const defaultPackage = packageName ? ` regarding "${packageName}"` : '';
  
  // Programmatically create a modal if not exists
  let modal = document.querySelector('.booking-modal');
  if (modal) modal.remove();

  modal = document.createElement('div');
  modal.className = 'booking-modal';
  Object.assign(modal.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    background: 'rgba(2, 8, 19, 0.85)',
    backdropFilter: 'blur(10px)',
    zIndex: '10000',
    display: 'flex',
    alignItems: 'center',
    justify-content: 'center',
    opacity: '0',
    transition: 'opacity 0.4s ease'
  });

  modal.innerHTML = `
    <div class="glass-card" style="width:90%; max-width:500px; padding:40px; position:relative; transform:scale(0.85); transition:transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); text-align:center;">
      <i class="fa-solid fa-xmark close-modal-btn" style="position:absolute; top:20px; right:20px; font-size:1.4rem; cursor:pointer; color:#8fa0bc; transition:color 0.3s;"></i>
      <h3 style="font-family:'Playfair Display', serif; font-size:2rem; margin-bottom:15px; color:#ffffff;">Request Bespoke Booking</h3>
      <p style="font-size:0.9rem; color:#8fa0bc; margin-bottom:25px;">Enter your details to initiate a luxury package reservation${defaultPackage}.</p>
      
      <form id="modal-form" style="display:flex; flex-direction:column; gap:15px;">
        <input type="text" placeholder="Full Name" style="width:100%; background:rgba(2, 8, 19, 0.5); border:1px solid rgba(212, 175, 55, 0.2); padding:14px 18px; border-radius:8px; color:white; font-family:'Inter',sans-serif; outline:none;" required>
        <input type="email" placeholder="Email Address" style="width:100%; background:rgba(2, 8, 19, 0.5); border:1px solid rgba(212, 175, 55, 0.2); padding:14px 18px; border-radius:8px; color:white; font-family:'Inter',sans-serif; outline:none;" required>
        <input type="tel" placeholder="Phone Number" style="width:100%; background:rgba(2, 8, 19, 0.5); border:1px solid rgba(212, 175, 55, 0.2); padding:14px 18px; border-radius:8px; color:white; font-family:'Inter',sans-serif; outline:none;" required>
        <button type="submit" class="glow-btn" style="padding:15px; width:100%; font-size:0.9rem; cursor:pointer; margin-top:10px;">Send Reservation Request</button>
      </form>
    </div>
  `;

  document.body.appendChild(modal);

  // Fade In Animation
  setTimeout(() => {  
    modal.style.opacity = '1';
    modal.querySelector('.glass-card').style.transform = 'scale(1)';
  }, 50);

  // Close handlers
  const closeModal = () => {
    modal.style.opacity = '0';
    modal.querySelector('.glass-card').style.transform = 'scale(0.85)';
    setTimeout(() => modal.remove(), 400);
  };

  modal.querySelector('.close-modal-btn').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Submit Handler
  modal.querySelector('#modal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = e.target.querySelector('input[type="text"]').value;
    closeModal();
    setTimeout(() => {
      showToast(`Thank you, ${name}. Your reservation request${defaultPackage} has been logged. An elite private travel agent will contact you shortly to confirm dates and custom specifications.`, 'Reservation Logged');
    }, 450);
  });
}