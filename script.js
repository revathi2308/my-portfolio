// Typing effect for the hero name/roles
const roles = ["REVATHI DODDIPATLA", "Computer Science Student","AI & ML Learner", "Future Software Engineer"];
let roleIndex = 0, charIndex = 0;
const typingEl = document.getElementById("typing");

function type() {
  if (!typingEl) return;
  const current = roles[roleIndex];
  if (charIndex < current.length) {
    typingEl.textContent += current.charAt(charIndex++);
    setTimeout(type, 120);
  } else {
    setTimeout(erase, 1500);
  }
}
function erase() {
  const current = roles[roleIndex];
  if (charIndex > 0) {
    typingEl.textContent = current.substring(0, charIndex-1);
    charIndex--;
    setTimeout(erase, 60);
  } else {
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(type, 500);
  }
}
type();

// Contact form (fake send)
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("✅ Message sent! (This is a demo — no real email is sent.)");
    form.reset();
  });
}
