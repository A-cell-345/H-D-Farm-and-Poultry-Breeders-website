const farmWhatsAppNumber = "256775337606";

const enquiryForm = document.getElementById("enquiry-form");

if (enquiryForm) {
    enquiryForm.addEventListener("submit", function (event) {
        // Prevents the browser from reloading the page when the form is submitted.
        event.preventDefault();

        // Reads the values entered by the customer.
        const customerName = document.getElementById("customer-name").value.trim();
        const customerPhone = document.getElementById("customer-phone").value.trim();
        const product = document.getElementById("product").value;
        const quantity = document.getElementById("quantity").value;
        const message = document.getElementById("message").value.trim();
        const feedback = document.getElementById("form-feedback");

        // Checks the required information before preparing the WhatsApp message.
        if (!customerName || !customerPhone || !product || !message) {
            feedback.textContent = "Please complete all required fields.";
            return;
        } else {
            feedback.textContent = "Opening WhatsApp with your enquiry...";
        }

        // Builds the message that will appear in WhatsApp.
        let enquiry = "Hello H&D Farm. My name is " + customerName +
            ". My phone number is " + customerPhone +
            ". I am interested in: " + product + ".";

        if (quantity) {
            enquiry += " Quantity: " + quantity + ".";
        }

        enquiry += " Message: " + message;

        // Encodes the message so spaces and punctuation work in the URL.
        const whatsappURL = "https://wa.me/" + farmWhatsAppNumber +
            "?text=" + encodeURIComponent(enquiry);

        // Opens WhatsApp. The customer must press Send inside WhatsApp.
        window.open(whatsappURL, "_blank", "noopener");
    });
}
