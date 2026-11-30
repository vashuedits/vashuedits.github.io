
// ==================================
// VASHU GUPTA - PORTFOLIO JAVASCRIPT
// ==================================

// 1. YOUR PERSONAL DETAILS
// Replace these values with your actual details.

const CONFIG = {
  whatsapp: "917807799007",
  instagram: "",
  email: "vashugupta722@gmail.com"
};


// 2. PRELOADER

window.addEventListener("load", () => {
  const preloader = document.querySelector(".preloader");

  setTimeout(() => {
    preloader?.classList.add("loaded");
  }, 1300);
});


// 3. MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});


// 4. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}


// 5. MOUSE FOLLOWING GLOW

const glow = document.querySelector(".cursor-glow");

if (glow && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", event => {
    glow.style.left = event.clientX + "px";
    glow.style.top = event.clientY + "px";
  }, { passive: true });
}


// 6. CONTACT LINKS

const whatsappButton = document.querySelector("#contact-whatsapp");
const instagramLink = document.querySelector("#instagram-link");
const emailLink = document.querySelector("#email-link");

if (CONFIG.whatsapp) {
  whatsappButton.href =
    "https://wa.me/" + CONFIG.whatsapp.replace(/\D/g, "");
} else {
  whatsappButton.addEventListener("click", event => {
    event.preventDefault();
    alert("Please add your WhatsApp number in script.js first.");
  });
}

if (CONFIG.instagram) {
  instagramLink.href = CONFIG.instagram;
} else {
  instagramLink.addEventListener("click", event => {
    event.preventDefault();
    alert("Please add your Instagram link in script.js first.");
  });
}

if (CONFIG.email) {
  emailLink.href = "mailto:" + CONFIG.email;
} else {
  emailLink.addEventListener("click", event => {
    event.preventDefault();
    alert("Please add your email in script.js first.");
  });
}


// 7. CURRENT YEAR IN FOOTER

const footerText = document.querySelector(".footer > span");

if (footerText) {
  footerText.textContent =
    "© " + new Date().getFullYear() +
    " VASHU GUPTA. ALL RIGHTS RESERVED.";
}

console.log("Vashu Gupta Portfolio Loaded Successfully.");
// CINEMATIC PORTRAIT SPOTLIGHT

const portraitFrame = document.querySelector(".portrait-frame");
const portraitImage = document.querySelector(".portrait-placeholder img");

if (portraitFrame && portraitImage) {

  // Image reveal animation
  const portraitObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        portraitImage.animate(
          [
            {
              opacity: 0,
              transform: "scale(1.2) translateY(40px)",
              filter: "brightness(0)"
            },
            {
              opacity: 1,
              transform: "scale(1) translateY(0)",
              filter: "brightness(1)"
            }
          ],
          {
            duration: 1400,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "forwards"
          }
        );

        portraitObserver.unobserve(portraitFrame);
      }
    });
  }, { threshold: 0.3 });

  portraitObserver.observe(portraitFrame);

  // Mouse-following spotlight
  portraitFrame.addEventListener("mousemove", (event) => {
    const rect = portraitFrame.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    portraitFrame.style.setProperty("--light-x", `${x}%`);
    portraitFrame.style.setProperty("--light-y", `${y}%`);
  });

  // Reset spotlight
  portraitFrame.addEventListener("mouseleave", () => {
    portraitFrame.style.setProperty("--light-x", "50%");
    portraitFrame.style.setProperty("--light-y", "50%");
  });
}// PREMIUM CONTACT INTERACTIONS

const contactSection = document.querySelector(".contact");
const contactButton = document.querySelector(".contact-button");
const socialLinks = document.querySelectorAll(".social-links a");

if (contactSection) {
  const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        contactSection.classList.add("contact-visible");
        contactObserver.unobserve(contactSection);
      }
    });
  }, { threshold: 0.2 });

  contactObserver.observe(contactSection);
}

// WhatsApp button interaction
if (contactButton) {
  contactButton.addEventListener("mouseenter", () => {
    contactButton.style.transform = "translateY(-5px) scale(1.03)";
  });

  contactButton.addEventListener("mouseleave", () => {
    contactButton.style.transform = "translateY(0) scale(1)";
  });
}

// Social link interaction
socialLinks.forEach((link) => {
  link.addEventListener("mouseenter", () => {
    link.style.transform = "translateY(-4px)";
  });

  link.addEventListener("mouseleave", () => {
    link.style.transform = "translateY(0)";
  });
});// CUSTOM CINEMATIC CURSOR

const cursor = document.createElement("div");
cursor.className = "custom-cursor";
document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
});

const hoverElements = document.querySelectorAll(
  "a, button, .work-card, .service-item"
);

hoverElements.forEach((element) => {
  element.addEventListener("mouseenter", () => {
    cursor.classList.add("cursor-hover");
  });

  element.addEventListener("mouseleave", () => {
    cursor.classList.remove("cursor-hover");
  });
});// CINEMATIC LOADER

window.addEventListener("load", () => {
  const loader = document.getElementById("cinematic-loader");

  if (loader) {
    setTimeout(() => {
      loader.classList.add("loader-hidden");

      setTimeout(() => {
        loader.remove();
      }, 900);

    }, 2100);
  }
});// CINEMATIC SCROLL PROGRESS

const scrollProgress = document.getElementById("scroll-progress");

window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress = scrollHeight > 0
    ? (scrollTop / scrollHeight) * 100
    : 0;

  if (scrollProgress) {
    scrollProgress.style.width = progress + "%";
  }
});// CINEMATIC FLOATING ORANGE PARTICLES

const particleContainer = document.getElementById("hero-particles");

if (particleContainer) {
  for (let i = 0; i < 35; i++) {
    const particle = document.createElement("span");

    particle.className = "orange-particle";

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = (6 + Math.random() * 10) + "s";
    particle.style.animationDelay = (Math.random() * 8) + "s";
    particle.style.setProperty(
      "--particle-size",
      (2 + Math.random() * 4) + "px"
    );

    particleContainer.appendChild(particle);
  }
// CINEMATIC LETTER BY LETTER ANIMATION

const title = document.querySelector(".hero-title");

if (title && !title.dataset.lettersReady) {

  title.dataset.lettersReady = "true";

  const walker = document.createTreeWalker(
    title,
    NodeFilter.SHOW_TEXT
  );

  const textNodes = [];

  while (walker.nextNode()) {
    textNodes.push(walker.currentNode);
  }

  let delay = 3.2;

  textNodes.forEach((node) => {

    const fragment = document.createDocumentFragment();

    [...node.textContent].forEach((char) => {

      if (char.trim() === "") {
        fragment.appendChild(
          document.createTextNode(char)
        );
      } else {

        const letter = document.createElement("span");

        letter.className = "hero-letter";
        letter.textContent = char;
        letter.style.animationDelay = `${delay}s`;

        fragment.appendChild(letter);

        delay += 0.045;
      }

    });

    node.replaceWith(fragment);

  });

}}
// ABOUT SECTION CINEMATIC REVEAL

const aboutSection = document.querySelector(".about");

if (aboutSection) {
  const aboutElements = aboutSection.querySelectorAll(
    ".section-top, .section-heading, .about-copy"
  );

  aboutElements.forEach((element, index) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(35px)";
    element.style.filter = "blur(6px)";
    element.style.transition =
      "opacity 1s ease, transform 1s ease, filter 1s ease";
    element.style.transitionDelay = `${index * 0.2}s`;
  });

  const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        aboutElements.forEach((element) => {
          element.style.opacity = "1";
          element.style.transform = "translateY(0)";
          element.style.filter = "blur(0)";
        });

        aboutObserver.unobserve(aboutSection);
      }
    });
  }, { threshold: 0.2 });

  aboutObserver.observe(aboutSection);
}

// ABOUT FLOATING PARTICLES

const aboutParticleContainer = document.querySelector(".about-energy");

if (aboutParticleContainer) {
  for (let i = 0; i < 22; i++) {
    const particle = document.createElement("span");

    particle.className = "about-particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.setProperty(
      "--size",
      (2 + Math.random() * 3) + "px"
    );
    particle.style.animationDuration =
      (5 + Math.random() * 9) + "s";
    particle.style.animationDelay =
      (Math.random() * 7) + "s";

    aboutParticleContainer.appendChild(particle);
  }
}

/* =================================
   3D CINEMATIC PORTFOLIO MOVEMENT
================================= */

const galleryCards = document.querySelectorAll(
  ".work-3d-gallery .work-card"
);

const canHover = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (canHover && !reduceMotion) {
  galleryCards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const visual = card.querySelector(".work-visual");
visual.style.setProperty("--light-x", `${x * 100}%`);
visual.style.setProperty("--light-y", `${y * 100}%`);

      const rotateY = (x - 0.5) * 14;
      const rotateX = (0.5 - y) * 14;

      card.style.transform = `
        perspective(1100px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-8px)
        scale(1.025)
      `;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* =====================================
   VASHU - 3D PORTRAIT INTERACTION
===================================== */

const vashuPortrait = document.querySelector(".portrait-frame");

const portraitCanHover = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

const portraitReduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (vashuPortrait && portraitCanHover && !portraitReduceMotion) {

  vashuPortrait.addEventListener("mousemove", (event) => {

    const rect = vashuPortrait.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 18;
    const rotateX = (0.5 - y) * 18;

    vashuPortrait.style.transform = `
      perspective(1100px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.035)
    `;

    vashuPortrait.style.setProperty(
      "--portrait-light-x",
      `${x * 100}%`
    );

    vashuPortrait.style.setProperty(
      "--portrait-light-y",
      `${y * 100}%`
    );

  });

  vashuPortrait.addEventListener("mouseleave", () => {
    vashuPortrait.style.transform = "";
    vashuPortrait.style.setProperty("--portrait-light-x", "50%");
    vashuPortrait.style.setProperty("--portrait-light-y", "50%");
  });

}

/* WHY CHOOSE ME - STAGGERED REVEAL */

const whyContent = document.querySelector("#why .why-content");

if (whyContent) {
  const whyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        whyContent.classList.add("why-text-visible");
        whyObserver.unobserve(whyContent);
      }
    });
  }, { threshold: 0.2 });

  whyObserver.observe(whyContent);
}

/* WHY CHOOSE ME - INTERACTIVE CARD LIGHT */

const whyCards = document.querySelectorAll("#why .why-points > div");

const canHoverWhy = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

const reduceWhyMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (canHoverWhy && !reduceWhyMotion) {
  whyCards.forEach((card) => {

    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();

      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;

      card.style.setProperty("--card-x", `${x}%`);
      card.style.setProperty("--card-y", `${y}%`);
    });

    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--card-x", "50%");
      card.style.setProperty("--card-y", "50%");
    });

  });
}

/* =========================================
   EXPERIENCE - 3D PARALLAX & PARTICLES
========================================= */

const experienceSection = document.querySelector("#experience");
const experienceScene = document.querySelector(
  "#experience .experience-scene"
);
const experienceParticleBox = document.querySelector(
  "#experience-particles"
);

const experienceCanHover = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

const experienceReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* CREATE AMBIENT PARTICLES */

if (experienceParticleBox && !experienceReducedMotion) {
  for (let i = 0; i < 28; i++) {
    const particle = document.createElement("span");

    particle.className = "experience-particle";

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration =
      (7 + Math.random() * 10) + "s";
    particle.style.animationDelay =
      (Math.random() * 10) + "s";

    particle.style.setProperty(
      "--particle-size",
      (2 + Math.random() * 3) + "px"
    );

    experienceParticleBox.appendChild(particle);
  }
}

/* MOUSE CONTROLLED 3D BACKGROUND */

if (
  experienceSection &&
  experienceScene &&
  experienceCanHover &&
  !experienceReducedMotion
) {
  experienceSection.addEventListener("mousemove", (event) => {
    const rect = experienceSection.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    experienceScene.style.setProperty(
      "--experience-mx",
      `${x * 45}px`
    );

    experienceScene.style.setProperty(
      "--experience-my",
      `${y * 35}px`
    );
  });

  experienceSection.addEventListener("mouseleave", () => {
    experienceScene.style.setProperty("--experience-mx", "0px");
    experienceScene.style.setProperty("--experience-my", "0px");
  });
}

