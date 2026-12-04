import dotenv from "dotenv"
import path from "node:path"

dotenv.config({
    path: path.resolve(process.cwd(), ".env")
})

export const ENV = {
    PORT: process.env.PORT || 5000,
    DATABASE_URL: process.env.DATABASE_URL,
    NODE_ENV: process.env.NODE_ENV
}

