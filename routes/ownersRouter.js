const express = require('express')
const router = express.Router()
const ownerModel = require('../models/ownerModel')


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

router.get("/", function(req , res) {
    res.send("Heeyy Owner Router")
})

module.exports = router