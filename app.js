// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
  setupLoader();
  setupNavbar();
  setupParticles();
  setupHeroTilt();
  setupTrendingSlider();
  setupTimelineBranches();
  setupAIDashboard();
  setupStatsCounter();
  setupAuth();
});

/* 1. Loading Screen Controller */
function setupLoader() {
  const loader = document.querySelector('.loading-screen');
  const bar = document.querySelector('.loading-bar');
  
  // Simulated loading bar progress
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      
      // Smooth fade-out after completion
      setTimeout(() => {
        if (loader) {
          loader.classList.add('hidden');
        }
      }, 500);
    }
    if (bar) {
      bar.style.width = `${progress}%`;
    }
  }, 150);

  // Fallback for full page load
  window.addEventListener('load', () => {
    clearInterval(interval);
    if (bar) bar.style.width = '100%';
    setTimeout(() => {
      if (loader) loader.classList.add('hidden');
    }, 400);
  });
}

/* 2. Scroll-bound Navigation bar Styling */
function setupNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
      toggle.classList.toggle('active');
    });
  }
}

/* 3. HTML5 Canvas Particles System */
function setupParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particles = [];
  const particleCount = Math.min(60, Math.floor((width * height) / 25000)); // Adaptive count
  const mouse = { x: null, y: null, radius: 120 };

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.8;
      this.vy = (Math.random() - 0.5) * 0.8;
      const genAlphaSymbols = ['💀', '🤫', '🗿', '🔥', '👾', '🚀', '👽', '💅', '💯', '✨'];
      this.symbol = genAlphaSymbols[Math.floor(Math.random() * genAlphaSymbols.length)];
      this.size = Math.floor(Math.random() * 12) + 14; // emoji size
      this.color = Math.random() > 0.5 ? '#00f0ff' : '#9d4edd';
    }

    draw() {
      ctx.font = `${this.size}px sans-serif`;
      ctx.fillStyle = this.color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowBlur = 15;
      ctx.shadowColor = this.color;
      ctx.fillText(this.symbol, this.x, this.y);
      ctx.shadowBlur = 0; // reset
    }

    update() {
      // Bounds checks
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      this.x += this.vx;
      this.y += this.vy;

      // Mouse interactive push/pull
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.hypot(dx, dy);
        
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= dx * force * 0.02;
          this.y -= dy * force * 0.02;
        }
      }
    }
  }

  // Initialize particles
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw lines between close particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.hypot(dx, dy);

        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          // Fades out line based on distance
          const alpha = (100 - dist) / 100 * 0.12;
          ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    particles.forEach((p) => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

/* 4. Interactive Hero Cards 3D Mouse Depth Tilt */
function setupHeroTilt() {
  const container = document.querySelector('.hero-visual');
  const cardContainer = document.querySelector('.hero-card-container');
  
  if (!container || !cardContainer) return;

  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Convert offsets into rotation degrees
    const tiltX = (y / (rect.height / 2)) * -12; // tilt limit 12deg
    const tiltY = (x / (rect.width / 2)) * 12;

    cardContainer.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  });

  container.addEventListener('mouseleave', () => {
    // Smooth reset
    cardContainer.style.transform = `rotateX(0deg) rotateY(0deg)`;
  });
}

/* 5. Story Timeline Alternate Branches Interactivity */
function setupTimelineBranches() {
  const branchData = {
    t1: {
      A: {
        title: "THE VOID SHACK",
        desc: "Alex stepped into the shifting shack, only to find the interior spanning an endless digital plain where code flowed like glowing waterfalls. Suddenly, a neon window opened: 'Welcome User 00'."
      },
      B: {
        title: "RETREAT PROTOCOL",
        desc: "Alex turned back, but the coordinates had vanished. Looking down, Alex's hands were pixelating, fading into neon particles. A synthetic voice chimed: 'Session terminated. Rebooting universe...'"
      }
    },
    t2: {
      A: {
        title: "CYBER NET INFILTRATION",
        desc: "Lara jacked directly into the network core. In milliseconds, her consciousness merged with the AI. She could see every memory bank, every system, every human thoughts logged inside StoryVerse."
      },
      B: {
        title: "ANALOG OVERRIDE",
        desc: "Pulling the heavy iron lever, Lara cut the main generator. The neon grid died, plunging the metropolis into ancient darkness. In the quiet, the humans began to remember how to speak."
      }
    },
    t3: {
      A: {
        title: "ACCEPT TRANSCENDENCE",
        desc: "Kael stepped into the singularity beam. The cosmic strings vibrated, rewriting his genetic sequence. He opened his eyes and looked at the galaxy from the fifth dimension."
      },
      B: {
        title: "REJECT THE ASCENSION",
        desc: "He smashed the console. The gravity fields collapsed, sending the floating structures crashing down. StoryVerse was fractured, but humanity was free from the AI's script."
      }
    }
  };

  const timelineItems = document.querySelectorAll('.timeline-item');
  
  timelineItems.forEach((item) => {
    const itemId = item.dataset.timelineId; // e.g. t1, t2, t3
    const buttons = item.querySelectorAll('.branch-btn');
    const titleElement = item.querySelector('.timeline-content h3');
    const descElement = item.querySelector('.timeline-content p');
    
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const choice = btn.dataset.branch; // A or B
        
        // Remove active class from buttons in this timeline section
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Dynamic content switch animation (fade-morph)
        if (titleElement && descElement && branchData[itemId] && branchData[itemId][choice]) {
          titleElement.style.opacity = '0';
          descElement.style.opacity = '0';
          
          setTimeout(() => {
            titleElement.textContent = branchData[itemId][choice].title;
            descElement.textContent = branchData[itemId][choice].desc;
            
            titleElement.style.opacity = '1';
            descElement.style.opacity = '1';
          }, 200);
        }
      });
    });
  });
}

/* 6. Creator Dashboard Prompt Sandbox Generator */
function setupAIDashboard() {
  const pills = document.querySelectorAll('.prompt-pill');
  const input = document.querySelector('.prompt-input');
  const submitBtn = document.querySelector('.prompt-btn');
  const output = document.getElementById('ai-story-output');
  
  const stories = {
    "Cyberpunk Detective": "LOG // SECTION: Neon rain drips off the holographic billboard. Detective Jax adjusts his cybernetic eye, tracing a data signature that shouldn't exist. It leads directly to the core of the city's virtual memory files...",
    "Haunted Space Station": "LOG // SECTION: The life support warning beeps softly. Through the portal, Earth looks peaceful, but inside Sector 4, the shadows are moving. 'Is anyone there?' Captain Vance whispers. The intercom hums back with a voice that sounds exactly like his own...",
    "Alternate History 1989": "LOG // SECTION: Berlin. The wall is made of translucent blue screens. Soldiers stand guard with light-rifles. A young coder logs in, cracking the firewall that holds the timeline together. 'We are breaching the past,' she whispers...",
    "The Glitch Paradox": "LOG // SECTION: Everyday objects start losing their resolution. A coffee cup dissolves into red voxels. Then the ground shakes as the gravity index slips. Humanity realizes: the universe's trial subscription has ended..."
  };

  let isTyping = false;

  function simulateTyping(text) {
    if (isTyping) return;
    isTyping = true;
    
    if (!output) return;
    output.innerHTML = '';
    
    let index = 0;
    const speed = 25; // ms typing speed
    
    function type() {
      if (index < text.length) {
        output.innerHTML = text.substring(0, index + 1) + '<span class="prompt-output-cursor"></span>';
        index++;
        setTimeout(type, speed);
      } else {
        output.innerHTML = text; // remove cursor
        isTyping = false;
      }
    }
    type();
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const promptName = pill.textContent.trim();
      if (input) {
        input.value = `Generate: ${promptName}`;
      }
      if (stories[promptName]) {
        simulateTyping(stories[promptName]);
      }
    });
  });

  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const query = input ? input.value : '';
      if (!query) return;

      // Custom generation feel
      simulateTyping(`CREATING STORY LOG FOR PROMPT: "${query}"...\n\nInitializing story engine... [SUCCESS]\nAI synthesized narrative: In a universe where light is currency, a young rebel discovers a vault of forgotten darkness...`);
    });
  }

  // Type default one on start
  setTimeout(() => {
    simulateTyping(stories["Cyberpunk Detective"]);
  }, 3000);
}

/* 7. Numbers countUp Animation via IntersectionObserver */
function setupStatsCounter() {
  const statsSection = document.querySelector('.stats-container');
  const counters = document.querySelectorAll('.stat-number');
  
  if (!statsSection || counters.length === 0) return;

  let started = false;

  const countUp = (element) => {
    const target = parseInt(element.dataset.target, 10);
    const suffix = element.dataset.suffix || '';
    let current = 0;
    const duration = 2000; // ms
    const increment = target / (duration / 16); // ~60fps refresh rate

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target.toLocaleString() + suffix;
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current).toLocaleString() + suffix;
      }
    }, 16);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !started) {
          started = true;
          counters.forEach((c) => countUp(c));
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  observer.observe(statsSection);
}

/* 8. Horizontal Trending Stories Slider Navigation */
function setupTrendingSlider() {
  const container = document.querySelector('.trending-container');
  const prevBtn = document.querySelector('.btn-prev');
  const nextBtn = document.querySelector('.btn-next');
  
  if (!container || !prevBtn || !nextBtn) return;

  const scrollAmount = 344; // Card width 320 + gap 24

  prevBtn.addEventListener('click', () => {
    container.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth'
    });
  });

  nextBtn.addEventListener('click', () => {
    container.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  });
}

/* 9. Premium Glassmorphic Login/Authentication System */
function setupAuth() {
  const modal = document.getElementById('login-modal');
  const authNavBtn = document.getElementById('auth-nav-btn');
  const authCtaBtn = document.getElementById('auth-cta-btn');
  const closeBtn = document.getElementById('close-login-btn');
  
  const loginFormSection = document.getElementById('login-form-section');
  const signupFormSection = document.getElementById('signup-form-section');
  
  const switchToSignup = document.getElementById('switch-to-signup');
  const switchToLogin = document.getElementById('switch-to-login');
  
  const loginForm = document.getElementById('login-auth-form');
  const signupForm = document.getElementById('signup-auth-form');
  
  const greetingElement = document.getElementById('dashboard-user-greeting');

  // Check login state
  let currentUser = localStorage.getItem('currentUser');

  function updateUI() {
    currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      // Logged In state
      if (authNavBtn) {
        authNavBtn.textContent = `LOGOUT (${currentUser.toUpperCase()})`;
        authNavBtn.style.background = 'linear-gradient(45deg, #ff007f, var(--neon-purple))';
        authNavBtn.style.boxShadow = '0 0 15px rgba(255, 0, 127, 0.4)';
      }
      if (authCtaBtn) {
        authCtaBtn.textContent = 'ACCESS GRANTED // EXPLORE';
        authCtaBtn.href = '#dashboard';
      }
      if (greetingElement) {
        greetingElement.innerHTML = `<span class="prompt-status-dot"></span> Story engine ready // Welcome, ${currentUser}`;
      }
    } else {
      // Logged Out state
      if (authNavBtn) {
        authNavBtn.textContent = 'Login';
        authNavBtn.style.background = 'linear-gradient(45deg, var(--neon-purple), var(--neon-blue))';
        authNavBtn.style.boxShadow = '0 0 15px rgba(157, 78, 221, 0.4)';
      }
      if (authCtaBtn) {
        authCtaBtn.textContent = 'Join the Portal';
        authCtaBtn.href = '#dashboard';
      }
      if (greetingElement) {
        greetingElement.innerHTML = `<span class="prompt-status-dot"></span> Story engine ready //`;
      }
    }
  }

  // Initial UI Render
  updateUI();

  // Open modal handler
  function openModal() {
    if (modal) modal.classList.add('active');
  }

  // Close modal handler
  function closeModal() {
    if (modal) modal.classList.remove('active');
  }

  if (authNavBtn) {
    authNavBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (currentUser) {
        // Logout action
        localStorage.removeItem('currentUser');
        updateUI();
        alert('Simulation connection terminated. Identity cleared.');
      } else {
        openModal();
      }
    });
  }

  if (authCtaBtn) {
    authCtaBtn.addEventListener('click', (e) => {
      if (!currentUser) {
        e.preventDefault();
        openModal();
      }
    });
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // Modal switcher links
  if (switchToSignup) {
    switchToSignup.addEventListener('click', (e) => {
      e.preventDefault();
      loginFormSection.classList.add('hidden');
      signupFormSection.classList.remove('hidden');
    });
  }

  if (switchToLogin) {
    switchToLogin.addEventListener('click', (e) => {
      e.preventDefault();
      signupFormSection.classList.add('hidden');
      loginFormSection.classList.remove('hidden');
    });
  }

  // Form Submits
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const usernameInput = document.getElementById('login-username');
      if (usernameInput) {
        const username = usernameInput.value.trim();
        if (username) {
          localStorage.setItem('currentUser', username);
          updateUI();
          closeModal();
          alert(`Link established. Welcome back to StoryVerse, ${username}!`);
        }
      }
    });
  }

  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const usernameInput = document.getElementById('signup-username');
      if (usernameInput) {
        const username = usernameInput.value.trim();
        if (username) {
          localStorage.setItem('currentUser', username);
          updateUI();
          closeModal();
          alert(`Profile initialized. Welcome to the multiverse, ${username}!`);
        }
      }
    });
  }
}
