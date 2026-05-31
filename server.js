const express = require("express");

const app = express();

const PORT = 3000;

/* Middleware */
app.use(express.json());
app.use(express.static("public"));

/* Fake Database */
let submissions = [];

/* Home Route */
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

/* Submit API */
app.post("/submit", (req, res) => {

    const { name, email, message } = req.body;

    /* Validation */
    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    /* Store Data */
    const newSubmission = {
        id: submissions.length + 1,
        name,
        email,
        message,
        submittedAt: new Date()
    };

    submissions.push(newSubmission);

    console.log("New Submission:");
    console.log(newSubmission);

    res.json({
        success: true,
        message: "Form Submitted Successfully"
    });
});

/* Admin Panel API */
app.get("/admin/submissions", (req, res) => {

    res.json({
        totalSubmissions: submissions.length,
        data: submissions
    });

});

/* Authentication Demo API */
app.post("/login", (req, res) => {

    const { username, password } = req.body;

    if (username === "admin" && password === "1234") {

        return res.json({
            success: true,
            message: "Login Successful"
        });

    } else {

        return res.status(401).json({
            success: false,
            message: "Invalid Credentials"
        });

    }

});

/* Start Server */
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});