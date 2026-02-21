$(document).ready(function() {
    
    // 1. Toggle Like/Dislike Button Logic
    $(".like-btn").click(function() {
        if ($(this).text() === "Like") {
            $(this).text("Dislike");
            $(this).removeClass("btn-outline-danger").addClass("btn-danger");
        } else {
            $(this).text("Like");
            $(this).removeClass("btn-danger").addClass("btn-outline-danger");
        }
    });

    // 2. Contact Form Validation Logic
    $("#contactForm").on("submit", function(event) {
        event.preventDefault(); // Prevent page refresh
        
        // Define fields to check
        const fields = [
            { id: "#name", label: "Name" },
            { id: "#email", label: "Email" },
            { id: "#phone", label: "Phone" },
            { id: "#message", label: "Message" }
        ];

        let isValid = true;

        // Iterate through fields to check if empty
        for (let field of fields) {
            let value = $(field.id).val().trim();
            if (value === "") {
                alert("The " + field.label + " field is required");
                isValid = false;
                break; // Stop after first empty field found
            }
        }

        if (isValid) {
            alert("Form submitted successfully!");
            this.reset(); // Clear the form
        }
    });

});