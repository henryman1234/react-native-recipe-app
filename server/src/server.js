import express from "express"
import cors from "cors"
import http, { createServer } from "node:http"
import dotenv from "dotenv"
import path from "node:path"
import { ENV } from "./config/ENV.js"
import { db } from "./config/db.js"
import { favouritesTable } from "./db/schema.js"
import { and, eq } from "drizzle-orm"
import job from "./config/cron.js"


// dotenv
dotenv.config({
    path: path.resolve(process.cwd(), ".env")
})


const app = express()
const httpServer = http.createServer(app)
if (ENV.NODE_ENV === "production") job.start()

// Middleware
app.use(express.json())

app.get("/api/health", async (req, res) => {
    res.send("API FINE CRON")
    console.log("envoyé chaque 14 minute")
})

app.post("/api/favourites", async (req, res) => {
    try {
    
        const {userId, recipeId, title, image, cookTime, servings} = req.body

        if (!title  || !recipeId || !userId) {
            return res.status(200).json({error: "Mising required fields!"})
        }

        const newFavourite = await db
            .insert(favouritesTable)
            .values({
                userId,
                recipeId,
                title,
                image,
                cookTime,
                servings
            })
            .returning()
        
        res.status(201).json(newFavourite[0])
    } catch (err) {
        console.log("Error adding favourite: ", err)
        res.status(500).json({error: "Something went wrong"})
    } 
})

app.delete("/api/favourites/:userId/:recipeId", async (req, res) => {
    try {
        const {recipeId, userId} = req.params;

        await db
            .delete(favouritesTable)
            .where(
                and(eq(favouritesTable.userId, userId), eq(favouritesTable.recipeId, parseInt(recipeId, 10)))
            )

            res.status(200).json({message: "Deleted succesfully!"})
    } catch (error) {
        console.log("Error when removing favourite: ", err)
        res.status(500).json({error: "Something went wrong"})
    }
})

app.get('/api/favourites/:userId', async (req, res) => {
    try {

        const {userId} = req.params;

        const userFavourites = await db
        .select()
        .from(favouritesTable)
        .where(eq(favouritesTable.userId, userId))

        res.status(200).json(userFavourites)
        
    } catch (error) {
        console.error("Error when getting favourites: ",  error)
        res.status(500).json({error: "something went wrong"})
    }
})



console.log("url:", ENV.DATABASE_URL);

const PORT = ENV.PORT || 5000;

try {
    httpServer.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`)
    })
} catch (error) {
    process.exit(1)
}