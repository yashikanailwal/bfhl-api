const axios = require("axios");
const { fibonacci, isPrime, findHCF, findLCM, validArray } = require("./utils");

const email = process.env.EMAIL;

function success(res, data) {
    return res.status(200).json({
        is_success: true,
        official_email: email,
        data,
    });
}

function failure(res, code, message) {
    return res.status(code).json({
        is_success: false,
        official_email: email,
        error: message,
    });
}

exports.health = (req, res) => {
    return success(res, null);
};

exports.bfhl = async (req, res) => {
    try {
        const body = req.body;

        if (!body || Object.keys(body).length !== 1) {
            return failure(res, 400, "Exactly one key is required");
        }

        const key = Object.keys(body)[0];
        const value = body[key];

        // Fibonacci
        if (key === "fibonacci") {
            if (!Number.isInteger(value) || value < 0) return failure(res, 400, "Invalid integer");
            if (value > 10000) return failure(res, 400, "Input too large");
            return success(res, fibonacci(value));
        }

        // Prime numbers
        if (key === "prime") {
            if (!validArray(value)) return failure(res, 400, "Invalid array");
            const result = value.filter(isPrime);
            return success(res, result);
        }

        // HCF
        if (key === "hcf") {
            if (!validArray(value)) return failure(res, 400, "Invalid array");
            return success(res, findHCF(value));
        }

        // LCM
        if (key === "lcm") {
            if (!validArray(value)) return failure(res, 400, "Invalid array");
            return success(res, findLCM(value));
        }

        // AI
        if (key === "AI") {
            if (typeof value !== "string" || value.trim() === "") return failure(res, 400, "Invalid question");
            if (!process.env.GEMINI_API_KEY) return failure(res, 500, "AI service not configured");

            let text = "unknown";
            try {
                const response = await axios.post(
                    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
                    { contents: [{ parts: [{ text: value + ". Answer in one word only." }] }] },
                    { timeout: 5000 }
                );

                if (response.data?.candidates?.[0]?.content?.parts?.[0]?.text) {
                    text = response.data.candidates[0].content.parts[0].text;
                }
            } catch (err) {
                console.error("AI error:", err.message);
            }

            const firstWord = text.trim().split(/\s+/)[0];
            return success(res, firstWord || "unknown");
        }

        return failure(res, 400, "Unsupported key");
    } catch (err) {
        console.error(err);
        return failure(res, 500, "Internal server error");
    }
};
