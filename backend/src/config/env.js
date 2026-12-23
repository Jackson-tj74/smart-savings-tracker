import dotenv from "dotenv"

dotenv.config();

const ENV=({
    PORT : process.env.PORT,
    Mongo_URL: process.env.MONGO_URL,
    JWT_SECRET_KEY: process.env.JWT_SECRET_KEY,
    Jwt_Expires_In: process.env.JWT_EXPIRES_IN,
    Cloudinary_Cloud_Name: process.env.CLOUDINARY_CLOUD_NAME,
    Cloudinary_Api_Key: process.env.CLOUDINARY_API_KEY,
    Cloudinary_Api_Secret: process.env.CLOUDINARY_API_SECRET

})

export default ENV
