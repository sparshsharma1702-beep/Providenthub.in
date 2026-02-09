document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll(".dropbtn").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.nextElementSibling.classList.toggle("show");
    });
  });

  const form = document.getElementById("leadForm");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();

      const phone = document.getElementById("phone").value;
      const email = document.getElementById("email").value;

      window.open(
        `https://wa.me/919068142293?text=Hello Provident Hub, my phone is ${phone} and email is ${email}`,
        "_blank"
      );

      form.reset();
    });
  }
});

function toggleInfo(card) {
  document
    .querySelectorAll(".service-card")
    .forEach(c => c !== card && c.classList.remove("active"));
  card.classList.toggle("active");
}
