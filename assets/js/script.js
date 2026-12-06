'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");
const modalRole = document.querySelector("[data-modal-role]");

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;
    if (modalRole) modalRole.textContent = this.dataset.testimonialsRole || "";

    testimonialsModalFunc();

  });

}

// add click event to modal close button
modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);



// testimonials auto-rotation: highlights the next card and keeps it in view
const testimonialsList = document.querySelector(".testimonials-list");

if (testimonialsList && testimonialsItem.length > 1) {
  let currentIndex = 0;
  let rotationPaused = false;

  const showCard = function (index) {
    testimonialsItem.forEach(function (item) { item.classList.remove("is-current"); });
    testimonialsItem[index].classList.add("is-current");
    testimonialsItem[index].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  showCard(0);

  setInterval(function () {
    if (rotationPaused || modalContainer.classList.contains("active")) return;
    currentIndex = (currentIndex + 1) % testimonialsItem.length;
    showCard(currentIndex);
  }, 5000);

  ["mouseenter", "touchstart", "focusin"].forEach(function (type) {
    testimonialsList.addEventListener(type, function () { rotationPaused = true; }, { passive: true });
  });

  ["mouseleave", "touchend", "focusout"].forEach(function (type) {
    testimonialsList.addEventListener(type, function () { rotationPaused = false; }, { passive: true });
  });
}


// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    // supports Arabic labels through data-target and English labels as a fallback
    const target = (this.dataset.target || this.textContent).trim().toLowerCase();

    pages.forEach(function (page) {
      page.classList.toggle("active", page.dataset.page === target);
    });

    navigationLinks.forEach(function (link) {
      link.classList.remove("active");
    });

    this.classList.add("active");
    window.scrollTo(0, 0);

  });
}


// contact form: open the visitor's mail app with a ready message
const contactForm = document.querySelector("[data-form]");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const data = new FormData(contactForm);
    const name = String(data.get("fullname") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const body = message + "\n\n—\n" + name + "\n" + email;
    window.location.href = "mailto:modweeb3@gmail.com?subject=" + encodeURIComponent("Message from " + name) + "&body=" + encodeURIComponent(body);
  });
}
