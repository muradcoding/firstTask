document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");

  header.classList.add("transparent");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.remove("transparent");
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");  
      header.classList.add("transparent");
    }
  });


  const scrollTopBtn = document.getElementById("scrollTopBtn");

  window.addEventListener("scroll", () => {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
      scrollTopBtn.style.display = "block";
    } else {
      scrollTopBtn.style.display = "none";
    }
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const heroContent = document.getElementById("hero-content");



  const heroData = {
    title: "CREATIVE PHOTOGRAPHER",
    text: ["PHOTOGRAPHY", "MAKE US HAPPY", "TAKE A SHOT."],
    button: {
      text: "WATCH PORTFOLIO",
      link: "https://www.pinterest.com/ideas/photographer-portfolio/935556631806/" 
    }
  };

  heroContent.innerHTML = `
    <div class="stick">
      <span></span>
      <h1>${heroData.title}</h1>
    </div>
    <p>
      ${heroData.text.join("<br>")}
    </p>
    <div class="hero-btn">
      <a href="${heroData.button.link}" class="btn-portfolio" target="_blank">
        ${heroData.button.text}
      </a>
    </div>
  `;
});
const yearsContainer = document.getElementById("years-block");



const startYear = 2020;
const currentYear = new Date().getFullYear();
const yearsPassed = currentYear - startYear;

const yearsBlock = document.getElementById("years-block");
if (yearsBlock && yearsPassed >= 0) {
  yearsBlock.textContent = `${yearsPassed} YEARS OF DIGITAL EXPERIENCE`;
} else if (yearsBlock) {
  yearsBlock.textContent = `0 YEARS`; 
}

const yearsExperience = document.getElementById("years-experience");
if (yearsExperience && yearsPassed >= 0) {
  yearsExperience.textContent = yearsPassed;  
} else if (yearsExperience) {
  yearsExperience.textContent = `0`;
}


document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let isValid = true;

      
      form.querySelectorAll(".error-message").forEach(el => el.remove());

    
      const messageInput = form.querySelector("textarea[name='message']");
      if (messageInput.value.trim() === "") {
        showError(messageInput, "Zəhmət olmasa formu doldurun");
        isValid = false;
      }

      
      const nameInput = form.querySelector("input[name='name']");
      const nameRegex = /^[a-zA-ZƏəÖöÜüİıÇçŞşĞğ\s]+$/;
      if (nameInput.value.trim() === "") {
        showError(nameInput, "Zəhmət olmasa formu doldurun");
        isValid = false;
      } else if (!nameRegex.test(nameInput.value.trim())) {
        showError(nameInput, "Ad yalnız hərflərdən ibarət ola bilər");
        isValid = false;
      }

 
      const emailInput = form.querySelector("input[name='email']");
      const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail\.com|mail\.ru|yahoo\.com|outlook\.com)$/;
      if (emailInput.value.trim() === "") {
        showError(emailInput, "Zəhmət olmasa formu doldurun");
        isValid = false;
      } else if (!emailRegex.test(emailInput.value.trim())) {
        showError(emailInput, "Email düzgün deyil (yalnız gmail, yahoo, outlook, mail.ru)");
        isValid = false;
      }

 

      const subjectInput = form.querySelector("input[name='subject']");
      if (subjectInput.value.trim() === "") {
        showError(subjectInput, "Zəhmət olmasa formu doldurun");
        isValid = false;
      }

 
      if (isValid) {
        alert("Form uğurla göndərildi!");
        form.reset();
      }
    });

    function showError(input, message) {
      const errorDiv = document.createElement("div");
      errorDiv.className = "error-message";
      errorDiv.textContent = message;
      input.insertAdjacentElement("afterend", errorDiv);
      errorDiv.style.display = "block";
    }
  }
});

document.addEventListener("DOMContentLoaded", function () {
  new Swiper(".testimonialSwiper", {
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    speed: 800,
    effect: "slide",
  });
});
