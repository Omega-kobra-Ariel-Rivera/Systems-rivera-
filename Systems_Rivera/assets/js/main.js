document.addEventListener("DOMContentLoaded", function () {

    /* -----------------------------------------
       SCROLL SUAVE EN NAVEGACIÓN
    ------------------------------------------*/
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) target.scrollIntoView({ behavior: "smooth" });
        });
    });

    /* -----------------------------------------
       FORMULARIO DE CONTACTO + EMAILJS
    ------------------------------------------*/
    const form = document.getElementById("contactForm");
    const status = document.getElementById("status");

    if (form) {
        // Tu PUBLIC KEY
        emailjs.init("rcjiCm1CPJJUZ1F5zTVeE");

        form.addEventListener("submit", function (e) {
            e.preventDefault();

            status.textContent = "Enviando...";

            const data = {
                name: form.name.value,
                email: form.email.value,
                message: form.message.value
            };

            // Tu Service ID y Template ID
            emailjs.send("service_bcwe0md", "template_7zozi1z", data)
                .then(() => {
                    status.textContent = "Mensaje enviado con éxito ✔";
                    status.style.color = "green";
                    form.reset();
                })
                .catch((err) => {
                    console.error("EmailJS Error:", err);
                    status.textContent = "Error al enviar ❌";
                    status.style.color = "red";
                });
        });
    }
});


