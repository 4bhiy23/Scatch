const express = require('express')
const router = express.Router()

router.get("/", function(req , res) {
    res.send("Heeyy Products Router")
})

module.exports = router