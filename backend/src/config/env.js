import dotenv from "dotenv"

dotenv.config();

const ENV=({
    PORT : process.env.PORT,
    Mongo_URL: process.env.MONGO_URL,
    JWT_SECRET_KEY: process.env.JWT_SECRET_KEY,
    Jwt_Expires_In: process.env.JWT_EXPIRES_IN

})

export default ENV