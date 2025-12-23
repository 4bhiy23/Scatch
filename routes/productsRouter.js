const express = require('express')
const router = express.Router()
const upload = require('../config/multerConfig')
const productModel = require('../models/productModel')

router.post("/create", upload.single("image") , async (req , res) => {
    let { name, price, discount, bgColor, panelColor, textColor } = req.body
    let product = await productModel.create({
        image: req.file.buffer,
        name,
        price,
        discount,
        bgColor,
        panelColor,
        textColor
    })
    // console.log({name, price, discount, bgColor, panelColor, textColor})
    // res.send(product)
    req.flash("sucess", "Product created successfully")
    res.redirect("/owners/admin")
})
module.exports = router