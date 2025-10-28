/* script.js
   Controls:
   - Theme toggle (dark / light)
   - Mobile menu toggle
   - Smooth scrolling for internal anchors
   - Intersection Observer to reveal projects and animate progress bars
   - Contact form which opens a mailto: as fallback (no backend)
*/

/* ------------ Utility & DOM references ------------ */
const root = document.documentElement;
const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const projects = document.querySelectorAll('.project-card');
const skills = document.querySelectorAll('.skill');
const yearEl = document.getElementById('year');
yearEl.textContent = new Date().getFullYear();

/* ------------ THEME: Persist preference in localStorage ------------ */
const THEME_KEY = 'site-theme';
function applyTheme(theme){
  if (theme === 'light') {
    body.classList.add('light');
    themeIcon.classList.remove('bi-sun-fill');
    themeIcon.classList.add('bi-moon-fill');
  } else {
    body.classList.remove('light');
    themeIcon.classList.remove('bi-moon-fill');
    themeIcon.classList.add('bi-sun-fill');
  }

  // update aria-pressed
  themeToggle.setAttribute('aria-pressed', theme === 'light');
}

function getPreferredTheme(){
  const stored = localStorage.getItem(THEME_KEY);
  if (stored) return stored;
  // use system preference as default
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

applyTheme(getPreferredTheme());

// Toggle handler
themeToggle.addEventListener('click', () => {
  const current = body.classList.contains('light') ? 'light' : 'dark';
  const next = current === 'light' ? 'dark' : 'light';
  applyTheme(next);
  localStorage.setItem(THEME_KEY, next);
});

/* ------------ MOBILE MENU ------------ */
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  mobileMenu.setAttribute('aria-hidden', String(expanded));
});

/* Close mobile menu when a link is clicked (good UX) */
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-hidden', 'true');
}));

/* ------------ SMOOTH SCROLL for anchor links ------------ */
/* Use native smooth scroll if available; otherwise polyfill behavior */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if (href.length === 1) return; // skip `#`
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ------------ REVEAL ANIMATIONS: Intersection Observer ------------ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { root: null, threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* Animate progress bars when skills section enters view */
const skillsSection = document.getElementById('skills');
const skillsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // For each skill, set width to data-level
      skills.forEach(s => {
        const level = s.dataset.level || 50;
        const bar = s.querySelector('.progress-bar');
        bar.style.width = level + '%';
        // update visible percent text (if dynamic required)
        const percentEl = s.querySelector('.skill-percent');
        if (percentEl) percentEl.textContent = level + '%';
      });
      skillsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

if (skillsSection) skillsObserver.observe(skillsSection);

/* Also make each skill animate on hover / focus to emphasize interactivity */
skills.forEach(s => {
  s.addEventListener('mouseover', () => {
    const bar = s.querySelector('.progress-bar');
    bar.style.transform = 'scaleY(1.02)'; // subtle micro animation
  });
  s.addEventListener('mouseout', () => {
    const bar = s.querySelector('.progress-bar');
    bar.style.transform = '';
  });
});

/* ------------ CONTACT FORM: open default mail client using mailto: ------------ */
const contactForm = document.getElementById('contactForm');
contactForm && contactForm.addEventListener('submit', function(e){
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  // Basic validation
  if (!email || !message) {
    alert('Please provide your email and a short message.');
    return;
  }
  // Compose mailto (subject & body encoded)
  const subject = encodeURIComponent('Portfolio contact from ' + email);
  const body = encodeURIComponent(message + '\n\n---\nContact: ' + email);
  const recipient = '22130103@student.hcmus.edu.vn';
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});

/* ------------ Accessibility: keyboard shortcut for theme toggle (T) ------------ */
document.addEventListener('keydown', (e) => {
  if ((e.key === 't' || e.key === 'T') && (e.ctrlKey || e.metaKey)) {
    // ctrl/cmd + t toggles theme
    e.preventDefault();
    themeToggle.click();
  }
});

/* ------------ Small enhancement: lazy hover preview for project cards ------------ */
/* Subtle tilt effect on pointer move */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (ev) => {
    const rect = card.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    const rx = (y - rect.height/2) / rect.height * 6; // small tilt
    const ry = (x - rect.width/2) / rect.width * -6;
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ========== Back to Top Button ==========
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  // Show button after scrolling 400px down
  if (window.scrollY > 400) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});

// Smooth scroll to top on click
backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ========== Pokédex Section ==========
const pokemonSearchForm = document.getElementById('pokemonSearchForm');
const pokemonNameInput = document.getElementById('pokemonNameInput');

// Result container elements
const pokemonDisplay = document.getElementById('pokemonDisplay');
const pokemonNameEl = document.getElementById('pokemonNameEl');
const pokemonSpriteEl = document.getElementById('pokemonSpriteEl');
const pokemonCryEl = document.getElementById('pokemonCryEl');
const pokemonHelperText = document.getElementById('pokemonHelperText');
const pokemonErrorText = document.getElementById('pokemonErrorText');

// Navigation buttons
const prevPokemonBtn = document.getElementById('prevPokemonBtn');
const nextPokemonBtn = document.getElementById('nextPokemonBtn');

let currentPokemonId = null;

// Main search event listener
pokemonSearchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const pokemonIdentifier = pokemonNameInput.value.toLowerCase().trim();
  if (pokemonIdentifier) {
    fetchPokemon(pokemonIdentifier);
  }
});

// Navigation event listeners
prevPokemonBtn.addEventListener('click', () => {
  if (currentPokemonId > 1) {
    fetchPokemon(currentPokemonId - 1);
  }
});

nextPokemonBtn.addEventListener('click', () => {
  if (currentPokemonId) {
    fetchPokemon(currentPokemonId + 1);
  }
});

// Core function to fetch Pokémon data by name or ID
async function fetchPokemon(identifier) {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${identifier}`);
    if (!response.ok) {
      throw new Error('Pokémon not found!');
    }
    const data = await response.json();
    displayPokemon(data);
  } catch (error) {
    displayError(error.message);
  }
}

// Function to update the UI with fetched data
function displayPokemon(data) {
  currentPokemonId = data.id; // Store the current Pokémon's ID
  const name = data.name.charAt(0).toUpperCase() + data.name.slice(1);
  const spriteUrl = data.sprites.other['showdown'].front_default || data.sprites.other['official-artwork'].front_default;
  const cryUrl = data.cries.latest;

  // Update the elements
  pokemonNameEl.textContent = name;
  pokemonSpriteEl.src = spriteUrl;
  pokemonSpriteEl.alt = `Image of ${name}`;
  
  if (cryUrl) {
    pokemonCryEl.src = cryUrl;
    pokemonCryEl.classList.remove('hidden');
  } else {
    pokemonCryEl.classList.add('hidden');
  }
  
  // Update UI visibility
  pokemonDisplay.classList.remove('hidden');
  pokemonHelperText.classList.add('hidden');
  pokemonErrorText.classList.add('hidden');

  // Disable/enable navigation buttons at the limits
  prevPokemonBtn.disabled = (currentPokemonId === 1);
}

// Function to display an error message
function displayError(message) {
  pokemonErrorText.textContent = message;
  pokemonErrorText.classList.remove('hidden');
  pokemonDisplay.classList.add('hidden');
  pokemonHelperText.classList.add('hidden');
}

// Utility class for hidden elements (might already exist, but good to ensure)
const styleSheet = document.createElement("style");
styleSheet.innerText = `.hidden { display: none; }`;
document.head.appendChild(styleSheet);

// ========== Exchange Rate Widget ==========
async function fetchExchangeRate() {
  const rateElement = document.getElementById('exchangeRateValue');
  const apiKey = 'JQ16uqLHi1JUj4DaG1uNYE74d6SWdBDZ';

  const apiUrl = `https://api.apilayer.com/exchangerates_data/convert?to=VND&from=USD&amount=1`;

  const requestOptions = {
    method: 'GET',
    redirect: 'follow',
    headers: {
      'apikey': apiKey
    }
  };

  try {
    const response = await fetch(apiUrl, requestOptions);
    if (!response.ok) throw new Error('Failed to fetch rate');
    
    const data = await response.json();

    const result = data.result; 

    const formattedRate = new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0
    }).format(result);
    
    rateElement.textContent = formattedRate;
  } catch (error) {
    console.error('Exchange Rate Error:', error);
    rateElement.textContent = 'N/A';
  }
}

fetchExchangeRate();

//update the rate every 5 minutes
setInterval(fetchExchangeRate, 300000);