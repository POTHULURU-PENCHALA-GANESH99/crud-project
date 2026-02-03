const dotenv = require("dotenv");
const path = require("path");

// Load .env (same folder) as early as possible and explicitly by path
dotenv.config({ path: path.join(__dirname, ".env") });

const mongoose = require("mongoose");
const app = require("./app");

mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => console.log("MongoDB connected successfully"))
    .catch((err) =>
        console.error("MongoDB connection failed:", err.message)
    );

const port = process.env.PORT || 5001;
app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});
