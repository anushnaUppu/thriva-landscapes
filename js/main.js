// Paste your form service URL here (for example, from Formspree).
const FORM_ENDPOINT = "";

const form = document.getElementById("enquiry");
const note = document.getElementById("status");

form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!FORM_ENDPOINT) {
    note.textContent = "Not sent: this form isn’t connected yet.";
    return;
  }
  note.textContent = "Sending…";
  try {
    const res = await fetch(FORM_ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    note.textContent = form.dataset.thanks || "Enquiry sent. We’ll get back to you.";
  } catch {
    note.textContent = "Couldn’t send. Please check your connection and try again.";
  }
});

// Home page: show the solid menu bar once scrolling starts.
if (document.body.classList.contains("home")) {
  const bar = document.querySelector(".navbar");
  const update = () => bar.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", update, { passive: true });
  update();
}