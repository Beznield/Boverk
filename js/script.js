// ================= HERO SLIDER =================
const slides = document.querySelectorAll('.slide');
const heroText = document.getElementById('hero-text');
const texts = [
  { title: "Learn to Code Young", subtitle: "Join Boverk and build websites from scratch at any age." },
  { title: "Build Real Projects", subtitle: "Create websites, apps, and more with our expert mentors." },
  { title: "Interactive Classes", subtitle: "We teach web development the way kids actually enjoy!" }
];
let index = 0;

function changeSlide() {
  if (!slides.length) return;
  slides.forEach(s => s.classList.remove('active'));
  slides[index].classList.add('active');
  if (heroText) {
    heroText.innerHTML = `<h1>${texts[index].title}</h1><p>${texts[index].subtitle}</p>`;
  }
  index = (index + 1) % slides.length;
}
setInterval(changeSlide, 5000);

// ================= MOBILE NAV =================
function toggleMobileMenu() {
  const nav = document.getElementById('mobileNav');
  if (nav) nav.classList.toggle('show');
}
function closeMobileMenu() {
  const nav = document.getElementById('mobileNav');
  if (nav) nav.classList.remove('show');
}
window.toggleMobileMenu = toggleMobileMenu;
window.closeMobileMenu = closeMobileMenu;

// ================= HEADER SCROLL BG =================
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  if (!header) return;
  header.style.background = window.scrollY > 50 ? 'rgba(10,10,35,0.95)' : 'transparent';
});

// ================= REGISTER MODAL =================
const registerModal = document.getElementById('registerModal');
const openRegister = document.getElementById('openRegister');
const openRegisterMobile = document.getElementById('openRegisterMobile');
const heroRegister = document.getElementById('heroRegister'); // ✅ Hero button
const closeRegister = document.getElementById('closeRegister');

function openRegisterModal() {
  if (registerModal) registerModal.classList.add('show');
}
function closeRegisterModal() {
  if (registerModal) registerModal.classList.remove('show');
}

if (openRegister) {
  openRegister.addEventListener('click', e => {
    e.preventDefault();
    openRegisterModal();
  });
}
if (openRegisterMobile) {
  openRegisterMobile.addEventListener('click', e => {
    e.preventDefault();
    openRegisterModal();
  });
}
if (heroRegister) {
  heroRegister.addEventListener('click', e => {
    e.preventDefault();
    openRegisterModal();
  });
}
if (closeRegister) {
  closeRegister.addEventListener('click', closeRegisterModal);
}
window.addEventListener('click', (e) => {
  if (e.target === registerModal) closeRegisterModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && registerModal?.classList.contains('show')) {
    closeRegisterModal();
  }
});


// whatsapp and move up arrow

document.addEventListener('DOMContentLoaded', () => {
  const scrollDownBtn = document.getElementById('scrollDownBtn');
  if (!scrollDownBtn) return;

  scrollDownBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});



// stats Count

document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll("#aim-mission .stat h3");

  const animateCounter = (counter) => {
    const target = parseInt(counter.textContent.replace(/\D/g, "")); // extract digits
    const suffix = counter.textContent.replace(/[0-9]/g, ""); // keep "+"
    let count = 0;
    const duration = 1500; // total animation time (ms)
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1); // 0 → 1
      const value = Math.floor(progress * target);

      counter.textContent = value + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target + suffix; // ensure exact target
      }
    };

    requestAnimationFrame(update);
  };

  // Trigger only when stats come into view
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counters.forEach(counter => animateCounter(counter));
        obs.disconnect(); // run once
      }
    });
  }, { threshold: 0.3 });

  if (counters.length) {
    observer.observe(counters[0].parentElement);
  }
});



/* ===== Funtion that takes us to links inside the inde.html ===== */

document.addEventListener("DOMContentLoaded", () => {
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      // delay a bit so it runs after everything loads
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  }
});




/* ===== FAQ CHAT SECTION ===== */

const chatMessages = document.getElementById("chatMessages");
const loadMoreBtn = document.getElementById("loadMoreChat");

const faqData = [
  { side: "left", text: "What age group can join Boverk Academy?" },
  { side: "right", text: "We welcome students aged 10–19 years old." },
  { side: "left", text: "Do I need prior coding experience?" },
  { side: "right", text: "No! We start from the basics and guide you step by step." },
  { side: "left", text: "How much does it cost to enroll at Boverk?" },
  { side: "right", text: "Tuition is ₦20,000/month (₦120,000 total per session)." },
  { side: "left", text: "How are the classes held?" },
  { side: "right", text: "All our classes are 100% online, live and interactive." },
  { side: "left", text: "Will I work on real projects?" },
  { side: "right", text: "Yes! Every student builds projects and has a portfolio at the end." },
];

let currentIndex = 0;
let chatClosed = false;

// Function to show next message
function showNextMessage() {
  if (currentIndex < faqData.length) {
    const msg = document.createElement("div");
    msg.classList.add("chat-message", faqData[currentIndex].side);
    msg.textContent = faqData[currentIndex].text;

    chatMessages.appendChild(msg);
    currentIndex++;
    
    // Scroll to bottom when new message appears
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // If all messages shown → change button to Close Chat
  if (currentIndex >= faqData.length) {
    loadMoreBtn.textContent = "Close Chat";
    chatClosed = true;
  }
}

// Function to close chat smoothly & reset
function closeChat() {
  const messages = document.querySelectorAll(".chat-message");

  messages.forEach((msg, i) => {
    setTimeout(() => {
      msg.style.animation = "smoothClose 0.6s ease forwards";
    }, i * 120); // staggered closing
  });

  // After all messages fade → reset
  setTimeout(() => {
    chatMessages.innerHTML = "";
    currentIndex = 0;
    chatClosed = false;
    loadMoreBtn.textContent = "Load More";
    showNextMessage(); // Restart with first question
  }, messages.length * 150 + 800);
}

// First message on load
showNextMessage();

// Button click handler
loadMoreBtn.addEventListener("click", () => {
  if (!chatClosed) {
    showNextMessage();
  } else {
    closeChat();
  }
});

/* ===== PARTNERS SECTION ===== */

document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".partners-track");
  const partners = Array.from(track.querySelectorAll(".partner"));

  // Duplicate all logos to make the loop seamless
  partners.forEach(partner => {
    const clone = partner.cloneNode(true);
    track.appendChild(clone);
  });

  let position = 0;
  const speed = 1; // pixels per frame (adjust speed here)

  function animate() {
    position -= speed;
    if (Math.abs(position) >= track.scrollWidth / 2) {
      // Reset when half of the duplicated track has scrolled
      position = 0;
    }
    track.style.transform = `translateX(${position}px)`;
    requestAnimationFrame(animate);
  }

  animate();
});

// ================= SEARCH MODAL =================
const searchModal = document.getElementById('searchModal');
const openSearch = document.getElementById('openSearch');
const closeSearch = document.getElementById('closeSearch');

if (openSearch && searchModal) {
  openSearch.addEventListener('click', () => searchModal.classList.add('show'));
}
if (closeSearch && searchModal) {
  closeSearch.addEventListener('click', () => searchModal.classList.remove('show'));
}

// ================= SEARCH FUNCTION =================
const searchForm = document.getElementById('searchForm');
if (searchForm) {
  searchForm.addEventListener('submit', e => {
    e.preventDefault();
    const input = document.getElementById('searchInput');
    const query = (input?.value || '').toLowerCase().trim();
    if (!query) return;

    const bodyText = document.body.innerText.toLowerCase();
    if (bodyText.includes(query)) {
      alert(`Found results for "${query}" on this page!`);
    } else {
      alert(`No results found for "${query}".`);
    }
  });
}

// ===== ORBIT SHOWCASE INTERACTIONS =====
document.addEventListener("DOMContentLoaded", () => {
  const orbitItems = document.querySelectorAll(".orbit-item");
  const orbitTitle = document.getElementById("orbitTitle");
  const orbitText = document.getElementById("orbitText");

  orbitItems.forEach((item) => {
    const title = item.getAttribute("data-title");
    const text = item.getAttribute("data-text");

    // Hover or focus → preview info
    item.addEventListener("mouseenter", () => {
      orbitTitle.textContent = title;
      orbitText.textContent = text;
    });
    item.addEventListener("focus", () => {
      orbitTitle.textContent = title;
      orbitText.textContent = text;
    });

    // Leave without clicking → reset
    item.addEventListener("mouseleave", () => {
      if (!item.classList.contains("active")) {
        orbitTitle.textContent = "Hover a planet 🌍";
        orbitText.textContent = "Discover what makes us unique!";
      }
    });
    item.addEventListener("blur", () => {
      if (!item.classList.contains("active")) {
        orbitTitle.textContent = "Hover a planet 🌍";
        orbitText.textContent = "Discover what makes us unique!";
      }
    });

    // Click → lock selection
    item.addEventListener("click", () => {
      orbitItems.forEach((btn) => btn.classList.remove("active"));
      item.classList.add("active");
      orbitTitle.textContent = title;
      orbitText.textContent = text;
    });
  });
});


// TEAM SLIDE-IN
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".team-member");

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        obs.unobserve(entry.target); // run once per card
      }
    });
  }, { threshold: 0.2 });

  cards.forEach(card => observer.observe(card));
});


// ================= TESTIMONIAL SLIDER =================
const testimonials = document.querySelectorAll('.testimonial');
let testimonialIndex = 0;

function showTestimonial(i) {
  if (!testimonials.length) return;
  testimonials.forEach(t => t.classList.remove('active'));
  testimonials[i].classList.add('active');
}
function prevTestimonial() {
  if (!testimonials.length) return;
  testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
  showTestimonial(testimonialIndex);
}
function nextTestimonial() {
  if (!testimonials.length) return;
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  showTestimonial(testimonialIndex);
}
setInterval(nextTestimonial, 7000);
window.prevTestimonial = prevTestimonial;
window.nextTestimonial = nextTestimonial;

// ================= GENERIC ACCORDION INITIALIZER =================
function initAccordion({ itemSelector, headerSelector, activeClass = 'active', singleOpen = true }) {
  const items = document.querySelectorAll(itemSelector);
  if (!items.length) return;

  items.forEach(item => {
    const header = item.querySelector(headerSelector);
    if (!header) return;

    header.setAttribute('role', 'button');
    header.setAttribute('tabindex', '0');
    header.setAttribute('aria-expanded', 'false');

    const toggle = () => {
      const isActive = item.classList.contains(activeClass);

      if (singleOpen) {
        items.forEach(i => {
          if (i !== item) {
            i.classList.remove(activeClass);
            const h = i.querySelector(headerSelector);
            if (h) h.setAttribute('aria-expanded', 'false');
          }
        });
      }

      item.classList.toggle(activeClass, !isActive);
      header.setAttribute('aria-expanded', String(!isActive));
    };

    header.addEventListener('click', toggle);
    header.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });
}

// Init accordions
initAccordion({
  itemSelector: '.course',
  headerSelector: '.course-header',
  activeClass: 'active',
  singleOpen: true
});
initAccordion({
  itemSelector: '.accordion-item',
  headerSelector: '.accordion-header',
  activeClass: 'active',
  singleOpen: true
});

// ================= COUNTDOWN TIMER =================
function startCountdown(endDate) {
  const countdownEl = document.getElementById('countdown');
  if (!countdownEl) return;

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = endDate - now;

    if (distance <= 0) {
      countdownEl.innerHTML = "EXPIRED";
      clearInterval(interval);
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownEl.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }

  updateCountdown();
  const interval = setInterval(updateCountdown, 1000);
}

// Example: Countdown to 30 days from now
const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 30);
startCountdown(targetDate.getTime());