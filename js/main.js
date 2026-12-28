// Fill these in before going live
const FORM_ENDPOINT = "";   // URL of your form service or server script
const WHATSAPP_NUMBER = ""; // country code + number, digits only

if (WHATSAPP_NUMBER) document.getElementById("whatsapp").href = "https://wa.me/" + WHATSAPP_NUMBER;

document.querySelectorAll("form.enquiry").forEach(form => {
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const status = form.querySelector(".status");
    if (!FORM_ENDPOINT) { status.textContent = "This form is not connected yet, so nothing was sent."; return; }
    status.textContent = "Sending...";
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      status.textContent = "Thank you, we will get back to you.";
    } catch {
      status.textContent = "Your enquiry was not sent. Please try again.";
    }
  });
});
