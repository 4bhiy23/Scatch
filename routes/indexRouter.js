const express = require('express')
const router = express.Router()
const isLoggedIn = require('../middlewares/isLoggedIn')
const productModel = require('../models/productModel')

router.get("/", (req, res) => {
    const error = req.flash("err")
    res.render("index", { error })
})

// const products = [
//     {
//         name: "Street Sneakers",
//         price: 2999,
//         bgcolor: "#ecfeff",
//         panelcolor: "#0f172a",
//         textcolor: "#ffffff",
//     },
//     {
//         name: "Denim Jacket",
//         price: 2499,
//         bgcolor: "#fef3c7",
//         panelcolor: "#1f2937",
//         textcolor: "#ffffff",
//     },
//     {
//         name: "Casual Backpack",
//         price: 1799,
//         bgcolor: "#f0fdf4",
//         panelcolor: "#064e3b",
//         textcolor: "#ffffff",
//     }
// ]

router.get("/shop", isLoggedIn,  async (req, res) => {
    let products = await productModel.find()
    res.render("shop", { products })
})
router.get("/cart", isLoggedIn,  async (req, res) => {
    res.render("cart")
})

module.exports = router