// -----------------------------
// Smooth Scrolling with Fixed Navbar Offset
// -----------------------------
const navbar = document.querySelector('.navbar');
const navbarHeight = navbar.offsetHeight;

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const targetPosition = target.offsetTop - navbarHeight - 15; // offset for fixed navbar
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});


// -----------------------------
// Back to Top Button
// -----------------------------
const backToTopBtn = document.querySelector('footer a[href="#home"]');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopBtn.style.opacity = '1';
    backToTopBtn.style.visibility = 'visible';
  } else {
    backToTopBtn.style.opacity = '0';
    backToTopBtn.style.visibility = 'hidden';
  }
});

// -----------------------------
// Animate Technical Skill Progress Bars
// -----------------------------
function animateSkills() {
  const skills = document.querySelectorAll('.progress-bar');
  skills.forEach(skill => {
    const skillPos = skill.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (skillPos < windowHeight - 50 && skill.style.width === "0px") {
      skill.style.width = skill.dataset.progress;
    }
  });
}

// Run on scroll and page load
window.addEventListener('scroll', animateSkills);
window.addEventListener('load', animateSkills);

// -----------------------------
// Mobile Navbar Auto-Collapse
// -----------------------------
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const navCollapse = document.querySelector('.navbar-collapse');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (navCollapse.classList.contains('show')) {
      const bsCollapse = new bootstrap.Collapse(navCollapse, { toggle: true });
      bsCollapse.hide();
    }
  });
});

// -----------------------------
// Optional: Animate Portfolio Boxes on Hover
// -----------------------------
const portfolioBoxes = document.querySelectorAll('.portfolio-box');
portfolioBoxes.forEach(box => {
  box.addEventListener('mouseenter', () => {
    box.style.transform = 'scale(1.05)';
    box.style.boxShadow = '0 10px 25px rgba(0,0,0,0.3)';
  });
  box.addEventListener('mouseleave', () => {
    box.style.transform = 'scale(1)';
    box.style.boxShadow = '0 5px 15px rgba(0,0,0,0.15)';
  });
});
// Roles to display
const roles = ["Software Developer", "Frontend Developer", "Python Developer", "C# Developer", "Web Designer"];
let roleIndex = 0;

const roleText = document.getElementById("role-text");

function changeRole() {
  roleIndex = (roleIndex + 1) % roles.length;
  roleText.style.opacity = 0; // fade out
  setTimeout(() => {
    roleText.textContent = roles[roleIndex]; // change text
    roleText.style.opacity = 1; // fade in
  }, 500);
}
// Change role every 3 seconds
setInterval(changeRole, 3000);

 // Name field validation: only English letters + spaces
  const nameField = document.getElementById("name");
  nameField.addEventListener("input", function () {
    this.value = this.value.replace(/[^A-Za-z\s]/g, "");
  });

  // Form handling
  document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();

    // You can collect data here
    const formData = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      subject: document.getElementById("subject").value,
      message: document.getElementById("message").value,
    };

    console.log("Form Data:", formData);

    // Simulate successful send
    alert("✅ Thank You! Your message has been sent Successfully!");

    this.reset();
  });

