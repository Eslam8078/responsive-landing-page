const btn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
btn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target, msg = document.getElementById("form-msg");
  const ok = f.name.value.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value) && f.message.value.trim();
  msg.textContent = ok ? "Thanks! We will get back to you soon." : "Please fill in all fields with a valid email.";
  if (ok) f.reset();
});
