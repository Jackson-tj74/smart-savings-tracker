import dotenv from "dotenv"

dotenv.config();

const ENV=({
    PORT : process.env.PORT,
    Mongo_URL: process.env.MONGO_URL,

})

export default ENV