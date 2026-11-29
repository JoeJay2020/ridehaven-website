// JavaScript Document

document.addEventListener("DOMContentLoaded", () => {
  // -------------------------
  // Navbar: shadow on scroll
  // -------------------------
  const navbar = document.querySelector(".navbar");
  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // -------------------------
  // Mobile Navbar Toggle
  // -------------------------
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      const open = navLinks.classList.toggle("active");
      hamburger.classList.toggle("open", open);
      hamburger.setAttribute("aria-expanded", open);
    });

    // Close the menu after choosing a link
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        hamburger.classList.remove("open");
        hamburger.setAttribute("aria-expanded", false);
      });
    });
  }

  // -------------------------
  // Carousel Functionality
  // -------------------------
  const carousel = document.querySelector(".carousel");
  const slides = document.querySelectorAll(".slide");

  if (carousel && slides.length) {
    let index = 0;
    let timer;
    const prev = carousel.querySelector(".prev");
    const next = carousel.querySelector(".next");
    const dotsWrap = carousel.querySelector(".dots");

    const dots = Array.from(slides, (_, i) => {
      const dot = document.createElement("button");
      dot.className = "dot";
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      dot.addEventListener("click", () => { showSlide(i); restart(); });
      dotsWrap.appendChild(dot);
      return dot;
    });

    function showSlide(n) {
      index = (n + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
      dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
    }

    function restart() {
      clearInterval(timer);
      timer = setInterval(() => showSlide(index + 1), 6000);
    }

    next.addEventListener("click", () => { showSlide(index + 1); restart(); });
    prev.addEventListener("click", () => { showSlide(index - 1); restart(); });

    // Pause while the visitor hovers over the banner
    carousel.addEventListener("mouseenter", () => clearInterval(timer));
    carousel.addEventListener("mouseleave", restart);

    showSlide(0);
    restart();
  }

  // -------------------------
  // Reveal elements on scroll
  // -------------------------
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // -------------------------
  // Footer year
  // -------------------------
  document.querySelectorAll(".year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});
