const express = require('express')
const router = express.Router()
const ownerModel = require('../models/ownerModel')
const productModel = require('../models/productModel')


router.post("/create", async function(req , res){
    try{
        if(process.env.NODE_ENV === "dev"){
            const ownerCount = await ownerModel.find()
            if(ownerCount.length > 0){
                res.send("You can not create more users")
                return
            }

            const {fullname, email, password} = req.body
            const createdOwner = await ownerModel.create({fullname, email, password})
            res.send(createdOwner)
        }
    } catch(err) {
        console.log("Owner not created error: ", err.message)
    }
})

// router.get("/create/product", (req, res) => {
//     res.render("createproducts")
// })

router.get("/createproducts", (req , res) => {
    res.render("createproducts")
    // res.render("admin")
})
router.get("/admin", async (req , res) => {
    // res.render("createproducts")
    let success = req.flash("sucess")
    let products = await productModel.find()
    res.render("admin", { success, products })
})

module.exports = router