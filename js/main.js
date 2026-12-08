const contactForm = document.getElementById("contact-form");
const requiredFields = contactForm.querySelectorAll("[required]");
const confirmation = document.getElementById("confirmation");

contactForm.noValidate = true;

function validateField(field) {
    let errorMessage = "";

    if (field.id === "consent" && !field.checked) {
        errorMessage = "Accept the privacy notice to continue.";
    } else if (field.value.trim() === "") {
        errorMessage = "Please complete this field.";
    } else if (field.validity.typeMismatch) {
        errorMessage = "Enter a valid email address, such as name@example.org.";
    } else if (field.id === "message" && field.value.trim().length < field.minLength) {
        errorMessage = "Enter at least 20 characters in your message.";
    }

    document.getElementById("error-" + field.id).textContent = errorMessage;
    field.setAttribute("aria-invalid", errorMessage !== "");
    return errorMessage === "";
}

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    confirmation.textContent = "";

    for (const field of requiredFields) {
        validateField(field);
    }

    const firstError = contactForm.querySelector('[aria-invalid="true"]');

    if (firstError) {
        firstError.focus();
        return;
    }

    contactForm.reset();
    confirmation.textContent = "Thank you! We'll get back to you soon.";
});