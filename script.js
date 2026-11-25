
const form = document.getElementById("feedbackForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const feedbackInput = document.getElementById("feedback");

const message = document.getElementById("message");
const result = document.getElementById("result");

form.addEventListener("submit", function(event) {

    // Prevent default form submission
    event.preventDefault();

    // Read and trim user inputs
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const feedback = feedbackInput.value.trim();

    // Empty field validation
    if (!name || !email || !feedback) {
        showMessage("Please complete all fields.", "red");
        result.hidden = true;
        return;
    }

    // Email format validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showMessage("Please enter a valid email address.", "red");
        result.hidden = true;
        return;
    }

    // Feedback length validation
    if (feedback.length < 10 || feedback.length > 500) {
        showMessage(
            "Feedback must contain between 10 and 500 characters.",
            "red"
        );
        result.hidden = true;
        return;
    }

    // Safe output handling using textContent
    document.getElementById("displayName").textContent = name;
    document.getElementById("displayEmail").textContent = email;
    document.getElementById("displayFeedback").textContent = feedback;

    // Display success result
    result.hidden = false;

    showMessage("Feedback submitted successfully!", "green");

    // Reset input fields
    form.reset();

});

// Display validation or success message
function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}
