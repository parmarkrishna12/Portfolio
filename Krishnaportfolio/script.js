/* ===== NAVBAR — runs first, no dependencies ===== */
const navbar     = document.getElementById("navbar");
const hamburger  = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");
const mobileClose= document.getElementById("mobile-close");

window.addEventListener("scroll", () =>
  navbar.classList.toggle("scrolled", window.scrollY > 60)
);

function openMenu() {
  mobileMenu.style.display = "flex";
  document.body.style.overflow = "hidden";
}
function closeMenu() {
  mobileMenu.style.display = "none";
  document.body.style.overflow = "";
}

hamburger.addEventListener("click", openMenu);
mobileClose.addEventListener("click", closeMenu);
mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));

/* ===== CURSOR ===== */
const cursor = document.getElementById("cursor");
const ring   = document.getElementById("cursor-ring");
cursor.style.opacity = "0";
ring.style.opacity   = "0";

document.addEventListener("mousemove", e => {
  cursor.style.opacity = "1";
  ring.style.opacity   = "1";
  cursor.style.left = e.clientX + "px";
  cursor.style.top  = e.clientY + "px";
  setTimeout(() => {
    ring.style.left = e.clientX + "px";
    ring.style.top  = e.clientY + "px";
  }, 90);
});
document.querySelectorAll("a,button,.proj-card,.about-feat-card,.skill-block,.ach-card,.edu-card")
  .forEach(el => {
    el.addEventListener("mouseenter", () => ring.classList.add("hovered"));
    el.addEventListener("mouseleave", () => ring.classList.remove("hovered"));
  });

/* ===== TYPED TEXT ===== */
const roles  = ["web experiences", "data insights", "clean interfaces", "AI solutions"];
let ri = 0, ci = 0, deleting = false;
const typedEl = document.getElementById("typed");
function type() {
  const word = roles[ri];
  typedEl.textContent = deleting ? word.substring(0, ci--) : word.substring(0, ci++);
  let speed = deleting ? 55 : 95;
  if (!deleting && ci === word.length + 1) { speed = 2000; deleting = true; }
  else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; speed = 400; }
  setTimeout(type, speed);
}
type();

/* ===== SCROLL REVEAL ===== */
const revealTargets = document.querySelectorAll(
  ".about-feat-card,.exp-card,.edu-card,.ach-card,.proj-card,.skill-block,.contact-card,.contact-form-col,.availability-box,.about-bio-col,.hero-stats-grid"
);
revealTargets.forEach(el => el.classList.add("reveal"));
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add("visible"), i * 90);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
revealTargets.forEach(el => revealObs.observe(el));

/* ===== ACTIVE NAV ===== */
const sections = document.querySelectorAll("section[id]");
const navLinks  = document.getElementById("nav-links");
window.addEventListener("scroll", () => {
  const y = window.scrollY + 130;
  sections.forEach(sec => {
    const link = navLinks.querySelector(`a[href="#${sec.id}"]`);
    if (!link) return;
    link.style.color = (y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight)
      ? "var(--text)" : "";
  });
});

/* ===== CONTACT FORM ===== */
const form      = document.getElementById("contact-form");
const sendBtn   = document.getElementById("send-btn");
const btnText   = document.getElementById("btn-text");
const statusMsg = document.getElementById("form-status");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    e.stopPropagation();

    const name    = document.getElementById("from_name").value.trim();
    const email   = document.getElementById("from_email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
      setStatus("Please fill in all fields.", "error");
      return false;
    }

    sendBtn.disabled = true;
    btnText.textContent = "Sending...";
    setStatus("⏳ Message is being sent, please wait...", "sending");

    if (typeof emailjs !== "undefined") {
      emailjs.init("7yz2dmKlLmgqVi0aE");
      emailjs.send("service_i8j4k3h", "template_pu3fvpi",
        { from_name: name, from_email: email, subject, message, to_name: "Krishna Parmar" })
        .then(() => {
          setStatus("✅ Message sent! I'll get back to you soon.", "success");
          form.reset();
        })
        .catch(err => {
          console.error(err);
          setStatus("❌ Something went wrong. Please email directly.", "error");
        })
        .finally(() => {
          sendBtn.disabled = false;
          btnText.textContent = "Send Message";
        });
    } else {
      setStatus("❌ Email service not loaded. Please email directly.", "error");
      sendBtn.disabled = false;
      btnText.textContent = "Send Message";
    }

    return false;
  });
}

function setStatus(msg, type) {
  statusMsg.textContent = msg;
  statusMsg.className   = `form-status ${type}`;
}
