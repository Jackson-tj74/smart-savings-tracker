import app from "./app.js";
import connectDB from "./config/db.js";
import ENV from "./config/env.js";

const PORT = ENV.PORT || 3000;

const startServer = async()=> {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`API server running on port ${PORT}`));
  
} catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

startServer();