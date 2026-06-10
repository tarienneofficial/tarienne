// ── NAV SCROLL ──
var navbar = document.getElementById('navbar');
window.addEventListener('scroll', function() {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ── MOBILE MENU ──
function toggleMenu() {
  var links = document.getElementById('navLinks');
  links.classList.toggle('open');
}

// Close menu on outside click
document.addEventListener('click', function(e) {
  var nav = document.getElementById('navLinks');
  var hamburger = document.getElementById('hamburger');
  if (nav && hamburger && !nav.contains(e.target) && !hamburger.contains(e.target)) {
    nav.classList.remove('open');
  }
});

// ── SCROLL REVEAL ──
function revealOnScroll() {
  var elements = document.querySelectorAll('.step, .brand-card, .product-card, .value-box');
  elements.forEach(function(el) {
    var rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }
  });
}

// Set initial state for scroll-reveal elements
document.addEventListener('DOMContentLoaded', function() {
  var elements = document.querySelectorAll('.step, .brand-card, .product-card, .value-box');
  elements.forEach(function(el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });
  revealOnScroll();
});

window.addEventListener('scroll', revealOnScroll);
