const form = document.getElementById("contactForm");
const responseMessage = document.getElementById("responseMessage");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };

    try {

        const response = await fetch("/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if(result.success){

            responseMessage.style.color = "green";
            responseMessage.innerText =
            "✅ Form Submitted Successfully";

            form.reset();

        } else {

            responseMessage.style.color = "red";
            responseMessage.innerText =
            result.message;

        }

    } catch(error){

        responseMessage.style.color = "red";
        responseMessage.innerText =
        "❌ Something went wrong";

    }

});