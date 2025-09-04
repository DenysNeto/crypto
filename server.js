import express from "express";
import axios from "axios";
import crypto from "crypto";
import cors from "cors";

const app = express();
const PORT = 3000;

// Replace with your Binance API keys
const API_KEY = "PelnMBX1kZI5wbKF5UIgK9z92ZBqrMwobNU7pVdI5m2YvuZ45HBtEse8mpVyNmHl";
const API_SECRET = "TwzL6CEyzv2ClLTljS6O9E4FXBkllEuTPLcdNkZ5oKJXbREWzvzZwwMa5Zr3kU7";

app.use(cors());

function getSignature(queryString) {
    return crypto.createHmac("sha256", API_SECRET).update(queryString).digest("hex");
}

app.get("/positions", async (req, res) => {
    try {
        const timestamp = Date.now();
        const recvWindow = 5000;
        const queryString = `timestamp=${timestamp}&recvWindow=${recvWindow}`;
        const signature = getSignature(queryString);

        const response = await axios.get(
            `https://fapi.binance.com/fapi/v2/positionRisk?${queryString}&signature=${signature}`,
            { headers: { "X-MBX-APIKEY": API_KEY } }
        );

        // Filter out positions with 0 quantity
        const openPositions = response.data.filter(p => parseFloat(p.positionAmt) !== 0);

        res.json(openPositions);
    } catch (error) {
        console.error(error.response?.data || error.message);
        res.status(500).json({ error: "Failed to fetch positions" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
