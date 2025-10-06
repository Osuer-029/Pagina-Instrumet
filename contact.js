// js/contact.js
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const formData = new FormData(this);
    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    // Número de WhatsApp de la empresa
    const phone = "18097363278";

    // Mensaje estructurado
    const text = `Hola, soy ${name}.
Mi correo es: ${email}.
Asunto: ${subject}.
Mensaje: ${message}`;

    // Redirigir al chat de WhatsApp
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
});
