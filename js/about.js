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


// TEAM & MENTORS SLIDE-IN
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".team-member, .tutor-card");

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



// ===== WHY CHOOSE BOVERK ANIMATION =====
const whyItems = document.querySelectorAll(".why-item");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);

whyItems.forEach((item) => observer.observe(item));

// ===== WHY CHOOSE BOVERK ANIMATION =====
document.addEventListener("DOMContentLoaded", () => {
  const boverkReasonsList = document.querySelectorAll(".why-step");
  boverkReasonsList.forEach((item, i) => {
    setTimeout(() => {
      item.classList.add("show");
    }, i * 400);
  });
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

/* ===== Funtion that takes us to links inside the about.html ===== */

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
  { side: "left", text: "How much does it cost to enroll at Boverk?" },
  { side: "right", text: "Tuition is ₦20,000/month (₦120,000 total per session) covering classes, mentorship, projects, and resources." },
  { side: "left", text: "How are the classes conducted?" },
  { side: "right", text: "All classes are online with live lessons, projects, group work, and mentor support." },
  { side: "left", text: "When do sessions start, and how long do they last?" },
  { side: "right", text: "We run two sessions yearly: Jan–Jun (register Dec 14–27) and Jul–Dec (register Jun 14–27)." },
  { side: "left", text: "How many students has Boverk trained so far?" },
  { side: "right", text: "We’ve trained 150+ students in two years, helping them build real-world projects with creativity and skill." },
  { side: "left", text: "What tools or devices are required to join Boverk?" },
  { side: "right", text: "Students need a computer with internet; headphones and a quiet space are recommended." },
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

document.addEventListener("DOMContentLoaded", () => {
  const readMoreBtn = document.getElementById("readMoreBtn");
  const aboutText = document.querySelector(".about-text");

  if (readMoreBtn && aboutText) {
    readMoreBtn.addEventListener("click", () => {
      aboutText.classList.toggle("expanded");

      if (aboutText.classList.contains("expanded")) {
        readMoreBtn.textContent = "Read Less";
      } else {
        readMoreBtn.textContent = "Read More";
      }
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const contactElements = document.querySelectorAll(
    ".about-content, .about-image"
  );

  const contactObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show"); // add .show class
        observer.unobserve(entry.target);   // run only once
      }
    });
  }, { threshold: 0.2 }); // 20% visible before triggering

  contactElements.forEach(el => contactObserver.observe(el));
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