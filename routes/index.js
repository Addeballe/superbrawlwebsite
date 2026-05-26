import express from "express"
import pool from "../config/database.js"
import Database from 'better-sqlite3';
const db = new Database('database.db');
db.pragma('journal_mode = WAL');

const router = express.Router()

router.get("/", (req, res) => {
    const row = db.prepare('SELECT * FROM Highscores').all();
    res.render("index.njk", {highscores: row})
})
export default router