import { drizzle } from "drizzle-orm/neon-http";
import {neon} from "@neondatabase/serverless"
import * as schema from "../db/schema.js"
import { ENV } from "./ENV.js";


const sql =  neon(ENV.DATABASE_URL)
export const db = drizzle(sql, {schema})