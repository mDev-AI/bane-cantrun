// Navigation functionality
document.addEventListener("DOMContentLoaded", function () {
  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  // Handle navigation clicks
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      // Update active nav link
      updateActiveNavLink(this);
    });
  });

  // Update active navigation link based on scroll position
  function updateActiveNavLink(clickedLink = null) {
    if (clickedLink) {
      navLinks.forEach((link) => link.classList.remove("active"));
      clickedLink.classList.add("active");
      return;
    }

    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").substring(1) === current) {
        link.classList.add("active");
      }
    });
  }

  // Listen for scroll events to update active nav link
  window.addEventListener("scroll", () => {
    updateActiveNavLink();
  });

  // Animate elements on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe story cards and gallery items
  const animatedElements = document.querySelectorAll(
    ".story-card, .gallery-item"
  );
  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });

  // Floating animation for watermelon logo
  const logo = document.querySelector(".watermelon-logo");
  if (logo) {
    let floatDirection = 1;
    setInterval(() => {
      const currentTransform = logo.style.transform || "translateY(0px)";
      const currentY = parseInt(
        currentTransform.match(/translateY\((-?\d+)px\)/) || [0, 0]
      )[1];
      const newY = currentY + floatDirection * 2;

      if (Math.abs(newY) > 10) {
        floatDirection *= -1;
      }

      logo.style.transform = `translateY(${newY}px)`;
    }, 100);
  }

  // Add sparkle effect to seeds
  const seeds = document.querySelectorAll(".seeds ellipse");
  seeds.forEach((seed, index) => {
    setTimeout(() => {
      setInterval(() => {
        seed.style.opacity = seed.style.opacity === "0.5" ? "1" : "0.5";
      }, 1000 + index * 200);
    }, index * 300);
  });

  // Parallax effect for hero section
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const heroWatermelon = document.querySelector(".hero-watermelon");
    if (heroWatermelon) {
      heroWatermelon.style.transform = `translateY(${
        scrolled * 0.1
      }px) rotate(${scrolled * 0.05}deg)`;
    }
  });

  // Add hover effects to gallery items
  const galleryItems = document.querySelectorAll(".gallery-item");
  galleryItems.forEach((item) => {
    item.addEventListener("mouseenter", function () {
      const emoji = this.querySelector(".placeholder-image");
      if (emoji) {
        emoji.style.transform = "scale(1.2) rotate(10deg)";
        emoji.style.transition = "transform 0.3s ease";
      }
    });

    item.addEventListener("mouseleave", function () {
      const emoji = this.querySelector(".placeholder-image");
      if (emoji) {
        emoji.style.transform = "scale(1) rotate(0deg)";
      }
    });
  });

  // Dynamic quote generator for footer
  const quotes = [
    "Life is like a watermelon - sweet on the inside, green on the outside",
    "Every seed planted today is tomorrow's harvest",
    "In the garden of life, friendship is the sweetest fruit",
    "Sweet moments are like watermelon slices - best shared with friends",
    "Growing happiness, one watermelon at a time",
  ];

  const quoteElement = document.querySelector(".footer-section p:last-child");
  if (quoteElement) {
    let currentQuoteIndex = 0;
    setInterval(() => {
      quoteElement.style.opacity = "0";
      setTimeout(() => {
        currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
        quoteElement.textContent = `"${quotes[currentQuoteIndex]}"`;
        quoteElement.style.opacity = "1";
      }, 300);
    }, 5000);
  }

  // Add typing effect to hero title
  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    const originalText = heroTitle.textContent;
    heroTitle.textContent = "";
    let i = 0;

    function typeWriter() {
      if (i < originalText.length) {
        heroTitle.textContent += originalText.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      }
    }

    setTimeout(typeWriter, 500);
  }
});

// Scroll to story function (called by CTA button)
function scrollToStory() {
  const storySection = document.getElementById("story");
  if (storySection) {
    storySection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

// Add some interactive watermelon seeds that users can click
function createInteractiveSeeds() {
  const heroWatermelon = document.querySelector(".hero-watermelon .seeds");
  if (heroWatermelon) {
    const seeds = heroWatermelon.querySelectorAll("ellipse");
    seeds.forEach((seed) => {
      seed.style.cursor = "pointer";
      seed.addEventListener("click", function () {
        // Create a burst animation
        this.style.transform = "scale(1.5)";
        this.style.fill = "#fdcb6e";
        setTimeout(() => {
          this.style.transform = "scale(1)";
          this.style.fill = "#2d3436";
        }, 300);

        // Add some fun feedback
        console.log("🍉 Watermelon seed clicked! Bane would be proud!");
      });
    });
  }
}

// Initialize interactive seeds
document.addEventListener("DOMContentLoaded", createInteractiveSeeds);

// Add a fun Easter egg - Konami code for special watermelon rain
let konamiCode = [];
const konamiSequence = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
];

document.addEventListener("keydown", function (e) {
  konamiCode.push(e.code);
  if (konamiCode.length > konamiSequence.length) {
    konamiCode.shift();
  }

  if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
    createWatermelonRain();
    konamiCode = [];
  }
});

function createWatermelonRain() {
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const watermelon = document.createElement("div");
      watermelon.textContent = "🍉";
      watermelon.style.position = "fixed";
      watermelon.style.top = "-50px";
      watermelon.style.left = Math.random() * window.innerWidth + "px";
      watermelon.style.fontSize = "2rem";
      watermelon.style.zIndex = "9999";
      watermelon.style.pointerEvents = "none";
      watermelon.style.animation = "fall 3s linear forwards";

      document.body.appendChild(watermelon);

      setTimeout(() => {
        watermelon.remove();
      }, 3000);
    }, i * 200);
  }
}

// CSS for falling watermelons
const style = document.createElement("style");
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);
