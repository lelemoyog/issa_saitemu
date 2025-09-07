'use strict';
window.addEventListener("load", function () {
  // all your logic here, like:
if (!window.myAppScriptsLoaded) {
  window.myApp = {};

  // Utility function to toggle active class
  if (!window.elementToggleFunc) {
    window.elementToggleFunc = function (elem) {
      elem.classList.toggle("active");
    };
  }

  // Sidebar variables
  window.myApp.sidebar = document.querySelector("[data-sidebar]");
  window.myApp.sidebarBtn = document.querySelector("[data-sidebar-btn]");

  if (window.myApp.sidebarBtn && window.myApp.sidebar) {
    window.myApp.sidebarBtn.addEventListener("click", function () {
      window.elementToggleFunc(window.myApp.sidebar);
    });
  }

  // Testimonials variables
  window.myApp.testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
  window.myApp.modalContainer = document.querySelector("[data-modal-container]");
  window.myApp.modalCloseBtn = document.querySelector("[data-modal-close-btn]");
  window.myApp.overlay = document.querySelector("[data-overlay]");

  // Modal variables
  window.myApp.modalImg = document.querySelector("[data-modal-img]");
  window.myApp.modalTitle = document.querySelector("[data-modal-title]");
  window.myApp.modalText = document.querySelector("[data-modal-text]");

  // Modal toggle function
  window.myApp.testimonialsModalFunc = function () {
    window.myApp.modalContainer.classList.toggle("active");
    window.myApp.overlay.classList.toggle("active");
  };

  // Add click event to all modal items
  if (window.myApp.testimonialsItem.length) {
    window.myApp.testimonialsItem.forEach(function (item) {
      item.addEventListener("click", function () {
        window.myApp.modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
        window.myApp.modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
        window.myApp.modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
        window.myApp.modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;
        window.myApp.testimonialsModalFunc();
      });
    });
  }

  // Add click event to modal close button and overlay
  if (window.myApp.modalCloseBtn && window.myApp.overlay) {
    window.myApp.modalCloseBtn.addEventListener("click", window.myApp.testimonialsModalFunc);
    window.myApp.overlay.addEventListener("click", window.myApp.testimonialsModalFunc);
  }

  // Custom select variables
  window.myApp.select = document.querySelector("[data-select]");
  window.myApp.selectItems = document.querySelectorAll("[data-select-item]");
  window.myApp.selectValue = document.querySelector("[data-selecct-value]");
  window.myApp.filterBtn = document.querySelectorAll("[data-filter-btn]");

  if (window.myApp.select) {
    window.myApp.select.addEventListener("click", function () {
      window.elementToggleFunc(window.myApp.select);
    });
  }

  // // Add event to all select items
  // if (window.myApp.selectItems.length) {
  //   window.myApp.selectItems.forEach(function (item) {
  //     item.addEventListener("click", function () {
  //       let selectedValue = this.innerText.toLowerCase();
  //       window.myApp.selectValue.innerText = this.innerText;
  //       window.elementToggleFunc(window.myApp.select);
  //       window.myApp.filterFunc(selectedValue);
  //     });
  //   });
  // }

  // Filter variables
  window.myApp.filterItems = document.querySelectorAll("[data-filter-item]");

  // Filter function
  window.myApp.filterFunc = function (selectedValue) {
    window.myApp.filterItems.forEach(function (item) {
      if (selectedValue === "all") {
        item.classList.add("active");
      } else if (selectedValue === item.dataset.category) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });
  };

  // Add event to all filter button items for large screen
  // let lastClickedBtn = window.myApp.filterBtn[0];

  // if (window.myApp.filterBtn.length) {
  //   window.myApp.filterBtn.forEach(function (btn) {
  //     btn.addEventListener("click", function () {
  //       let selectedValue = this.innerText.toLowerCase();
  //       window.myApp.selectValue.innerText = this.innerText;
  //       window.myApp.filterFunc(selectedValue);
  //       lastClickedBtn.classList.remove("active");
  //       this.classList.add("active");
  //       lastClickedBtn = this;
  //     });
  //   });
  // }

  // Contact form variables
  window.myApp.form = document.querySelector("[data-form]");
  window.myApp.formInputs = document.querySelectorAll("[data-form-input]");
  window.myApp.formBtn = document.querySelector("[data-form-btn]");

  // Add event to all form input fields
  if (window.myApp.formInputs.length) {
    window.myApp.formInputs.forEach(function (input) {
      input.addEventListener("input", function () {
        if (window.myApp.form.checkValidity()) {
          window.myApp.formBtn.removeAttribute("disabled");
        } else {
          window.myApp.formBtn.setAttribute("disabled", "");
        }
      });
    });
  }

  // Page navigation variables
  window.myApp.navigationLinks = document.querySelectorAll("[data-nav-link]");
  window.myApp.pages = document.querySelectorAll("[data-page]");

  // Add event to all nav link
  if (window.myApp.navigationLinks.length) {
    window.myApp.navigationLinks.forEach(function (link, index) {
      link.addEventListener("click", function () {
        window.myApp.pages.forEach(function (page, pageIndex) {
          if (link.innerHTML.toLowerCase() === page.dataset.page) {
            page.classList.add("active");
            window.myApp.navigationLinks[pageIndex].classList.add("active");
            window.scrollTo(0, 0);
          } else {
            page.classList.remove("active");
            window.myApp.navigationLinks[pageIndex].classList.remove("active");
          }
        });
      });
    });
  }

  // Mark the scripts as loaded to avoid duplicate loading
  window.myAppScriptsLoaded = true;
}
});




