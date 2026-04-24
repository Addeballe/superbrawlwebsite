import express from "express"
const router = express.Router()

router.get("/", (req, res) => {
    res.render("index.njk", {
        title: "Startsida"
    })
})

export default router