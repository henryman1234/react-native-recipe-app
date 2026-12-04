import {integer, pgTable, serial, text, timestamp} from 'drizzle-orm/pg-core';

export const favouritesTable = pgTable("favourites", {
    id: serial("id").notNull(),
    recipeId: integer("recipe_id").notNull(),
    userId: text("user_id").notNull(),
    image: text("image"),
    title: text("title").notNull(),
    cookTime: text("cook_time"),
    servings: text("servings"),
    createdAt: timestamp("created_at").defaultNow()
})