import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Prompt from "./models/Prompt.js";

dotenv.config();

const app = express();


app.use(cors());


app.use(express.json());



mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

app.post("/api/ask-ai", async (req, res) => {
    try {
        const { prompt } = req.body;

        console.log("Prompt:", prompt);

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
                "Content-Type": "application/json",
                "HTTP-Referer": "http://localhost:5173",
                "X-Title": "AI Flow App"
            },
            body: JSON.stringify({
                model: "openai/gpt-4o-mini",
                messages: [{ role: "user", content: prompt }],
                max_tokens: 200
            })
        });


        const data = await response.json();

        console.log("AI RAW RESPONSE:", JSON.stringify(data, null, 2));

        const answer = data.choices?.[0]?.message?.content || "No response";

        res.json({ answer });

    } catch (error) {
        console.error("AI ERROR:", error);
        res.status(500).json({ error: "AI Error" });
    }
});


app.get("/test", (req, res) => {
    console.log("TEST ROUTE HIT");
    res.send("Server working");
});


app.post("/api/save", async (req, res) => {
    try {
        const { prompt, response } = req.body;

        const newPrompt = new Prompt({ prompt, response });
        await newPrompt.save();

        res.json({ message: "Saved to DB" });
    } catch (err) {
        console.error("SAVE ERROR:", err);
        res.status(500).json({ error: "DB Save Error" });
    }
});

app.listen(5050, () => console.log("Server running on 5050"));
