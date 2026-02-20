document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // HEADER HIDE ON SCROLL
  // =========================

  let lastScroll = 0;
  const header = document.querySelector(".header");

  if (header) {
    window.addEventListener("scroll", () => {
      let currentScroll = window.pageYOffset;

      if (currentScroll > lastScroll) {
        header.classList.add("hide");
      } else {
        header.classList.remove("hide");
      }

      lastScroll = currentScroll;
    });
  }


  // =========================
  // THEME TOGGLE
  // =========================

  const toggleBtn = document.getElementById("theme-toggle");

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("light-theme");
    });
  }


  // =========================
  // CONTACT FORM
  // =========================

 const contactForm = document.querySelector(".contact-form form");

if (contactForm instanceof HTMLFormElement) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Message sent successfully!");
    contactForm.reset();
  });
}

  // =========================
  // MODAL FOR SKILLS
  // =========================

  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modal-title");
  const modalText = document.getElementById("modal-text");
  const closeBtn = document.querySelector(".close");
  const skillBoxes = document.querySelectorAll(".skill-box");

  if (modal && modalTitle && modalText && closeBtn) {

    skillBoxes.forEach((box) => {
  box.addEventListener("click", () => {
    const titleElement = box.querySelector("h3");

    if (!titleElement) return;

    const title = titleElement.textContent;
    const info = box.getAttribute("data-info") || "";

    modalTitle.textContent = title;
    modalText.textContent = info;

    modal.style.display = "flex";
  });
});

    closeBtn.addEventListener("click", () => {
      modal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    });
  }

});
AOS.init({
  duration: 1000,
  once: true,
});
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);