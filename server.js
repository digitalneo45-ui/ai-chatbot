const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

const API_KEY = "sk_95uxvcsw_YjFwDIOh2VT7JsUfksliNDhJ";

app.get("/", (req, res) => {
    res.send("AI Server Running");
});

app.post("/chat", async (req, res) => {

    try {

        const message = req.body.message;

        const response = await axios.post(
            "https://api.sarvam.ai/v1/chat/completions",
            {
                model: "sarvam-m",
                messages: [
                    {
                        role: "user",
                        content: message
                    }
                ]
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + API_KEY
                }
            }
        );

        const reply =
            response.data.choices?.[0]?.message?.content
            || "No response";

        res.json({
            reply
        });

    } catch (err) {

        console.log(err.response?.data || err.message);

        res.json({
            reply: "Server Error"
        });
    }

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server Started");
});
