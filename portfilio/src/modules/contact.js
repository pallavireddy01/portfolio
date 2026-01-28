export function initContactForm() {
  const form = document.getElementById('contactForm');

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const message = form.querySelector('textarea').value;

    const mailto = `mailto:pallavireddybonthala@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(
      `Email: ${email}\n\n${message}`
    )}`;

    window.location.href = mailto;
    form.reset();
  });
}
