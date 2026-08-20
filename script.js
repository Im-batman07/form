
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    // Stop the browser from refreshing the page.
    event.preventDefault();

    // Collect all inputs that have a name attribute.
    const formData = new FormData(form);

    // Convert the form data into normal key=value data.
    const data = new URLSearchParams(formData);

    // Send the data to Google Apps Script.
    fetch("https://script.google.com/macros/s/AKfycbxU8MVqc1TzAgHniQ0b7oCIT7fCO-9cNWcoLlkri19issGjERAHxAu4E8yRkPCEkMeH/exec", {
        method: "POST",
        body: data,
        mode: "no-cors"
    });

    // Show confirmation.
    alert("Form submitted successfully!");

    // Clear the form.
    form.reset();

});