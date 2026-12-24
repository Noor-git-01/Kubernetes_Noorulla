
const express = require("express");
const path = require("path");

const app = express();

const PORT = 3000;

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

// Serve frontend HTML files
app.use(express.static(path.join(__dirname, "public")));

// Handle form submission
app.use(express.json());

app.post("/submit", async (req, res) => {
    try {
        // Send form data to Flask backend
        const response = await fetch(
            `${BACKEND_URL}/submit`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(req.body)
            }
        );

        const result = await response.json();

        res.status(response.status).json(result);

    } catch (error) {
        console.error("Backend error:", error);

        res.status(500).json({
            error: "Unable to connect to Flask backend"
        });
    }
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Frontend running on port ${PORT}`);
});
